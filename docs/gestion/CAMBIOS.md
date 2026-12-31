> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../BRIEF-IMPECCABLE.md). Este archivo aporta: Registro cronológico de cambios. Sirve para entender la evolución y evitar repetir errores; las entradas no son órdenes actuales ni una lista de funcionalidades a restaurar. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# Registro de cambios · IPTCH Promoción 2027

> **Registro histórico:** cada entrada describe lo ocurrido en su momento y no necesariamente el estado actual. La directriz vigente para Claude Web está en [CLAUDE-WEB.md](../../CLAUDE-WEB.md). Consulta el [índice documental](../README.md), los [pendientes](PENDIENTES.md) y la [especificación maestra](../especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027%20%281%29.md).
>
> Las entradas sobre el antiguo configurador Varsity, la distribución de insignias, SVG y arquitectura multipágina documentan decisiones pasadas. No son órdenes para restaurar funciones o recursos. «Personalizar tu Varsity» está retirada; Parches permanece independiente.

## Correcciones de la revisión · 31-12-2026
- Pie de Inicio y fichas con enlaces a Materiales, Parches, Comunidad, Identidad y Transparencia; la barra inferior usa los mismos iconos en toda la web.
- Identidad ya no dice que las tres prendas llevan la insignia; Parches no fija el motivo personal en el pecho derecho.
- Transparencia: fecha al día y tabla apilada en el teléfono. Materiales: sin fotos repetidas. Taller: sin total ni número de estudiantes inventados.
- `configurador.html` con el estilo de la web y `404.html` nuevo.

## Espalda del Polo · 31-12-2026
- **Decisión:** Cristhian eligió la espalda hecha con Google Flow frente a otra de Hugging Face (FLUX.2).
- **Diseño:** un solo jaguar que empieza en la parte baja de la espalda y sale al frente por el hombro derecho. La manga lleva la misma insignia del frente. Es una imagen generada, no una prenda fabricada.
- **En la web:** `public/vivo/img/polo-espalda.webp`. El Polo ya gira en la portada y en su ficha, como las otras dos prendas. Sale `polo-espalda-marco.webp`.

## Imágenes con sentido · 31-12-2026
- **Encargo:** cambiar, modificar o quitar las imágenes que no tienen sentido (Cristhian).
- **Regla:** una imagen entra si enseña algo de la propuesta. Sin nada propio que mostrar, la página va sin foto.
- **Fuera:** las siete fotos de banco en uso (birretes, cuaderno, cajas, papel antiguo, máquina de coser, carretes y helecho) y toda la carpeta `assets/editorial/` (7,4 MB). Siguen en el historial de Git.
- **Comunidad:** la cabecera muestra a los dos modelos con el Polo.
- **Identidad:** la cabecera es la insignia; más abajo se ve bordada en la manga del Hoodie, recorte de `site_image_004.webp`. La paleta cuelga como estandartes.
- **Transparencia:** las tres prendas en la cabecera y «Qué son las imágenes» en lugar de los créditos.
- **Parches:** tres parches grandes en la cabecera y la Varsity completa con el de Soldadura, como ejemplo.
- **Materiales:** 04 y 05 son ahora detalles de la Varsity (manga crema e I gótica). Antes se veían una sarga que no es el material y una letra S ajena.
- **Fabricante, Herramientas y Archivo:** sin foto.
- **Portada a 320 px:** la placa y sus dos botones caben enteros por encima de la barra inferior.

## Parches de las doce especialidades · 27-12-2026
- **Encargo:** «colócalas en la web» (Cristhian, tras ver los doce parches).
- **Imágenes:** `assets/parches/`, 320 y 640 px, con fondo transparente. Son renders propios con aspecto de bordado; el proceso está en Central Brain (`PROJECTS/IPTCH/PARCHES.md`).
- **Parches:** las especialidades van primero y con su imagen; los diez motivos personales siguen sin dibujo. La cabecera muestra el parche de Soldadura en la manga y sale la banda con la foto del libro.
- **Inicio:** al tocar una especialidad aparece su parche. La imagen se descarga solo entonces.
- **Ubicación:** «en una manga, falta decidir cuál». El montaje es solo un ejemplo (Cristhian, 26-12-2026).
- **Rótulo:** propuesta digital, sin fabricar ni aprobar.

## Portada resistente y textos por confirmar · 27-12-2026
- **Carga:** la prenda se ve desde el principio y el lienzo aparece cuando ya dibujó. Primero se carga la hora visible; las otras, después.
- **Fallos:** si falta el decorado o el frente de una prenda, la portada pasa al modo sencillo; si falta una sombra o una espalda, sigue sin ella. Si el teléfono descarta el lienzo, se crea otro (hasta tres veces).
- **Internet lento:** la portada usa miniaturas propias (`*-mini.webp`) y las fotos de más abajo esperan a que se vea la prenda.
- **Teléfonos pequeños:** la prenda termina donde empiezan las miniaturas.
- **Textos:** Participar presenta el proceso como propuesta; Selmond deja de figurar como responsable porque no está contratado; Transparencia incluye el permiso pendiente de la insignia.

