import React from 'react';
import { Coins } from 'lucide-react';
import { formatNumber, formatDecimal } from '@/game/format';

// Margen izquierdo: una barra por fuente de multiplicador, monedas y el
// combo con su temporizador en anillo.
export default function HudLeft({ snap }) {
  if (!snap) return null;

  const bars = snap.multBars || [];
  const ratio = snap.comboWindow > 0 ? Math.max(0, snap.comboTimer / snap.comboWindow) : 0;
  const R = 26;
  const CIRC = 2 * Math.PI * R;

  return (
    <>
      <div className="panel-flat">
        <div className="mbar-head">
          <span>Monedas</span>
          <Coins className="h-3 w-3 text-[#d9a93a]" />
        </div>
        <div className="num text-[15px] font-bold text-[#d9a93a]">{formatNumber(snap.coins)}</div>
      </div>

      <div className="panel-flat space-y-1.5">
        {bars.map((b) => (
          <div key={b.id} className="mbar">
            <div className="mbar-head">
              <span>{b.label}</span>
              <span className="num text-[#f0e2c0]">×{formatDecimal(b.value, 2)}</span>
            </div>
            <div className="mbar-track">
              <div
                className="mbar-fill"
                style={{ width: `${Math.min(100, (b.value / 5) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="panel-flat">
        <div className="mbar-head justify-center">
          <span>Combo</span>
        </div>
        <div className="combo-ring">
          <svg width="76" height="76" viewBox="0 0 76 76">
            <circle cx="38" cy="38" r={R} fill="none" stroke="rgba(240,226,192,0.14)" strokeWidth="6" />
            <circle
              cx="38"
              cy="38"
              r={R}
              fill="none"
              stroke={snap.comboMult > 1 ? '#d9692b' : '#6b8e4e'}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC * (1 - ratio)}
            />
          </svg>
          <div className="combo-ring-label">
            <span className="num text-[15px] font-bold text-[#f0e2c0]">{snap.combo}</span>
            <span className="num text-[9px] text-[#d9692b]">×{snap.comboMult}</span>
          </div>
        </div>
      </div>
    </>
  );
}