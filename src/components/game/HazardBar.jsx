import React from 'react';
import { Flame, Mountain, Snowflake } from 'lucide-react';

export default function HazardBar({ snap }) {
  const h = snap?.hazard;
  if (!h) return null;

  const cave = snap.zone === 'cave';
  const Icon = cave ? Flame : Mountain;
  const ratio = h.total ? h.covered / h.total : 0;
  const seconds = Math.max(0, Math.ceil(h.remaining / (snap.tps || 7)));
  const urgent = h.warning && !h.frozen;

  return (
    <div
      className={`rounded-lg border px-2.5 py-1.5 transition-colors ${
        urgent
          ? 'border-orange-400/45 bg-orange-500/[0.09]'
          : 'border-white/[0.07] bg-white/[0.02]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Icon className={`h-3.5 w-3.5 ${cave ? 'text-orange-400' : 'text-amber-500'}`} />
          <span className="text-[9px] uppercase tracking-[0.18em] text-white/40">{h.label}</span>
          {h.frozen && (
            <span className="flex items-center gap-1 rounded-full border border-sky-400/30 bg-sky-400/10 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.12em] text-sky-300">
              <Snowflake className="h-2.5 w-2.5" />
              <span className="num">{h.freezeLeft}</span>
            </span>
          )}
          {h.reduction > 0 && (
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-1.5 py-0.5 text-[9px] tracking-[0.1em] text-white/45">
              −{Math.round(h.reduction * 100)} %
            </span>
          )}
        </div>

        <span
          className={`num text-[11px] ${urgent ? 'text-orange-300' : 'text-white/55'}`}
        >
          {h.frozen ? 'detenido' : h.warning ? '¡aviso!' : `${h.remaining} t`}
          {!h.frozen && <span className="text-white/30"> · {seconds}s</span>}
        </span>
      </div>

      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className={`h-full rounded-full transition-[width] duration-150 ${
            cave
              ? 'bg-gradient-to-r from-amber-500 to-red-600'
              : 'bg-gradient-to-r from-amber-700 to-orange-500'
          }`}
          style={{ width: `${ratio * 100}%` }}
        />
      </div>

      <div className="mt-1 flex items-center justify-between text-[9px] uppercase tracking-[0.14em] text-white/30">
        <span>
          frente <span className="num">{h.covered}</span>/{h.total}
        </span>
        <span>
          salida en <span className="num">{h.rowsToExit}</span> avances
        </span>
      </div>
    </div>
  );
}