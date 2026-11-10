// ============================================================================
// RUTA "/ayuda" — cómo se juega.
// ============================================================================

import { createFileRoute } from "@tanstack/react-router";
import HelpScreen from "@/components/screens/HelpScreen";

export const Route = createFileRoute("/_game/ayuda")({
  component: HelpScreen,
  head: () => ({ meta: [{ title: "Cómo se juega — Serpiente: Evolución" }] }),
});