// ============================================================================
// RUN SCREEN — la pantalla de partida: bucle de juego, entrada y capas.
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO (cerebro/Obsidian):
// Este es el único componente con un bucle de tiempo real. Hace tres cosas:
//   1. Avanza el motor con `tick()` a la velocidad que diga `runTps()`.
//   2. Dibuja el tablero con `draw()` en cada frame (60 fps).
//   3. Copia un "snapshot" ligero para que React pinte el HUD (~12 fps), así
//      no se re-renderiza el árbol entero 60 veces por segundo.
//
// El estado del juego vive en `runRef` (mutable). React solo se entera de los
// cambios importantes a través del snapshot.
// ============================================================================

import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useGame } from "@/lib/game-store";
import {
  createRun, continueRun, takeCard, skipOffer, rerollOffer, turn, activateAbility,
  tick, runTps, runSummary, portalPath, stepGrace,
} from "@/game/engine";
import { draw } from "@/game/renderer";
import { sfx, setMuted, setVolume } from "@/game/sfx";
import { particlesScale } from "@/game/settings";
import { useSettings } from "@/lib/settings-store";
import { CARDS, RELICS } from "@/game/content";
import { CONFIG } from "@/game/config";
import { fmt } from "@/game/format";
import Board from "@/components/game/Board";
import Hud from "@/components/game/Hud";
import SkillBar from "@/components/game/SkillBar";
import CardOffer from "@/components/game/CardOffer";
import LevelClearOverlay from "@/components/game/LevelClearOverlay";
import GameOverOverlay from "@/components/game/GameOverOverlay";
import PauseOverlay from "@/components/game/PauseOverlay";

function snapshotOf(run) {
  const route = run.mod.dist ? portalPath(run) : null;
  const portalDistance = route?.length ? route.length - 1 : null;
  return {
    rev: run.rev,
    level: run.level,
    biome: run.biome,
    coins: run.coins,
    levelCoins: run.levelCoins,
    length: run.snake.length,
    value: run.value,
    weight: run.weight,
    target: run.target,
    requiredLength: run.requiredLength,
    cols: run.cols,
    rows: run.rows,
    shield: run.status.shield,
    combo: run.combo,
    portalOpen: run.portal.open,
    portalDistance,
    graceMs: run.grace ? Math.ceil(run.grace.left) : 0,
    phase: run.phase,
    reason: run.reason,
    hazard: { ...run.hazard },
    status: { dash: run.status.dash, brake: run.status.brake },
    abilities: run.abilities.map((a) => ({ ...a })),
    cards: run.cards.map((c) => ({ ...c })),
    rerolls: run.rerolls,
    offer: run.offer.map((o) => ({ ...o })),
  };
}

