import React from 'react';
import { RefreshCw } from 'lucide-react';

const ROMAN = ['I', 'II', 'III'];

const TYPE_STYLE = {
  Valor: 'type-valor',
  Movilidad: 'type-movilidad',
  Defensa: 'type-defensa',
  Economía: 'type-economia',
  Maldita: 'type-maldita',
};

export default function CardChoice({ offer, hazard, onChoose, onReroll }) {
  if (!offer) return null;
  const { cards, meta } = offer;
  const rerolls = meta?.rerolls || 0;

  return (
    <div className="overlay">
      <div className="w-full max-w-4xl px-4">
        <div className="mb-4 text-center">
          <div className="text-[11px] uppercase tracking-[0.3em] text-emerald-300/70">
            Elección de carta
          </div>
          <h2 className="mt-1 font-[var(--font-display)] text-2xl font-semibold text-white/90">
            Elige una mejora para esta partida
          </h2>
          {hazard && (
            <p className="mt-1 text-[11px] tracking-[0.08em] text-orange-300/70">
              El peligro no se detiene · próximo avance en{' '}
              <span className="num">{hazard.remaining} t</span>
            </p>
          )}
        </div>

        <div className={`grid gap-3 ${cards.length >= 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`}>
          {cards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onChoose(card.id)}
              className="card-choice"
            >
              <div className="flex items-center justify-between">
                <span className={`type-badge ${TYPE_STYLE[card.type] || ''}`}>{card.type}</span>
                <span className="num text-[11px] text-white/40">
                  {card.kind === 'curse'
                    ? 'maldita'
                    : `${card.level > 1 ? `${ROMAN[card.level - 2]} → ` : ''}${ROMAN[card.level - 1]}`}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-[20px] leading-none">{card.icon}</span>
                <span className="text-left text-[15px] font-bold leading-tight text-[#f0e2c0]">
                  {card.name}
                </span>
              </div>
              <div className="mt-2 text-left text-[12px] leading-snug text-white/50">
                {card.levels[card.level - 1].desc}
              </div>
              <div className="mt-3 flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] text-emerald-300/60">
                elegir
              </div>
            </button>
          ))}
        </div>

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={onReroll}
            disabled={rerolls <= 0}
            className="btn-ghost"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Relanzar ({rerolls})
          </button>
        </div>
      </div>
    </div>
  );
}