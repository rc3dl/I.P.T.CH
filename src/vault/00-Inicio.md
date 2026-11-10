# 00 · Inicio — Serpiente: Evolución

Este es el **cerebro del proyecto**: notas pensadas para abrirse como bóveda de
Obsidian. Cada archivo explica una parte del juego, y los enlaces `[[...]]`
conectan las notas entre sí (en Obsidian forma el grafo).

## Qué es este juego

Un roguelike de serpiente en pixel art. Comes manzanas, creces, eliges cartas
entre niveles y escapas de un peligro que avanza fila a fila. Diez niveles, cinco
biomas, doce reliquias y un campamento con mejoras permanentes.

## Cómo abrir esto en Obsidian

1. Descarga o copia la carpeta `src/vault/` del proyecto.
2. En Obsidian: **Abrir carpeta como bóveda** → elige esa carpeta.
3. Empieza por esta nota y sigue los enlaces.

## Mapa del cerebro

- [[01-Arquitectura]] · qué archivo hace qué y cómo fluye la información.
- [[02-Motor]] · reglas exactas del juego (ticks, colisiones, peligro, cartas).
- [[03-Contenido]] · cómo añadir cartas, biomas, mapas y reliquias.
- [[04-Estilo-pixel]] · paleta, tipografías y reglas visuales.
- [[05-Roadmap]] · ideas para la siguiente versión.

## Novedades de la v1.2.0

- **Ajustes** (`/ajustes`): ayudas, cuenta atrás, confirmaciones, controles
  reasignables, volumen, movimiento reducido, partículas y sacudida. También se
  abren desde la pausa, sin salir de la partida.
- **Versión centralizada**: un único sitio (`src/config/version.js`) alimenta la
  portada, el pie y la sección de información.
- **Bóveda completa**: las notas largas, con diagramas, viven en
  `docs/knowledge-base/`. Lo que lees aquí es el resumen jugable.

## Las tres ideas de diseño

1. **Todo se ve antes de sentirse.** Cada número del HUD (longitud, peligro,
   monedas) existe para que el jugador decida sin adivinar.
2. **Un pixel art coherente.** Nada de degradados suaves: bloques, bordes duros y
   dithering.
3. **El campamento siempre responde.** Perder una partida nunca es tiempo perdido:
   las monedas y las reliquias se quedan.

## Notas dentro del código

Cada archivo importante del juego empieza con un bloque `NOTA DE CONTEXTO` que
explica qué hace y qué no debe tocarse. Busca esa frase en el proyecto para
encontrar todas las explicaciones.
