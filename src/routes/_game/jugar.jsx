// ============================================================================
// RUTA "/jugar" — partida en curso (bucle de juego a pantalla completa).
// ============================================================================

import { createFileRoute } from "@tanstack/react-router";
import RunScreen from "@/components/game/RunScreen";

export const Route = createFileRoute("/_game/jugar")({
  ssr: false,
  component: RunScreen,
  head: () => ({ meta: [{ title: "Bajando al abismo — Serpiente: Evolución" }] }),
});