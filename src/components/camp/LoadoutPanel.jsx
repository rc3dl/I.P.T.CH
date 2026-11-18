// ============================================================================
// LOADOUT PANEL — qué llevas a la siguiente partida.
// ----------------------------------------------------------------------------
// Tres bloques: amuleto, consumibles y reliquias. Todo lo que se pulsa aquí
// lo guarda CampScreen en el perfil (moneda persistente, sin lógica de juego).
// ============================================================================

import { Link } from "@tanstack/react-router";
import { Panel, Chip, IconFrame } from "@/components/game/PixelUI";
import { AMULETS, CONSUMIBLES, RELICS } from "@/game/content";
import { amuletSlots, relicSlots } from "@/game/save";
import { cn } from "@/lib/utils";

function Slot({ children, active, onClick, title, empty = "—" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={cn(
        "grid h-11 w-11 place-items-center border-2 text-base transition-all",
        active
          ? "border-gold bg-gold/15 text-gold"
          : "border-[#3d3468] bg-[#12102a] text-dim hover:border-[#6b5fa8] hover:text-ink"
      )}
    >
      {children || <span className="opacity-40">{empty}</span>}
    </button>
  );
}

export default function LoadoutPanel({ profile, onSelectAmulet, onToggleConsumible, onToggleRelic }) {
  const aSlots = amuletSlots(profile);
  const equippedAmulets = profile.loadout.amulets?.length ? profile.loadout.amulets : [profile.amulet || "semilla"];
  const rSlots = relicSlots(profile);
  const consum = profile.loadout.consumibles || [];
  const equippedRelics = profile.loadout.relics || [];

  return (
    <Panel className="p-5">
      <div className="flex items-center justify-between">
        <h2 className="title-pixel text-[0.6rem] text-ink">Equipo</h2>
        <Link to="/reliquias" className="label-pixel text-[0.42rem] text-gold hover:underline">
          Gestionar →
        </Link>
      </div>

      <div className="rule my-4" />

      {/* AMULETO ---------------------------------------------------------- */}
      <div className="mb-4">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="label-pixel">Amuleto</span>
          <span className="font-body text-[0.7rem] text-dim">{equippedAmulets.length}/{aSlots} equipadas</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {Object.values(AMULETS).map((a) => {
            const unlocked = profile.amulets.includes(a.id);
            const active = equippedAmulets.includes(a.id);
            return (
              <button
                key={a.id}
                onClick={() => onSelectAmulet(a.id)}
                disabled={!unlocked}
                title={unlocked ? a.desc : "Compra este amuleto en la tienda"}
                className={cn(
                  "flex items-center gap-2 border-2 px-2.5 py-1.5 text-left transition-all",
                  active
                    ? "border-gold bg-gold/12"
                    : "border-[#332b5a] bg-[#12102a] hover:border-[#6b5fa8]",
                  !unlocked && "opacity-35"
                )}
              >
                <span className={cn("text-sm", active ? "text-gold" : "text-dim")}>{a.icon}</span>
                <span className="font-body text-[0.78rem] leading-none text-ink">{a.name}</span>
                {!unlocked ? <span className="text-[0.6rem] text-dim">🔒</span> : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* CONSUMIBLES ------------------------------------------------------ */}
      <div className="mb-4">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="label-pixel">Consumibles</span>
          <span className="font-body text-[0.7rem] text-dim">se gastan al jugar</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {consum.map((id, i) => (
            <Slot
              key={i}
              active={!!id}
              onClick={() => id && onToggleConsumible(id)}
              title={id ? CONSUMIBLES[id]?.desc : "Ranura vacía"}
            >
              {id ? CONSUMIBLES[id]?.icon : null}
            </Slot>
          ))}
          <div className="ml-1 flex flex-col justify-center gap-1">
            {Object.values(CONSUMIBLES).map((c) => {
              const count = profile.consumibles[c.id] || 0;
              if (!count) return null;
              return (
                <button
                  key={c.id}
                  onClick={() => onToggleConsumible(c.id)}
                  title={c.desc}
                  className="flex items-center gap-1 font-body text-[0.72rem] text-dim hover:text-gold"
                >
                  <span>{c.icon}</span>
                  <span>{c.name}</span>
                  <span className="text-gold">×{count}</span>
                </button>
              );
            })}
            {Object.values(CONSUMIBLES).every((c) => !(profile.consumibles[c.id] || 0)) ? (
              <span className="font-body text-[0.75rem] text-dim/70">Sin consumibles. <Link to="/tienda" className="text-gold">Ir a la tienda</Link></span>
            ) : null}
          </div>
        </div>
      </div>

      {/* RELIQUIAS -------------------------------------------------------- */}
      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <span className="label-pixel">Reliquias</span>
          <span className="font-body text-[0.7rem] text-dim">{equippedRelics.length}/{rSlots}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {(profile.relics || []).length === 0 ? (
            <span className="font-body text-[0.75rem] text-dim/70">
              Abre cofres al subir de nivel para conseguir reliquias.
            </span>
          ) : (
            profile.relics.map((id) => {
              const relic = RELICS[id];
              if (!relic) return null;
              const on = equippedRelics.includes(id);
              return (
                <Slot key={id} active={on} onClick={() => onToggleRelic(id)} title={`${relic.name} — ${relic.desc}`}>
                  <span style={{ color: on ? relic.color : undefined }}>{relic.icon}</span>
                </Slot>
              );
            })
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Chip gold>{equippedRelics.length} reliquias</Chip>
        <Chip>{consum.filter(Boolean).length} consumibles</Chip>
      </div>
    </Panel>
  );
}