// ============================================================================
// RUTA "/" — Campamento (pantalla principal).
// ============================================================================

import { createFileRoute } from "@tanstack/react-router";
import CampScreen from "@/components/camp/CampScreen";

export const Route = createFileRoute("/_game/")({
  component: CampScreen,
  head: () => ({
    meta: [
      { title: "Serpiente: Evolución — Campamento" },
      {
        name: "description",
        content:
          "Roguelike de serpiente en pixel art: come, crece, elige cartas y escapa del derrumbe en diez niveles.",
      },
    ],
  }),
});