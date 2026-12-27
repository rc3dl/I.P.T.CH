> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../BRIEF-IMPECCABLE.md). Este archivo aporta: Resumen de estado e inventario visual. Sus fechas y verificaciones son una fotografía de la revisión indicada, no una garantía de vigencia; usa el código y las fuentes originales para validar cada hecho. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# Estado de trabajo — I.P.T.CH · Promoción 2027

> Resumen de continuidad. Verifica siempre este registro contra GitHub y las herramientas de la sesión antes de decidir.

## Diseño «Jornada» (27-12-2026, vigente)

- **En la web:** diseño nuevo en todas las páginas. Reparto de archivos en [SISTEMA-DISENO-JORNADA.md](../tecnico/SISTEMA-DISENO-JORNADA.md).
- **Pruebas:** Vitest, build, `probar-lossless` y Playwright en escritorio y móvil (Chromium), con `assets/galeria/` bloqueado.
- **Sin probar:** teléfono real, Safari, Firefox y lector de pantalla.
- **Pendiente:** permiso del colegio para la insignia, año de fundación, imagen real de la espalda del Polo y servidor de votaciones y propuestas.

## Evolución académico-institucional y móvil (19-12-2026, fase 3)

- **Encargo:** `IPTCH_PROMPT_DEFINITIVO.md`. Skills usadas: `design-taste-frontend`, `mobile-native` y `emil-design-eng`. Un solo subagente (Haiku) investigó las fotos y React Bits; todas sus fuentes se volvieron a verificar.
- **Fotos con modelos:** 8 fotos de la propuesta (prendas y modelos generados digitalmente) protagonizan Inicio, Colección y las fichas. Sin retoques.
- **Fotos externas:** 15 en uso con licencia libre verificada (Wikimedia Commons). Se retiraron 5 fotos de la fase 2. Detalle en [IMAGENES-PENDIENTES.md](IMAGENES-PENDIENTES.md).
- **Sin SVG de contenido real:** se eliminaron `GarmentFlat` y `PatchArtwork`. Las notas van sobre el render y los parches son teselas «Arte por entregar».
- **Identidad:** laurel, floritura y arcos hechos solo con CSS. React Bits: `BlurText`, `TiltedCard` y `Stack`, con su licencia.
- **Móvil:** barra inferior, índice en hoja inferior, hero vertical, carrusel con imán y zonas seguras.
- **Contenido:**
  - **Proceso eliminado** (página, ruta, enlaces y datos).
  - La parte académica muestra solo los cinco bachilleres, sin fuentes ni instituciones de origen.
  - Transparencia ya no lista las fuentes académicas.
- **Pruebas** (19-12-2026):
  - `tsc` pasa.
  - Vitest: 28 pruebas.
  - Build y `probar-lossless` pasan.
  - Playwright: 27 pruebas superadas y 1 omitida a propósito (la de la barra inferior, que solo corre en móvil), con `assets/galeria/` bloqueado.
  - Lighthouse: accesibilidad, buenas prácticas y SEO a 100 en las cuatro páginas medidas.
- **Rendimiento (Lighthouse móvil, este equipo):** Inicio 46–48, ficha Varsity 55, Identidad 61, Parches 66. El commit anterior (`b31b628`), medido en la misma sesión, dio 49 en Inicio: el bloqueo del hilo principal viene sobre todo de trabajo que Lighthouse no atribuye a ningún script. En escritorio, el LCP queda por debajo de 1,1 s.
- **Pendiente:**
  - recibir los recursos reales (lista REAL-01…08);
  - revisar en un teléfono real la barra inferior, las zonas seguras y los gestos de `Stack`/`TiltedCard`;
  - corregir el CLS de unos 0,12 por cambio de fuente en la cabecera de Identidad;
  - ~~incoherencia de la insignia del Polo~~: corregida el 26-12-2026; va en la manga derecha de quien lo viste.

## Evolución visual editorial (18-12-2026, segunda fase)

- **Dirección:** se interpreta la referencia del usuario: hero verde con fotografía, titulares serif con itálica dorada y tarjetas fotográficas solapadas. Detalle en [SISTEMA-DISENO-HILVAN.md](../tecnico/SISTEMA-DISENO-HILVAN.md).
- **Inicio:**
  - hero fotográfico con las tres prendas;
  - tarjetas a Materiales, Parches y Comunidad;
  - banda de La Chorrera.
- **Páginas interiores:** cabeceras con foto (`split` o `cover`) en Colección, Materiales, Parches, Comunidad, Proceso (eliminada en la fase 3), Identidad, Fabricante y las tres fichas.
- **Fotografías:** nueve temporales con licencia libre (Wikimedia Commons), registradas en [IMAGENES-PENDIENTES.md](IMAGENES-PENDIENTES.md) y acreditadas en Transparencia.
- **Movimiento:** dos efectos de scroll CSS (parallax suave y revelado de fotos) y la entrada del hero. Motion ya no se carga en Inicio.
- **Componentes de código abierto:** no se instaló ninguno. Se descartó React Bits (MIT + Commons Clause) y no hizo falta shadcn/ui. Se siguen usando Radix Dialog/Tabs (MIT) y Motion (MIT).
- **Pruebas:**
  - Vitest: 26 pruebas en 5 archivos.
  - Playwright: 24 pruebas, con `assets/galeria/` bloqueado y movimiento reducido.
  - Lighthouse: accesibilidad 100 y SEO 100 en Inicio, Colección, Materiales y Comunidad.
- **Pendiente:**
  - sustituir las fotos temporales por fotos propias autorizadas;
  - el rendimiento móvil de Materiales (70) depende del número de muestras y del renderizado en cliente.

