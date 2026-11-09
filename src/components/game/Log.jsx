import React from 'react';
import { ArrowLeft, Skull, Trophy } from 'lucide-react';
import { boughtTotal, TREE } from '@/game/tree';
import { formatNumber } from '@/game/format';

function Stat({ label, value }) {
  return (
    <div className="panel-flat">
      <div className="text-[9px] uppercase tracking-[0.16em] text-white/35">{label}</div>
      <div className="num mt-1 text-[17px] text-white/85">{value}</div>
    </div>
  );
}

export default function Log({ save, onBack }) {
  const entries = save.log || [];

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <button type="button" className="btn-ghost btn-sm" onClick={onBack}>
        <ArrowLeft className="h-3.5 w-3.5" /> Volver
      </button>

      <h1 className="mt-4 font-[var(--font-display)] text-2xl font-semibold text-white/90">Registro</h1>
      <p className="mt-1 text-[12px] text-white/40">Tus partidas y el progreso de la serpiente.</p>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Partidas" value={save.runs} />
        <Stat label="Nivel máx." value={save.maxLevel} />
        <Stat label="Mejor run" value={formatNumber(save.bestScore)} />
        <Stat label="Nodos" value={`${boughtTotal(save)}/${TREE.length}`} />
      </div>

      <h2 className="section-title mt-6">Últimas partidas</h2>
      <div className="mt-2 space-y-1.5 pb-10">
        {entries.length === 0 && (
          <div className="panel-flat text-[12px] text-white/35">
            Aún no hay partidas registradas. Juega una y aparecerá aquí.
          </div>
        )}
        {entries.map((r, i) => (
          <div key={`${r.date}-${i}`} className="row">
            <div className="flex items-center gap-2">
              {r.won ? (
                <Trophy className="h-3.5 w-3.5 text-emerald-300" />
              ) : (
                <Skull className="h-3.5 w-3.5 text-rose-300/70" />
              )}
              <div>
                <div className="text-[13px] text-white/80">
                  {r.won ? 'Victoria' : `Nivel ${r.level}`}
                </div>
                <div className="num text-[10px] text-white/30">{r.date}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="num text-[13px] text-amber-300">{formatNumber(r.coins)}</div>
              <div className="text-[9px] uppercase tracking-[0.14em] text-white/30">monedas</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}