## Estabilidad, contraste y equipos lentos · 27-12-2026
- **Saltos al cargar:** el contenido reserva la altura de la pantalla; el pie ya no aparece arriba y baja de golpe (CLS de 0,51 a 0 con los scripts retrasados, en Inicio y las fichas).
- **Contraste y nombres accesibles:** verde de acento `#086B47` sobre crema, texto blanco en las etiquetas sobre raso, y puntos y fotos del Archivo con el mismo nombre que se ve. La tabla de Transparencia se recorre con teclado.
- **Portada:** si el equipo sigue por debajo de unos 14 cuadros por segundo con la resolución mínima, la escena se queda quieta y solo se redibuja al cambiar de prenda.

## Diseño «Jornada» en la web pública · 27-12-2026
- **Encargo:** «sube todo en main del repo de iptch» (Cristhian).
- **Nuevo:** `public/vivo/` (Inicio, Colección, tres fichas y Participar), `src/styles/jornada.css`, `scripts/decorado/` y [SISTEMA-DISENO-JORNADA.md](../tecnico/SISTEMA-DISENO-JORNADA.md).
- **Eliminado:** las páginas React de Inicio, Colección y fichas; `Lookbook`, `AnnotatedGarment`, `Laurel`, React Bits, Motion y Radix Tabs.
- **Cambiado:** colores, letra, cabecera, barra móvil y pie de las demás páginas; las imágenes para compartir; Identidad usa la insignia auténtica recortada y una foto del Hoodie, sin la biblioteca del castillo de Chantilly ni el claustro.
- **Direcciones:** `coleccion.html`, `polo.html`, `varsity.html`, `hoodie.html` y `configurador.html` redirigen a la vista nueva.
- **Participar:** «en preparación»; no guarda ni simula votos.
- **Pruebas:** el mínimo de fotos externas baja de 15 a 9 a propósito: las páginas principales usan las prendas y los modelos, no fotos de banco.

## Correcciones tras la auditoría · 26-12-2026
- **Marcas ajenas:** se retiraron de `assets/material-lab/` las fotos 06 («Delaware Valley University») y 09 (laurel parecido al de Fred Perry). Las sustituyen dos detalles del render propio de la Varsity; el acceso a Parches de Inicio usa la foto de laurel natural ya acreditada.
- **Polo:** la insignia va en la manga derecha de quien lo viste, como en el render y en la decisión del usuario.
- **Enlaces compartidos:** `scripts/compartir/etiquetas.ts` añade en el build las etiquetas `og:` y `twitter:` a cada página. Las cuatro imágenes de `assets/compartir/` se generan con `node scripts/compartir/generar-imagenes.mjs`.
- **Especialidades:** Inicio, Parches e Identidad muestran las doce activas según el usuario, no cinco. Se llaman «especialidades» porque cuatro son de perito. Nombres exactos por confirmar con el instituto.
- **Descripciones** de las tres prendas: ya no dicen «Dibujo técnico anotado».

## Evolución académico-institucional y móvil · 19-12-2026 (fase 3)
- **Nuevo:**
  - `src/styles/ornament.css`;
  - `src/components/ui/{Laurel,Lookbook}.tsx`;
  - `src/components/reactbits/{BlurText,TiltedCard,Stack}.tsx` y `LICENSE.md`;
  - `assets/modelos/` (8 fotos × 3 anchos);
  - 11 fotos nuevas en `assets/editorial/`.
- **Eliminado:**
  - `proceso.html`, `ProcessPage.tsx` y `stages.ts`;
  - `GarmentFlat.tsx` y `PatchArtwork.tsx`;
  - 5 fotos de la fase 2 y la entrada sin uso `textil-rib`.
- **Cambiado:**
  - Inicio (hero en arco, colección, bachilleres);
  - Parches (teselas, filtro «Bachilleres», sin tabla de fuentes);
  - Identidad (capa «Bachilleres»);
  - Transparencia (sin fuentes académicas);
  - fichas (cabecera con modelos, lookbook, puntos sobre el render);
  - `SiteHeader` (barra inferior móvil);
  - las HTML (`viewport-fit=cover`), con precarga de la foto del hero en `index.html`;
  - `RouteApp` (Inicio bajo demanda).
- **Pruebas:**
  - e2e: hero, movimiento reducido, parches, índice (13 enlaces), ausencia de Proceso y barra móvil;
  - Vitest: fotos sin uso y mínimo de 15 fotos externas.

## Evolución visual editorial · 18-12-2026 (segunda fase)
- **Nuevo:**
  - `src/data/editorialImages.ts` con su prueba;
  - `src/components/ui/{EditorialPhoto,PhotoInterlude}.tsx`;
  - `scripts/editorial/procesar-fotos.mjs`;
  - `assets/editorial/` (27 WebP de 9 fotos).