## Evolución integral «Hilván» (18-12-2026)

- **Sistema de diseño nuevo en código:** tokens únicos, tipografía Big Shoulders Display con Source Serif 4, dibujos técnicos SVG originales de las tres prendas y etiquetas de estado. Detalle en [SISTEMA-DISENO-HILVAN.md](../tecnico/SISTEMA-DISENO-HILVAN.md).
- **Páginas reescritas:** las 14 páginas React, en `src/pages/`. `galerias.html` pasa a ser una entrada React («Archivo visual»).
- **Configurador retirado:** `configurador.html` solo redirige a `varsity.html` y no queda ningún enlace.
- **Parches:** galería con estado local, sin store.
- **Comunidad:** grado fijo 12°, grupo en texto libre y vista previa local sin publicación.
- **Dependencias eliminadas** (ningún import en `src/`): gsap, @gsap/react, embla-carousel-react, zustand y @radix-ui/react-{accordion,popover,select,toast,tooltip}.
- **Pruebas (en ese momento):** Vitest con 23 pruebas en 4 archivos. Playwright con 22 pruebas (11 casos × escritorio y móvil) y `assets/galeria/` bloqueado.
- **Agente permanente:** `.claude/agents/frontend-qa.md`.
- **Pendiente:**
  - fotografías auténticas con autorización ([IMAGENES-PENDIENTES.md](IMAGENES-PENDIENTES.md));
  - almacenamiento y moderación de Comunidad;
  - confirmar los programas académicos con el plantel.

## Fase 1 visual integrada desde iptch-fase1.zip

