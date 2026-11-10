// ============================================================================
// RUTA "/reliquias" — amuletos, reliquias y provisiones.
// ============================================================================

import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/game/PageShell";
import RelicPanel from "@/components/camp/RelicPanel";

export const Route = createFileRoute("/_game/reliquias")({
  component: ReliquiasPage,
  head: () => ({ meta: [{ title: "Reliquias y amuletos — Serpiente: Evolución" }] }),
});

function ReliquiasPage() {
  return (
    <PageShell
      title="Reliquias y amuletos"
      subtitle="Lo que llevas puesto cambia la partida antes de empezar."
    >
      <RelicPanel />
    </PageShell>
  );
}