- **Cambiado:**
  - `tokens.css` (serif display, `oxblood`, escala), `base.css`, `components.css`, `pages/home.css`, `pages/interior.css`;
  - `PageHead` (variantes `split`/`cover`);
  - todas las páginas con cabecera;
  - `HomePage` (hero fotográfico, tarjetas, banda);
  - `TransparencyPage` (créditos fotográficos);
  - las 14 entradas HTML (pesos de Source Serif 4 y favicon).
- **Accesibilidad:**
  - foco visible sobre crema;
  - objetivos táctiles de 44 px en pie, migas y marca;
  - nombre accesible de la marca igual al texto visible;
  - contraste de detalles dorados sobre crema.
- **Pruebas:** e2e del hero y de movimiento reducido actualizadas; nueva prueba de fotos editoriales.

## Evolución integral «Hilván» · 18-12-2026
- **Archivos:**
  - `src/styles/*` (`tokens.css`, `base.css`, `components.css`, `pages/home.css`, `pages/interior.css`)
  - `src/pages/*`
  - `src/components/garments/*`, `src/components/ui/*`
  - `src/data/{garmentNotes,siteMap,stages,decisions,archive}.ts`
  - las 15 entradas HTML
- **Cambio:** nueva dirección creativa y sistema de diseño, con todas las páginas reconstruidas.
- **Retirado:**
  - el configurador y su store;
  - `PageHero` y `pageHeroes`;
  - los estilos antiguos (`index.css`, `home-page.css`, `design-system.css`, `assets/gallery.css`, `assets/visual-polish.css`);
  - las fotos de modelos generados con IA del hero de Inicio.
- **Motivo:** el brief IPTCH-EVOLUCION-INTEGRAL pide una identidad propia, no presentar propuestas como hechos y no construir la experiencia alrededor de renders.

## Arquitectura multipágina
- **Archivos:** `src/app/RouteApp.tsx`, `src/app/PageFrame.tsx`, `src/main.tsx`, entradas HTML y `vite.config.ts`.
- **Cambio:** Inicio breve y páginas independientes para Colección, Polo, Varsity, Hoodie, Materiales, Parches, Configurador, Proceso, Identidad, Herramientas, Fabricante y Transparencia.
- **Motivo:** cumplir la nueva arquitectura de la sección 30 sin eliminar `galerias.html`.
- **Implementación:** rutas por archivo HTML, componentes de página compartidos y módulos cargados bajo demanda con React.lazy/Suspense.
- **Dependencias:** se reutilizan React, Vite y Radix existentes; no se añadió una librería de routing.

## Navegación y accesibilidad
- **Archivos:** `src/components/layout/SiteHeader.tsx`, `src/app/PageFrame.tsx`, `src/styles/index.css`.
- **Cambio:** navegación por páginas reales, enlace para saltar al contenido, estado activo mediante aria-current y menú móvil que cierra al navegar.
- **Motivo:** la antigua navegación por anclas dejó de corresponder a la estructura multipágina.
- **Implementación:** enlaces HTML y atributos accesibles; páginas conservan rutas directas y recarga.

## Catálogo académico y parches
- **Archivos:** `src/data/academicPrograms.ts`, `src/data/patches.ts`, `src/features/personalization/PatchGalleries.tsx`.
- **Cambio:** cinco bachilleratos nombrados según fuente pública reciente, diez motivos personales diferentes y asociación por IDs estables.
- **Motivo:** evitar nombres inventados y tarjetas académicas genéricas.
- **Implementación:** los programas históricos no confirmados quedan ocultos; las tarjetas académicas muestran el nombre completo y estado pendiente; los motivos personales usan iconos diferentes y se etiquetan como conceptos.
- **Dependencias:** Embla, Motion y Lucide existentes.

## Configurador Varsity
- **Archivos:** `src/features/personalization/VarsityConfigurator.tsx`, `src/data/garment-placement.ts`.
- **Cambio:** se separa la fotografía conceptual sin capas de la previsualización técnica SVG 2D.
- **Motivo:** no superponer parches sobre fotos que ya contienen arte antiguo.
- **Implementación:** la vista técnica distingue insignia izquierda, parche académico derecho y parche personal en pecho derecho; los enlaces de Parches pasan el programId al configurador.
- **Límite:** es una distribución conceptual, no un patrón industrial ni una muestra aprobada.

## Productos y materiales
- **Archivos:** `src/data/products.ts`, `src/data/materials.ts`, `src/components/layout/MaterialLab.tsx`.
- **Cambio:** Polo definido como poliéster 100% apto para sublimación; Varsity como Melton lana/nylon 80/20 y manga PU mate tipo gamuza de 0.8 mm; nueve referencias textiles centralizadas.
- **Motivo:** corregir contradicciones con la especificación maestra.
- **Implementación:** materiales tienen producto asociado y estado de referencia visual; la referencia de twill no se presenta como la manga aprobada; la foto de Chenille con letra S no se presenta como arte final de la I.
- **Límite:** gramajes, composición y acabados siguen pendientes de ficha y muestra física.

