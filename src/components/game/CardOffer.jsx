// ============================================================================
// CARD OFFER — la elección de carta entre manzanas (el corazón roguelike).
// ----------------------------------------------------------------------------
// Las cartas llegan calculadas desde el motor (engine.buildOffer): aquí solo se
// presentan y se devuelve el id elegido. No se altera ningún efecto ni valor.
//
// Jerarquía visual de cada carta (lo que el jugador necesita decidir):
//   1. Icono + nombre
//   2. Qué hace (descripción del SIGUIENTE nivel)
//   3. Rareza y nivel (I–III)
//   4. Acción explícita: "ELEGIR"
// ============================================================================

import Overlay from "@/components/game/Overlay";
import { PixelButton } from "@/components/game/PixelUI";
import { CARD_TYPES, RARITY } from "@/game/content";
import { roman } from "@/game/format";
import { cn } from "@/lib/utils";

const PLATE_TONE = { rara: "gold", epica: "violet", maldita: "curse" };

function LevelPips({ level, max }) {
  return (
    <div className="flex gap-1" aria-hidden="true">
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={cn("pip", i < level && "on")} />
      ))}
    </div>
  );
}

function CardChoice({ option, index, onPick }) {
  const { def, data, level, upgrade } = option;
  const type = CARD_TYPES[def.type] || CARD_TYPES.Utilidad;
  const rarity = RARITY[def.rarity] || RARITY.comun;
  const max = def.levels?.length || 1;

  return (
    <button
      onClick={() => onPick(def.id)}
      className={cn(
        "card-face anim-in group relative flex flex-col overflow-hidden text-left",
        index === 1 && "anim-in-1",
        index === 2 && "anim-in-2",
        index > 2 && "anim-in-3",
        rarity.cls
      )}
    >
      {/* Cabecera: tipo de carta + nivel */}
      <div className="flex items-center justify-between gap-2 border-b-2 border-[#3d3468] bg-[#0f0c22]/80 px-3 py-1.5">
        <span className="font-heading text-[0.38rem] uppercase tracking-[0.16em]" style={{ color: type.color }}>
          {type.label}
        </span>
        <span className="font-heading text-[0.38rem] tracking-widest text-dim">NIVEL {roman(level)}</span>
      </div>

      <div className="flex items-start gap-3 px-3 pt-3">
        <div className={cn("icon-plate shrink-0", PLATE_TONE[def.rarity])}>
          <span style={{ color: type.color }}>{def.icon}</span>
        </div>
        <div className="min-w-0">
          <div className="font-heading text-[0.54rem] leading-relaxed text-ink group-hover:text-gold">
            {def.name}
          </div>
          <div className="mt-1.5">
            <LevelPips level={level} max={max} />
          </div>
        </div>
      </div>

      <p className="flex-1 px-3 py-3 font-body text-[0.82rem] leading-snug text-ink/85">{data?.desc}</p>

      <div className="mt-auto flex items-center justify-between gap-2 border-t-2 border-[#3d3468] bg-[#0f0c22]/70 px-3 py-2">
        <span className={cn("chip", def.rarity === "epica" && "chip-gold")}>
          {upgrade ? "Mejora" : rarity.label}
        </span>
        <span className="font-heading text-[0.42rem] text-dim transition-colors group-hover:text-gold">
          ELEGIR ▸
        </span>
      </div>

      <span className="absolute right-2 top-[2.1rem] font-heading text-[0.34rem] text-dim/40">
        {index + 1}
      </span>
    </button>
  );
}

export default function CardOffer({ offer, rerolls, skipBonus, onPick, onReroll, onSkip }) {
  return (
    <Overlay>
      <div className="panel panel-gold anim-in w-full max-w-4xl p-4 sm:p-6">
        <div className="mb-4 text-center">
          <span className="chip chip-gold">◆ Subida de nivel</span>
          <h2 className="title-pixel mt-3 text-[0.9rem] text-gold sm:text-[1.05rem]">Elige una carta</h2>
          <p className="mt-2 font-body text-[0.82rem] text-dim">
            Las mejoras duran toda la partida. Pulsa <b className="text-ink">1</b>,{" "}
            <b className="text-ink">2</b>, <b className="text-ink">3</b> o <b className="text-ink">4</b>, o haz clic en una carta.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {offer.map((option, i) => (
            <CardChoice key={option.id + i} option={option} index={i} onPick={onPick} />
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <PixelButton variant="ghost" size="sm" onClick={onReroll} disabled={rerolls <= 0}>
            ↻ Cambiar cartas ({rerolls})
          </PixelButton>
          <PixelButton variant="ghost" size="sm" onClick={onSkip}>
            No elegir · +{skipBonus} ◈
          </PixelButton>
        </div>

        <p className="mt-3 text-center font-body text-[0.72rem] text-dim/60">
          Las cartas malditas dan mucho poder a cambio de un precio.
        </p>
      </div>
    </Overlay>
  );
}