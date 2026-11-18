// ============================================================================
// HERO PANEL — la portada del campamento: emblema, título y botón JUGAR.
// ----------------------------------------------------------------------------
// Es la pantalla que el jugador ve al entrar. Prioridad visual: 1) JUGAR,
// 2) su récord, 3) el modo reto (opcional, no debe estorbar).
// ============================================================================

import { Link } from "@tanstack/react-router";
import { Emblem, Chip, PixelButton, Panel } from "@/components/game/PixelUI";
import { fmt } from "@/game/format";
import { AMULETS } from "@/game/content";
import { GAME_VERSION } from "@/config/version";

export default function HeroPanel({ profile, onPlay, onToggleChallenge }) {
  const equippedAmulets = profile.loadout?.amulets?.length ? profile.loadout.amulets : [profile.amulet || "semilla"];
  const amulets = equippedAmulets.map((id) => AMULETS[id]).filter(Boolean);

  return (
    <Panel gold studs className="relative overflow-hidden p-6 sm:p-8">
      <div className="pixel-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
          <Chip gold>Nivel máx. {profile.maxLevel || 0}/10</Chip>
          <Chip>{profile.runs || 0} partidas</Chip>
          {profile.wins > 0 ? <Chip className="border-emerald-500/60 text-emerald-300">★ {profile.wins} victorias</Chip> : null}
        </div>

        <div className="mt-6 flex items-end gap-4">
          <Emblem px={6} className="animate-float" />
          <div>
            <h1 className="title-pixel text-[1.35rem] leading-[1.35] text-gold sm:text-[1.75rem]">
              Serpiente
            </h1>
            <div className="label-pixel mt-2 text-[0.52rem] tracking-[0.42em] text-ink/70">Evolución</div>
          </div>
        </div>

        <p className="mt-5 max-w-md font-body text-[0.95rem] leading-relaxed text-ink/80">
          Come, crece y escapa del derrumbe. Diez niveles, cartas entre manzanas y un
          campamento que crece contigo.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <PixelButton onClick={onPlay} className="w-full py-4 text-[0.72rem] sm:w-auto sm:px-10">
            ▶ Jugar
          </PixelButton>
          <PixelButton
            variant="ghost"
            onClick={onToggleChallenge}
            className="w-full sm:w-auto"
            aria-pressed={profile.loadout.challenge}
          >
            {profile.loadout.challenge ? "☠ Reto activo" : "◇ Modo reto"}
          </PixelButton>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-body text-[0.78rem] text-dim">
          <span>Amuletos: <b className="text-ink">{amulets.map((a) => a.name).join(" + ")}</b></span>
          <span className="text-[#3d3468]">|</span>
          <span>Récord: <b className="text-gold">{fmt(profile.bestScore)} ◈</b></span>
          {profile.loadout.challenge ? (
            <span className="text-crimson">Sin escudos y con el peligro más rápido</span>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed border-[#3d3468] pt-3">
          <span className="font-heading text-[0.38rem] uppercase tracking-[0.18em] text-dim/60">
            v{GAME_VERSION.version} · {GAME_VERSION.releaseDate}
          </span>
          <Link to="/ajustes" className="chip hover:border-gold hover:text-gold">
            ⚙ Ajustes
          </Link>
        </div>
      </div>
    </Panel>
  );
}