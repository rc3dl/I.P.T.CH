// ============================================================================
// RUTA "/ajustes" — configuración del juego.
// ============================================================================

import { createFileRoute } from "@tanstack/react-router";
import SettingsScreen from "@/components/settings/SettingsScreen";

export const Route = createFileRoute("/_game/ajustes")({
  component: SettingsPage,
  head: () => ({ meta: [{ title: "Ajustes — Serpiente: Evolución" }] }),
});

function SettingsPage() {
  return <SettingsScreen />;
}