## Galería y recursos
- **Archivos:** `galerias.html`, `src/components/layout/HeroSection.tsx`.
- **Cambio:** aviso conceptual visible, etiquetas de estado, contadores derivados del contenido y rutas PNG correctas para los tres modelos históricos.
- **Motivo:** evitar afirmar que los renders son prendas fabricadas y corregir tres rutas inexistentes WebP.
- **Implementación:** contadores de categorías calculados desde tarjetas/slots; las imágenes faltantes se enlazan a los PNG que existen en assets.
- **Verificación de rutas:** se comprobaron 275 referencias locales únicas de la galería; no quedaron referencias rotas entre las 281 ocurrencias revisadas.

## Herramientas, privacidad y fabricante
- **Archivos:** `src/features/tools/ToolsSection.tsx`, `src/stores/personalization-store.ts`, `src/app/RouteApp.tsx`.
- **Cambio:** checklist y comparación alineados con las especificaciones; el nombre de ejemplo no se guarda en localStorage; se explican las declaraciones de Selmond como no verificadas.
- **Motivo:** proteger el dato de ejemplo y evitar cifras presentadas como hechos auditados.
- **Preservación:** la herramienta de presupuesto preexistente se mantiene; no se crea una segunda.

## Pruebas registradas
- Vitest/Testing Library: 5 tests anteriores pasaron en workflow #62; el nuevo test de catálogo y referencias se incorporó después.
- Build TypeScript + Vite: completó correctamente en workflow #70 (commit `ed94305`); esa ejecución se canceló durante la instalación de Chromium antes de E2E y despliegue.
- Workflow #77: unit tests pasaron; build fue cancelado por un push posterior.
- El estado del workflow más reciente debe revisarse antes de declarar QA final; no se afirma aquí que Playwright ni el despliegue de la última revisión estén completados.

- Se añadieron source records académicos, históricos y de Selmond con fecha de consulta, alcance y limitaciones.
- Se registran por separado cuatro peritos históricos como categoría oculta; no se mezclan con bachilleratos ni se publican como oferta vigente.
- La página de Parches usa el encabezado YOUR FIELD. YOUR PATCH. y cada tarjeta ofrece enlace al configurador con su programId o id personal.
- La vista de Identidad enlaza la insignia de referencia al archivo de Galería.

- Workflow #80 (commit ee99d99): unit tests, build, E2E, subida de capturas, configuración de Pages, subida del build y despliegue completados correctamente.
- Se centralizaron las fuentes académicas e industriales en `src/data/sources.ts`; se conservan cuatro peritos históricos ocultos y separados de los bachilleratos.

- Las tarjetas académicas muestran el sourceLabel y distinguen la mención en fuente pública de la confirmación pendiente de oferta 2027; el configurador conserva la misma advertencia al recibir un programId.
- Workflow #82 (commit 3be6f9a): unit tests, build, Playwright E2E, capturas visuales y despliegue a GitHub Pages completados correctamente.

- Los productos, referencias textiles y ubicaciones de parches ahora enlazan con el registro central de la especificación maestra mediante `sourceId/sourceIds`.
- Las coordenadas de los tres slots de Varsity se centralizaron y alimentan la vista SVG técnica; no quedan duplicadas en el JSX.
- Se detallaron las condiciones públicas de Selmond: 100% anticipado en primer pedido, posible 30% para clientes recurrentes estables, crédito/reembolso de muestras sujeto a mínimos y plazos específicos de Varsity.

- Workflow #84 (commit d1b5483): unit tests, build, Playwright E2E, capturas visuales y despliegue completados correctamente.
- La ficha del fabricante ahora detalla el 100% anticipado del primer pedido, la condición de hasta 30% para relaciones recurrentes estables, el saldo antes del envío y el posible reembolso/crédito de muestras sujeto a mínimos, siempre como declaraciones de Selmond y no condiciones obtenidas por IPTCH.

## Referencias visuales y funcionales Visual Experience 2.1
- **Especificación:** se documentan Atelier Nord, OUTFIT y Salsa Apparel como las tres referencias obligatorias, con funciones y exclusiones adaptadas a IPTCH en la sección 3.1.
- **Build:** se elimina la importación TypeScript no utilizada en src/components/layout/PatchArtwork.tsx, que impedía el build de producción del workflow #95.
- **QA:** el commit previo 3b7cf4c tuvo tests unitarios correctos, pero el build falló por TS6133; la siguiente ejecución debe validar este arreglo antes de declarar Pages actualizado.
- Se amplía el alcance 9.2 del configurador: se definen las bases FRONT, BACK y SLEEVE DETAILS limpias, sus condiciones de consistencia y las capas 2D con anclajes normalizados. Se comprobó visualmente que los recursos actuales de Varsity contienen diseños incorporados y no pueden servir como fondos de capas.
- Hasta integrar esas bases, se mantiene la foto conceptual sin capas y la vista técnica SVG separadas; no se inventa una simulación fotográfica ni se superponen parches sobre imágenes antiguas.

