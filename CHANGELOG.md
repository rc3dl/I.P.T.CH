# Historial de cambios

Todas las entregas se registran aquí y en `src/config/version.js` (que es lo que
muestra el propio juego). Nunca se borran entradas anteriores.

## v1.2.0 — 2026-11-10 · MINOR
**Rediseño visual arcade y ajustes**

- HUD compacto: nivel, longitud, peligro y monedas en una sola barra.
- Cartas rediseñadas: placa de icono, etiqueta de rareza y puntos de nivel.
- Menú de pausa con ajustes rápidos y confirmaciones.
- Nuevo menú de Ajustes: juego, controles (reasignables), audio, visual y datos.
- Versión centralizada en `src/config/version.js` y visible en la portada.
- Base de conocimiento en `docs/knowledge-base/` (Obsidian, con Mermaid).
- Módulos afectados: `src/index.css`, `src/components/game/Hud.jsx`,
  `src/components/game/CardOffer.jsx`, `src/components/game/PauseOverlay.jsx`,
  `src/components/game/RunScreen.jsx`, `src/components/camp/*`,
  `src/components/settings/*`, `src/routes/_game/ajustes.jsx`,
  `src/game/settings.js`, `src/lib/settings-store.jsx`.

## v1.1.0 — 2026-11-09 · MINOR
**Contenido y estética pixel art**

- Sprites de píxeles para serpiente, manzanas, muros y portal.
- 40 cartas (incluidas malditas), 12 reliquias, 5 amuletos, 4 consumibles.
- Árbol permanente de 12 nodos y cofres por nivel.
- Partículas, sacudida de pantalla y sonidos generados sin archivos.
- Notas de contexto al inicio de cada módulo.

## v1.0.0 — 2026-11-08 · MAJOR
**Primera versión jugable**

- Campaña de 10 niveles con peligro que avanza desde un borde.
- Elección de carta cada 4 manzanas.
- Perfil persistente en localStorage (monedas, récords, bitácora).
