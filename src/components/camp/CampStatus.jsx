import React from 'react';
import { powerTotal } from '@/game/tree';
import CampSnake from './CampSnake';

// Zona izquierda del campamento: la serpiente y el poder total.
export default function CampStatus({ save, tunnel, onTunnelDone }) {
  const power = powerTotal(save);

  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <div className="section-title">Poder total</div>
        <div className="power-value num">{power}</div>
        <div className="mt-1 text-[9px] uppercase tracking-[0.14em] text-[rgba(240,226,192,0.4)]">
          nivel máx. {save.maxLevel} · {save.runs} partidas
        </div>
      </div>
      <CampSnake tunnel={tunnel} onTunnelDone={onTunnelDone} />
    </div>
  );
}