# Sistema de diseño «Hilván» · I.P.T.CH Promoción 2027

> Vigente desde el 18-12-2026. El código manda: `src/styles/tokens.css` es la única fuente de tokens.

## Idea

Una prenda se arma primero con **hilván**, una puntada provisional, y después se cose con **pespunte** definitivo. La web usa esa misma gramática para separar lo cierto de lo provisional:

- **Línea continua** = hecho confirmado.
- **Línea discontinua (hilván)** = propuesta, referencia o pendiente.

Los dibujos técnicos de las prendas marcan con línea discontinua las zonas no decididas (parches, bordados), y las etiquetas de estado imitan etiquetas tejidas.

Dirección: herencia colegial, editorial y streetwear juvenil. Nada de plantillas de tienda, tarjetas repetidas, degradados decorativos ni glassmorphism.

### Evolución visual (18-12-2026, segunda fase)

La referencia del usuario (hero verde bosque con fotografía, titular serif con segunda línea en itálica dorada, tarjetas fotográficas sobre banda crema) se **interpretó, no se copió**. Se conserva la gramática del hilván y cambia la voz:

| Se mantiene | Evoluciona | Se sustituye |
|---|---|---|
| Paleta melton/crema/hilo, temas de sección, etiquetas de estado, dibujos técnicos SVG, franja `.rib`, muestras dentadas | Big Shoulders pasa a etiquetas, navegación, botones, números y h3 | Titulares en Big Shoulders → **Source Serif 4 display** (opsz 60, peso 380) con segunda línea `<em>` en itálica dorada |
| Easing y duraciones | Cabeceras con foto (`split`, `cover`) además de la tipográfica | Hero de dibujos animados → hero fotográfico con las tres prendas escalonadas |
| | Eyebrow con filete dorado; botones píldora solo en el hero | Lector con Motion → transición CSS (Motion fuera de Inicio) |

Fotografía protagonista: registro central en `src/data/editorialImages.ts`. Cambiar una foto es cambiar una entrada; ninguna página contiene rutas de fotos de ambiente.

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
| `GarmentFlat` | `src/components/garments/GarmentFlat.tsx` | Dibujo técnico SVG original de Polo, Varsity y Hoodie, con marcadores numerados |
| `AnnotatedGarment` | `src/components/garments/AnnotatedGarment.tsx` | Dibujo y lista de notas sincronizados (hover, foco, clic) |
| `StatusTag` / `StatusLegend` | `src/components/ui/StatusTag.tsx` | Estados: confirmado, propuesta, referencia, pendiente, proveedor, no aprobado |
| `PageHead` | `src/components/ui/PageHead.tsx` | Cabecera de las páginas interiores: `type`, `split` (foto a la derecha) o `cover` (foto a sangre) |
| `EditorialPhoto` | `src/components/ui/EditorialPhoto.tsx` | Foto del registro con `srcset`, tamaño reservado, foco y crédito |
| `PhotoInterlude` | `src/components/ui/PhotoInterlude.tsx` | Banda fotográfica a sangre con título (Inicio: La Chorrera) |
| `.doors` | `pages/home.css` | Tres tarjetas fotográficas que se solapan con el hero (Materiales, Parches, Comunidad) |
| `.rib` | `components.css` | Franja tricolor del puño como separador estructural |
| `.swatch` | `components.css` | Muestra de tela con borde dentado (corte de tijera zigzag) |

## Movimiento

- **Entrada del hero de Inicio (un solo momento orquestado, CSS):**
  - el fondo se asienta (`settle`, 1,8 s);
  - las líneas del titular suben dentro de su máscara;
  - las tres prendas se descubren con `clip-path` escalonado (240/420/560 ms).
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
  - Motion solo donde hay estado (Parches, Archivo, Comunidad), no en Inicio.
- **`prefers-reduced-motion: reduce`:** sin desplazamientos, parallax ni revelados; solo fundidos breves. Lo comprueba Playwright.

## Datos de contenido

- `src/data/garmentNotes.ts`: notas de cada prenda.
- `stages.ts`: etapas del proceso.
- `decisions.ts`: hechos, propuestas y pendientes.
- `siteMap.ts`: navegación.
- `archive.ts`: archivo visual, generado por `scripts/extraer-archivo-galeria.mjs` a partir del texto del antiguo `galerias.html`, sin abrir imágenes.
