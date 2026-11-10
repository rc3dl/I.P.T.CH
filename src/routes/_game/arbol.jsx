// ============================================================================
// RUTA "/arbol" — árbol de mejoras permanente.
// ============================================================================

import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/game/PageShell";
import SkillTreePanel from "@/components/camp/SkillTreePanel";

export const Route = createFileRoute("/_game/arbol")({
  component: ArbolPage,
  head: () => ({ meta: [{ title: "Árbol de mejoras — Serpiente: Evolución" }] }),
});

function ArbolPage() {
  return (
    <PageShell
      title="Árbol de mejoras"
      subtitle="Monedas que no se pierden: cada nodo que compras mejora todas tus partidas para siempre."
    >
      <SkillTreePanel />
    </PageShell>
  );
}