// ============================================================================
// GAME OVER — derrota y victoria de la campaña.
// ----------------------------------------------------------------------------
// El perfil ya recibió las monedas (store.finishRun) antes de pintar esto.
// ============================================================================

import { useEffect } from "react";
import confetti from "canvas-confetti";
import Overlay from "@/components/game/Overlay";
import { PixelButton } from "@/components/game/PixelUI";
import { CARDS } from "@/game/content";
import { CONFIG } from "@/game/config";
import { fmt } from "@/game/format";

const REASON = {
  wall: "Te estrellaste contra un muro.",
  self: "Te mordiste la cola.",
  hazard: "El peligro te alcanzó.",
};

export default function GameOverOverlay({ run, gain, onRetry, onMenu }) {
  const won = run.phase === "won";

  useEffect(() => {
    if (!won) return;
    confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 }, colors: ["#ffc857", "#4ad66d", "#9a6bff", "#f6e7c1"] });
  }, [won]);

  return (
    <Overlay>
      <div className={`panel p-5 text-center sm:p-7 ${won ? "panel-gold" : ""}`}>
        {won ? (
          <>
            <div className="label-pixel text-[0.44rem]">Campaña completada</div>
            <h2 className="title-pixel mt-2 text-[1.05rem] text-gold">Victoria</h2>
            <p className="mt-2 font-body text-[0.92rem] text-ink/80">
              Has salido del abismo con {fmt(run.coins)} monedas y una serpiente que ya no parece la misma.
            </p>
          </>
        ) : (
          <>
            <div className="label-pixel text-[0.44rem]">Nivel {run.level} de {CONFIG.levels}</div>
            <h2 className="title-pixel mt-2 text-[1.05rem] text-crimson">Fin de la partida</h2>
            <p className="mt-2 font-body text-[0.92rem] text-ink/80">
              {REASON[run.reason] || "La serpiente cayó."}
            </p>
          </>
        )}

        <div className="mx-auto mt-5 grid max-w-sm grid-cols-3 gap-2">
          <div className="panel-flat px-2 py-3">
            <div className="label-pixel text-[0.38rem]">Monedas</div>
            <div className="mt-1 font-heading text-[0.6rem] text-gold">◈ {fmt(gain)}</div>
          </div>
          <div className="panel-flat px-2 py-3">
            <div className="label-pixel text-[0.38rem]">Nivel</div>
            <div className="mt-1 font-heading text-[0.6rem] text-ink">{run.level}</div>
          </div>
          <div className="panel-flat px-2 py-3">
            <div className="label-pixel text-[0.38rem]">Manzanas</div>
            <div className="mt-1 font-heading text-[0.6rem] text-ink">{run.totalApples}</div>
          </div>
        </div>

        {run.breakdown ? (
          <div className="mx-auto mt-4 max-w-sm space-y-1 rounded-none border-2 border-[#3d3468] bg-[#100d22] p-3 text-left font-body text-[0.78rem]">
            <div className="label-pixel mb-2 text-[0.4rem]">Desglose de monedas</div>
            <div className="flex justify-between gap-3"><span>Manzanas</span><b className="text-ink">◈ {fmt(run.breakdown.apples || 0)}</b></div>
            <div className="flex justify-between gap-3"><span>Combos</span><b className="text-ink">◈ {fmt(run.breakdown.combo || 0)}</b></div>
            <div className="flex justify-between gap-3"><span>Niveles</span><b className="text-ink">◈ {fmt(run.breakdown.levels || 0)}</b></div>
            <div className="flex justify-between gap-3"><span>Victoria</span><b className="text-ink">◈ {fmt(run.breakdown.victory || 0)}</b></div>
          </div>
        ) : null}

        {run.cards.length > 0 ? (
          <div className="mx-auto mt-4 max-w-md">
            <div className="label-pixel mb-2 text-[0.4rem]">Cartas de la partida</div>
            <div className="flex flex-wrap justify-center gap-1.5">
              {run.cards.map((c) => (
                <span key={c.id} className="chip">
                  <span className="text-gold">{CARDS[c.id]?.icon}</span>
                  {CARDS[c.id]?.name}
                  {c.level > 1 ? <b className="text-gold">·{c.level}</b> : null}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <PixelButton onClick={onRetry}>↻ Otra partida</PixelButton>
          <PixelButton variant="ghost" onClick={onMenu}>
            Volver al campamento
          </PixelButton>
        </div>
      </div>
    </Overlay>
  );
}