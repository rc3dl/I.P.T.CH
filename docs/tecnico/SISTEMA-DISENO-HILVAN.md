> **Histórico.** Lo sustituye [«Jornada»](SISTEMA-DISENO-JORNADA.md) desde el 27-12-2026.

# Sistema de diseño «Hilván» · I.P.T.CH Promoción 2027

> Vigente desde el 18-12-2026. El código manda: `src/styles/tokens.css` es la única fuente de tokens.

## Idea

Una prenda se arma primero con **hilván**, una puntada provisional, y después se cose con **pespunte** definitivo. La web usa esa misma gramática para separar lo cierto de lo provisional:

- **Línea continua** = hecho confirmado.
- **Línea discontinua (hilván)** = propuesta, referencia o pendiente.

Las etiquetas de estado imitan etiquetas tejidas, y los parches sin arte se muestran como teselas con contorno discontinuo («Arte por entregar»).

Dirección: herencia colegial, editorial y streetwear juvenil. Nada de plantillas de tienda, tarjetas repetidas, degradados decorativos ni glassmorphism.

### Evolución visual (18-12-2026, segunda fase)

La referencia del usuario (hero verde bosque con fotografía, titular serif con segunda línea en itálica dorada, tarjetas fotográficas sobre banda crema) se **interpretó, no se copió**. Se conserva la gramática del hilván y cambia la voz:

| Se mantiene | Evoluciona | Se sustituye |
|---|---|---|
| Paleta melton/crema/hilo, temas de sección, etiquetas de estado, dibujos técnicos SVG, franja `.rib`, muestras dentadas | Big Shoulders pasa a etiquetas, navegación, botones, números y h3 | Titulares en Big Shoulders → **Source Serif 4 display** (opsz 60, peso 380) con segunda línea `<em>` en itálica dorada |
| Easing y duraciones | Cabeceras con foto (`split`, `cover`) además de la tipográfica | Hero de dibujos animados → hero fotográfico con las tres prendas escalonadas |
| | Eyebrow con filete dorado; botones píldora solo en el hero | Lector con Motion → transición CSS (Motion fuera de Inicio) |

Fotografía protagonista: registro central en `src/data/editorialImages.ts`. Cambiar una foto es cambiar una entrada; ninguna página contiene rutas de fotos de ambiente.

### Evolución académico-institucional (19-12-2026, fase 3)

- **Fotografía de la propuesta como protagonista:** fotos con modelos generados digitalmente (aportadas por el equipo) en el hero de Inicio, la colección, las cabeceras de producto y Colección, y un lookbook por prenda. Se usan sin retoques y siempre con el pie «modelos y prendas generados digitalmente».
- **Sin ilustración vectorial de contenido real:** se eliminaron `GarmentFlat` (dibujos SVG de prendas) y `PatchArtwork` (parches dibujados). Las notas de cada prenda se señalan con puntos sobre el render del proyecto, y los parches sin arte son teselas tipográficas.
- **Ornamento en CSS** (`src/styles/ornament.css`):
  - laurel (`<Laurel>`): hojas puntiagudas en pares sobre un tallo fino, colocadas con `cos()`/`sin()`;
  - floritura (`<Flourish>`): dos arcos finos que suben hacia un laurel pequeño, solo en aperturas de sección;
  - arco: foto con cabecera de medio punto y filete dorado separado (`outline-offset`).

  El dorado es plano, sin degradados metálicos, y se oscurece a `thread-500` sobre crema.
- **Móvil primero:**
  - barra inferior de pestañas (Inicio, Colección, Parches, Comunidad e Índice) con zona segura;
  - el índice se abre como hoja inferior;
  - el hero vertical lleva el titular sobre la parte baja de la foto;
  - la colección es un carrusel con imán;
  - `viewport-fit=cover`, sin resaltado al tocar, `touch-action: manipulation` y campos de 16 px.
- **React Bits** (MIT + Commons Clause, copiados en `src/components/reactbits/` con su licencia y adaptados):
  - `BlurText`: titular del hero palabra a palabra; texto fijo con movimiento reducido;
  - `TiltedCard`: inclinación sutil de las tres prendas, sin giroscopio;
  - `Stack`: lookbook deslizable con el dedo, el ratón o el teclado.

  No se usó ningún componente con GSAP, three u ogl.
- **Proceso eliminado:** página, ruta, navegación, datos (`stages.ts`) y estilos.

## Tokens (`src/styles/tokens.css`)

| Grupo | Valores |
|---|---|
| Melton (cuerpo de la Varsity) | `melton-950 #081b12` … `melton-600 #2b5f47` |
| Mangas de PU crema | `sleeve-50 #f7f2e6` … `sleeve-300 #cdbb93` |
| Hilo dorado | `thread-300 #dcbd70`, `thread-500 #b98e3b`, `thread-700 #7f5d1d` |
| Tinta y tiza | `ink #11221a`, `chalk #f4efe1`, `jersey #171918` (mangas negras del Polo) |
| Tipos | Source Serif 4 (titulares display con itálica dorada `--accent-em`, y texto) y Big Shoulders Display (etiquetas, navegación, botones, números) |
| Acentos | `melton-975 #050f0a` (escrims), `oxblood #8a2e22` (estado «no aprobado» sobre crema; `#e3a08f` sobre verde) |
| Escala | `--step--1` a `--step-5`, espaciado `--space-1` a `--space-10`, `--page-max 1320px` |
| Movimiento | `--ease-out cubic-bezier(0.23,1,0.32,1)`, `--ease-in-out`, `--ease-drawer`; 140 / 240 / 520 ms |

