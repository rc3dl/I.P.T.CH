# Estilo pixel art

`src/index.css` es la **única fuente de verdad** del look. `tailwind.config.js`
solo mapea tokens a clases. Ningún componente escribe colores a mano
(excepciones históricas: bordes concretos de paneles, ya centralizados en CSS).

## Principios

1. **Cero esquinas redondeadas.** `--radius: 0`. Todo borde es recto.
2. **Paneles de tres capas**: borde exterior oscuro, borde interior claro y
   remaches dorados (`.panel`, `.panel-gold`, `.studs`).
3. **Pocos colores y muy contrastados**: índigo profundo, pergamino, oro,
   esmeralda, carmesí, violeta.
4. **Animaciones cortas y por pasos** (`steps()`), como sprites de 16 bits.
5. **Tipografía**: *Press Start 2P* para títulos y HUD; *Pixelify Sans* para
   texto corrido.

## Componentes base (`components/game/PixelUI.jsx`)

| Componente | Uso |
| --- | --- |
| `Panel` | Contenedor de RPG (`gold`, `flat`, `studs`) |
| `PixelButton` | Botón con relieve (`primary`, `ghost`, `danger`) |
| `Chip` | Etiqueta compacta de datos |
| `Bar` | Barra de progreso |
| `IconFrame` | Marco de icono |
| `PixelSprite` | Dibuja arte a partir de un mapa de caracteres |
| `Emblem` | Emblema de la serpiente |

## Clases clave del CSS

- Estructura: `.panel`, `.panel-flat`, `.panel-gold`, `.card-face`, `.card-rare`,
  `.card-epic`, `.card-curse`.
- HUD: `.hud-strip`, `.hud-cell`, `.hud-key`, `.hud-val`, `.meter`.
- Cartas y fichas: `.icon-plate`, `.pip`, `.chip`, `.label-pixel`, `.title-pixel`.
- Controles: `.pbtn`, `.seg`, `.keycap`, `.setting-row`.
- Texturas: `.pixel-grid`, `.dither`, `.scanlines`.
- Utilidades: `.anim-in`, `.animate-pop`, `.animate-float`, `.text-gold`.

## Regla del texto legible

- Títulos y HUD: mayúsculas, tracking amplio, tamaños pequeños con `rem`
  (0.38–0.76). Un `0.4rem` en Press Start 2P se lee; en una fuente normal no.
- Texto de lectura: Pixelify Sans 0.78–0.95rem, `leading-snug`/`relaxed`.

## Movimiento reducido

`data-motion="reduced"` en el contenedor del juego apaga animaciones y
transiciones con `!important`. Coexiste con `prefers-reduced-motion` del sistema.

## Cómo añadir una variante visual

1. Añade la clase en `index.css` dentro de `@layer components`.
2. Consume la clase desde el componente.
3. Nada de `bg-[#...]` nuevos en JSX salvo casos puntuales ya existentes.
