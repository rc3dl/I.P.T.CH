// ============================================================================
// SKILL BAR — dos habilidades activas: Espacio y E.
// ============================================================================

import { cn } from "@/lib/utils";

export default function SkillBar({ abilities = [], onUse, disabled = false }) {
  if (!abilities.length) {
    return (
      <div className="panel-flat px-3 py-2 text-center font-body text-[0.76rem] text-dim/80">
        Las cartas activas (freno, impulso, puntal…) aparecerán aquí.
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {abilities.slice(0, 2).map((a, i) => {
        const noUses = a.usesLeft !== null && a.usesLeft <= 0;
        const ready = a.cd <= 0 && !noUses && !disabled;
        return (
          <button
            key={a.cardId}
            onClick={() => onUse(i)}
            disabled={!ready}
            title={`${a.name} (tecla ${i === 0 ? "Espacio" : "E"})`}
            className={cn(
              "group relative flex min-w-[104px] flex-1 items-center gap-2 border-2 px-2.5 py-2 text-left transition-all",
              ready
                ? "border-gold/70 bg-gold/10 hover:bg-gold/20"
                : "border-[#332b5a] bg-[#12102a] opacity-60"
            )}
          >
            <span className={cn("text-base", ready ? "text-gold" : "text-dim")}>{a.icon}</span>
            <span className="min-w-0">
              <span className="block truncate font-body text-[0.78rem] leading-tight text-ink">{a.name}</span>
              <span className="block font-heading text-[0.4rem] uppercase tracking-wider text-dim">
                {noUses ? "agotada" : a.cd > 0 ? `recarga ${a.cd}` : "lista"}
                {a.usesLeft !== null && !noUses ? ` · ${a.usesLeft}` : ""}
              </span>
            </span>
            <span className="absolute right-1 top-1 font-heading text-[0.36rem] text-dim/60">{i === 0 ? "ESP" : "E"}</span>
          </button>
        );
      })}
    </div>
  );
}