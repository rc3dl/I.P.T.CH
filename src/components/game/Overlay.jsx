// ============================================================================
// OVERLAY — capa a pantalla completa para pausas, cartas y resultados.
// ============================================================================

import { cn } from "@/lib/utils";

export default function Overlay({ children, className, dim = true }) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-40 flex items-center justify-center overflow-y-auto p-3 py-8",
        dim && "bg-[#07050f]/82 backdrop-blur-[2px]",
        className
      )}
    >
      <div className="w-full max-w-3xl animate-pop">{children}</div>
    </div>
  );
}