// ============================================================================
// RUTA "/codice" — códice de cartas, reliquias y biomas.
// ============================================================================

import { createFileRoute } from "@tanstack/react-router";
import CodexScreen from "@/components/screens/CodexScreen";

export const Route = createFileRoute("/_game/codice")({
  component: CodexScreen,
  head: () => ({ meta: [{ title: "Códice — Serpiente: Evolución" }] }),
});