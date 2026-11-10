// ============================================================================
// SKILL TREE PANEL — los 12 nodos permanentes del campamento.
// ----------------------------------------------------------------------------
// La compra vive en game/tree.js (buyNode). Aquí solo se pinta el estado y se
// muestra qué hace el SIGUIENTE nivel, que es lo que el jugador necesita saber
// para decidir.
// ============================================================================

import { useGame } from "@/lib/game-store";
import { TREE, buyNode, nodeCost, nodeLevel } from "@/game/tree";
import { Panel, PixelButton, Chip } from "@/components/game/PixelUI";
import { fmt } from "@/game/format";
import { cn } from "@/lib/utils";

const TONE = {
  gold: "text-gold",
  cyan: "text-cyan-300",
  emerald: "text-emerald-300",
  crimson: "text-orange-300",
  violet: "text-violet-300",
};

function Dots({ level, max }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={cn(
            "h-2 w-2 border",
            i < level ? "border-gold bg-gold" : "border-[#3d3468] bg-[#12102a]"
          )}
        />
      ))}
    </div>
  );
}

export default function SkillTreePanel() {
  const { profile, commit } = useGame();

  return (
    <div className="space-y-4">
      <Panel className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-body text-[0.85rem] text-dim">
            Las mejoras del árbol son permanentes: se pagan con monedas y no se pierden al morir.
          </p>
          <Chip gold>◈ {fmt(profile.coins)} disponibles</Chip>
        </div>
      </Panel>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TREE.map((node) => {
          const level = nodeLevel(profile, node.id);
          const maxed = level >= node.max;
          const cost = nodeCost(node, level);
          const affordable = !maxed && profile.coins >= cost;
          const tone = TONE[node.tone] || "text-ink";

          return (
            <Panel key={node.id} className={cn("p-4", maxed && "panel-gold")}>
              <div className="flex items-start gap-3">
                <div className="icon-frame shrink-0">
                  <span className={tone}>{node.icon}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-heading text-[0.52rem] uppercase leading-relaxed text-ink">
                    {node.name}
                  </div>
                  <p className="mt-1 font-body text-[0.8rem] leading-snug text-dim">
                    {node.desc(Math.max(1, level || 1))}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <Dots level={level} max={node.max} />
                <span className="font-heading text-[0.42rem] text-dim">
                  {level}/{node.max}
                </span>
              </div>

              <div className="mt-3">
                {maxed ? (
                  <div className="chip w-full justify-center border-emerald-500/50 text-emerald-300">Máximo</div>
                ) : (
                  <PixelButton
                    size="sm"
                    variant={affordable ? "primary" : "ghost"}
                    className="w-full"
                    disabled={!affordable}
                    onClick={() => commit((prev) => buyNode(prev, node.id))}
                  >
                    Mejorar · ◈ {fmt(cost)}
                  </PixelButton>
                )}
              </div>
            </Panel>
          );
        })}
      </div>
    </div>
  );
}