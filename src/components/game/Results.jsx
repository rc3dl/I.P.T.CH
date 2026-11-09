import React, { useEffect, useRef } from 'react';
import { Trophy, Skull, Play, GitBranch } from 'lucide-react';
import { formatNumber } from '@/game/format';
import { CARD_DEFS } from '@/game/cards';
import { canBuy, costOf, recommendNode } from '@/game/tree';

const ROMAN = ['I', 'II', 'III'];

const REASON = {
  quit: 'abandonaste',
  hazard: 'te alcanzó el derrumbe',
  death: 'colisión',
};

export default function Results({ result, save, onBuyNode, onRetry, onMenu, onTree }) {
  const retryRef = useRef(null);

  useEffect(() => {
    retryRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        onRetry();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onRetry]);

  if (!result) return null;

  const won = result.won;
  const b = result.breakdown;
  const rec = recommendNode(save);
  const recCost = rec ? costOf(save, rec) : 0;
  const recReady = rec ? canBuy(save, rec) : false;

  const rows = [
    { label: 'Manzanas', value: b.apples },
    { label: 'Bonificación de combos', value: b.combo },
    { label: 'Recompensas de nivel', value: b.levels },
    { label: 'Bonificación por tiempo', value: b.time },
    { label: 'Bonificación de victoria', value: b.victory },
    ...(b.rest ? [{ label: 'Sala de descanso', value: b.rest }] : []),
  ];

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-8">
      <div className="panel overflow-hidden">
        <div className={`px-6 py-5 ${won ? 'bg-emerald-500/10' : 'bg-rose-500/[0.07]'}`}>
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                won ? 'bg-emerald-400/15 text-emerald-300' : 'bg-rose-400/10 text-rose-300'
              }`}
            >
              {won ? <Trophy className="h-5 w-5" /> : <Skull className="h-5 w-5" />}
            </div>
            <div>
              <h2 className="font-[var(--font-display)] text-xl font-semibold text-white/90">
                {won ? 'Victoria' : 'Fin de la partida'}
              </h2>
              <p className="text-[12px] text-white/45">
                {won
                  ? 'Has completado los 10 niveles'
                  : `Caíste en el nivel ${result.level} · ${REASON[result.reason] || 'colisión'}`}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-1.5 px-6 py-5">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between text-[13px]">
              <span className="text-white/45">{r.label}</span>
              <span className="num text-white/85">{formatNumber(r.value)}</span>
            </div>
          ))}
          <div className="my-2 h-px bg-white/[0.07]" />
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-white/60">Monedas totales</span>
            <span className="num text-lg text-amber-300">{formatNumber(result.gain)}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-3">
            <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2">
              <div className="text-[9px] uppercase tracking-[0.16em] text-white/35">Nivel máximo</div>
              <div className="num text-[15px] text-white/85">{result.maxLevel}</div>
            </div>
            <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2">
              <div className="text-[9px] uppercase tracking-[0.16em] text-white/35">Manzanas</div>
              <div className="num text-[15px] text-white/85">{result.applesEaten}</div>
            </div>
          </div>

          {Object.keys(result.cards || {}).length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-3">
              {Object.entries(result.cards).map(([id, lvl]) => (
                <span
                  key={id}
                  className={`owned-card rar-${CARD_DEFS[id]?.rarity || 'comun'}`}
                >
                  {CARD_DEFS[id]?.name || id}{' '}
                  <span className="num text-white/40">{ROMAN[lvl - 1]}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {rec && (
          <div className="border-t border-white/[0.07] bg-white/[0.015] px-6 py-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[9px] uppercase tracking-[0.18em] text-emerald-300/60">
                  Mejora recomendada
                </div>
                <div className="mt-0.5 text-[13px] font-semibold text-white/85">{rec.name}</div>
                <div className="text-[10px] leading-snug text-white/40">{rec.desc}</div>
              </div>
              <button
                type="button"
                disabled={!recReady}
                onClick={() => onBuyNode(rec.id)}
                className="btn-buy shrink-0"
              >
                {recReady ? formatNumber(recCost) : `faltan ${formatNumber(recCost - save.coins)}`}
              </button>
            </div>
            <button
              type="button"
              className="mt-2 flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-white/30 transition hover:text-white/70"
              onClick={onTree}
            >
              <GitBranch className="h-3 w-3" /> ver árbol completo
            </button>
          </div>
        )}

        <div className="flex flex-col gap-2 border-t border-white/[0.07] px-6 py-4 sm:flex-row">
          <button
            ref={retryRef}
            type="button"
            className="btn-primary flex-1"
            onClick={onRetry}
            autoFocus
          >
            <Play className="h-4 w-4" />
            Jugar de nuevo
            <span className="key ml-1">Enter</span>
          </button>
          <button type="button" className="btn-ghost flex-1" onClick={onMenu}>
            Menú principal
          </button>
        </div>
      </div>
    </div>
  );
}