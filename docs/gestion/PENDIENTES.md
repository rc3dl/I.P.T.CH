# Hoja de ruta y pendientes · IPTCH Promoción 2027

> **Tablero vivo.** La directriz vigente de autonomía creativa está en el [README raíz](../../README.md). Consulta el [índice](../README.md), la [especificación maestra](../especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027%20%281%29.md), el [historial](CAMBIOS.md) y el [ZIP de referencias](../../referencias_imagens.zip). Las observaciones antiguas deben comprobarse contra el repositorio actual.

Este archivo separa cuatro clases de trabajo. No se marca una tarea como resuelta solo porque exista un componente o una captura: debe comprobarse en el código y, cuando corresponda, en el navegador.

## A0. Evolución del proyecto y libertad creativa prioritaria

- [ ] Diseñar una presentación editorial centrada en la colección propia de Promoción 2027: explicar el concepto, la historia, las decisiones de diseño, las tres prendas, los materiales, acabados, personalización y estado de desarrollo. La web actual es una base de trabajo, no un modelo visual ni estructural definitivo.
- [ ] Replantear libremente la arquitectura de información y el recorrido del visitante. Evaluar qué páginas, nuevas secciones, herramientas, comparativas o visualizaciones ayudarían a comprender el proyecto. No limitarse al sitemap existente ni añadir secciones por cantidad; cada una debe tener un propósito claro.
- [ ] Rediseñar Comunidad como espacio independiente para explorar propuestas de compañeros. Priorizar la galería de propuestas y su descubrimiento; rediseñar también el formulario de participación y la vista previa. El grado debe aparecer fijo como **12°**, sin selector; el grupo/sección se introduce en un campo de texto libre. Distinguir propuestas de estudiantes de la colección principal y no simular publicaciones reales.
- [ ] Ampliar cuando aporte valor la información de empresa/fabricante, materiales, composición, acabados, costes, cantidades, logística, plazos y planificación. Se permiten estimaciones y contenido provisional para completar la experiencia, siempre identificados como tales y diferenciados de cotizaciones, acuerdos o datos confirmados.
- [ ] Desarrollar una identidad visual original y coherente para I.P.T.CH · Promoción 2027. Analizar la [imagen principal](../referencias/direccion-visual-promocion-2027.webp) y las [18 imágenes](../../referencias_imagens.zip). Aprovechar los skills de diseño, animación, prototipado y responsive. Reinterpretar el ADN visual auténtico; no copiar literalmente ni inventar insignias oficiales.
- [ ] Aplicar la dirección creativa al recorrido completo y verificar las páginas en escritorio y móvil con Playwright.

## A. Pendientes de implementación confirmados

1. **Artes académicas originales:** completar un diseño gráfico textil propio para cada programa visible. Los cinco símbolos SVG actuales son conceptos iniciales, no artes finales de bordado.
2. **Motivos personales:** evolucionar los diez símbolos vectoriales actuales, que todavía se perciben como iconos lineales genéricos, hacia ilustraciones originales con lenguaje de parche/tejido. Mantenerlos etiquetados como conceptos hasta aprobación.
3. **Configurador fotográfico 2D:** integrar las capas gráficas sobre la chaqueta real únicamente cuando existan bases limpias y coherentes FRONT, BACK y SLEEVE DETAILS del mismo modelo. Las imágenes existentes con arte incorporado no sirven como fondos de capas. Hasta entonces, conservar separadas la fotografía de referencia y la vista técnica SVG.
4. **Insignia institucional:** integrar el vector oficial final solo cuando el instituto lo entregue o apruebe. No reconstruir ni presentar una aproximación como insignia oficial.
5. **Letra gótica I:** terminar y validar una forma definitiva que se lea inequívocamente como I. La letra que aparece en la vista técnica actual es provisional, no el arte final.

## B. Cola de verificación (no asumir que son errores)

Revisar cada punto sobre la versión actual, registrar evidencia y corregir solo si se confirma el problema:

6. **Material Lab:** legibilidad y jerarquía de etiquetas en móvil y escritorio.
7. **Muestras textiles:** comprobar que las macrofotografías y texturas tengan protagonismo suficiente.
8. **Recortes fotográficos:** revisar `object-fit`, encuadre y punto focal de cada imagen.
9. **Referencias de producto:** confirmar que cada fotografía corresponda a la descripción y producto que acompaña.
10. **Parches en el configurador:** comprobar proporciones, anclajes y ubicación respecto de la prenda; no confundir el SVG esquemático con un patrón industrial.
11. **Proceso e Identidad:** evaluar si las páginas son demasiado técnicas y si necesitan una presentación más visual/editorial sin perder información.
12. **Selección de parches:** comprobar que cada selección de galería se refleje en el configurador y que el ID del programa sea el correcto.
13. **Reinicio:** comprobar que el botón de reinicio restaure todos los valores iniciales.
14. **Vistas:** comprobar que Front, Back y Sleeve Details conserven las selecciones y no muestren capas en caras incorrectas.
15. **Capturas QA:** verificar que las capturas de Playwright se tomen después de terminar las animaciones y transiciones.
16. **Responsive:** probar móvil, tablet y escritorio, incluyendo menú, carruseles, configurador y páginas largas.
17. **Carga de imágenes:** localizar imágenes rotas, dimensiones ausentes, recursos duplicados y descargas innecesarias; distinguir tamaño total de `dist` de la transferencia de primera visita.

