// ============================================================================
// BOARD — tablero táctil. La dirección se controla con gestos sobre el canvas.
// ----------------------------------------------------------------------------
// El teclado sigue disponible en escritorio; en móvil no hay cruceta que
// reduzca el espacio útil del tablero.
// ============================================================================
import { useRef } from "react";
import { cn } from "@/lib/utils";

export default function Board({ canvasRef, onTurn, children, className }) {
  const start = useRef(null);

  const handleDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    start.current = { x: e.clientX, y: e.clientY, pointerId: e.pointerId };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleUp = (e) => {
    if (!start.current || start.current.pointerId !== e.pointerId) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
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
            onPointerCancel={() => { start.current = null; }}
            aria-label="Tablero del juego. Desliza para cambiar la dirección."
          />
          {children}
        </div>
      </div>
      <p className="mt-2 text-center font-body text-[0.72rem] leading-snug text-dim/80">
        Desliza sobre el tablero para girar · WASD en ordenador
      </p>
    </div>
  );
}
