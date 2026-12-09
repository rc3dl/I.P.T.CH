# CONTEXTO TÉCNICO HEREDADO — IPTCH PROMOCIÓN 2027

> **Documento técnico heredado.** La directriz activa para Claude está en el [README raíz](../../README.md). Consulta también el [índice](../README.md), la [especificación maestra](../especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027%20%281%29.md), los [pendientes](PENDIENTES.md) y el [historial](CAMBIOS.md). Las restricciones visuales antiguas no limitan la libertad creativa actual; contrasta los detalles técnicos con el código real.

> Manual operativo y técnico para cualquier ChatGPT o agente que continúe este repositorio. Léelo antes de analizar, diseñar, programar, corregir o documentar cambios. Este archivo describe el proyecto real y sus criterios de trabajo; no sustituye la especificación maestra ni el código.

## 1. Identidad y objetivo del proyecto

- **Repositorio:** [rc3dl/I.P.T.CH](https://github.com/rc3dl/I.P.T.CH)
- **Rama de trabajo habitual:** `main`.
- **Sitio publicado:** [https://rc3dl.github.io/I.P.T.CH/](https://rc3dl.github.io/I.P.T.CH/)
- **Proyecto:** experiencia web editorial para la Promoción 2027 del Instituto Profesional y Técnico de La Chorrera (IPTCH).
- **Objetivo:** presentar una colección conceptual de prendas, su identidad, materiales, referencias visuales y herramientas locales de personalización. No es una tienda ni un sistema de pedidos.

La web debe sentirse como una campaña premium de moda universitaria: heritage collegiate, streetwear juvenil, fotografía de producto, narrativa visual y detalles técnicos. La calidad visual debe convivir con información clara, navegación rápida, accesibilidad y honestidad sobre lo que está confirmado y lo que todavía es conceptual.

## 2. Documentos que debes leer y mantener coordinados

Antes de comenzar una tarea, revisa las versiones actuales en `main` de:

1. `CHATGPT_INSTRUCTIONS.md` — este manual: reglas de trabajo, arquitectura, tecnologías y criterios permanentes.
2. `README.md` — estructura real, comandos, páginas y datos centralizados.
3. `docs/especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027 (1).md` — fuente principal de requisitos de producto, dirección visual, animaciones, materiales, configurador, fuentes y límites.
4. `docs/gestion/PENDIENTES.md` — decisiones o entregables que aún esperan confirmación o trabajo.
5. `docs/gestion/CAMBIOS.md` — historial de implementaciones y verificaciones registradas.

Si estos documentos se contradicen, inspecciona el código y el historial reciente de GitHub. No des por vigente una instrucción antigua si el código y una decisión posterior la sustituyeron. La especificación maestra define el alcance; este manual ayuda a ejecutar de forma consistente; el código confirma lo que realmente está implementado.

**Mantenimiento de documentación:** cuando un punto de trabajo quede realmente completado y comprobado, actualiza su estado y retíralo de la lista activa de `docs/gestion/PENDIENTES.md` si ya no requiere acción. Conserva el registro de lo realizado en `docs/gestion/CAMBIOS.md`. No borres pendientes que dependan de una aprobación, muestra, documento o respuesta externa todavía no recibida. No elimines requisitos permanentes de este manual solo porque una tarea puntual ya se haya completado.

## 3. Stack y herramientas existentes

No introduzcas una arquitectura paralela. El proyecto ya utiliza:

- React 19 y TypeScript 5.8.
- Vite 6 como herramienta de desarrollo y build.
- Tailwind CSS 4 mediante el plugin de Vite; estilos globales y específicos en `src/styles/index.css`.
- Motion for React (`motion/react`) para transiciones de interfaz, estados y microinteracciones.
- GSAP 3 + ScrollTrigger y `@gsap/react` para secuencias editoriales y animaciones ligadas al scroll.
- Embla Carousel para carruseles.
- Zustand 5 para el estado local del configurador.
- Radix UI para componentes accesibles como Dialog, Select y Tabs.
- Lucide React para iconografía.
- Vitest + Testing Library para pruebas unitarias/componentes.
- Playwright para pruebas end-to-end.

Consulta `package.json` antes de añadir dependencias. Prioriza lo que ya está instalado. Una dependencia nueva requiere una necesidad real que no cubran las herramientas existentes y debe justificarse en `docs/gestion/CAMBIOS.md`.

## 4. Arquitectura actual

### 4.1 Aplicación multipágina

El proyecto usa varias entradas HTML reales y páginas independientes, no un router SPA. Vite las declara en `vite.config.ts`; `src/app/RouteApp.tsx` decide qué vista renderizar según el nombre del archivo; `src/app/PageFrame.tsx` comparte cabecera, breadcrumb, contenido y footer.

Páginas y entradas actuales:

| Página | Archivo público |
|---|---|
| Inicio | `index.html` |
| Colección | `coleccion.html` |
| Polo | `polo.html` |
| Varsity | `varsity.html` |
| Hoodie | `hoodie.html` |
| Material Lab | `materiales.html` |
| Galería | `galerias.html` |
| Parches | `parches.html` |
| Configurador | `configurador.html` |
| Proceso | `proceso.html` |
| Identidad | `identidad.html` |
| Mi Kit y herramientas | `herramientas.html` |
| Fabricante | `fabricante.html` |
| Transparencia | `transparencia.html` |

Los módulos pesados de las páginas se importan con `React.lazy` y `Suspense` desde `RouteApp.tsx`. La galería histórica conserva su HTML/implementación y URL directa. Mantén los enlaces y la carga directa de todas las páginas.

### 4.2 Archivos y responsabilidades principales

- `src/main.tsx`: punto de entrada React y carga del CSS global.
- `src/app/RouteApp.tsx`: resolución de página y composición de secciones.
- `src/app/PageFrame.tsx`: estructura compartida, navegación secundaria, breadcrumb y footer.
- `src/components/layout/SiteHeader.tsx`: cabecera, navegación principal y menú móvil Radix.
- `src/components/layout/HeroSection.tsx`: hero editorial, carrusel Embla y secuencias GSAP/Motion.
- `src/components/layout/ProductSection.tsx` y `src/app/pages/ProductPage.tsx`: catálogo y fichas de producto.
- `src/components/layout/MaterialLab.tsx`: exploración de referencias textiles.
- `src/features/personalization/VarsityConfigurator.tsx`: configurador y previsualización conceptual 2D.
- `src/features/personalization/PatchGalleries.tsx`: galería de parches personales y académicos.
- `src/components/layout/PatchArtwork.tsx`: ilustraciones SVG conceptuales de parches.
- `src/features/tools/ToolsSection.tsx`: herramientas locales existentes, incluida la herramienta de presupuesto.
- `src/features/identity/IdentityOverview.tsx`: presentación de identidad.
- `src/data/products.ts`: especificaciones y recursos de Polo, Varsity y Hoodie.
- `src/data/materials.ts`: nueve referencias textiles.
- `src/data/academicPrograms.ts`: programas académicos y estados de verificación.
- `src/data/patches.ts`: diez motivos personales y asociación de opciones académicas por IDs.
- `src/data/garment-placement.ts`: slots/coordenadas conceptuales de insignias en Varsity.
- `src/data/sources.ts`: fuentes, fechas, alcance y limitaciones.
- `src/data/projectStatus.ts`: registro de estado, responsable y evidencia pendiente.
- `src/stores/personalization-store.ts`: estado persistente del configurador.
- `src/styles/index.css`: tokens visuales, estilos globales, componentes y responsive.
- `vite.config.ts`: base de GitHub Pages, entradas HTML y copia de recursos originales.
- `tests/`, archivos `*.test.ts(x)`, `vitest.config.ts` y `playwright.config.ts`: pruebas.

No supongas que este inventario es exhaustivo: comprueba el árbol actual del repositorio antes de añadir, mover o reemplazar archivos.

## 5. Sistema visual establecido

### 5.1 Paleta y tipografía

Los tokens actuales se definen en `src/styles/index.css`. La identidad visual base utiliza:

- Verde bosque oscuro como color principal y fondo.
- Verde profundo secundario para paneles y superficies.
- Dorado antiguo y dorado claro como acentos.
- Crema/marfil para texto y detalles.
- Carbón/negro suave para contraste.
- Blanco cálido para lectura.

Tokens existentes destacados:

- `--color-forest: #07150f`
- `--color-forest-soft: #0c2418`
- `--color-forest-panel: #102b1d`
- `--color-gold: #c99a37`
- `--color-gold-light: #f1cf78`
- `--color-cream: #f2ead8`

Familias tipográficas declaradas:

- **Barlow Condensed:** display, titulares y escala editorial.
- **Manrope:** lectura, controles y texto de interfaz.
- **DM Mono:** metadatos, etiquetas, numeración y pequeños detalles técnicos.

Mantén una jerarquía tipográfica deliberada: titulares display grandes, copy corto y legible, metadatos mono discretos. Evita que todos los textos compitan por atención. El color digital no certifica el color físico del tejido.

### 5.2 Lenguaje de composición

- Diseño editorial asimétrico y con ritmo, no una sucesión uniforme de tarjetas genéricas.
- Fotografía de producto protagonista cuando aporte información; alterna escala, espacios negativos, detalles y bloques tipográficos.
- Bordes finos, líneas y separadores discretos; superficies verdes profundas y acentos dorados controlados.
- Mantén continuidad entre portada, catálogo, fichas, Material Lab, galerías y configurador.
- Los elementos decorativos deben apoyar la lectura, nunca ocultar contenido o controles.
- No uses sombras grandes, brillos excesivos, degradados llamativos o tarjetas enormes como sustituto de una composición bien resuelta.
- Evita texto largo en áreas visuales; reserva las especificaciones detalladas para las zonas de lectura correspondientes.

### 5.3 Referencias web obligatorias

Estudia las tres referencias de la especificación maestra y adapta sus principios al proyecto; no copies código, marca, imágenes, fuentes ni assets de terceros.

1. **Atelier Nord** — https://freedesignmd.com/landingpage/atelier-nord  
   Referencia de lenguaje editorial y Material Lab: tipografía display de gran escala, titulares que se revelan por letras, lookbook con zoom-parallax, retícula asimétrica, macrofotografía textil, lectura de trama/relieve/pliegues, swatches y cross-fade de material manteniendo continuidad de luz. Adapta masthead, composición editorial, zoom-parallax y cambios de muestra. No copies carrito, quick-add ni patrones de tienda.

2. **OUTFIT® by ++hellohello** — https://outfit.hellohello.is/  
   Referencia de composición de moda y ritmo visual: fotografía protagonista, galería que cuenta la historia antes que el texto, navegación compacta, jerarquía clara, copy mínimo y continuidad fluida entre imágenes/escenas. Conserva identidad y navegación propias del IPTCH; no sustituyas su barra ni copies la marca.

3. **Salsa Apparel** — https://www.salsaapparel.com/  
   Referencia funcional del configurador: flujo guiado, etapas comprensibles, progreso visible, controles separados de la imagen, vistas Front / Back y previsualización que responde a selecciones. Adapta únicamente opciones pertinentes para IPTCH. No copies giro 3D por arrastre, cotizaciones, roster de jugadores, pagos, tienda ni pedidos. El configurador de IPTCH es una simulación local 2D.

**Cómo se combinan:** Atelier Nord = lenguaje visual, macrotexturas, lookbook y transiciones de Material Lab; OUTFIT = composición editorial, fotografía protagonista y ritmo; Salsa Apparel = interacción guiada del configurador y vistas por cara.

## 6. Reglas de animación e interacción

- **GSAP + ScrollTrigger:** escenas de entrada, reveals tipográficos y secuencias vinculadas al scroll.
- **Motion:** transiciones de componentes, estados activos, cambios de vista y microinteracciones.
- **CSS:** hover, focus, transiciones pequeñas y estados visuales sencillos.
- No animes la misma propiedad del mismo elemento con GSAP y Motion a la vez.
- Usa cross-fade cuando cambiar una muestra o imagen de forma gradual ayude a comprender la continuidad.
- Los reveals y el zoom-parallax deben ser intencionales, no efectos repetidos en cada bloque.
- Las vistas Front / Back / Sleeve Details deben cambiar con una transición breve y conservar las selecciones del usuario.
- Los controles deben responder inmediatamente; una animación nunca debe retrasar navegación o lectura.
- Implementa y respeta `prefers-reduced-motion`: desactiva scrub, parallax, marquee y desplazamientos no esenciales cuando se solicite movimiento reducido. Conserva el contenido y la funcionalidad.
- Los carruseles deben poder manejarse con controles accesibles, no depender exclusivamente de gestos.
- Evita autoplay agresivo, loops decorativos que distraigan y animaciones que causen saltos de layout.
- Prueba animaciones en móvil y desktop; verifica que no tapen textos, botones o navegación.

## 7. Diseño responsive, accesibilidad y rendimiento

### Responsive
- La web debe funcionar desde 320 px de ancho hasta pantallas grandes.
- Revisa móvil real/simulador: navegación, grids, imágenes, tablas, controles, modales y textos largos.
- No reduzcas todo el desktop a una columna sin revisar jerarquía y orden.
- Evita scroll horizontal accidental y controles demasiado pequeños.
- Respeta áreas táctiles, safe spacing y legibilidad.

### Accesibilidad
- Usa HTML semántico, encabezados jerárquicos, labels asociados y nombres accesibles.
- Mantén el enlace para saltar al contenido y los estados `aria-current` de navegación.
- Los botones deben ser botones; los enlaces deben navegar.
- Controles de icono deben tener `aria-label` claro.
- Los diálogos deben conservar comportamiento accesible de Radix.
- Asegura foco visible, contraste suficiente y navegación por teclado.
- Añade texto alternativo útil a imágenes informativas; imágenes decorativas deben ser ignorables por tecnologías de asistencia.

### Rendimiento
- Mantén lazy loading para páginas/componentes pesados y para imágenes fuera de pantalla.
- La imagen principal del hero puede tener prioridad de carga; no marques todas las imágenes como eager.
- No dupliques archivos de gran tamaño sin necesidad. Revisa dimensiones, formatos y peso de assets.
- No cargues galerías, configuradores ni librerías pesadas en Inicio si no se necesitan.
- Comprueba el tamaño de bundle y chunks cuando una modificación añada dependencias o código importante.
- Evita listeners y ScrollTriggers duplicados; limpia suscripciones y contextos en el desmontaje.

## 8. Especificaciones funcionales del proyecto

### 8.1 Colección de prendas

La colección está compuesta por tres prendas: **Polo, Varsity Jacket y Hoodie**. Sus especificaciones detalladas viven en `src/data/products.ts` y en la especificación maestra. Usa esos datos como fuente central y evita duplicar descripciones contradictorias en componentes.

Principios conocidos de las especificaciones:

- **Polo:** cuerpo de poliéster 100% apto para sublimación; interlock o piqué fino como opciones por validar; objetivo de 160–220 GSM. Jaguar sublimado, mangas negras, franja dorada, cuello rib verde/dorado y detalles institucionales bordados.
- **Varsity:** cuerpo Melton lana/nylon 80/20 como referencia principal (la referencia comercial 24 oz necesita base de medición y gramaje g/m² confirmados); mangas crema en PU mate tipo gamuza de 0.8 mm como referencia, con Melton crema como alternativa a muestrear; rib 2×2 tricolor; Chenille y Tackle Twill con funciones diferenciadas.
- **Hoodie:** consulta la ficha completa actual en `src/data/products.ts` y la especificación maestra antes de modificar composición, construcción, forro o aplicaciones. No inventes datos que no estén allí.

No conviertas objetivos de desarrollo en características confirmadas. Gramajes, composiciones alternativas, tonos, tallas, bordados, técnicas y acabados pueden depender de fichas y muestras físicas.

### 8.2 Material Lab

- Existen nueve referencias textiles centralizadas en `src/data/materials.ts`.
- Cada referencia debe conservar su nombre, código, aplicación, productos relacionados, recurso, estado y notas técnicas.
- Las imágenes son referencias visuales; no son muestras físicas aprobadas.
- No confundas técnicas/materiales: Chenille no es Tackle Twill; una imagen de twill no prueba que sea el PU especificado; una referencia visual no demuestra composición ni gramaje.
- Los cambios de swatch/material deben ser comprensibles y mantener continuidad visual.
- Antes de añadir una décima referencia o cambiar una de las nueve, revisa la especificación maestra y la fuente aportada.

### 8.3 Galería y recursos visuales

- La galería histórica se mantiene en `galerias.html`.
- Debe quedar claro que renders, mockups, bocetos y fotografías de modelos son recursos conceptuales o referencias según corresponda.
- No presentes renders como prendas fabricadas ni fotos conceptuales como muestras aprobadas.
- Conserva los metadatos/estados de los recursos cuando estén disponibles.
- Comprueba rutas locales de imágenes después de mover o renombrar assets.

### 8.4 Parches e identidad académica

- Hay diez motivos personales conceptuales y una lista de programas académicos centralizada.
- Los bachilleratos deben estar asociados mediante `programId` estable, nunca por posiciones frágiles en arrays.
- Mantén separados bachilleratos y peritos históricos.
- La oferta académica mencionada por fuentes públicas no equivale a confirmación de la oferta completa de Promoción 2027.
- El nombre oficial exacto de Informática / Tecnología e Informática requiere validación institucional.
- Los diseños sin aprobación deben etiquetarse como conceptuales o pendientes; no inventes insignias oficiales.
- No cambies el estado a aprobado sin evidencia real.
- El sistema debe distinguir la insignia institucional, el parche académico y el parche personal.

### 8.5 Configurador Varsity

- La experiencia actual es una simulación local 2D, no un configurador 3D ni un sistema de pedidos.
- El estado se gestiona con Zustand en `src/stores/personalization-store.ts`.
- Tipos de vista actuales: `front`, `back`, `detail`; modos de previsualización: `technical`, `reference`.
- Las selecciones académica y personal se identifican con IDs estables.
- La distribución de slots se centraliza en `src/data/garment-placement.ts`.
- La vista técnica SVG muestra una distribución conceptual; no es un patrón industrial ni una aprobación de fabricación.
- Las fotografías existentes de Varsity contienen arte incorporado. No las uses como fondos limpios para superponer nuevos parches si ya incluyen textos o insignias.
- El pendiente de desarrollo visual importante es disponer de bases fotográficas conceptuales coherentes y limpias de la misma chaqueta para FRONT, BACK y SLEEVE DETAILS, sin letras ni parches, y superponer las capas 2D con anclajes normalizados. Consulta `docs/gestion/PENDIENTES.md` antes de afirmar que esto ya está resuelto.
- La vista de referencia y la vista técnica deben diferenciarse claramente; no finjas que la foto cambia realmente por capas si no existe esa integración.

### 8.6 Herramientas locales y privacidad

- Conserva las herramientas ya existentes en `src/features/tools/ToolsSection.tsx`.
- La herramienta de presupuesto existente forma parte del proyecto; no crees una segunda calculadora ni dupliques su lógica.
- La personalización es local y no debe presentarse como pedido, cotización, pago o confirmación de producción.
- El nombre de ejemplo del estudiante no debe persistirse en localStorage; el store excluye `studentName` al persistir.
- No añadas recopilación de datos personales, analítica o servicios externos sin necesidad y sin explicarlo.

### 8.7 Fabricante y transparencia

- Selmond es un candidato evaluado, no un proveedor contratado ni una fábrica auditada.
- Las cifras, MOQ, plazos, técnicas y condiciones comerciales se atribuyen a la propia web de Selmond y no son verificaciones independientes ni condiciones negociadas por IPTCH.
- Mantén el registro de decisiones, responsable y evidencia en la página Transparencia.
- Distingue siempre entre fuente pública reciente, fuente histórica, declaración del proveedor, referencia visual, decisión conceptual y confirmación institucional/física.

## 9. Reglas de código para futuras modificaciones

1. **Inspecciona antes de editar:** lee el archivo, sus imports, sus consumidores, los datos relacionados y los estilos que lo afectan.
2. **Sigue el patrón existente:** reutiliza componentes, tokens, helpers y stores en vez de crear versiones paralelas.
3. **Centraliza los datos:** productos, materiales, programas, fuentes, parches y posiciones deben proceder de sus módulos de datos cuando ya existan.
4. **TypeScript estricto:** no debilites `strict`, `noUnusedLocals` ni `noUnusedParameters` para ocultar errores. Corrige imports, tipos y lógica.
5. **Componentes pequeños y claros:** separa responsabilidades si mejora mantenibilidad; no fragmentes por fragmentar.
6. **React correcto:** usa keys estables, limpia efectos/listeners, evita mutaciones directas y controla estados que deban persistir entre vistas.
7. **CSS consistente:** reutiliza variables, clases y breakpoints existentes; evita estilos inline duplicados y reglas globales demasiado amplias.
8. **Accesibilidad desde el principio:** no dejes aria-labels, foco o teclado como una reparación posterior.
9. **Assets con trazabilidad:** verifica que el archivo exista, usa rutas compatibles con GitHub Pages y texto alternativo adecuado. No inventes rutas.
10. **Sin contenido falso:** no inventes aprobación, fabricación, certificaciones, proveedores confirmados, programas vigentes o resultados de pruebas.
11. **Cambios enfocados:** trabaja sobre el alcance pedido, pero mejora activamente lo necesario para cumplirlo. No reemplaces una solución funcional por otra sin motivo técnico.
12. **Documenta decisiones:** actualiza `docs/gestion/CAMBIOS.md` con archivos, motivo, implementación, límites y pruebas. Actualiza `docs/gestion/PENDIENTES.md` cuando un pendiente se resuelva o cambie.
13. **No declares éxito anticipado:** un commit no demuestra que compile, que las pruebas pasen ni que Pages esté actualizado.
14. **Verifica el resultado real:** cuando sea posible ejecuta tests, build, E2E y revisa la web desplegada. Si no puedes ejecutar algo, dilo claramente y deja el paso pendiente.

## 9.1. Clasificación obligatoria de pendientes

Al auditar el proyecto, organiza los hallazgos en cuatro grupos distintos:

1. **Implementación confirmada:** existe evidencia directa de una función o entregable que falta o está incompleto.
2. **Cola de verificación:** observaciones que podrían ser problemas, pero deben reproducirse en el código/navegador antes de etiquetarlas como errores.
3. **Documentación y mediciones:** informes que deben actualizarse con datos de un build o prueba real; nunca copiar cifras antiguas como si fueran actuales.
4. **Confirmaciones externas:** aprobaciones, artes, muestras, fichas, compromisos o archivos que dependen del instituto, equipo de promoción o fabricante.

No conviertas un pendiente externo en un bug de código ni cierres un pendiente sin evidencia. Si una tarea se completa, elimina solo ese punto de la lista activa, registra archivos/cambio/pruebas en `docs/gestion/CAMBIOS.md` y conserva los requisitos permanentes. Cuando falte un recurso indispensable, prepara el punto de integración y deja explícita la dependencia; no fabriques un sustituto que parezca oficial.

## 10. Comandos oficiales

Usa los scripts de `package.json`:

```bash
npm install
npm run dev
npm test
npm run build
npm run preview
npm run test:e2e
```

Para Windows PowerShell, si `npm.ps1` está bloqueado por la política de ejecución, el usuario suele utilizar `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd test
npm.cmd run build
npm.cmd run preview
npm.cmd run test:e2e
```

El proyecto está configurado para GitHub Pages con `base: "/I.P.T.CH/"`. El plugin de Vite copia la carpeta `assets` y `.nojekyll` al directorio de salida. No cambies la base a `/` ni elimines la copia de recursos sin comprobar cómo afectaría al sitio publicado.

## 11. Protocolo de verificación antes de entregar

Después de una modificación significativa:

- [ ] TypeScript y build: `npm run build`.
- [ ] Tests unitarios: `npm test`.
- [ ] E2E: `npm run test:e2e`, si el entorno permite instalar/usar Chromium.
- [ ] Navegar directamente a cada página modificada y refrescarla.
- [ ] Probar enlaces internos, atrás/adelante y menú móvil.
- [ ] Revisar al menos un viewport móvil y uno desktop.
- [ ] Comprobar foco, teclado, contraste y `prefers-reduced-motion`.
- [ ] Comprobar que imágenes, fuentes y recursos cargan con la base `/I.P.T.CH/`.
- [ ] Revisar consola y rutas de assets.
- [ ] Verificar que no se duplicó lógica ni se rompieron herramientas existentes.
- [ ] Revisar el workflow de GitHub Actions correspondiente al commit actual.
- [ ] Confirmar que GitHub Pages sirve el commit/build esperado antes de decir que está publicado.

En la entrega, informa de forma breve: qué se hizo, archivos afectados, pruebas realmente ejecutadas y resultado, qué no se pudo verificar y qué queda pendiente. Incluye el SHA/URL del commit cuando exista.

## 12. Cómo abordar nuevas instrucciones de diseño del usuario

Cuando el usuario aporte una captura, imagen de referencia o nuevo brief visual:

1. Examina la referencia real; no adivines detalles de una imagen que no puedas ver.
2. Identifica tipografía, paleta, composición, proporciones, fotografía, ritmo, microinteracciones y comportamiento responsive.
3. Traduce ese lenguaje a todo el sistema visual de IPTCH: Inicio, Colección, fichas, Material Lab, Galería, Parches, Configurador, Proceso, Identidad, Herramientas, Fabricante y Transparencia, según corresponda.
4. Mantén el contenido, los datos, las funcionalidades y la identidad del proyecto, mejorando su presentación y coherencia.
5. Comprueba que el cambio sea global y consistente, no solo una sección aislada.
6. No sustituyas una navegación funcional ni elimines módulos como atajo para conseguir parecido visual.
7. Compara el resultado en móvil y escritorio y documenta diferencias que aún falten.

## 13. Cómo utilizar este manual hoy

Este archivo es contexto técnico heredado y complementario. La directriz vigente de autonomía, libertad creativa y herramientas está en el [README raíz](../../README.md). Claude debe seguir el README para la forma de trabajar y utilizar este manual para comprender la arquitectura y las decisiones técnicas que sigan vigentes.

No es obligatorio repetir una frase de confirmación predeterminada. Lee los documentos pertinentes, informa de cualquier limitación real de acceso y continúa con la tarea solicitada.

---

**Última actualización:** 7 de diciembre de 2026.  
**Nota:** este manual describe la implementación observada en el repositorio al momento de su actualización. Si el código evoluciona, actualiza las secciones afectadas y conserva la trazabilidad en `docs/gestion/CAMBIOS.md`.


## 12. Referencia visual histórica y continuidad
La libertad para evolucionar la identidad y replantear la dirección de arte está establecida en el [README raíz](../../README.md). La siguiente descripción conserva el contexto visual de esta etapa, pero no limita las propuestas creativas actuales. La referencia visual está archivada en `docs/referencias/direccion-visual-promocion-2027.webp`. Su lenguaje guía es: verde bosque profundo, oro antiguo, marfil cálido, tipografía editorial serif de alto contraste, fotografía de prendas y estudiantes como protagonista, composición amplia y limpia, tarjetas fotográficas con esquinas suaves y microinteracciones discretas. Evolucionar todas las páginas hacia ese sistema sin borrar contenido, navegación, funciones, estructura multi-page ni advertencias de estado del proyecto. No convertir la referencia en una plantilla literal ni sustituir fotografías existentes por una captura de la referencia. Mantener contraste, responsive y reduced motion.


## Enlaces directos
- [Instrucciones vigentes de Claude](../../README.md)
- [Índice documental](../README.md)
- [Especificación maestra](../especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027%20%281%29.md)
- [Pendientes](PENDIENTES.md)
- [Historial](CAMBIOS.md)
- [Incoherencias](INCOHERENCIAS-RESUELTAS.md)
- [Informe de rendimiento](../tecnico/INFORME-IMAGENES-RENDIMIENTO.md)
- [Imagen principal](../referencias/direccion-visual-promocion-2027.webp)
- [ZIP de 18 referencias](../../referencias_imagens.zip)
