# Renderizado

`src/game/renderer.js` dibuja el tablero en un `<canvas>` de 320×320 píxeles
escalado por CSS con `image-rendering: pixelated`. Nada de imágenes externas:
todo son sprites dibujados píxel a píxel.

## Orden de pintado de un frame

`draw(ctx, run, fx, now)` compone en este orden:

1. Fondo del bioma + rejilla + decoración de suelo.
2. Peligro (relleno y aviso previo).
3. Muros del laberinto.
4. Portal de salida.
5. Manzanas (con parpadeo por tiempo de vida).
6. Serpiente (cabeza con ojos, cuerpo con degradado por segmento).
7. Partículas.
8. Viñeta y sacudida de pantalla.

## Sprites y paletas

Cada bioma aporta su `palette` (`bg`, `wall`, `wallTop`, `hazard`, `accent`…),
definida en `BIOMES` (`content.js`). El renderizador no tiene colores propios:
los pide al bioma. Así añadir un bioma es añadir datos, no código gráfico.

## Caché

Los assets que no cambian por frame (suelo, muros) se generan una vez y se
reutilizan. Regenerarlos en cada frame es la causa nº1 de caídas de FPS en
canvas.

## Coordenadas

- Celda lógica: `x`, `y` (0..19).
- Píxel de tablero: `x * 16`, `y * 16` (`CONFIG.tile`).
- `pointToCell(clientX, clientY, rect)` convierte un puntero a celda: lo usan los
  controles táctiles de `Board.jsx`.

## Efectos y ajustes

| Efecto | Lo controla | Ajuste |
| --- | --- | --- |
| Partículas | `fx.particles` | `particles` (altas/bajas/off) |
| Sacudida | `fx.shake` | `screenShake` |
| Animaciones UI | CSS | `motion` (normal/reducido) |

`RunScreen` escala el número de partículas con `particlesScale()` antes de crear
el estallido, y solo pone `fx.shake` si el jugador lo permite. Ver
[[06-Ajustes-y-preferencias]].

## Sonido

`src/game/sfx.js` sintetiza pitidos con `OscillatorNode` + envolvente. No hay
archivos de audio: el volumen global lo fija `setVolume()`.
