import React from 'react';
import { BRANCHES, costOf, effectPreview, isMaxed, nodeLevel, nodeMax, parentOf, visibility } from '@/game/tree';
import { formatNumber } from '@/game/format';

const BRANCH_COLOR = { valor: '#d9a93a', movimiento: '#5c86a8', supervivencia: '#6b8e4e' };

// Panel de detalle del nodo seleccionado, dentro de la misma pantalla.
export default function NodeDetail({ save, node, onBuy }) {
  if (!node) {
    return (
      <div className="node-panel">
        <div className="section-title">Detalle</div>
        <p className="text-[11px] leading-snug text-[rgba(240,226,192,0.55)]">
          Pulsa un nodo del árbol para ver su efecto, su coste y el antes y después.
        </p>
      </div>
    );
  }

  const vis = visibility(save, node);
  const level = nodeLevel(save, node.id);
  const max = nodeMax(node);
  const cost = costOf(save, node);
  const parent = parentOf(node);
  const branch = BRANCHES.find((b) => b.id === node.branch);
  const { before, after } = effectPreview(save, node);
  const owned = vis === 'owned';
  const maxed = isMaxed(save, node);
  const buyable = vis === 'available' && !maxed && save.coins >= cost;
  const hidden = vis === 'next';

  return (
    <div className="node-panel">
      <div className="section-title">Detalle</div>

      <div className="flex items-center gap-2">
        <span className="node-icon">{hidden ? '?' : node.icon}</span>
        <div className="min-w-0">
          <div className="text-[13px] font-bold leading-tight text-[#f0e2c0]">
            {hidden ? 'Nodo oculto' : node.name}
          </div>
          <div
            className="node-branch"
            style={{ color: branch ? BRANCH_COLOR[branch.id] : 'rgba(240,226,192,0.45)' }}
          >
            {branch ? branch.name : 'Raíz'}
          </div>
        </div>
      </div>

      <p className="text-[10.5px] leading-snug text-[rgba(240,226,192,0.65)]">
        {hidden ? 'Compra el nodo anterior de esta rama para descubrirlo.' : node.desc}
      </p>

      {!hidden && (
        <>
          <div className="mt-1 rounded-md border border-[rgba(122,82,48,0.7)] bg-[rgba(26,19,14,0.5)] px-2 py-1">
            <div className="node-before text-[10px]">{before || '—'}</div>
            {!maxed && (
              <>
                <div className="text-[10px] text-[rgba(240,226,192,0.35)]">↓</div>
                <div className="node-after text-[10px] font-bold">{after}</div>
              </>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between text-[10px] text-[rgba(240,226,192,0.5)]">
            <span>
              {node.kind === 'root' ? 'raíz' : node.kind === 'card' ? (level ? 'desbloqueada' : 'bloqueada') : `nivel ${level}/${max}`}
            </span>
            {!owned && <span className="num text-[#d9a93a]">{formatNumber(cost)}</span>}
          </div>

          {node.kind === 'root' ? (
            <div className="text-[10px] text-[rgba(240,226,192,0.4)]">De aquí salen las tres ramas.</div>
          ) : maxed ? (
            <div className="text-[10px] font-bold text-[#a8c686]">Completado</div>
          ) : (
            <button type="button" className="btn-primary btn-sm w-full" disabled={!buyable} onClick={() => onBuy(node.id)}>
              {vis === 'available' ? 'Comprar' : `Requiere ${parent ? parent.name : 'el nodo anterior'}`}
            </button>
          )}
        </>
      )}
    </div>
  );
}