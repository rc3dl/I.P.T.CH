// ============================================================================
// VERSION SECTION — versión actual e historial reciente dentro del juego.
// Lee SIEMPRE de src/config/version.js: no hay números escritos a mano.
// ============================================================================

import { CHANGELOG, GAME_VERSION } from "@/config/version";

const TYPE_TONE = {
  MAJOR: "border-violet-400/60 text-violet-300",
  MINOR: "border-emerald-400/60 text-emerald-300",
  PATCH: "border-gold/60 text-gold",
};

export default function VersionSection() {
  return (
    <div className="space-y-4">
      <div className="panel-flat p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="label-pixel text-[0.4rem]">Juego</div>
            <div className="font-heading text-[0.62rem] text-gold">{GAME_VERSION.name}</div>
          </div>
          <div className="text-right">
            <div className="label-pixel text-[0.4rem]">Versión</div>
            <div className="font-heading text-[0.62rem] text-ink">v{GAME_VERSION.version}</div>
          </div>
        </div>
        <p className="mt-3 font-body text-[0.82rem] leading-snug text-dim">{GAME_VERSION.description}</p>
        <p className="mt-1 font-body text-[0.72rem] text-dim/70">
          Actualizado el {GAME_VERSION.releaseDate}
        </p>
      </div>

      <div className="space-y-2">
        {CHANGELOG.slice(0, 3).map((entry) => (
          <div key={entry.version} className="panel-flat p-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip chip-gold">v{entry.version}</span>
              <span className={`chip ${TYPE_TONE[entry.type] || ""}`}>{entry.type}</span>
              <span className="font-body text-[0.74rem] text-dim">{entry.date}</span>
            </div>
            <div className="mt-2 font-heading text-[0.48rem] uppercase leading-relaxed text-ink">
              {entry.title}
            </div>
            <ul className="mt-2 space-y-1">
              {entry.changes.map((change) => (
                <li key={change} className="font-body text-[0.78rem] leading-snug text-dim">
                  · {change}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}