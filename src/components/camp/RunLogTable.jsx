// ============================================================================
// RUN LOG TABLE — historial compacto de las últimas expediciones.
// ============================================================================

import { Panel } from "@/components/game/PixelUI";
import { fmt, shortDate } from "@/game/format";

export default function RunLogTable({ log = [] }) {
  return (
    <Panel className="p-5">
      <div className="flex items-baseline justify-between">
        <h2 className="title-pixel text-[0.6rem] text-ink">Últimas expediciones</h2>
        <span className="label-pixel text-[0.42rem]">Top 5</span>
      </div>
      <div className="rule my-4" />

      {log.length === 0 ? (
        <p className="py-6 text-center font-body text-[0.9rem] text-dim">
          Todavía no hay registros. Pulsa <b className="text-gold">Jugar</b> para empezar tu primera bajada.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse font-body text-[0.82rem]">
            <thead>
              <tr className="text-left text-dim">
                <th className="pb-2 font-normal">Fecha</th>
                <th className="pb-2 font-normal">Nivel</th>
                <th className="pb-2 text-right font-normal">Monedas</th>
                <th className="pb-2 text-right font-normal">Fin</th>
              </tr>
            </thead>
            <tbody>
              {log.slice(0, 5).map((run, i) => (
                <tr key={i} className="border-t-2 border-[#241d44]">
                  <td className="py-2 text-dim">{shortDate(run.date)}</td>
                  <td className="py-2 text-ink">{run.level || 1}/10</td>
                  <td className="py-2 text-right text-gold">◈ {fmt(run.coins)}</td>
                  <td className="py-2 text-right">
                    {run.won ? (
                      <span className="text-emerald-300">Victoria</span>
                    ) : (
                      <span className="text-crimson/90">Caída</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}