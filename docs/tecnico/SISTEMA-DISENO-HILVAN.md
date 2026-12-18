# Sistema de diseño «Hilván» · I.P.T.CH Promoción 2027

> Vigente desde el 18-12-2026. El código manda: `src/styles/tokens.css` es la única fuente de tokens.

## Idea

Una prenda se arma primero con **hilván**, una puntada provisional, y después se cose con **pespunte** definitivo. La web usa esa misma gramática para separar lo cierto de lo provisional:

- **Línea continua** = hecho confirmado.
- **Línea discontinua (hilván)** = propuesta, referencia o pendiente.

Los dibujos técnicos de las prendas marcan con línea discontinua las zonas no decididas (parches, bordados), y las etiquetas de estado imitan etiquetas tejidas.

Dirección: herencia colegial, editorial y streetwear juvenil. Nada de plantillas de tienda, tarjetas repetidas, degradados decorativos ni glassmorphism.

## Tokens (`src/styles/tokens.css`)

| Grupo | Valores |
|---|---|
| Melton (cuerpo de la Varsity) | `melton-950 #081b12` … `melton-600 #2b5f47` |
| Mangas de PU crema | `sleeve-50 #f7f2e6` … `sleeve-300 #cdbb93` |
| Hilo dorado | `thread-300 #dcbd70`, `thread-500 #b98e3b`, `thread-700 #7f5d1d` |
| Tinta y tiza | `ink #11221a`, `chalk #f4efe1`, `jersey #171918` (mangas negras del Polo) |
| Tipos | Big Shoulders Display (titulares, atlético) y Source Serif 4 (texto) |
| Escala | `--step--1` a `--step-5`, espaciado `--space-1` a `--space-10`, `--page-max 1320px` |
| Movimiento | `--ease-out cubic-bezier(0.23,1,0.32,1)`, `--ease-in-out`, `--ease-drawer`; 140 / 240 / 520 ms |

Temas de sección: `.theme-melton`, `.theme-melton-deep`, `.theme-sleeve`, `.theme-sleeve-deep` y `.theme-jersey`. Cada uno define `--fg-soft`, `--accent` y `--line`.

## Componentes

| Componente | Archivo | Uso |
|---|---|---|
| `GarmentFlat` | `src/components/garments/GarmentFlat.tsx` | Dibujo técnico SVG original de Polo, Varsity y Hoodie, con marcadores numerados |
| `AnnotatedGarment` | `src/components/garments/AnnotatedGarment.tsx` | Dibujo y lista de notas sincronizados (hover, foco, clic) |
| `StatusTag` / `StatusLegend` | `src/components/ui/StatusTag.tsx` | Estados: confirmado, propuesta, referencia, pendiente, proveedor, no aprobado |
| `PageHead` | `src/components/ui/PageHead.tsx` | Cabecera tipográfica de las páginas interiores |
| `.rib` | `components.css` | Franja tricolor del puño como separador estructural |
| `.swatch` | `components.css` | Muestra de tela con borde dentado (corte de tijera zigzag) |

## Movimiento

- **Un solo momento orquestado:** el dibujo de las tres prendas en el hero de Inicio (`stroke-dashoffset`).
- **Lo demás responde a acciones:**
  - cambio de pestaña en el lector (Motion, con desenfoque de 2 px);
  - reordenación del filtro de Parches;
  - apertura de diálogos (ease del cajón iOS) y pulsación con `scale(0.97)`.
- **Hover:** solo en `@media (hover: hover) and (pointer: fine)`.
- **`prefers-reduced-motion: reduce`:** sin desplazamientos; solo fundidos breves.

## Datos de contenido

- `src/data/garmentNotes.ts`: notas de cada prenda.
- `stages.ts`: etapas del proceso.
- `decisions.ts`: hechos, propuestas y pendientes.
- `siteMap.ts`: navegación.
- `archive.ts`: archivo visual, generado por `scripts/extraer-archivo-galeria.mjs` a partir del texto del antiguo `galerias.html`, sin abrir imágenes.
