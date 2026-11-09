import React from 'react';
import { AMULETS, CONSUMIBLES, RELICS } from '@/game/config';
import { amuletSlots, slotCount } from '@/game/save';

// Zona izquierda: amuletos equipados, consumibles, reliquias y el desafío.
export default function EquipmentPanel({
  save,
  onSelectAmulet,
  onToggleConsumible,
  onToggleRelic,
  onToggleChallenge,
}) {
  const count = slotCount(save);
  const slots = Array.from({ length: count }, (_, i) => (save.loadout.consumibles || [])[i] || null);
  const amuletCount = amuletSlots(save);
  const amuletSlotsList = [save.amuletSelected, save.loadout.amulet2 || null].slice(0, amuletCount);
  const unlockedAmulets = Object.values(AMULETS).filter((a) => save.amuletsUnlocked.includes(a.id));
  const ownedConsumibles = Object.values(CONSUMIBLES).filter((c) => (save.consumibles[c.id] || 0) > 0);
  const ownedRelics = Object.values(RELICS).filter((r) => (save.relics || []).includes(r.id));
  const equippedRelics = save.loadout.relics || [];

  return (
    <div className="flex flex-col gap-2">
      <div className="section-title">Equipo</div>

      <div>
        <div className="mb-1 text-[9px] uppercase tracking-[0.14em] text-[rgba(240,226,192,0.35)]">
          Amuleto{amuletCount > 1 ? 's' : ''}
        </div>
        <div className="equip-chips">
          {unlockedAmulets.map((a) => (
            <button
              key={a.id}
              type="button"
              className={`equip-chip ${amuletSlotsList.includes(a.id) ? 'equip-chip-on' : ''}`}
              onClick={() => onSelectAmulet(a.id)}
              title={a.desc}
            >
              {a.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-1 text-[9px] uppercase tracking-[0.14em] text-[rgba(240,226,192,0.35)]">
          Consumibles
        </div>
        <div className="flex gap-1">
          {slots.map((id, i) => {
            const item = CONSUMIBLES[id];
            return (
              <button
                key={i}
                type="button"
                className={`equip-slot ${item ? 'equip-slot-on' : ''}`}
                disabled={!item}
                onClick={() => item && onToggleConsumible(item.id)}
                title={item ? 'Pulsa para quitar' : 'Ranura libre'}
              >
                {item ? item.name : 'vacío'}
              </button>
            );
          })}
        </div>
        {ownedConsumibles.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {ownedConsumibles.map((c) => {
              const equipped = slots.includes(c.id);
              const full = !equipped && slots.every(Boolean);
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`equip-chip ${equipped ? 'equip-chip-on' : ''}`}
                  disabled={full}
                  onClick={() => onToggleConsumible(c.id)}
                  title={c.desc}
                >
                  {c.name} ×{save.consumibles[c.id]}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div>
        <div className="mb-1 text-[9px] uppercase tracking-[0.14em] text-[rgba(240,226,192,0.35)]">
          Reliquias {equippedRelics.length}/3
        </div>
        {ownedRelics.length === 0 ? (
          <div className="text-[9px] text-[rgba(240,226,192,0.3)]">Abre cofres para conseguirlas</div>
        ) : (
          <div className="flex flex-wrap gap-1">
            {ownedRelics.map((r) => {
              const on = equippedRelics.includes(r.id);
              return (
                <button
                  key={r.id}
                  type="button"
                  className={`equip-chip ${on ? 'equip-chip-on' : ''}`}
                  onClick={() => onToggleRelic(r.id)}
                  title={r.name}
                >
                  {r.icon} {r.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onToggleChallenge}
        className={`flex items-center justify-between rounded-md border px-2 py-1 text-left text-[10px] ${
          save.loadout.challenge
            ? 'border-[#d9a93a] bg-[rgba(217,169,58,0.14)] text-[#e9c877]'
            : 'border-[rgba(122,82,48,0.7)] text-[rgba(240,226,192,0.6)]'
        }`}
      >
        <span>Arena 16 × 16 · monedas ×1,5</span>
        <span className="num">{save.loadout.challenge ? 'ON' : 'OFF'}</span>
      </button>
    </div>
  );
}