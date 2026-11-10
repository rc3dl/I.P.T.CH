# 05 · Roadmap

Ideas para la siguiente versión, ordenadas por impacto/esfuerzo.

## Alto impacto, poco esfuerzo

- **Jefes de bioma**: una fila que avanza más rápido cada 4 niveles.
- **Modo diario**: la misma semilla para todos, un intento al día.
- **Más malditas**: cartas con coste creativo (sin minimapa, sin combo…).
- **Récords por bioma** en la bitácora.

## Medio

- **Bestiario**: enemigos que patrullan filas y se pueden comer por la espalda.
- **Sinergias**: si tienes dos cartas concretas, aparece una tercera especial.
- **Tótems**: objetos colocables en el tablero que cambian el nivel.
- **Skins de serpiente** compradas con monedas (cambian solo la paleta).

## Largo

- **Cooperativo local**: dos serpientes en el mismo tablero.
- **Editor de mapas**: pintar laberintos y compartirlos por código.
- **Sincronización de progreso** entre dispositivos (necesita cuenta y backend).

## Deuda técnica conocida

- `engine.js` es largo: podría separarse en `hazard.js`, `cards.js` y `snake.js`.
- El tablero dibuja a 320×320 fijos; para pantallas enormes conviene una escala
  configurable (40×40 casillas opcional).
- No hay tests automáticos: los tres primeros serían `tick` (colisiones),
  `buildOffer` (no repetir cartas al máximo) y `applyRunResult` (monedas).

Ver también: [[01-Arquitectura]] · [[02-Motor]].
