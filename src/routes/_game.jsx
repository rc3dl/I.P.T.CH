// ============================================================================
// LAYOUT DEL JUEGO (ruta sin segmento: /_game)
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO:
// Envuelve todas las pantallas del juego con el GameProvider (perfil guardado)
// y los ajustes (SettingsProvider), y pinta la cabecera del campamento. La
// pantalla de partida (/jugar) se dibuja a pantalla completa, sin cabecera,
// para que el tablero mande.
//
// ssr: false → el juego vive en el navegador (canvas, teclado y localStorage).
// El atributo data-motion="reduced" del contenedor activa la regla CSS que
// apaga animaciones cuando el jugador elige "Movimiento reducido".
// ============================================================================

import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { GameProvider } from "@/lib/game-store";
import { SettingsProvider, useSettings } from "@/lib/settings-store";
import CampHeader from "@/components/camp/CampHeader";

export const Route = createFileRoute("/_game")({
  ssr: false,
  component: GameLayout,
});

function GameLayout() {
  return (
    <GameProvider>
      <SettingsProvider>
        <GameFrame />
      </SettingsProvider>
    </GameProvider>
  );
}

function GameFrame() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { settings } = useSettings();
  const inRun = pathname === "/jugar";

  return (
    <div className="scanlines relative min-h-screen" data-motion={settings.motion}>
      <div className="pixel-grid pointer-events-none fixed inset-0 opacity-25" />
      <div className="relative z-10">
        {!inRun && <CampHeader />}
        <Outlet />
      </div>
    </div>
  );
}