// ============================================================================
// LOG SCREEN — bitácora: estadísticas globales e historial de partidas.
// ============================================================================

import PageShell from "@/components/game/PageShell";
import { Panel, Chip, Bar } from "@/components/game/PixelUI";
import { useGame } from "@/lib/game-store";
import { CARD_LIST } from "@/game/content";
import { fmt, shortDate } from "@/game/format";

function StatBox({ label, value, hint }) {
  return (
    <Panel className="p-4">
      <div className="label-pixel text-[0.4rem]">{label}</div>
      <div className="mt-2 font-heading text-[0.8rem] text-gold">{value}</div>
      {hint ? <div className="mt-1 font-body text-[0.75rem] text-dim">{hint}</div> : null}
    </Panel>
  );
}

export default function LogScreen() {
  const { profile } = useGame();
  const wins = profile.wins || 0;
  const runs = profile.runs || 0;
  const winRate = runs > 0 ? wins / runs : 0;

  return (
    <PageShell
      title="Bitácora"
      subtitle="Lo que ha pasado en la cripta: partidas, récords y qué cartas has visto."
      actions={<Chip gold>◈ {fmt(profile.coins)}</Chip>}
    >
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatBox label="Partidas" value={runs} hint={`${wins} victorias`} />
          <StatBox label="Récord" value={`◈ ${fmt(profile.bestScore)}`} hint="mejor botín en una partida" />
          <StatBox label="Nivel máximo" value={`${profile.maxLevel}/10`} hint="profundidad alcanzada" />
          <StatBox
            label="Cartas vistas"
            value={`${(profile.cardsSeen || []).length}/${CARD_LIST.length}`}
            hint="del códice completo"
          />
        </div>

        <Panel className="p-4">
          <div className="flex items-baseline justify-between">
            <h2 className="title-pixel text-[0.58rem] text-ink">Progreso de campaña</h2>
            <span className="label-pixel text-[0.4rem]">{Math.round(winRate * 100)} % victorias</span>
          </div>
          <div className="mt-3">
            <Bar value={profile.maxLevel} max={10} tone="health" />
          </div>
          <p className="mt-2 font-body text-[0.8rem] text-dim">
            {profile.maxLevel >= 10
              ? "Has salido del abismo. Ahora toca hacerlo con estilo."
              : `Te faltan ${Math.max(0, 10 - profile.maxLevel)} niveles para ver el final.`}
          </p>
        </Panel>

        <Panel className="p-4">
          <h2 className="title-pixel text-[0.58rem] text-ink">Historial</h2>
          {(profile.log || []).length === 0 ? (
            <p className="mt-3 font-body text-[0.88rem] text-dim">
              La bitácora está vacía. Cada partida terminada se anota aquí.
            </p>
          ) : (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse font-body text-[0.85rem]">
                <thead>
                  <tr className="text-left text-dim">
                    <th className="pb-2 font-normal">#</th>
                    <th className="pb-2 font-normal">Fecha</th>
                    <th className="pb-2 font-normal">Nivel</th>
                    <th className="pb-2 text-right font-normal">Monedas</th>
                    <th className="pb-2 text-right font-normal">Resultado</th>
                  </tr>
                </thead>
                <tbody>
                  {profile.log.map((run, i) => (
                    <tr key={i} className="border-t-2 border-[#241d44]">
                      <td className="py-2 text-dim">{profile.log.length - i}</td>
                      <td className="py-2 text-dim">{shortDate(run.date)}</td>
                      <td className="py-2 text-ink">{run.level}/10</td>
                      <td className="py-2 text-right text-gold">◈ {fmt(run.coins)}</td>
                      <td className="py-2 text-right">
                        {run.won ? <span className="text-emerald-300">Victoria</span> : <span className="text-crimson/90">Caída</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      </div>
    </PageShell>
  );
}