## Auditoría de pendientes y estado real · 7 de diciembre de 2026
- **Documentación:** `PENDIENTES.md` reorganizado en implementación confirmada, cola de verificación, documentación y confirmaciones externas. Los puntos de verificación no se presentan como bugs confirmados.
- **Parches:** se verificó que existen diez motivos personales y cinco emblemas académicos SVG; siguen siendo conceptos lineales, no artes textiles finales aprobados. No se declara terminada la tarea de arte.
- **Configurador:** el modo técnico sí refleja selecciones mediante SVG; el modo fotográfico no aplica capas. Las bases FRONT/BACK actuales contienen diseños y SLEEVE DETAILS es una composición de referencia. La implementación fotográfica por capas sigue pendiente de recursos limpios.
- **Estado persistido:** el store Zustand mantiene IDs seleccionados, nombre, vista y modo; el nombre no se persiste. El reinicio vuelve a los valores iniciales. Falta validar el flujo completo en navegador en los distintos viewports.
- **Workflow #98 (commit `afd0af7`):** unit tests, build, Playwright E2E, capturas visuales y despliegue a GitHub Pages completados correctamente. Se verificaron 3 archivos de tests aprobados; el job terminó en éxito.
- **Workflow #97 (commit `098576e`):** terminó en `startup_failure`; no debe contarse como ejecución de pruebas.
- **Limitación:** no se ha recibido insignia institucional oficial, aprobación de artes ni las tres bases fotográficas limpias. No se simulan ni se marcan como completadas.

- Se ampliaron las pruebas del store para verificar que los IDs de parches sobreviven a los cambios Front/Back/Details y que el reinicio restablece también vista y modo de previsualización.
- Se añadieron pruebas E2E del configurador: selección por query string, persistencia de las selecciones al alternar vistas y reinicio de los valores visibles. Estas pruebas quedan sujetas al resultado del workflow generado por este commit.


## Evolución de dirección visual y organización · 7 de diciembre de 2026
- Se incorporó la referencia visual compartida por el usuario en `docs/referencias/direccion-visual-promocion-2027.webp` y se documentó como dirección principal de evolución.
- Se aplicó una primera capa de identidad visual global: verde bosque, oro antiguo, marfil cálido, tipografía editorial serif, botones redondeados, bordes suaves y mayor coherencia en navegación, titulares, tarjetas y hero.
- El hero ahora comunica «Más que una generación. Una identidad.» y conserva el carrusel de prendas y sus animaciones existentes.
- Se reorganizó documentación en `docs/gestion/`, `docs/tecnico/`, `docs/especificaciones/` y `docs/referencias/`; se añadió `docs/README.md`.
- Los HTML de entrada y configuración permanecen en raíz porque Vite los usa como entradas multi-page. No se movieron recursos usados por el código.
- **Límite:** es la primera pasada del sistema visual; falta revisar página por página y validar la referencia con capturas reales. No se sustituyeron fotografías ni se inventaron nuevos diseños de prendas.


## Diagnóstico de interrupción y continuación visual · 7 de diciembre de 2026
- **Workflow #116 (commit `c5c9270`):** Vitest y build de producción pasaron; Playwright ejecutó 14 pruebas y 13 pasaron. La única falla fue el test del checklist de calidad: el propio `addInitScript` volvía a escribir el almacenamiento malformado en cada recarga, borrando la selección válida antes de verificar persistencia. Se corrigió el test para sembrar el dato inválido una sola vez por sesión; no se cambió el comportamiento de almacenamiento de la herramienta.
- **Dirección visual:** se tomó como guía la referencia aportada, archivada en `docs/referencias/direccion-visual-promocion-2027.webp`. Se añadió al Inicio una franja editorial marfil con tres accesos fotográficos a Material Lab, Parches y Configurador, usando recursos locales ya existentes y textos breves. La novena referencia textil (bordado de laurel dorado) se reutiliza desde `assets/material-lab/09-gold-laurel-embroidery.webp`; no se crea otra copia.
- **Alcance:** se conserva el hero, el carrusel, la navegación, las páginas multipágina y las herramientas existentes. El nuevo bloque se adapta a móvil en composición horizontal imagen/texto y respeta `prefers-reduced-motion`.
- **Verificación pendiente:** ejecutar nuevamente Playwright y confirmar el workflow completo antes de afirmar que GitHub Pages se publicó.

## Material Lab · segunda pasada editorial · 7 de diciembre de 2026
- **Archivo:** `src/styles/index.css`.
- **Cambio:** se amplió la macrofotografía principal y se trasladaron las nueve referencias a una franja editorial inferior; en escritorio se muestran en una retícula de nueve muestras con etiquetas legibles.
- **Dirección:** la franja utiliza marfil cálido y tarjetas verde bosque con acento dorado, reforzando la continuidad de la referencia visual de Promoción 2027.
- **Responsive:** en tablet y móvil se conserva el carrusel táctil existente; no se reemplazó Embla ni se alteró la selección de muestras.
- **Preservación:** se mantienen los nueve materiales, sus datos, estados, fichas técnicas, zoom, cross-fade y avisos de muestra física pendiente.
- **Verificación:** cambio CSS únicamente; pendiente confirmar build y revisión visual en el navegador después del despliegue.


