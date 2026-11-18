// ============================================================================
// HUD — barra arcade compacta: nivel, longitud, peligro y monedas.
// ----------------------------------------------------------------------------
// Recibe el `snapshot` plano del motor (nunca el objeto run) para que React
// solo repinte cuando cambian los números importantes.
//
// Prioridad de lectura (de izquierda a derecha, como Vampire Survivors):
//   1. Dónde estás   → nivel y bioma
//   2. Cuánto falta  → medidor de longitud + portal
//   3. Cuánto queda  → medidor de peligro
//   4. Cuánto llevas → monedas
// Los avisos secundarios (escudo, racha, impulso) van debajo, en fichas.
// ============================================================================

import { BIOMES } from "@/game/content";
import { CONFIG } from "@/game/config";
import { fmt } from "@/game/format";

const EDGE_ARROW = { top: "↑", bottom: "↓", left: "←", right: "→" };
const EDGE_TEXT = {
  top: "desde arriba",
  bottom: "desde abajo",
  left: "desde la izquierda",
  right: "desde la derecha",
};

export default function Hud({ snap, showHints = true }) {
  if (!snap) return null;

  const biome = BIOMES[snap.biome] || BIOMES.pradera;
  const hazardPct = snap.hazard.interval > 0 ? snap.hazard.clock / snap.hazard.interval : 0;
  const valuePct = snap.target > 0 ? Math.min(1, snap.value / snap.target) : 0;
  const near = hazardPct > 0.75;

  return (
    <div className="space-y-2">
      <div className="hud-strip">
        <div className="hud-cell min-w-[5.6rem]">
          <span className="hud-key">Nivel</span>
          <span className="hud-val hud-val-gold">
            {snap.level}
            <span className="text-[0.5rem] text-dim">/{CONFIG.levels}</span>
          </span>
          <span className="font-body text-[0.68rem] leading-none text-dim">{biome.name}</span>
        </div>

        <div className="hud-cell min-w-[9rem] flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className="hud-key">Valor total</span>
            <span className="hud-val text-[0.55rem]">
              {fmt(snap.value)} / {fmt(snap.target)}
            </span>
          </div>
          <div className="meter">
            <i style={{ width: `${valuePct * 100}%` }} />
            {snap.portalOpen ? (
              <span className="meter-cap">
                <span className="text-emerald-200">PORTAL ABIERTO →</span>
                <span />
              </span>
            ) : null}
          </div>
        </div>

        <div className="hud-cell min-w-[9rem] flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className="hud-key">
              {biome.hazardName} {EDGE_ARROW[snap.hazard.edge]}
            </span>
            <span className={`hud-val text-[0.55rem] ${near ? "text-[#e4572e]" : ""}`}>
              {snap.hazard.freeze > 0 ? `congelado ${snap.hazard.freeze}` : `${Math.round(hazardPct * 100)}%`}
            </span>
          </div>
          <div className={`meter danger ${near ? "animate-glow" : ""}`}>
            <i style={{ width: `${Math.max(0, Math.min(1, hazardPct)) * 100}%` }} />
          </div>
        </div>

        <div className="hud-cell items-end text-right">
          <span className="hud-key">Monedas</span>
          <span className="hud-val hud-val-gold">◈ {fmt(snap.coins)}</span>
          <span className="font-body text-[0.68rem] leading-none text-dim">+{fmt(snap.levelCoins)} nivel</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5 text-[0.68rem] font-body text-dim">
        <span className="chip">L {snap.length}</span>
        <span className="chip">w {fmt(snap.weight)}</span>
        <span className="chip">faltan {Math.max(0, snap.requiredLength - snap.length)}</span>
        {snap.graceMs > 0 ? (
          <span className="chip border-orange-400/60 text-orange-200">¡Gira! {snap.graceMs} ms</span>
        ) : null}
        {snap.portalDistance !== null && snap.portalDistance !== undefined ? (
          <span className="chip border-violet-400/40 text-violet-200">Portal · {snap.portalDistance} casillas</span>
        ) : null}
      </div>

      {(snap.shield > 0 || snap.combo > 1 || snap.status.dash || snap.status.brake) && (
        <div className="flex flex-wrap items-center gap-1.5">
          {snap.shield > 0 ? (
            <span className="chip border-cyan-400/60 text-cyan-300">⛨ {snap.shield} escudo</span>
          ) : null}
          {snap.combo > 0 ? (
            <span className="chip border-orange-400/60 text-orange-300">✹ racha ×{snap.combo} · ×{snap.combo >= 35 ? 10 : snap.combo >= 20 ? 5 : snap.combo >= 10 ? 3 : snap.combo >= 5 ? 2 : 1}</span>
          ) : null}
          {snap.status.dash ? <span className="chip text-cyan-200">➤ impulso</span> : null}
          {snap.status.brake ? <span className="chip text-dim">❙ freno</span> : null}
        </div>
      )}

      {showHints ? (
        <p className="text-center font-body text-[0.72rem] text-dim/70">
          El peligro avanza {EDGE_TEXT[snap.hazard.edge]} · alcanza V / T y conserva al menos 5 segmentos para abrir la trampilla
        </p>
      ) : null}
    </div>
  );
}