// ============================================================================
// BOARD — el tablero: canvas + controles táctiles (deslizar y cruceta).
// ----------------------------------------------------------------------------
// Aquí no hay reglas: solo se pinta el canvas que le pasa RunScreen y se
// traducen gestos en giros. El bucle de juego vive en RunScreen.
// ============================================================================

import { useRef } from "react";
import { cn } from "@/lib/utils";

const DPAD = [
  { dir: "up", label: "▲", cls: "col-start-2 row-start-1" },
  { dir: "left", label: "◀", cls: "col-start-1 row-start-2" },
  { dir: "down", label: "▼", cls: "col-start-2 row-start-2" },
  { dir: "right", label: "▶", cls: "col-start-3 row-start-2" },
];

export default function Board({ canvasRef, onTurn, children, className }) {
  const start = useRef(null);

  const handleDown = (e) => {
    const p = e.touches?.[0] ?? e;
    start.current = { x: p.clientX, y: p.clientY };
  };

  const handleUp = (e) => {
    if (!start.current) return;
    const p = e.changedTouches?.[0] ?? e;
    const dx = p.clientX - start.current.x;
    const dy = p.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) < 18 && Math.abs(dy) < 18) return;
    if (Math.abs(dx) > Math.abs(dy)) onTurn(dx > 0 ? "right" : "left");
    else onTurn(dy > 0 ? "down" : "up");
  };

  return (
    <div className={cn("w-full", className)}>
      <div className="panel panel-gold relative p-2">
        <div className="scanlines relative overflow-hidden border-2 border-[#060410] bg-[#05030d]">
          <canvas
            ref={canvasRef}
            width={320}
            height={320}
            className="block aspect-square w-full touch-none select-none"
            style={{ imageRendering: "pixelated" }}
            onPointerDown={handleDown}
            onPointerUp={handleUp}
            onTouchStart={handleDown}
            onTouchEnd={handleUp}
            aria-label="Tablero del juego"
          />
          {children}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="grid grid-cols-3 grid-rows-2 gap-1.5">
          {DPAD.map((b) => (
            <button
              key={b.dir}
              onPointerDown={(e) => {
                e.preventDefault();
                onTurn(b.dir);
              }}
              className={cn(
                "pbtn pbtn-ghost h-10 w-10 justify-center p-0 text-[0.6rem] active:translate-y-[2px]",
                b.cls
              )}
              aria-label={`Girar ${b.dir}`}
            >
              {b.label}
            </button>
          ))}
        </div>
        <p className="text-right font-body text-[0.75rem] leading-snug text-dim/80">
          Flechas / WASD para girar.
          <br />
          Desliza en el tablero en móvil.
        </p>
      </div>
    </div>
  );
}