## Gobierno documental y autonomía creativa · 9 de diciembre de 2026

- **Directriz principal:** el README raíz se establece como punto de entrada para Claude y establece libertad creativa, autonomía y responsabilidad sobre el producto.
- **Identidad:** se autoriza evolucionar profundamente el lenguaje visual de I.P.T.CH · Promoción 2027, manteniendo su esencia y el propósito institucional. No es obligatorio conservar decisiones visuales antiguas si existe una solución superior.
- **Skills:** se explicita el aprovechamiento real de las capacidades disponibles, incluyendo Impeccable como revisión crítica anti-genérica, junto con skills de criterio visual, prototipado, animación y rendimiento. No se impone un orden rígido de herramientas.
- **Herramientas:** se documenta el uso autónomo de GitHub, Figma, Playwright, Supabase y otras integraciones disponibles, respetando permisos, seguridad y necesidad real.
- **Referencias:** se enlazan la dirección visual principal y el ZIP con 18 imágenes del IPTCH. Se exige analizar y reinterpretar, no copiar literalmente.
- **Documentación:** se conectan los documentos con enlaces relativos directos. Los manuales y auditorías antiguos quedan identificados como contexto histórico cuando sus instrucciones visuales contradicen la directriz vigente.
- **Alcance:** cambios documentales únicamente; no se modificaron componentes, estilos, recursos de imagen ni funcionalidades.


## Dirección de producto y autonomía ampliada · 8 de diciembre de 2026
- **Objetivo principal:** la web debe presentar y explicar el proyecto y la colección propia del usuario para Promoción 2027. No se limita a un catálogo; puede añadir secciones y experiencias que ayuden a contar el concepto, las prendas, las decisiones de diseño y el proceso.
- **Comunidad:** se define como espacio diferenciado para explorar propuestas de compañeros. El grado es fijo en 12° y el grupo/sección se recoge en un campo de texto libre. La página y su formulario actual son una base rediseñable; una vista previa local no equivale a una publicación.
- **Ampliación de contenido:** se autoriza añadir información de empresa/fabricante, materiales, costes y planificación, con estimaciones y datos provisionales claramente etiquetados y sin hacerlos pasar por cotizaciones o hechos confirmados.
- **Libertad estructural y técnica:** la web y su sitemap actuales son una base, no el modelo definitivo. Se pueden replantear secciones, formularios, arquitectura, librerías y dependencias cuando exista una mejora justificada.
- **Documentación alineada:** README, especificación maestra y pendientes actualizados para que las instrucciones nuevas prevalezcan sobre las restricciones históricas incompatibles. No se modificó código de la aplicación en esta actualización.


## Nueva dirección de producto y autonomía de implementación · 9 de diciembre de 2026

- **Objetivo actualizado:** la web debe presentar y explicar el proyecto y la colección propia de Promoción 2027. La colección principal es protagonista; Comunidad es el espacio independiente para propuestas de compañeros; Parches permanece como galería separada.
- **Autonomía de código:** Claude puede modificar, reescribir, sustituir, migrar o retirar cualquier parte del código, componentes, páginas, rutas, estilos, estado, dependencias, framework y arquitectura cuando mejore la experiencia. La implementación actual es una base, no una estructura protegida.
- **Función retirada:** «Personalizar tu Varsity» queda fuera del producto. La futura evolución debe retirar sus CTA, enlaces, rutas, controles, vistas, stores y código exclusivo. No reconstruir el configurador.
- **Parches preservado:** Parches sigue siendo una sección independiente de exploración; no se elimina ni se conecta a una previsualización de Varsity.
- **Sin encargos vectoriales heredados:** no se solicita crear, redibujar, vectorizar o reparar escudos, insignias, letra gótica, parches o ilustraciones SVG. Los pendientes antiguos de este tipo quedan archivados, no activos.
- **Hoja de ruta:** se reemplazó el foco de la lista de pendientes: ya no prioriza reparar vectores ni completar el configurador; prioriza evolución creativa, presentación de la colección, nuevas secciones útiles, Comunidad, Parches y calidad global.
- **Alcance de este cambio documental:** se actualizaron README, especificación maestra, PENDIENTES, índice documental, manual heredado, auditoría de incoherencias y documentos de distribución histórica. No se modificó el código de la aplicación en esta actualización.


## Sistema autónomo de Claude y evolución sin bloqueos de imágenes · 9 de diciembre de 2026

