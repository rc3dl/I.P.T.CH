// ============================================================================
// RUTA "/tienda" — tienda del campamento y cofres.
// ============================================================================

import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/game/PageShell";
import ShopPanel from "@/components/camp/ShopPanel";

export const Route = createFileRoute("/_game/tienda")({
  component: TiendaPage,
  head: () => ({ meta: [{ title: "Tienda del campamento — Serpiente: Evolución" }] }),
});

function TiendaPage() {
  return (
    <PageShell
      title="Tienda del campamento"
      subtitle="Amuletos permanentes, provisiones para la siguiente bajada y cofres que se abren con tu nivel máximo."
    >
      <ShopPanel />
    </PageShell>
  );
}