# 04 · Estilo pixel art

## Paleta

| Uso | Color |
| --- | --- |
| Fondo profundo | `#07050f` |
| Panel | `#191433` / `#221b40` |
| Borde de panel | `#3d3468` |
| Tinta (texto) | `#f6e7c1` |
| Oro (acción, moneda) | `#ffc857` |
| Esmeralda (vida, éxito) | `#4ad66d` |
| Carmesí (peligro) | `#e4572e` |
| Violeta (épico) | `#9a6bff` |
| Cian (habilidades) | `#5ad1e6` |

Cada bioma redefine los colores de su tablero en `BIOMES[...].palette`.

## Tipografías

- **Press Start 2P** → títulos, botones, números del HUD. Siempre en mayúsculas y
  con `letter-spacing` amplio.
- **Pixelify Sans** → párrafos y descripciones (legible a tamaño pequeño).

## Reglas de interfaz

1. Sin esquinas redondeadas (`--radius: 0`).
2. Los paneles tienen **tres** bordes: exterior oscuro, interior claro y remaches
   dorados. Nunca un borde de 1 px suelto.
3. Los botones se hunden 3 px al pulsarlos (`translate-y`).
4. Los estados usan color + forma, no solo color (barra + texto).
5. Nada de sombras difusas grandes: sombras duras y desplazadas.

## Sprites

El arte vive como texto en `src/game/renderer.js`:

```js
head: [
  "........",
  "..SSSSS.",
  ".SssssSS",
  ...
]
```

Cada carácter es un píxel; el mapa `SPRITE_PALETTES` decide su color. Cada sprite
se convierte una sola vez en una imagen pequeña (caché) y luego se dibuja con
`drawImage`, así el tablero va a 60 fps sin sudar.

## Animación

- Los sprites respiran (`sin(time)`) 1–2 px.
- Los avisos aparecen con `steps()` para que se sienta "de 8 bits".
- Las partículas son cuadrados de 2–3 px con gravedad.
- Al morir: sacudida del canvas y marca roja en la casilla del golpe.

Ver también: [[02-Motor]] · [[05-Roadmap]].