- **Punto de entrada:** se creó `CLAUDE.md` en la raíz como autoridad operativa para Claude Code. El README raíz se reorganizó como presentación del proyecto y mapa de acceso.
- **Reglas modulares:** se creó `.claude/README.md` con la matriz de skills y siete reglas separadas para identidad, dirección visual, imágenes provisionales, animación, ingeniería, calidad e idioma.
- **Skills visuales:** Impeccable queda destacado como skill prioritario para pulir la web, complementado por skills de criterio visual, prototipado y diseño de interfaz.
- **Imágenes:** la ausencia de fotografías definitivas deja de ser un bloqueo. Claude puede usar recursos provisionales, debe documentar en español qué imagen se necesita y registrar su sustitución en `docs/gestion/IMAGENES-PENDIENTES.md`.
- **Movimiento:** se instruye desarrollar transiciones, animaciones y microinteracciones sin depender de fotografías finales.
- **Identidad:** se reafirma verde bosque, dorado/oro antiguo, blanco marfil y crema como ADN cromático reconocible.
- **Documentación anterior:** el manual de ChatGPT se sustituye por un registro histórico con nombre Claude; ya no funciona como directriz activa.
- **Alcance:** cambios documentales y de organización de instrucciones. No se modificó el código de la aplicación ni se retiró todavía la función del configurador.


## Entorno autónomo, continuidad y protecciones · 8 de diciembre de 2026

- **Continuidad:** se crea docs/gestion/ESTADO-TRABAJO.md como resumen operativo verificable entre sesiones.
- **Inicio:** se incorpora la skill auditoria-inicial para revisar repositorio, Git, instrucciones, entorno Claude Code, skills, plugins, dependencias, Playwright y herramientas en entornos nuevos o modificados.
- **Cierre:** se incorpora la skill cierre-sesion para verificar cambios, pruebas y estado y actualizar continuidad sin inventar resultados.
- **Skills:** se añade docs/gestion/INVENTARIO-SKILLS.md para distinguir skills referenciadas, detectadas, leídas, invocables y realmente aplicadas.
- **Reglas:** se incorporan frontmatter paths a las reglas especializadas; identidad y documentación/idioma permanecen globales.
- **Hooks:** SessionStart aporta el estado al contexto; PreToolUse revisa comandos Git destructivos antes de ejecutarlos.
- **Permisos:** se solicita aprobación antes del push remoto y se bloquean force-push, reset hard y git clean.
- **Subagents:** se añaden revisores de solo lectura para arquitectura, accesibilidad y rendimiento.
- **Verificación:** se formalizan viewport móvil y escritorio, Playwright cuando esté disponible, evidencia visual y separación entre pruebas locales, CI y deployment.
- **Dirección visual:** se corrigen referencias activas para que la paleta verde/dorado/marfil/crema sea opcional y pueda descartarse.
- **Alcance:** esta actualización modifica instrucciones, configuración y documentación; no modifica componentes, estilos, assets ni funcionalidades de la web. La auditoría local de skills y herramientas sigue pendiente.


## Migración del sistema documental a Claude Web · 9 de diciembre de 2026

- **Punto de entrada:** se crea `CLAUDE-WEB.md` como guía operativa explícita. Debe abrirse manualmente desde GitHub al comenzar cada sesión; no se afirma carga automática.
- **Reglas portables:** se trasladan las siete áreas de identidad/producto, dirección visual, imágenes provisionales, animación, ingeniería/GitHub, calidad/verificación e idioma a `docs/claude-web/reglas/`.
- **Procedimientos:** auditoría inicial y cierre se convierten en procedimientos Markdown manuales; ya no se presentan como comandos slash o Skills instaladas.
- **Capacidades:** se añade una guía para distinguir lectura, escritura, creación de ramas, commits, PR, Actions y Pages con evidencia de cada sesión.
- **Skills:** se conserva el catálogo como referencias opcionales sujetas a disponibilidad real; Impeccable sigue siendo una opción prioritaria para revisión visual solo si está disponible.
- **Retirada del flujo activo:** `CLAUDE.md`, `.claude/README.md`, reglas automáticas, settings, hooks, scripts de hooks, Skills locales y definiciones de agentes se retiran del flujo Claude Web. La guía anterior se conserva como documento histórico.
- **Decisiones:** se preservan colección protagonista, Comunidad independiente, Parches independiente, configurador retirado, ausencia de ecommerce, veracidad de datos e imágenes provisionales sin bloqueo.
- **Identidad cromática:** verde bosque/dorado/marfil/crema se mantiene como inspiración opcional, reinterpretables o descartables.
- **Alcance:** migración documental y del flujo de trabajo. No se modifican páginas, componentes, estilos, assets, dependencias ni funcionalidades de la web.


## Corrección documental final del PR #10 · Claude Web · 9 de diciembre de 2026

