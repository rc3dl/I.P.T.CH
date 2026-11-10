// ============================================================================
// RUTA "/cerebro" — notas del proyecto listas para Obsidian.
// ============================================================================

import { createFileRoute } from "@tanstack/react-router";
import VaultScreen from "@/components/screens/VaultScreen";

export const Route = createFileRoute("/_game/cerebro")({
  component: VaultScreen,
  head: () => ({ meta: [{ title: "Cerebro del proyecto — Serpiente: Evolución" }] }),
});