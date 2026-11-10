// ============================================================================
// RUTA "/bitacora" — historial de partidas y estadísticas.
// ============================================================================

import { createFileRoute } from "@tanstack/react-router";
import LogScreen from "@/components/screens/LogScreen";

export const Route = createFileRoute("/_game/bitacora")({
  component: LogScreen,
  head: () => ({ meta: [{ title: "Bitácora — Serpiente: Evolución" }] }),
});