## C. Documentación y mediciones

18. **CAMBIOS.md:** mantenerlo actualizado con cada implementación, pruebas, limitaciones y workflows posteriores al #84.
19. **INFORME-IMAGENES-RENDIMIENTO.md:** actualizar métricas desde el último build real y separar tamaño total publicado, chunks JS, gzip y transferencia móvil medida.
20. **PENDIENTES.md:** mantener separados los trabajos internos, la cola de verificación y las confirmaciones que dependen de terceros.

## D. Confirmaciones externas (no son bugs de código)


- Instituto: confirmar la oferta académica completa 2026/2027 y los nombres oficiales de cada bachillerato; los programas históricos no se publican como vigentes.
- Instituto: confirmar si Informática se denomina oficialmente «Bachiller en Informática» o «Bachillerato en Tecnología e Informática».
- Instituto: aprobar los diez motivos personales y sus artes finales para bordado/parche.
- Instituto: confirmar la sigla oficial, jerarquía de lemas y uso institucional de «IPTCH... SOY YO.».
- Equipo de promoción / Instituto: aprobar el vector final de la letra gótica I y asegurar que se lea como I.
- Instituto: confirmar la distribución de insignia institucional en manga izquierda, parche académico en manga derecha y parche personal pequeño en pecho derecho.
- Selmond: confirmar por escrito el tipo de Melton, el gramaje real en g/m² y la base de medición de la referencia comercial de 24 oz.
- Selmond: confirmar la composición y disponibilidad de PU mate tipo gamuza crema de 0.8 mm; alternativa Melton crema.
- Selmond: confirmar el tono final de verde y dorado mediante lab dip.
- Selmond: entregar fichas técnicas y muestras físicas de Polo, Varsity y Hoodie.
- Selmond: confirmar poliéster 100%, interlock o piqué fino apto para sublimación y gramaje 160–220 g/m² para el Polo.
- Selmond: aprobar strike-off del jaguar sublimado, bordados, Chenille, Tackle Twill y demás aplicaciones.
- Selmond: entregar hoja graduada oficial de tallas y medidas; hasta entonces no se publica una tabla oficial.
- Selmond: facilitar certificados completos con número, emisor, alcance y vigencia.
- Selmond: verificar razón social, registro, dirección legal y planta real de fabricación.
- Selmond: facilitar referencias comerciales verificables.
- Selmond: confirmar por escrito capacidad y experiencia específica para Hoodie y Polo; la información pública revisada no acredita la capacidad para estas especificaciones.
- Selmond: confirmar MOQ, pagos, reembolso de muestras, plazos, envío e inspección por escrito.
- Equipo de promoción: confirmar la ubicación y uso final de los elementos gráficos y el tono digital frente al color físico aprobado.
- Equipo de desarrollo: terminar la revisión de duplicados por hash, hotlinks externos y métricas de transferencia inicial.
- Equipo de desarrollo: revisar y archivar capturas reales de Playwright tras una ejecución completa del workflow.

- Equipo de desarrollo / recursos visuales: crear o incorporar tres bases fotográficas conceptuales limpias para el configurador Varsity 2D: FRONT, BACK y SLEEVE DETAILS. Deben ser el mismo modelo de chaqueta y no contener letras, textos, insignias, bordados ni parches. Las imágenes actuales site_image_010.webp, site_image_011.webp, site_image_002.webp y product_varsity_actual.webp no sirven como fondos de capas porque ya contienen arte aplicado.

## Orden de ejecución recomendado

1. Artes de parches y letra gótica, respetando los estados de aprobación.
2. Preparación del configurador fotográfico y sus capas 2D cuando existan las tres bases limpias.
3. Revisión de fotos, recortes y referencias de producto.
4. Auditoría visual de Material Lab.
5. Revisión editorial de Proceso e Identidad.
6. Pruebas funcionales, responsive, accesibilidad y capturas QA.
7. Actualización de métricas y documentación.

**Regla:** las confirmaciones externas permanecen abiertas hasta que exista evidencia verificable. No inventar archivos de arte, muestras físicas, proveedores, especificaciones aprobadas ni compromisos de fabricación.


## E. Evolución de dirección visual
- [ ] Aplicar y revisar la nueva dirección editorial en cada página secundaria, no solo en el sistema global: colección, materiales, parches, configurador, galerías, proceso, identidad, herramientas, fabricante y transparencia.
- [ ] Comprobar jerarquía tipográfica, contraste, superficies marfil/verde, navegación y comportamiento responsive con capturas reales después del despliegue.
- [ ] Auditar los recursos numerados que permanecen en raíz (1.avif–9.webp) y reubicarlos solo después de verificar referencias y procedencia.
- [ ] Revisar el hero frente a la referencia: composición fotográfica, encuadre, continuidad de luz y presentación de los tres productos, sin usar la imagen de referencia como sustituto de fotografías reales.
