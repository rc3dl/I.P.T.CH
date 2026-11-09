import React from 'react';
import { Shield, Zap } from 'lucide-react';
import { formatNumber, formatDecimal } from '@/game/format';
import { ZONE_LABEL } from '@/game/config';
import HazardBar from '@/components/game/HazardBar';

// Margen superior: barra V / T y peligro del derrumbe.
export default function Hud({ snap }) {
  if (!snap) return null;
  const pct = Math.min(100, (snap.value / snap.target) * 100);
  const unlocked = snap.exitUnlocked;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="chip chip-accent">NIVEL {snap.level}</span>
          <span className="truncate text-[10px] uppercase tracking-[0.16em] text-[rgba(240,226,192,0.45)]">
            {ZONE_LABEL[snap.zone]}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {snap.invuln > 0 && (
            <span className="chip chip-hot">
              <Zap className="h-2.5 w-2.5" />
              <span className="num">{snap.invuln}</span>
            </span>
          )}
          {snap.shieldUses > 0 && (
            <span className="chip">
              <Shield className="h-2.5 w-2.5 text-[#a6c6dd]" />
              <span className="num">{snap.shieldUses}</span>
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="shrink-0 text-[9px] uppercase tracking-[0.16em] text-[rgba(240,226,192,0.45)]">
          Valor
        </span>
        <div className="progress flex-1">
          <div
            className={`progress-fill ${unlocked ? 'progress-fill-done' : ''}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className={`num shrink-0 text-[11px] ${unlocked ? 'text-[#a8c686]' : 'text-[#f0e2c0]'}`}>
          {formatNumber(snap.value)} / {formatNumber(snap.target)}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 text-[9.5px]">
        <span className="truncate text-[rgba(240,226,192,0.55)]">
          {unlocked
            ? 'Trampilla abierta · cruza la salida'
            : `Faltan ${formatNumber(Math.max(0, snap.target - snap.value))} de valor · ${Math.max(
                0,
                snap.requiredL - snap.length,
              )} segmentos`}
        </span>
        <span className="num shrink-0 text-[rgba(240,226,192,0.35)]">
          L {snap.length} · w {formatDecimal(snap.w)} · n {snap.requiredL}
        </span>
      </div>

      {snap.hazard ? (
        <HazardBar snap={snap} />
      ) : (
        <div className="rounded-md border border-[rgba(217,169,58,0.4)] bg-[rgba(217,169,58,0.1)] px-2 py-1 text-[9px] uppercase tracking-[0.14em] text-[#e9c877]">
          sala de descanso · sin derrumbe
        </div>
      )}
    </div>
  );
}