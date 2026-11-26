// Piezas visuales reutilizables del estilo pixel-art. Son solo presentación:
// no guardan estado ni llaman a la lógica del juego.

import { cn } from "@/lib/utils";

/**
 * Convierte un array de strings en una rejilla de píxeles.
 * Cada carácter es un píxel y `palette` decide su color.
 */
export function PixelSprite({ art, palette, px = 4, className, style, title }) {
  const rows = art.length;
  const cols = art[0]?.length || 0;
  return (
    <div
      className={cn("inline-block select-none", className)}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, ${px}px)`,
        gridTemplateRows: `repeat(${rows}, ${px}px)`,
        imageRendering: "pixelated",
        ...style,
      }}
      aria-hidden={title ? undefined : true}
      title={title}
    >
      {art.map((row, y) =>
        row.split("").map((ch, x) => (
          <span
            key={`${x}-${y}`}
            style={{ background: palette[ch] || "transparent", width: px, height: px }}
          />
        ))
      )}
    </div>
  );
}

/** Emblema de la serpiente: se usa en la cabecera del campamento. */
export const EMBLEM_ART = [
  "......gggg........",
  "....gg....gg......",
  "..gg........gg....",
  ".g............g...",
  ".g..WW....WW..g...",
  ".g..WB....WB..g...",
  ".g....SSSS....g...",
  "..g...S..S...g....",
  "..gg..S..S..gg....",
  "...gg.SS.Sgg......",
  ".....GSSSSG.......",
  "....GSSSSSSG......",
  "...GSSSSSSSSG.....",
  "....GSSSSSSG......",
  ".....GGGGGG.......",
  "..................",
];

export const EMBLEM_PALETTE = {
  g: "#2a7f45",
  G: "#4ad66d",
  S: "#4ad66d",
  W: "#f6e7c1",
  B: "#0b0819",
};

export function Emblem({ px = 6, className }) {
  return (
    <PixelSprite
      art={EMBLEM_ART}
      palette={EMBLEM_PALETTE}
      px={px}
      className={cn("drop-shadow-[0_0_18px_rgba(74,214,109,0.35)]", className)}
    />
  );
}
