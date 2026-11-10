// ============================================================================
// LEVEL CLEAR — resumen al abrir el portal y superar el nivel.
// ============================================================================

import Overlay from "@/components/game/Overlay";
import { PixelButton } from "@/components/game/PixelUI";
import { BIOMES } from "@/game/content";
import { CONFIG } from "@/game/config";
import { fmt } from "@/game/format";

export default function LevelClearOverlay({ run, onContinue }) {
  const s = run.levelSummary || { levelCoins: run.levelCoins, base: 0, interest: 0, exitBonus: 0, total: 0 };
  const biome = BIOMES[run.biome] || BIOMES.pradera;
  const last = run.level >= CONFIG.levels;

  return (
    <Overlay>
      <div className="panel panel-gold p-5 text-center sm:p-7">
        <div className="label-pixel text-[0.44rem]">{biome.name}</div>
        <h2 className="title-pixel mt-2 text-[1rem] text-gold">Nivel {run.level} superado</h2>
        <p className="mt-2 font-body text-[0.9rem] text-dim">El portal te ha llevado más adentro.</p>

        <div className="mx-auto mt-5 max-w-xs space-y-1.5 font-body text-[0.88rem]">
          <div className="flex justify-between text-ink/80">
            <span>Botín del nivel</span>
            <span className="text-gold">◈ {fmt(s.levelCoins)}</span>
          </div>
          <div className="flex justify-between text-ink/80">
            <span>Bonus de nivel</span>
            <span className="text-gold">◈ {fmt(s.base)}</span>
          </div>
          {s.interest > 0 ? (
            <div className="flex justify-between text-ink/80">
              <span>Interés</span>
              <span className="text-gold">◈ {fmt(s.interest)}</span>
            </div>
          ) : null}
          {s.exitBonus > 0 ? (
            <div className="flex justify-between text-ink/80">
              <span>Botín de salida</span>
              <span className="text-gold">◈ {fmt(s.exitBonus)}</span>
            </div>
          ) : null}
          <div className="rule my-2" />
          <div className="flex justify-between font-heading text-[0.55rem] text-ink">
            <span>Total</span>
            <span className="text-gold">◈ {fmt(s.total)}</span>
          </div>
        </div>

        <PixelButton onClick={onContinue} className="mt-6 w-full sm:w-auto sm:px-10">
          {last ? "Reclamar victoria" : `Bajar al nivel ${run.level + 1} ▸`}
        </PixelButton>
      </div>
    </Overlay>
  );
}