- **Autoridad operativa:** la especificación maestra deja de describir el README raíz como autoridad operativa de Claude. Las secciones 0.1, 27 y 33.3 apuntan a `CLAUDE-WEB.md` y `docs/claude-web/`. También se contextualizó el stack de 1.4 como registro previo que debe contrastarse con la configuración actual.
- **Inicio y colección:** se establece que Polo, Varsity y Hoodie deben mantener presencia clara y reconocible en Inicio. Un rediseño no puede retirar ninguno sin decisión explícita del usuario.
- **Imágenes:** antes de afirmar que falta una fotografía o solicitar otra, se debe inspeccionar el inventario y evaluar contenido, utilidad, calidad, procedencia y estado. El inventario de 300 recursos (297 raster y 3 SVG) se integra en `ESTADO-TRABAJO.md`; se mantiene `IMAGENES-PENDIENTES.md` como registro de huecos concretos.
- **Muestras y limitaciones:** las cinco PNG previas y los tres modelos principales se abrieron visualmente y se clasificaron como renders conceptuales, no como fotos de producto final ni aprobaciones. La galería y miniaturas se inventariaron por ruta/nombre; no se hizo revisión visual individual de los 300 archivos. El ZIP con 18 referencias existe, pero no se pudo descomprimir en esta sesión.
- **Recuento del PR:** la versión auditada antes de esta corrección tenía 40 archivos cambiados: 12 añadidos, 10 modificados, 17 eliminados y 1 renombrado. El traslado de `CLAUDE.md` se clasificó como renombrado y cuenta una sola vez.
- **Alcance:** solo documentación que ya formaba parte del PR; no se modifican imágenes, páginas, componentes, estilos, dependencias ni workflows.


## Sistema obligatorio de selección y aplicación de Skills · 9 de diciembre de 2026

- **Selección operativa:** CLAUDE-WEB.md obliga a analizar cada tarea, identificar sus especialidades, consultar la matriz, seleccionar Skills, verificar disponibilidad, leer instrucciones, aplicarlas, revisar el resultado y registrar el uso real.
- **Matriz:** se crea docs/gestion/MATRIZ-SELECCION-SKILLS.md con combinaciones por diseño UI/UX, frontend, arquitectura, móvil/responsive, animación, rendimiento, prototipado, accesibilidad, depuración, backend e integraciones.
- **Protocolo:** se crea docs/gestion/PROTOCOLO-USO-SKILLS.md con el proceso de nueve etapas y reglas para tareas simples, complejas y multidisciplinarias.
- **Inventario:** INVENTARIO-SKILLS.md pasa a ser catálogo y matriz rápida; distingue referencia, detección, lectura, invocación y aplicación. No se afirma que un nombre documentado esté instalado.
- **Integración:** se actualizan el protocolo de sesiones, docs/README.md y docs/claude-web/README.md para enlazar el sistema y exigirlo antes del trabajo pertinente.
- **Límites:** no hay Skills especializadas confirmadas en el catálogo documentado para accesibilidad general, arquitectura general, debugging general o QA. Se indican los controles alternativos sin inventar herramientas.
- **Veracidad:** los documentos Markdown imponen el procedimiento de decisión, pero no instalan ni cargan Skills automáticamente en segundo plano. La disponibilidad se vuelve a comprobar en cada sesión.
- **Alcance:** cambios documentales únicamente; no se modificó código de la web ni se afirma que alguna Skill se haya aplicado para redactar estos documentos.

## Fase 1 visual y de navegación aplicada · 10 de diciembre de 2026

- **Cabecera unificada:** se sustituye la diferencia entre la cabecera de Inicio y las interiores por una navegación común, fija al desplazarse, con estado activo, submenú de Colección y menú móvil agrupado y desplazable.
- **Heroes secundarios:** se incorpora un sistema de configuración central para Materiales, Parches, Proceso e Identidad. Tres páginas utilizan recursos existentes identificados como provisionales; Proceso conserva un marcador accesible mientras falta la fotografía.
- **Portada:** se añade una entrada coreografiada del texto y de los tres modelos principales, respetando la preferencia de movimiento reducido. Solo la imagen central Varsity mantiene prioridad alta de carga.
- **Pie de página:** se agrupan los enlaces existentes en tres bloques y se marca la página actual.
- **Sistema visual:** se añaden tokens compartidos y estilos para cabecera, menú móvil, heroes, marcadores de imagen, botones y pie.
- **Calidad:** se añaden pruebas para la configuración de heroes y su representación con imagen o marcador.
- **Documentación:** se amplía IMAGENES-PENDIENTES.md conservando el procedimiento general y registrando las tres referencias provisionales y la fotografía pendiente de Proceso.
- **Alcance:** no se añaden imágenes, dependencias ni nuevas páginas. El enlace Configurador apunta a la ruta que ya existía; no se implementó una nueva función de personalización.
- **Verificación:** GitHub Actions run [#251](https://github.com/rc3dl/I.P.T.CH/actions/runs/48482954334), asociado al commit de integración, terminó en `completed / success`. Pasaron instalación, pruebas unitarias, verificación de imágenes, build de producción, carga del artefacto y despliegue de GitHub Pages. No se realizó una revisión visual manual posterior en navegador.