Temas de sección: `.theme-melton`, `.theme-melton-deep`, `.theme-sleeve`, `.theme-sleeve-deep` y `.theme-jersey`. Cada uno define `--fg-soft`, `--accent` y `--line`.

## Componentes

| Componente | Archivo | Uso |
|---|---|---|
| `AnnotatedGarment` | `src/components/garments/AnnotatedGarment.tsx` | Render frontal con puntos numerados (porcentajes en `garmentNotes.ts`) y lista de notas sincronizados (hover, foco, clic) |
| `Laurel` / `Flourish` | `src/components/ui/Laurel.tsx` + `ornament.css` | Laurel y separador en CSS puro |
| `Lookbook` | `src/components/ui/Lookbook.tsx` | Fotos con modelos en pila (`Stack` de React Bits) |
| `BlurText`, `TiltedCard`, `Stack` | `src/components/reactbits/` | Componentes de React Bits adaptados; ver `LICENSE.md` de la carpeta |
| `.tabbar` | `SiteHeader.tsx` + `ornament.css` | Navegación inferior en móvil (≤ 860 px) |
| `.patch-tile` | `ornament.css` | Marcador provisional de parche sin arte |
| `StatusTag` / `StatusLegend` | `src/components/ui/StatusTag.tsx` | Estados: confirmado, propuesta, referencia, pendiente, proveedor, no aprobado |
| `PageHead` | `src/components/ui/PageHead.tsx` | Cabecera de las páginas interiores: `type`, `split` (foto a la derecha) o `cover` (foto a sangre) |
| `EditorialPhoto` | `src/components/ui/EditorialPhoto.tsx` | Foto del registro con `srcset`, tamaño reservado, foco y crédito |
| `PhotoInterlude` | `src/components/ui/PhotoInterlude.tsx` | Banda fotográfica a sangre con título (Inicio: La Chorrera) |
| `.doors` | `pages/home.css` | Tres tarjetas fotográficas (Materiales, Parches, Comunidad) |
| `.rib` | `components.css` | Franja tricolor del puño como separador estructural |
| `.swatch` | `components.css` | Muestra de tela con borde dentado (corte de tijera zigzag) |

## Movimiento

- **Entrada del hero de Inicio (un solo momento orquestado):**
  - el arco se abre de abajo arriba (`unveil`) mientras la foto se asienta (`settle`);
  - el filete dorado se separa de la foto (`outline-in`);
  - el titular aparece palabra a palabra con `BlurText`;
  - las hojas del laurel crecen en secuencia.
- **Fase 3 (scroll):**
  - las prendas y la lista de bachilleres suben al entrar en pantalla;
  - las hojas de las florituras crecen y sus arcos se trazan;
  - el arco del hero baja con un parallax discreto, solo en escritorio.
- **Efectos de scroll (dos, con `animation-timeline: view()` como mejora progresiva):**
  1. parallax suave del fondo del hero (`drift`, hasta 18 %) y de la banda `.interlude` (±8 %);
  2. revelado de fotos `.reveal`: máscara `inset(18% 0 0 0)` → 0 y escala 1.12 → 1, también en las láminas de diseño.

  Sin soporte (Firefox antiguo) todo aparece quieto. No hay scroll-jacking, secciones fijadas ni animación continua.
- **Lo demás responde a acciones:**
  - zoom de foto 1.04 y flecha en tarjetas;
  - subrayado de navegación que crece desde la izquierda;
  - transición del lector (opacidad, 8 px y desenfoque de 2 px, 260 ms);
  - filtro de Parches;
  - diálogos con ease de cajón;
  - pulsación `scale(0.97)`.
- **Hover:** solo en `@media (hover: hover) and (pointer: fine)`.
- **Reglas técnicas:**
  - solo `transform`/`opacity`/`clip-path`;
  - propiedades individuales `translate`/`scale`;
  - `animation-fill-mode: backwards` en entradas (nunca `both` en elementos interactivos);
  - Motion solo donde hay estado (Parches, Archivo, Comunidad) y en los componentes de React Bits; todas las páginas, Inicio incluida, se cargan bajo demanda.
- **`prefers-reduced-motion: reduce`:** sin desplazamientos, parallax ni revelados; solo fundidos breves. Lo comprueba Playwright.

## Datos de contenido

- `src/data/garmentNotes.ts`: notas de cada prenda.
- `decisions.ts`: hechos, propuestas y pendientes.
- `siteMap.ts`: navegación.
- `archive.ts`: archivo visual, generado por `scripts/extraer-archivo-galeria.mjs` a partir del texto del antiguo `galerias.html`, sin abrir imágenes.