export default function RunScreen() {
  const navigate = useNavigate();
  const { profile, options, finishRun, commit } = useGame();
  const { settings } = useSettings();

  const canvasRef = useRef(null);
  const runRef = useRef(null);
  const fxRef = useRef({ particles: [], shake: 0 });
  const pausedRef = useRef(false);
  const countdownRef = useRef(CONFIG.countdown > 0 && settings.countdown ? 3 : 0);
  // Los ajustes se leen dentro del bucle a través de esta ref: el bucle no debe
  // reiniciarse cada vez que el jugador cambia una preferencia.
  const prefsRef = useRef(settings);
  const finishedRef = useRef(false);
  const lastNoticeRef = useRef(0);
  const prevPhaseRef = useRef("play");

  const [snap, setSnap] = useState(null);
  const [paused, setPaused] = useState(false);
  const [countdown, setCountdown] = useState(countdownRef.current);
  const [gain, setGain] = useState(0);

  // --- crear la partida una sola vez -------------------------------------
  if (!runRef.current) {
    const opts = options || {
      amulet: profile.loadout?.amulets?.[0] || profile.amulet,
      amulets: profile.loadout?.amulets || [profile.amulet || "semilla"],
      consumibles: [],
      challenge: !!profile.loadout?.challenge,
      relics: profile.loadout?.relics || [],
    };
    runRef.current = createRun(opts);
    setSnap(snapshotOf(runRef.current));
    // Gancho de desarrollo: permite inspeccionar la partida desde la consola
    // del navegador. No existe en la versión publicada.
    if (import.meta.env.DEV && typeof window !== "undefined") window.__run = runRef.current;
  }

  useEffect(() => {
    prefsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    setVolume(settings.volume);
    setMuted(!!profile.muted || settings.volume <= 0);
  }, [profile.muted, settings.volume]);

  // --- cuenta atrás inicial ----------------------------------------------
  useEffect(() => {
    if (!CONFIG.countdown || countdownRef.current <= 0) return;
    const id = setInterval(() => {
      countdownRef.current -= 1;
      setCountdown(countdownRef.current);
      if (countdownRef.current <= 0) clearInterval(id);
    }, CONFIG.countdown);
    return () => clearInterval(id);
  }, []);

  const burst = useCallback((x, y, color, count = 8) => {
    const fx = fxRef.current;
    const amount = Math.round(count * particlesScale(prefsRef.current.particles));
    for (let i = 0; i < amount; i += 1) {
      fx.particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 2.4,
        vy: (Math.random() - 1) * 2.2,
        life: 420,
        maxLife: 420,
        color,
        size: Math.random() < 0.4 ? 3 : 2,
      });
    }
  }, []);

  // --- bucle principal ----------------------------------------------------
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let lastSnap = 0;

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const run = runRef.current;
      if (!run) return;
      const dt = Math.min(100, now - last);
      last = now;

      if (!pausedRef.current && run.phase === "play" && countdownRef.current <= 0) {
        if (run.grace) {
          // Durante la gracia el motor no avanza ticks: solo cuenta el tiempo
          // disponible para que el jugador corrija el giro.
          acc = 0;
          stepGrace(run, dt);
          setSnap(snapshotOf(run));
          lastSnap = now;
        } else {
          acc += dt;
          let guard = 0;
          while (acc >= 1000 / runTps(run) && guard < 5 && !run.grace) {
            acc -= 1000 / runTps(run);
            tick(run);
            guard += 1;

            const notice = run.notices[run.notices.length - 1];
            if (notice && notice.id !== lastNoticeRef.current) {
              lastNoticeRef.current = notice.id;
              const head = run.snake[0];
              if (notice.kind === "coin") {
                burst(head.x * 16 + 8, head.y * 16 + 6, "#ffc857", 7);
                sfx.eat();
              } else if (notice.kind === "shield") {
                burst(head.x * 16 + 8, head.y * 16 + 8, "#5ad1e6", 14);
                sfx.shield();
              } else if (notice.kind === "push") {
                sfx.ability();
              } else if (notice.kind === "portal") {
                sfx.level();
                burst(run.portal.x * 16 + 8, run.portal.y * 16 + 8, "#c9a4ff", 18);
              }
            }
            if (run.phase !== "play" || run.grace) break;
          }
          if (run.grace) {
            acc = 0;
            setSnap(snapshotOf(run));
            lastSnap = now;
          }
        }
      } else {
        acc = 0;
      }

      // partículas + sacudida
      const fx = fxRef.current;
      fx.particles = fx.particles.filter((p) => p.life > 0);
      fx.particles.forEach((p) => {
        p.life -= dt;
        p.x += p.vx * (dt / 16);
        p.y += p.vy * (dt / 16);
        p.vy += 0.05 * (dt / 16);
      });
      if (fx.shake > 0) fx.shake = Math.max(0, fx.shake - dt * 0.03);

      const ctx = canvasRef.current?.getContext("2d");
      if (ctx) draw(ctx, run, fx, now);

      if (now - lastSnap > 80) {
        lastSnap = now;
        setSnap(snapshotOf(run));
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [burst]);

  // --- reaccionar a cambios de fase --------------------------------------
  useEffect(() => {
    const run = runRef.current;
    if (!run || !snap) return;
    if (snap.phase === prevPhaseRef.current) return;
    prevPhaseRef.current = snap.phase;

    if (snap.phase === "offer") sfx.card();
    if (snap.phase === "clear") sfx.level();
    if (snap.phase === "dead" || snap.phase === "won") {
      if (snap.phase === "dead") {
        sfx.death();
        if (prefsRef.current.screenShake) fxRef.current.shake = 12;
      } else {
        sfx.level();
      }
      if (!finishedRef.current) {
        finishedRef.current = true;
        const summary = runSummary(run);
        setGain(summary.coins);
        finishRun(summary);
      }
    }
  }, [snap?.phase, finishRun, snap]);

  // --- acciones -----------------------------------------------------------
  const togglePause = useCallback(() => {
    setPaused((p) => {
      pausedRef.current = !p;
      return !p;
    });
  }, []);

  const pickCard = useCallback((id) => {
    const run = runRef.current;
    if (!run) return;
    takeCard(run, id);
    sfx.click();
    setSnap(snapshotOf(run));
  }, []);

  const handleSkip = useCallback(() => {
    const run = runRef.current;
    if (!run) return;
    skipOffer(run);
    sfx.click();
    setSnap(snapshotOf(run));
  }, []);

  const handleReroll = useCallback(() => {
    const run = runRef.current;
    if (!run) return;
    rerollOffer(run);
    sfx.card();
    setSnap(snapshotOf(run));
  }, []);

  const handleContinue = useCallback(() => {
    const run = runRef.current;
    if (!run) return;
    continueRun(run);
    prevPhaseRef.current = run.phase;
    setSnap(snapshotOf(run));
  }, []);

  const handleAbility = useCallback((index) => {
    const run = runRef.current;
    if (!run || pausedRef.current) return;
    activateAbility(run, index);
    sfx.ability();
    setSnap(snapshotOf(run));
  }, []);

  const restart = useCallback(() => {
    const baseOptions = options || {
      amulet: profile.loadout?.amulets?.[0] || profile.amulet,
      amulets: profile.loadout?.amulets || [profile.amulet || "semilla"],
      consumibles: [],
      challenge: !!profile.loadout?.challenge,
      relics: profile.loadout?.relics || [],
    };
    // Un reintento es una nueva partida: vuelve a consumir solo los objetos
    // que todavía existan en el inventario, sin reutilizar los ya gastados.
    const retryConsumibles = (baseOptions.consumibles || []).filter(
      (id) => id && (profile.consumibles[id] || 0) > 0
    );
    if (retryConsumibles.length) {
      commit((prev) => {
        const inventory = { ...prev.consumibles };
        retryConsumibles.forEach((id) => {
          inventory[id] = Math.max(0, (inventory[id] || 0) - 1);
        });
        return { ...prev, consumibles: inventory };
      });
    }
    const opts = { ...baseOptions, consumibles: retryConsumibles };
    runRef.current = createRun(opts);
    fxRef.current = { particles: [], shake: 0 };
    finishedRef.current = false;
    lastNoticeRef.current = 0;
    prevPhaseRef.current = "play";
    pausedRef.current = false;
    setPaused(false);
    setGain(0);
    setSnap(snapshotOf(runRef.current));
  }, [options, profile, commit]);

  // --- teclado ------------------------------------------------------------
  useEffect(() => {
    const onKey = (e) => {
      const run = runRef.current;
      if (!run) return;
      const k = e.key.toLowerCase();
      // WASD es la alternativa fija; las flechas (o lo que el jugador asigne en
      // Ajustes > Controles) llegan desde settings.keys.
      const fixed = { w: "up", s: "down", a: "left", d: "right" };
      const custom = prefsRef.current.keys || {};
      const customDir = Object.keys(custom).find((dir) => custom[dir] === k);
      const dir = fixed[k] || customDir;
      if (dir) {
        e.preventDefault();
        turn(run, dir);
        return;
      }
      if (k === " " || k === "e") {
        e.preventDefault();
        if (run.phase === "play" && !pausedRef.current) handleAbility(k === " " ? 0 : 1);
        return;
      }
      if (k === "escape" || k === "p") {
        e.preventDefault();
        if (run.phase === "play") togglePause();
        return;
      }
      if (["1", "2", "3", "4"].includes(k)) {
        const i = Number(k) - 1;
        if (run.phase === "offer") {
          const option = run.offer[i];
          if (option) pickCard(option.id);
        } else {
          handleAbility(i);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePause, pickCard, handleAbility]);

  const phase = snap?.phase || "play";

  return (
    <div className="mx-auto max-w-6xl px-3 pb-10 pt-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <button onClick={() => navigate({ to: "/" })} className="chip hover:border-gold hover:text-gold">
          ← Campamento
        </button>
        <div className="flex items-center gap-2">
          <span className="chip animate-blink text-dim/80">ESPACIO / E · habilidad</span>
          <button onClick={togglePause} className="chip hover:border-gold hover:text-gold" disabled={phase !== "play"}>
            ❙❙ Pausa
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_290px]">
        <div>
          <Hud snap={snap} showHints={settings.showHints} />
          <div className="relative mt-3">
            <Board
              className="mx-auto w-full max-w-[640px]"
              canvasRef={canvasRef}
              onTurn={(dir) => turn(runRef.current, dir)}
            >
              {countdown > 0 && phase === "play" ? (
                <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-[#07050f]/45">
                  <div className="animate-pop text-center">
                    <div className="title-pixel text-[2.5rem] text-gold">{countdown}</div>
                    <div className="label-pixel mt-2 text-[0.42rem]">preparada</div>
                  </div>
                </div>
              ) : null}
            </Board>
          </div>
        </div>

        <aside className="space-y-3">
          <div>
            <div className="label-pixel mb-2 text-[0.42rem]">Habilidades</div>
            <SkillBar
              abilities={snap?.abilities || []}
              onUse={handleAbility}
              disabled={phase !== "play" || paused}
            />
          </div>

          <div className="panel-flat p-3">
            <div className="flex items-baseline justify-between">
              <span className="label-pixel text-[0.42rem]">Cartas</span>
              <span className="font-heading text-[0.45rem] text-dim">
                {snap?.cards?.length || 0}/{CONFIG.cards.maxActive}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(snap?.cards || []).length === 0 ? (
                <span className="font-body text-[0.78rem] text-dim/70">
                  Come {CONFIG.cards.every} manzanas para elegir tu primera carta.
                </span>
              ) : (
                snap.cards.map((c) => (
                  <span key={c.id} className="chip">
                    <span className="text-gold">{CARDS[c.id]?.icon}</span>
                    <span className="max-w-[112px] truncate">{CARDS[c.id]?.name}</span>
                    {c.level > 1 ? <b className="text-gold">{c.level}</b> : null}
                  </span>
                ))
              )}
            </div>
          </div>

          {(snap?.relics?.length || profile.loadout?.relics?.length) ? (
            <div className="panel-flat p-3">
              <div className="label-pixel text-[0.42rem]">Reliquias</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(options?.relics || profile.loadout?.relics || []).map((id) => (
                  <span key={id} className="chip" title={RELICS[id]?.desc}>
                    <span style={{ color: RELICS[id]?.color }}>{RELICS[id]?.icon}</span>
                    {RELICS[id]?.name}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          <p className="px-1 font-body text-[0.74rem] leading-snug text-dim/60">
            Objetivo: alcanzar {snap?.requiredLength || 5} segmentos ({fmt(snap?.value || 0)} / {fmt(snap?.target || 0)} de valor) y cruzar la trampilla.
          </p>
        </aside>
      </div>

      {phase === "offer" ? (
        <CardOffer
          offer={snap.offer}
          rerolls={snap.rerolls}
          skipBonus={8 + (snap.level || 1) * 3}
          onPick={pickCard}
          onReroll={handleReroll}
          onSkip={handleSkip}
        />
      ) : null}

      {phase === "clear" ? <LevelClearOverlay run={runRef.current} onContinue={handleContinue} /> : null}

      {(phase === "dead" || phase === "won") ? (
        <GameOverOverlay
          run={runRef.current}
          gain={gain}
          onRetry={restart}
          onMenu={() => navigate({ to: "/" })}
        />
      ) : null}

      {paused && phase === "play" ? (
        <PauseOverlay
          run={runRef.current}
          onResume={togglePause}
          onRetry={restart}
          onMenu={() => navigate({ to: "/" })}
        />
      ) : null}
    </div>
  );
}