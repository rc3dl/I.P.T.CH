// ============================================================================
// PIXEL UI — ladrillos visuales reutilizables del juego.
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO:
// Todo está hecho con DOM y CSS (no canvas) para que sea accesible, responsive
// y fácil de animar. El único canvas real es el tablero (Board.jsx).
//
// PixelSprite dibuja "arte" escrito como texto: cada carácter es un píxel y el
// mapa `palette` decide su color. Así los sprites viven en el código y no
// dependen de imágenes externas.
// ============================================================================

import { cn } from "@/lib/utils";

export function Panel({ children, className, gold = false, flat = false, studs = false }) {
  return (
    <div
      className={cn(
        flat ? "panel-flat" : "panel",
        gold && "panel-gold",
        studs && "studs",
        className
      )}
    >
      {children}
    </div>
  );
}

export function PixelButton({ children, className, variant = "primary", size = "md", ...props }) {
  return (
    <button
      className={cn(
        "pbtn",
        variant === "ghost" && "pbtn-ghost",
        variant === "danger" && "pbtn-danger",
        size === "sm" && "pbtn-sm",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Chip({ children, className, gold = false }) {
  return <span className={cn("chip", gold && "chip-gold", className)}>{children}</span>;
}

export function Bar({ value = 0, max = 1, tone = "gold", className }) {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  return (
    <div className={cn("bar", tone !== "gold" && tone, className)}>
      <i style={{ width: `${pct}%` }} />
    </div>
  );
}

export function IconFrame({ children, className, size = 44 }) {
  return (
    <div className={cn("icon-frame", className)} style={{ width: size, height: size }}>
      {children}
    </div>
  );
}

export function Rule({ className }) {
  return <div className={cn("rule my-4", className)} />;
}

export function Stat({ label, value, icon, className }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {icon ? <span className="text-lg leading-none">{icon}</span> : null}
      <div className="min-w-0">
        <div className="label-pixel text-[0.45rem]">{label}</div>
        <div className="font-heading text-[0.7rem] text-ink truncate">{value}</div>
      </div>
    </div>
  );
}

/**
 * Convierte un array de strings en una rejilla de píxeles.
 * Ej.: PixelSprite({ art: [".aa.", "aAAa"], palette: { a: "#000", A: "#fff" }, px: 4 })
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
            style={{
              background: palette[ch] || "transparent",
              width: px,
              height: px,
            }}
          />
        ))
      )}
    </div>
  );
}

/** Emblema de la serpiente: se reutiliza en el campamento y en el HUD. */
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