- Se incorporó una cabecera compartida para Inicio y páginas interiores, menú de Colección, menú móvil agrupado y un pie de página con navegación organizada.
- Se centralizaron los heroes de Materiales, Parches, Proceso e Identidad en `src/data/pageHeroes.ts`; tres utilizan imágenes existentes de carácter provisional y Proceso muestra un marcador accesible.
- Se añadió `src/styles/design-system.css` con tokens y estilos compartidos, además de `ImagePlaceholder` y `PageHero`.
- La entrada del hero de Inicio ahora se coreografía con Motion y respeta `prefers-reduced-motion`; la prioridad alta de carga queda únicamente en la Varsity central.
- Se añadieron pruebas para la configuración y el componente PageHero. GitHub Actions run [#251](https://github.com/rc3dl/I.P.T.CH/actions/runs/48482954334), asociado al commit `c2f87c70bcab617102cab891f8771adfb9f4f5b1`, terminó `completed / success`: pruebas unitarias, verificación de imágenes, build, carga del artefacto y despliegue de GitHub Pages.
- Se conservó el registro general de imágenes y se amplió con los nuevos heroes. No se añadieron ni sustituyeron assets.
- El vínculo Configurador incluido por el paquete apunta a la ruta existente; no se creó funcionalidad nueva de personalización.

## Migración Claude Web integrada

- **Objetivo completado:** trasladar el sistema operativo documental de Claude Code a instrucciones portables para Claude Web.
- **Repositorio:** [rc3dl/I.P.T.CH](https://github.com/rc3dl/I.P.T.CH).
- **Única rama de trabajo:** `main`. Todo se lee, modifica, guarda y confirma directamente en esta rama. No se crean ramas ni Pull Requests.
- **HEAD remoto:** consulta siempre el valor actual de `main` en GitHub; este resumen no fija un SHA permanente.
- **Migración:** [PR #10 · Migrar instrucciones del proyecto a Claude Web](https://github.com/rc3dl/I.P.T.CH/pull/10), integrado y cerrado el 9 de diciembre de 2026.
- **Commit de integración:** [`a003276`](https://github.com/rc3dl/I.P.T.CH/commit/a003276f2b143a3dd535649e40ead50f903cc14d).
- **Rama `docs/claude-web-migration`:** antecedente histórico de la migración; no es una rama de trabajo vigente.
- **Alcance de la migración:** documentación y flujo operativo; no se modificaron páginas, estilos, assets ni funcionalidades.

## Sistema de selección y uso de Skills integrado

- Se añadió el procedimiento obligatorio de selección y aplicación de Skills a CLAUDE-WEB.md.
- Se crearon docs/gestion/MATRIZ-SELECCION-SKILLS.md y docs/gestion/PROTOCOLO-USO-SKILLS.md.
- INVENTARIO-SKILLS.md se convirtió en catálogo con matriz rápida y estados de verificación independientes.
- PROTOCOLO-SESIONES-CLAUDE.md, docs/README.md y docs/claude-web/README.md enlazan y activan el sistema.
- Los nombres del inventario son referencias documentadas; la disponibilidad real debe comprobarse en cada sesión.
- No se afirma haber aplicado Skills para esta intervención documental. No hay Skill general de accesibilidad, arquitectura, debugging o QA confirmada en el catálogo.
- La selección y el uso son obligatorios por procedimiento, pero los archivos Markdown no instalan ni autoejecutan Skills en segundo plano.

## Decisiones de producto vigentes

- Colección propia protagonista.
- Inicio debe mantener presencia visual clara y reconocible de los tres modelos principales: **Polo, Varsity y Hoodie**. Ningún rediseño puede ocultarlos ni retirarlos de la portada sin decisión explícita del usuario.
- Comunidad independiente; grado fijo 12° y grupo/sección texto libre.
- Parches permanece como galería independiente.
- «Personalizar tu Varsity» está retirada; no reconstruir.
- No ecommerce ni afirmaciones inventadas de fabricación, muestras, acuerdos o aprobaciones.
- Verde bosque, oro antiguo, marfil y crema son una preferencia orientativa que puede reinterpretarse o descartarse.
- La ausencia de fotografías definitivas no bloquea diseño ni animación.

## Resultado de auditoría y migración

- Se comprobó repositorio, rama predeterminada, HEAD, ramas, PR abiertos y estructura de las carpetas operativas relevantes.
- Se leyeron README, CLAUDE.md anterior, reglas, índice Claude Code, hooks, settings, Skills propias, agentes, registros de gestión y workflow Pages.
- En la versión del PR auditada antes de esta corrección, GitHub reportó **40 archivos cambiados**: 12 añadidos, 10 modificados, 17 eliminados y 1 renombrado. GitHub confirmó que `CLAUDE.md` se clasificó como **renombrado** a `docs/gestion/historico/CLAUDE-CODE-OPERATIVO-ANTERIOR.md` (`previous_filename: CLAUDE.md`); por tanto se cuenta una sola vez, no como eliminación más adición. Esta corrección reutiliza rutas ya incluidas en el PR y no añade archivos nuevos.
- Se trasladaron siete áreas temáticas a `docs/claude-web/reglas/`; la auditoría inicial y el cierre son ahora procedimientos Markdown manuales, no comandos slash ni Skills instaladas.
- `CLAUDE.md`, `.claude/README.md`, reglas automáticas, settings, hooks, scripts, Skills locales y agentes ejecutables fueron retirados del flujo activo.
- Se conserva contexto histórico en `docs/gestion/CLAUDE-HISTORICO.md` y `docs/gestion/historico/CLAUDE-CODE-OPERATIVO-ANTERIOR.md`.
- La especificación maestra, README, índice docs, pendientes, inventario, protocolo y registros de gestión enlazan el nuevo sistema.

## GitHub, CI y Pages

- **Política vigente:** trabajar únicamente en `main`. No crear ramas de trabajo ni abrir Pull Requests. Los commits se realizan directamente en `main`.
- **PR #10:** cerrado y fusionado el 9 de diciembre de 2026. [Ver PR #10](https://github.com/rc3dl/I.P.T.CH/pull/10).
- **Commit de integración:** [`a003276`](https://github.com/rc3dl/I.P.T.CH/commit/a003276f2b143a3dd535649e40ead50f903cc14d).
- **Rama temporal de migración:** `docs/claude-web-migration`; se conserva solo como antecedente del PR #10 y no forma parte del flujo actual.
- **Actions del commit integrado:** [run 48239088540](https://github.com/rc3dl/I.P.T.CH/actions/runs/48239088540), `completed / success`, asociado exactamente a `a003276f2b143a3dd535649e40ead50f903cc14d`.
- **Workflow previo:** run #226 sobre `a367315` también terminó correctamente antes de la migración. El YAML leído ejecuta instalación, tests, comprobación de imágenes, build y despliegue de Pages; no ejecuta Playwright.
- **Verificación visual:** el resultado correcto de Actions no equivale a una revisión visual en navegador. No se declara una inspección visual de Pages posterior al despliegue asociado a `a003276`.
- **Pruebas locales:** no se ejecutaron npm, Vitest, build local ni Playwright desde esta conversación de migración. No se hizo prueba táctil en un teléfono físico.

## Inventario de imágenes existentes

> Auditoría documental y visual realizada el 9 de diciembre de 2026 sobre `docs/claude-web-migration`, HEAD previo a esta corrección `0fdd3fe4c184d90555b00dd1d4affbd42a742619`. Este inventario distingue recursos existentes, referencias, visualizaciones conceptuales y fotografías finales. **Ningún archivo se declara definitivo o aprobado solo por existir en el repositorio.**

### Resumen del árbol Git

| Grupo | Archivos | Tamaño acumulado aproximado | Clasificación inicial |
|---|---:|---:|---|
| Carpeta previa `Chaquetas universitarias promoción 2027/` | 5 | 11.45 MiB | PNG de concepto aportados anteriormente; no son fotos de producción. |
| `assets/galeria/` (tamaño completo) | 134 | 46.92 MiB | Galería visual: renders, tableros, referencias y composiciones; estado por imagen pendiente de validar. |
| `assets/galeria/*-thumb.webp` (misma carpeta que los originales) | 134 | 6.45 MiB | Derivados para miniaturas; no sustituyen el archivo de tamaño completo. |
| `assets/material-lab/` | 9 | 2.94 MiB | Nueve referencias visuales textiles; no son muestras físicas aprobadas. |
| Otros `assets/` | 17 | 6.35 MiB | Modelos, imágenes heredadas de sitio y diagramas SVG. |
| `docs/referencias/` | 1 | 1.39 MiB | Referencia visual institucional; no prueba aprobación ni vigencia oficial. |
| **Total de archivos visuales individuales** | **300** | **75.50 MiB** | **297 raster + 3 SVG** |

La galería tiene **134 archivos de tamaño completo** y **134 miniaturas**. Se comprobó que 134 nombres completos tienen una miniatura homónima. La coincidencia de nombres no sustituye una comparación de píxeles ni demuestra identidad exacta.

### 1. Imágenes previas del usuario

La carpeta `Chaquetas universitarias promoción 2027/` contiene cinco PNG que ya estaban en el repositorio. Se abrieron visualmente los cinco. El conjunto representa visualizaciones en contexto de campus: dos composiciones Varsity, dos Hoodie y una Polo con jaguar. Son material útil para presentar el concepto, pero muestran señales de mockup/render (bordados, textos de personalización como «Nombre Apellido» y composiciones tipo catálogo). No son evidencia de prendas producidas, fotografías auténticas de una sesión, muestras físicas ni diseños aprobados.

| Archivo | Tamaño | Contenido observado | Utilidad / calidad | Estado |
|---|---:|---|---|---|
| `Chaquetas universitarias promoción 2027/Chaquetas universitarias promoción 2027.png` | 2.45 MiB | Dos modelos con Varsity: frente y espalda, parches, letra grande y laureles. | Imagen clara y detallada; buen candidato para presentación conceptual Varsity. Texto personalizable de muestra; no definitivo. | Render/concepto existente; no foto de producto fabricado ni aprobación. |
| `Chaquetas universitarias promoción 2027/Promoción IPTCH 2027 en el campus.png` | 2.19 MiB | Dos modelos con Hoodie verde; escena de campus y nombres visibles en bolsillos. | Útil para presentar Hoodie y ambiente de promoción. La escena no verifica por sí sola que sea fotografía real del plantel. | Render/concepto existente; no foto de producto fabricado ni aprobación. |
| `Chaquetas universitarias promoción 2027/Retrato escolar con sudaderas IPTCH.png` | 2.11 MiB | Dos modelos con Hoodie; vista frontal y detalles de promoción. | Útil para mostrar silueta y detalles Hoodie; revisar nombres/parches de muestra antes de reutilizar. | Render/concepto existente; no foto de producto fabricado ni aprobación. |
| `Chaquetas universitarias promoción 2027/Retrato escolar con uniformes de jaguar.png` | 2.26 MiB | Dos modelos con Polo verde de motivo jaguar y detalles dorados. | Útil como referencia de Polo/jaguar. No valida que emblemas, tela o fabricación estén aprobados. | Render/concepto existente; no foto de producto fabricado ni aprobación. |
| `Chaquetas universitarias promoción 2027/Retrato escolar de promoción 2027.png` | 2.45 MiB | Dos modelos con Varsity; vista frontal y trasera, tipografía y laureles. | Útil como segunda composición Varsity; relacionada con la primera, pero no se verificó duplicidad exacta. | Render/concepto existente; no foto de producto fabricado ni aprobación. |

### 2. Tres recursos de modelo para los productos principales

Se inspeccionaron visualmente los tres `assets/modelos_*`. Son imágenes compuestas con buena nitidez visual y uso potencial en presentación editorial. Pesan aproximadamente 1.5–1.7 MiB cada una; si se publican a gran tamaño conviene generar derivados optimizados, preservando los originales. Son renders de producto, no fotos de producción.

| Archivo | Tamaño | Contenido observado | Estado |
|---|---:|---|---|
| `assets/modelos_hoodie.webp` | 1.48 MiB | Hoodie verde con detalles dorados y dos modelos. | Render conceptual; candidato para Inicio/ficha, no fotografía final. |
| `assets/modelos_polo.webp` | 1.47 MiB | Polo verde con jaguar, dos modelos y detalles. | Render conceptual; candidato para Inicio/ficha, no fotografía final. |
| `assets/modelos_varsity.webp` | 1.64 MiB | Varsity verde/crema, frente y espalda, laureles y detalles. | Render conceptual; candidato para Inicio/ficha, no fotografía final. |

**Regla de producto para Inicio:** los tres modelos principales —**Polo, Varsity y Hoodie**— deben permanecer presentes y reconocibles en la portada. El rediseño puede cambiar composición, orden o interacción, pero no ocultarlos ni retirarlos de Inicio sin una decisión explícita del usuario.

### 3. Galería y miniaturas

La carpeta `assets/galeria/` contiene 134 archivos de tamaño completo, distribuidos así:

| Serie | Cantidad | Contenido inferido por nombres y muestras abiertas | Estado |
|---|---:|---|---|
| `g` | 105 | Identidad, colecciones, tableros y prendas; incluye Varsity, Hoodie, jerseys y Polos. | Referencia/concepto; no marcado como definitivo. |
| `h` | 3 | Detalles de Hoodie: chenille, insignia y espalda. | Referencia/concepto; no marcado como definitivo. |
| `i` | 12 | Inspiración externa para Polo; validar procedencia/licencia antes de publicar. | Referencia/concepto; no marcado como definitivo. |
| `r` | 9 | Referencias de insignias, Varsity, Hoodie y Polo; contexto visual histórico. | Referencia/concepto; no marcado como definitivo. |
| `v` | 5 | Variantes y detalles Varsity. | Referencia/concepto; no marcado como definitivo. |

#### Inventario nominal de los 134 archivos completos

Cada nombre listado bajo `assets/galeria/` tiene una miniatura correspondiente comprobada en la misma carpeta, identificada por el sufijo `-thumb.webp`:

**Serie g (105)**
- `g001-tablero-de-uniformes-iptlc-2026.webp` — 0.32 MiB.
- `g003-coleccion-iptch-formacion-y-estilo.webp` — 0.43 MiB.
- `g004-coleccion-iptch-orgullo-y-estilo-colegial.webp` — 0.37 MiB.
- `g005-uniformes-iptch-tradicion-y-futuro.webp` — 0.39 MiB.
- `g006-coleccion-iptch-la-chorrera.webp` — 0.42 MiB.
- `g007-coleccion-iptch-promocion-2026.webp` — 0.37 MiB.
- `g008-coleccion-iptch-tradicion-y-futuro.webp` — 0.36 MiB.
- `g009-coleccion-iptch-mas-que-un-instituto.webp` — 0.50 MiB.
- `g010-coleccion-iptch-promocion-2027.webp` — 0.45 MiB.
- `g011-coleccion-promocional-iptch-2027.webp` — 0.43 MiB.
- `g012-coleccion-institucional-iptch-promocion-2027.webp` — 0.50 MiB.
- `g013-coleccion-iptch-promocion-2027-variante-1.webp` — 0.46 MiB.
- `g014-coleccion-iptch-promocion-2027-variante-2.webp` — 0.53 MiB.
- `g015-promocion-2027-tradicion-y-progreso.webp` — 0.48 MiB.
- `g016-promocion-2027-tradicion-y-progreso-variante-1.webp` — 0.42 MiB.
- `g017-promocion-2027-estilo-iptch.webp` — 0.43 MiB.
- `g018-coleccion-iptch-promocion-2027-variante-3.webp` — 0.45 MiB.
- `g019-coleccion-iptch-promocion-2027-variante-4.webp` — 0.46 MiB.
- `g020-coleccion-iptch-2027-tradicion-y-estilo.webp` — 0.45 MiB.
- `g021-coleccion-iptch-promocion-2027-variante-5.webp` — 0.41 MiB.
- `g022-iptch-2027-estilo-que-nos-define.webp` — 0.48 MiB.
- `g023-camisetas-deportivas-iptch-2027.webp` — 0.30 MiB.
- `g024-iptch-asset-contact.webp` — 0.27 MiB.
- `g025-mockup-colegial-verde-y-dorado-del-iptch.webp` — 0.37 MiB.
- `g026-camiseta-escolar-iptch-verde-y-dorada.webp` — 0.35 MiB.
- `g027-camiseta-universitaria-iptch-en-collage.webp` — 0.48 MiB.
- `g028-camiseta-universitaria-verde-y-negra-iptch.webp` — 0.28 MiB.
- `g029-chaqueta-universitaria-verde-y-dorada.webp` — 0.40 MiB.
- `g030-sudadera-universitaria-verde-esmeralda.webp` — 0.35 MiB.
- `g031-identidad-colegial-iptch-2027.webp` — 0.53 MiB.
- `g032-lookbook-varsity-iptch-2027.webp` — 0.45 MiB.
- `g033-tablero-de-moda-colegial-iptch-2027.webp` — 0.57 MiB.
- `g034-presentacion-premium-promocion-2027-iptch.webp` — 0.53 MiB.
- `g035-tablero-de-moda-universitaria-promocion-2027.webp` — 0.55 MiB.
- `g036-lookbook-iptch-promocion-2027.webp` — 0.41 MiB.
- `g037-lookbook-universitario-iptch-2027.webp` — 0.41 MiB.
- `g038-coleccion-iptch-promocion-2027-variante-6.webp` — 0.38 MiB.
- `g039-coleccion-escolar-verde-y-crema-2027.webp` — 0.32 MiB.
- `g040-amigos-de-la-promocion-2027.webp` — 0.31 MiB.
- `g041-retrato-escolar-promocion-2027.webp` — 0.33 MiB.
- `g042-collage-promocional-del-uniforme-escolar-iptch.webp` — 0.36 MiB.
- `g044-coleccion-universitaria-promocion-2027.webp` — 0.49 MiB.
- `g045-coleccion-promocion-2027-iptch.webp` — 0.38 MiB.
- `g046-chaqueta-varsity-promocion-2027-iptch.webp` — 0.42 MiB.
- `g047-chaqueta-varsity-de-promocion-2027.webp` — 0.46 MiB.
- `g048-chaqueta-universitaria-promocion-2027.webp` — 0.42 MiB.
- `g049-collage-de-chaqueta-varsity-iptch-2027.webp` — 0.54 MiB.
- `g050-chaqueta-universitaria-promocion-2027-variante-1.webp` — 0.57 MiB.
- `g051-chaqueta-varsity-promocion-2027.webp` — 0.52 MiB.
- `g052-collage-de-chaqueta-universitaria-verde-y-dorada.webp` — 0.60 MiB.
- `g053-chaqueta-varsity-promocion-2027-variante-1.webp` — 0.53 MiB.
- `g054-chaqueta-varsity-bordada-promocion-2027.webp` — 0.56 MiB.
- `g055-chaqueta-varsity-promocion-2027-variante-2.webp` — 0.53 MiB.
- `g056-chaqueta-varsity-promocional-2027.webp` — 0.55 MiB.
- `g057-chaqueta-universitaria-promocion-2027-variante-2.webp` — 0.57 MiB.
- `g058-chaqueta-varsity-promocion-2027-variante-3.webp` — 0.58 MiB.
- `g059-chaqueta-universitaria-iptch-2027.webp` — 0.53 MiB.
- `g060-chaqueta-varsity-promocion-2027-variante-4.webp` — 0.58 MiB.
- `g061-chaqueta-universitaria-verde-promocion-2027.webp` — 0.51 MiB.
- `g062-chaqueta-varsity-promocion-2027-detallada.webp` — 0.60 MiB.
- `g063-chaqueta-universitaria-promocion-2027-en-detalle.webp` — 0.60 MiB.
- `g064-chaqueta-varsity-promocion-2027-variante-5.webp` — 0.59 MiB.
- `g065-chaqueta-universitaria-iptch-promocion-2027.webp` — 0.54 MiB.
- `g066-chaqueta-universitaria-verde-promocion-2027-variante-1.webp` — 0.56 MiB.
- `g067-chaqueta-varsity-promocion-2027-en-detalle.webp` — 0.56 MiB.
- `g068-chaqueta-varsity-promocion-2027-variante-6.webp` — 0.52 MiB.
- `g070-chaqueta-universitaria-promocion-2027-variante-3.webp` — 0.58 MiB.
- `g071-chaqueta-universitaria-promocion-2027-variante-4.webp` — 0.56 MiB.
- `g072-sudadera-varsity-verde-con-emblemas-dorados.webp` — 0.45 MiB.
- `g073-tablero-de-diseno-del-hoodie-promocion-2027.webp` — 0.45 MiB.
- `g074-hoodie-universitario-promocion-2027.webp` — 0.43 MiB.
- `g075-sudadera-varsity-verde-bosque-2027.webp` — 0.43 MiB.
- `g076-sudadera-universitaria-verde-con-bordados-dorados.webp` — 0.39 MiB.
- `g077-sudadera-universitaria-verde-con-bordados-dorados-variante-1.webp` — 0.38 MiB.
- `g078-sudadera-varsity-promocion-2027-en-verde-y-dorado.webp` — 0.44 MiB.
- `g079-sudadera-universitaria-verde-esmeralda-2027.webp` — 0.26 MiB.
- `g080-mockup-de-hoodie-universitario-verde-y-crema.webp` — 0.38 MiB.
- `g081-hoodie-promocional-iptch-2027-en-verde-y-dorado.webp` — 0.43 MiB.
- `g082-sudadera-universitaria-verde-con-bordados-y-parches.webp` — 0.43 MiB.
- `g084-jersey-universitario-verde-y-dorado-con-jaguar.webp` — 0.34 MiB.
- `g085-uniforme-universitario-jaguar-verde-y-dorado.webp` — 0.35 MiB.
- `g086-jersey-iptch-verde-y-dorado.webp` — 0.36 MiB.
- `g087-jersey-iptch-promocion-2027.webp` — 0.40 MiB.
- `g088-uniforme-jaguar-iptch-2027.webp` — 0.36 MiB.
- `g089-polo-institucional-verde-con-jaguar-y-emblemas.webp` — 0.33 MiB.
- `g090-polo-escolar-verde-con-jaguar-y-dorado.webp` — 0.24 MiB.
- `g091-polo-iptch-jaguar-y-promocion-2027.webp` — 0.31 MiB.
- `g092-mockup-de-polo-colegial-iptch-2027.webp` — 0.29 MiB.
- `g093-polo-promocional-verde-con-jaguar-y-2027.webp` — 0.25 MiB.
- `g094-polo-iptch-verde-con-jaguar-y-dorado.webp` — 0.31 MiB.
- `g095-polo-deportivo-verde-con-detalles-dorados.webp` — 0.29 MiB.
- `g096-polo-institucional-verde-con-jaguar-y-2027.webp` — 0.24 MiB.
- `g097-polo-escolar-verde-con-jaguar-y-detalles-dorados.webp` — 0.27 MiB.
- `g098-polo-verde-jaguar-promocion-2027.webp` — 0.23 MiB.
- `g099-polo-escolar-verde-con-jaguar-y-promocion-2027.webp` — 0.32 MiB.
- `g100-polo-escolar-verde-esmeralda-con-jaguar-y-detalles-dorados.webp` — 0.24 MiB.
- `g101-polo-jaguar-verde-y-dorado-2027.webp` — 0.25 MiB.
- `g102-polo-jaguar-iptch-promocion-2027.webp` — 0.25 MiB.
- `g103-polo-escolar-con-jaguar-dorado.webp` — 0.24 MiB.
- `g104-polo-jaguar-verde-y-dorado.webp` — 0.33 MiB.
- `g105-polo-jaguar-promocion-2027.webp` — 0.24 MiB.
- `g106-polo-jaguar-promocion-2027-variante-1.webp` — 0.26 MiB.
- `g107-polo-promocional-jaguar-2027.webp` — 0.25 MiB.
- `g108-polo-academico-con-jaguar-dorado.webp` — 0.25 MiB.
- `g109-polo-jaguar-promocion-2027-variante-2.webp` — 0.28 MiB.

**Serie h (3)**
- `h01-hoodie-iptch-en-chenille-y-bordado-dorado.webp` — 0.06 MiB.
- `h02-hoodie-insignia-circular-en-la-manga.webp` — 0.04 MiB.
- `h03-hoodie-promocion-2027-en-la-espalda.webp` — 0.03 MiB.

**Serie i (12)**
- `i01-inspiracion-externa-01-polo-de-promocion.webp` — 0.25 MiB.
- `i02-inspiracion-externa-02-polo-de-promocion.webp` — 0.07 MiB.
- `i03-inspiracion-externa-03-polo-de-promocion.webp` — 0.18 MiB.
- `i04-inspiracion-externa-04-polo-de-promocion.webp` — 0.15 MiB.
- `i05-inspiracion-externa-05-polo-de-promocion.webp` — 0.21 MiB.
- `i06-inspiracion-externa-06-polo-de-promocion.webp` — 0.15 MiB.
- `i07-inspiracion-externa-07-polo-de-promocion.webp` — 0.17 MiB.
- `i08-inspiracion-externa-08-polo-de-promocion.webp` — 0.09 MiB.
- `i09-inspiracion-externa-09-polo-de-promocion.webp` — 0.17 MiB.
- `i10-inspiracion-externa-10-polo-de-promocion.webp` — 0.13 MiB.
- `i11-inspiracion-externa-11-polo-de-promocion.webp` — 0.16 MiB.
- `i12-inspiracion-externa-12-polo-de-promocion.webp` — 0.19 MiB.

**Serie r (9)**
- `r01-insignia-iptch-referencia-principal.webp` — 0.15 MiB.
- `r02-insignia-iptch-segunda-referencia.webp` — 0.20 MiB.
- `r04-varsity-vino-con-bordados-y-composicion-asimetrica.webp` — 0.21 MiB.
- `r05-referencia-de-varsity-puesta-en-modelo.webp` — 0.12 MiB.
- `r06-varsity-frente-y-espalda-referencia.webp` — 0.40 MiB.
- `r08-detalle-class-of-27-con-dos-laureles.webp` — 0.02 MiB.
- `r09-laurel-dorado-en-el-bajo-de-la-espalda.webp` — 0.01 MiB.
- `r10-hoodie-verde-con-iptch-en-chenille-y-diagonal.webp` — 0.06 MiB.
- `r11-polo-verde-con-grafico-diagonal-iptch.webp` — 0.14 MiB.

**Serie v (5)**
- `v01-varsity-class-of-27-con-laureles.webp` — 0.05 MiB.
- `v02-varsity-inicial-gotica-en-chenille.webp` — 0.03 MiB.
- `v03-varsity-escudo-promocion-2027.webp` — 0.03 MiB.
- `v04-varsity-laurel-dorado-en-la-espalda.webp` — 0.03 MiB.
- `v05-varsity-emblema-circular-en-la-manga.webp` — 0.03 MiB.

#### Muestras abiertas visualmente

- `assets/galeria/g046-chaqueta-varsity-promocion-2027-iptch.webp`: tablero compuesto con vistas frontal/trasera y recortes de insignias, tipografía y acabados. Útil para explicar la Varsity; no es foto de prenda producida.
- `assets/galeria/g073-tablero-de-diseno-del-hoodie-promocion-2027.webp`: composición que contiene una captura de una versión anterior de la portada y módulos de productos. Es referencia de una iteración anterior; el configurador visible en esa captura está retirado y no debe reconstruirse.
- `assets/galeria/g091-polo-iptch-jaguar-y-promocion-2027-thumb.webp`: miniatura de Polo con jaguar; el archivo de tamaño completo está en `assets/galeria/g091-polo-iptch-jaguar-y-promocion-2027.webp`.

No se abrieron individualmente los 134 archivos completos ni todas sus miniaturas. La clasificación restante se apoya en rutas/nombres, árbol Git y muestras visuales; requiere selección individual antes de elegir recursos definitivos para una composición nueva.

### 4. Material Lab — nueve referencias textiles

`assets/material-lab/PROVENANCE.md` registra nueve referencias visuales aportadas. Las clasifica como **VISUAL TEXTILE REFERENCE** y aclara que no son pruebas de composición, GSM, muestras físicas solicitadas ni aprobadas.

| Archivo | Tamaño | Identificación del registro de procedencia | Estado |
|---|---:|---|---|
| `assets/material-lab/01-pique-forest-green.avif` | 0.20 MiB | Piqué verde oscuro · Polo (descripción del registro; AVIF no pudo previsualizarse con el visor utilizado). | Referencia visual; no muestra física aprobada. |
| `assets/material-lab/02-french-terry-green.webp` | 0.16 MiB | French Terry loopback · Hoodie. | Referencia visual; no muestra física aprobada. |
| `assets/material-lab/03-melton-forest-green.webp` | 0.10 MiB | Melton forest · cuerpo Varsity. | Referencia visual; no muestra física aprobada. |
| `assets/material-lab/04-twill-cream.webp` | 0.09 MiB | Sarga crema · referencia de mangas Varsity. | Referencia visual; no muestra física aprobada. |
| `assets/material-lab/05-chenille-green-gold-cream.webp` | 1.10 MiB | Chenille verde/oro/marfil; inspección visual: parche con letra sobre base textil. | Referencia visual; no muestra física aprobada. |
| `assets/material-lab/06-render-class-of-27.webp` | 0.03 MiB | Detalle de `site_image_002.webp`, render propio de la Varsity. | Render; no es una foto de tela. |
| `assets/material-lab/07-rib-green-cream-gold.jpg` | 0.28 MiB | Rib tricolor · cuello, puños y cintura. | Referencia visual; no muestra física aprobada. |
| `assets/material-lab/08-single-jersey-ochre.jpg` | 0.10 MiB | Single Jersey dorado · referencia para forro. | Referencia visual; no muestra física aprobada. |
| `assets/material-lab/09-render-laurel.webp` | 0.02 MiB | Detalle de `site_image_002.webp`, render propio de la Varsity. | Render; no es una foto de tela. |

Se inspeccionaron visualmente los archivos 05 (chenille) y 06 (tackle twill). La ficha de procedencia cubre los nueve nombres y usos; no se verificaron físicamente los tejidos ni sus parámetros.

### 5. Otros recursos visuales

#### Imágenes heredadas de sitio
- `assets/site_image_001.webp` — 0.05 MiB; recurso heredado, función/vigencia pendientes de comprobar antes de reutilizar.
- `assets/site_image_002.webp` — 0.43 MiB; recurso heredado, función/vigencia pendientes de comprobar antes de reutilizar.
- `assets/site_image_003.webp` — 0.24 MiB; recurso heredado, función/vigencia pendientes de comprobar antes de reutilizar.
- `assets/site_image_004.webp` — 0.26 MiB; recurso heredado, función/vigencia pendientes de comprobar antes de reutilizar.
- `assets/site_image_005.webp` — 0.14 MiB; recurso heredado, función/vigencia pendientes de comprobar antes de reutilizar.
- `assets/site_image_008.webp` — 0.17 MiB; recurso heredado, función/vigencia pendientes de comprobar antes de reutilizar.
- `assets/site_image_009.webp` — 0.08 MiB; recurso heredado, función/vigencia pendientes de comprobar antes de reutilizar.
- `assets/site_image_010.webp` — 0.14 MiB; recurso heredado, función/vigencia pendientes de comprobar antes de reutilizar.
- `assets/site_image_011.webp` — 0.12 MiB; recurso heredado, función/vigencia pendientes de comprobar antes de reutilizar.
- `assets/site_image_012.webp` — 0.08 MiB; recurso heredado, función/vigencia pendientes de comprobar antes de reutilizar.
- `assets/site_image_013.webp` — 0.05 MiB; recurso heredado, función/vigencia pendientes de comprobar antes de reutilizar.

#### Diagramas SVG
- `assets/material-chenille-concept.svg` — 925 bytes; esquema vectorial de material, no fotografía.
- `assets/material-french-terry-loopback.svg` — 779 bytes; esquema vectorial de material, no fotografía.
- `assets/material-pique-concept.svg` — 791 bytes; esquema vectorial de material, no fotografía.

#### Referencia documental

- `docs/referencias/direccion-visual-promocion-2027.webp` — 1.39 MiB; recurso visual de insignia/escudo usado como referencia. No prueba por sí mismo oficialidad actual ni aprobación para reproducción.

### 6. Archivo comprimido de referencias

- `referencias_imagens.zip` está presente en la raíz (5.87 MiB). El índice documental lo describe como un ZIP con 18 referencias visuales del IPTCH.
- El archivo ZIP no está incluido en el recuento de 300 imágenes individuales, porque sus archivos internos no aparecen como entradas separadas del árbol Git.
- **No se pudo descomprimir ni revisar su contenido individual en esta sesión.** Debe inspeccionarse antes de afirmar que esas 18 referencias faltan o solicitar nuevas fotografías. No se presupone que sus imágenes sean finales ni que no dupliquen recursos ya extraídos.

### 7. Evaluación y límites

- **Utilidad:** existen recursos para los tres productos principales, una galería amplia, detalles de prenda, referencias textiles, identidad y escenas conceptuales. No se debe afirmar que el repositorio carece de imágenes sin revisar esta colección primero.
- **Calidad visual observada:** las cinco PNG, los tres `modelos_*` y las muestras `g046`, `g073`, `g091`, chenille y tackle twill tienen detalle legible en vista previa. Eso no acredita resolución de impresión, autenticidad, exactitud de insignias ni aprobación.
- **Peso:** las cinco PNG aportadas pesan aproximadamente 2.2–2.6 MiB cada una; los tres modelos WebP aproximadamente 1.5–1.7 MiB; los 134 archivos completos de galería ocupan aproximadamente 46.92 MiB y sus miniaturas 6.45 MiB. El tamaño por sí solo no demuestra calidad.
- **Procedencia:** los cinco PNG no tienen ficha de procedencia individual en el árbol inspeccionado. Los nueve textiles sí tienen `PROVENANCE.md`. Los archivos `i01–i12` se identifican por nombre como inspiración externa; confirmar fuente/licencia antes de uso público.
- **Estado:** no se asigna a ninguna imagen el estado final/aprobado por defecto. Las cinco PNG y los tres modelos son renders conceptuales; los textiles son referencias visuales; galería y `site_image` requieren revisión contextual; las miniaturas son derivados.
- **Duplicados:** no se realizó comparación completa por hash/píxeles entre carpetas. Los pares original/miniatura son intencionales; no borrar por semejanza de nombre o contenido.
- **Dimensiones:** no se midieron automáticamente las dimensiones de los 300 archivos. No inferir resolución de impresión a partir de bytes o miniaturas.

### 8. Regla antes de solicitar nuevas fotografías

Antes de afirmar que falta una fotografía o pedirla al usuario:
1. Inspecciona el árbol y el inventario de `main`, la única rama de trabajo.
2. Revisa imágenes de `assets/`, carpetas de referencias, imágenes aportadas anteriormente, galería, miniaturas, SVG y archivos comprimidos presentes.
3. Abre visualmente los candidatos pertinentes y evalúa contenido, nitidez, encuadre, resolución, formato, peso, procedencia, licencia y utilidad para la composición concreta.
4. Distingue render conceptual, fotografía real, referencia externa, imagen histórica, original, miniatura y recurso aprobado.
5. Compara duplicados reales antes de marcar un archivo como redundante.
6. Solo después registra una necesidad concreta en `docs/gestion/IMAGENES-PENDIENTES.md`. Si un archivo comprimido o recurso no pudo revisarse, informa esa limitación; no afirmes que la imagen no existe.

### 9. Estado de este inventario

- Recuento de árbol Git: 300 archivos visuales individuales (297 raster y 3 SVG).
- Cinco PNG previas y tres imágenes `modelos_*`: inspección visual individual realizada.
- Muestras de galería, Material Lab, escudo de referencia y `site_image_001`: inspección visual representativa, no completa.
- 134 archivos completos y 134 miniaturas: inventariados por ruta, nombre y tamaño; revisión individual pendiente.
- ZIP de 18 referencias: presente, no descomprimido ni evaluado.
- No se eliminó ni modificó ningún archivo visual durante esta auditoría.


## Verificación no realizada

- No se ejecutaron npm, Vitest, build local ni Playwright desde esta conversación.
- No se hizo prueba táctil en un teléfono físico.
- No se hizo una revisión visual en navegador de Pages después del despliegue asociado al commit integrado.
- No se usaron Skills externas durante esta migración; su disponibilidad debe comprobarse en cada sesión.
- El inventario visual documentado cubre 300 archivos individuales del árbol (297 raster y 3 SVG). Se inspeccionaron visualmente las cinco PNG anteriores, los tres modelos principales y muestras representativas de galería y materiales; no se inspeccionó cada uno de los 300 recursos. El ZIP de 18 referencias está presente, pero no se pudo descomprimir en esta sesión.

## Próxima acción

Continuar la siguiente tarea directamente en `main`. Al comenzar, leer `CLAUDE-WEB.md` y las reglas pertinentes desde `main`, confirmar su HEAD y trabajar/guardar los cambios en esa misma rama. No crear ramas ni Pull Requests.
