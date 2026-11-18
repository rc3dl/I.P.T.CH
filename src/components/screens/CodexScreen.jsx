// ============================================================================
// CODEX SCREEN — el códice: todas las cartas, reliquias, amuletos y biomas.
// ----------------------------------------------------------------------------
// Sirve para que el jugador entienda el contenido sin tener que descubrirlo a
// ciegas, y de paso documenta el juego.
// ============================================================================

import { useState } from "react";
import PageShell from "@/components/game/PageShell";
import { Panel, Chip } from "@/components/game/PixelUI";
import { AMULETS, BIOMES, CARD_LIST, CARD_TYPES, RARITY, RELIC_LIST } from "@/game/content";
import { cn } from "@/lib/utils";

const FILTERS = ["Todas", ...Object.keys(CARD_TYPES)];

export default function CodexScreen() {
  const [filter, setFilter] = useState("Todas");
  const cards = CARD_LIST.filter((c) => filter === "Todas" || c.type === filter);

  return (
    <PageShell
      title="Códice"
      subtitle="Todo lo que puede aparecer en una partida: cartas, reliquias, amuletos y los cinco biomas."
      actions={<Chip>{CARD_LIST.length} cartas</Chip>}
    >
      <div className="space-y-4">
        <Panel className="p-4">
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "border-2 px-2.5 py-1.5 font-heading text-[0.42rem] uppercase tracking-wider transition-colors",
                  filter === f
                    ? "border-gold bg-gold/15 text-gold"
                    : "border-[#332b5a] text-dim hover:border-[#6b5fa8] hover:text-ink"
                )}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => {
              const type = CARD_TYPES[card.type];
              const rarity = RARITY[card.rarity];
              return (
                <div
                  key={card.id}
                  className={cn(
                    "border-2 border-[#332b5a] bg-[#12102a] p-3",
                    card.rarity === "epica" && "border-violet-500/50",
                    card.rarity === "maldita" && "border-orange-500/50"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg" style={{ color: type?.color }}>{card.icon}</span>
                      <span className="font-heading text-[0.48rem] uppercase leading-relaxed text-ink">{card.name}</span>
                    </div>
                    <span className="font-heading text-[0.36rem] uppercase text-dim">{rarity?.label}</span>
                  </div>
                  <p className="mt-2 font-body text-[0.8rem] leading-snug text-dim">{card.levels[0].desc}</p>
                  {card.levels.length > 1 ? (
                    <p className="mt-1 font-body text-[0.76rem] leading-snug text-dim/60">
                      Nivel III: {card.levels[card.levels.length - 1].desc}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </Panel>

        <div className="grid gap-4 lg:grid-cols-2">
          <Panel className="p-4">
            <h2 className="title-pixel text-[0.58rem] text-ink">Reliquias</h2>
            <p className="mt-1 font-body text-[0.8rem] text-dim">Se consiguen en los cofres. Máximo 3 equipadas (4 con el árbol).</p>
            <div className="mt-3 space-y-1.5">
              {RELIC_LIST.map((r) => (
                <div key={r.id} className="flex items-start gap-2 border-b border-[#241d44] pb-1.5">
                  <span className="w-5 text-center text-sm" style={{ color: r.color }}>{r.icon}</span>
                  <div>
                    <div className="font-body text-[0.84rem] text-ink">{r.name}</div>
                    <div className="font-body text-[0.76rem] text-dim">{r.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-4">
            <h2 className="title-pixel text-[0.58rem] text-ink">Amuletos</h2>
            <p className="mt-1 font-body text-[0.8rem] text-dim">Combina los amuletos que lleves equipados. El nodo Vínculo desbloquea una segunda ranura.</p>
            <div className="mt-3 space-y-1.5">
              {Object.values(AMULETS).map((a) => (
                <div key={a.id} className="flex items-start gap-2 border-b border-[#241d44] pb-1.5">
                  <span className="w-5 text-center text-sm text-gold">{a.icon}</span>
                  <div>
                    <div className="font-body text-[0.84rem] text-ink">{a.name}</div>
                    <div className="font-body text-[0.76rem] text-dim">{a.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <Panel className="p-4">
          <h2 className="title-pixel text-[0.58rem] text-ink">Biomas y peligros</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {Object.values(BIOMES).map((b) => (
              <div key={b.id} className="border-2 border-[#332b5a] bg-[#12102a] p-3">
                <div className="mb-2 flex gap-1">
                  {[b.palette.bg, b.palette.wall, b.palette.hazard, b.palette.accent, b.palette.glow].map((c) => (
                    <span key={c} className="h-4 w-4 border border-[#0b0819]" style={{ background: c }} />
                  ))}
                </div>
                <div className="font-heading text-[0.46rem] uppercase text-ink">{b.name}</div>
                <div className="mt-1 font-body text-[0.78rem] text-gold">{b.hazardName}</div>
                <p className="mt-1 font-body text-[0.78rem] leading-snug text-dim">{b.blurb}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </PageShell>
  );
}