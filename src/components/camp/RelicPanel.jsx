// ============================================================================
// RELIC PANEL — amuletos, reliquias y consumibles con su descripción.
// ----------------------------------------------------------------------------
// Misma lógica de equipar que el panel del campamento, pero con más detalle:
// aquí el jugador viene a LEER qué hace cada cosa.
// ============================================================================

import { Link } from "@tanstack/react-router";
import { useGame } from "@/lib/game-store";
import { amuletSlots, consumSlots, relicSlots } from "@/game/save";
import { AMULETS, CONSUMIBLES, RELICS } from "@/game/content";
import { Panel, Chip, PixelButton } from "@/components/game/PixelUI";
import { cn } from "@/lib/utils";

export default function RelicPanel() {
  const { profile, commit } = useGame();
  const aSlots = amuletSlots(profile);
  const rSlots = relicSlots(profile);
  const cSlots = consumSlots(profile);
  const equipped = profile.loadout.relics || [];
  const consumEquipped = profile.loadout.consumibles || [];

  const toggleRelic = (id) => {
    commit((prev) => {
      const eq = prev.loadout.relics || [];
      if (eq.includes(id)) return { ...prev, loadout: { ...prev.loadout, relics: eq.filter((r) => r !== id) } };
      if (eq.length >= relicSlots(prev)) return prev;
      return { ...prev, loadout: { ...prev.loadout, relics: [...eq, id] } };
    });
  };

  const toggleConsumible = (id) => {
    commit((prev) => {
      const slots = Array.from({ length: consumSlots(prev) }, (_, i) => prev.loadout.consumibles?.[i] || null);
      const at = slots.indexOf(id);
      if (at >= 0) slots[at] = null;
      else {
        const free = slots.findIndex((s) => !s);
        if (free < 0 || (prev.consumibles[id] || 0) <= 0) return prev;
        slots[free] = id;
      }
      return { ...prev, loadout: { ...prev.loadout, consumibles: slots } };
    });
  };

  return (
    <div className="space-y-4">
      {/* AMULETOS */}
      <Panel className="p-4">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="title-pixel text-[0.6rem] text-ink">Amuletos</h2>
          <span className="label-pixel text-[0.4rem]">{aSlots} ranura{aSlots > 1 ? "s" : ""}</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {Object.values(AMULETS).map((a) => {
            const unlocked = profile.amulets.includes(a.id);
            const active = profile.amulet === a.id;
            return (
              <button
                key={a.id}
                disabled={!unlocked}
                onClick={() => commit((prev) => ({ ...prev, amulet: a.id }))}
                className={cn(
                  "flex items-start gap-3 border-2 p-3 text-left transition-all",
                  active ? "border-gold bg-gold/10" : "border-[#332b5a] bg-[#12102a] hover:border-[#6b5fa8]",
                  !unlocked && "opacity-40"
                )}
              >
                <span className="text-lg text-gold">{a.icon}</span>
                <span className="min-w-0">
                  <span className="block font-heading text-[0.5rem] uppercase text-ink">{a.name}</span>
                  <span className="mt-1 block font-body text-[0.8rem] leading-snug text-dim">{a.desc}</span>
                </span>
                {!unlocked ? <span className="ml-auto text-xs">🔒</span> : null}
              </button>
            );
          })}
        </div>
        <div className="mt-3">
          <Link to="/tienda" className="chip hover:border-gold hover:text-gold">Desbloquear más en la tienda →</Link>
        </div>
      </Panel>

      {/* RELIQUIAS */}
      <Panel className="p-4">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="title-pixel text-[0.6rem] text-ink">Reliquias</h2>
          <span className="label-pixel text-[0.4rem]">{equipped.length}/{rSlots} equipadas</span>
        </div>

        {(profile.relics || []).length === 0 ? (
          <p className="font-body text-[0.85rem] text-dim">
            Todavía no tienes reliquias. Se consiguen en los cofres del campamento al alcanzar ciertos niveles.
          </p>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            {profile.relics.map((id) => {
              const relic = RELICS[id];
              if (!relic) return null;
              const on = equipped.includes(id);
              return (
                <button
                  key={id}
                  onClick={() => toggleRelic(id)}
                  className={cn(
                    "flex items-start gap-3 border-2 p-3 text-left transition-all",
                    on ? "border-gold bg-gold/10" : "border-[#332b5a] bg-[#12102a] hover:border-[#6b5fa8]"
                  )}
                >
                  <span className="text-lg" style={{ color: relic.color }}>{relic.icon}</span>
                  <span className="min-w-0">
                    <span className="block font-heading text-[0.5rem] uppercase text-ink">{relic.name}</span>
                    <span className="mt-1 block font-body text-[0.8rem] leading-snug text-dim">{relic.desc}</span>
                  </span>
                  <span className="ml-auto font-heading text-[0.4rem] text-gold">{on ? "EQUIPADA" : ""}</span>
                </button>
              );
            })}
          </div>
        )}
      </Panel>

      {/* CONSUMIBLES */}
      <Panel className="p-4">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="title-pixel text-[0.6rem] text-ink">Consumibles</h2>
          <span className="label-pixel text-[0.4rem]">{cSlots} ranuras · se gastan al jugar</span>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {Object.values(CONSUMIBLES).map((c) => {
            const count = profile.consumibles[c.id] || 0;
            const on = consumEquipped.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => toggleConsumible(c.id)}
                disabled={!count && !on}
                className={cn(
                  "flex items-start gap-3 border-2 p-3 text-left transition-all",
                  on ? "border-gold bg-gold/10" : "border-[#332b5a] bg-[#12102a] hover:border-[#6b5fa8]",
                  !count && !on && "opacity-45"
                )}
              >
                <span className="text-lg text-amber-300">{c.icon}</span>
                <span className="min-w-0">
                  <span className="block font-heading text-[0.5rem] uppercase text-ink">
                    {c.name} <span className="text-gold">×{count}</span>
                  </span>
                  <span className="mt-1 block font-body text-[0.8rem] leading-snug text-dim">{c.desc}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Chip>En la mochila: {consumEquipped.filter(Boolean).length}/{cSlots}</Chip>
          <Link to="/tienda"><PixelButton size="sm" variant="ghost">Comprar más</PixelButton></Link>
        </div>
      </Panel>
    </div>
  );
}