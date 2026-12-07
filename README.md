# IPTCH · Promoción 2027

Experiencia web editorial para la colección conceptual del Instituto Profesional y Técnico de La Chorrera. El catálogo presenta Polo, Varsity y Hoodie, materiales, identidad, parches, proceso y herramientas de revisión.

## Stack actual

- React 19 + TypeScript + Vite 6.
- Tailwind CSS 4.
- Motion for React para transiciones y microinteracciones.
- GSAP + ScrollTrigger para secuencias de scroll.
- Zustand para la configuración local de Varsity.
- Embla Carousel para carruseles.
- Radix UI para controles y diálogos accesibles.
- Lucide React para iconografía.
- Vitest + React Testing Library + Playwright.

## Desarrollo y verificación

```bash
npm install
npm run dev
npm test
npm run build
npm run preview
npm run test:e2e
```

Vite utiliza la base `/I.P.T.CH/`, igual que GitHub Pages. En desarrollo, abre la URL que informa Vite bajo esa base. El workflow de Actions ejecuta tests, build, pruebas de navegador y despliegue.

## Arquitectura de páginas

| Página | Archivo de entrada | Propósito |
|---|---|---|
| Inicio | `index.html` | Hero editorial, aviso conceptual y resumen de tres prendas |
| Colección | `coleccion.html` | Catálogo completo de Polo, Varsity y Hoodie |
| Polo | `polo.html` | Ficha independiente del Polo |
| Varsity | `varsity.html` | Ficha independiente de Varsity |
| Hoodie | `hoodie.html` | Ficha independiente del Hoodie |
| Materiales | `materiales.html` | Material Lab con nueve referencias |
| Galería | `galerias.html` | Archivo histórico de renders, lookbook y referencias |
| Parches | `parches.html` | Diez conceptos personales y programas académicos |
| Configurador | `configurador.html` | Vista fotográfica de referencia y previsualización técnica 2D |
| Proceso | `proceso.html` | Etapas de desarrollo y controles de calidad |
| Identidad | `identidad.html` | Identidad de generación, institucional, académica y personal |
| Mi Kit y herramientas | `herramientas.html` | Configuración local, estado, presupuesto existente y calidad |
| Fabricante | `fabricante.html` | Declaraciones públicas de Selmond y verificación pendiente |
| Transparencia | `transparencia.html` | Límites entre concepto, referencia, muestra y aprobación |

Las páginas usan React y comparten el encabezado. Los módulos de sección se cargan con `React.lazy`/ `Suspense`. `galerias.html` conserva su implementación histórica y su URL directa.

## Datos centralizados

- `src/data/products.ts`: especificaciones de los tres productos, `sourceId` y helper `assetUrl()`.
- `src/data/materials.ts`: nueve referencias textiles, productos relacionados, estado y `sourceIds`.
- `src/data/academicPrograms.ts`: nombres de programas, sourceId y estado de verificación; peritos históricos se conservan separados y ocultos.
- `src/data/sources.ts`: fuentes académicas, históricas y comerciales, fecha de consulta y límites de lo que cada fuente demuestra.
- `src/data/patches.ts`: diez motivos personales provisionales y opciones académicas relacionadas por `programId`.
- `src/data/garment-placement.ts`: tres slots y coordenadas provisionales usadas por el SVG técnico 2D.
- `src/stores/personalization-store.ts`: selección de parche, vista y nombre de ejemplo.

El nombre usado para la vista previa no se persiste en localStorage. La configuración se presenta como simulación local, no como pedido.

## Límites de veracidad

- Las fotografías de modelos y renders son referencias conceptuales, no pruebas de prendas fabricadas.
- Las nueve imágenes de Material Lab son referencias visuales, no muestras físicas aprobadas.
- La especificación del Polo requiere poliéster 100% para la sublimación; el tipo de punto y el gramaje siguen pendientes de ficha y muestra.
- El Melton y el PU de las mangas Varsity requieren confirmación física. La referencia comercial de 24 oz no se convierte a g/m² sin confirmar su base de medición.
- Los cinco programas académicos visibles aparecen en fuentes públicas recientes, pero la oferta 2027 debe confirmarse con el IPTCH.
- Selmond es un candidato evaluado. Sus cifras y condiciones se atribuyen a su propia web; no son auditorías independientes ni certificaciones verificadas.
- No existe visor 3D de prendas ni aprobación de producción masiva.

## Preservación

La herramienta de presupuesto existente se conserva dentro de Herramientas. Esta implementación no crea una segunda calculadora, checkout, formulario de pedido ni flujo de pago.


## Organización del repositorio
Consulta [docs/README.md](docs/README.md) para el mapa de carpetas. La especificación maestra, la gestión del proyecto y los informes técnicos están agrupados dentro de `docs/`.
