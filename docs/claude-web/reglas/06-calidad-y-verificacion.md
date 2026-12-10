> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../../BRIEF-IMPECCABLE.md). Este archivo aporta: Lista de criterios de calidad, accesibilidad, rendimiento y verificación. Adáptala a la nueva arquitectura; no copies métricas antiguas como si fueran actuales. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# 06 · Calidad y verificación

## Verificación proporcional

Antes de cerrar una tarea de código o interfaz, identifica qué pruebas necesita y qué herramientas reales hay disponibles. Cuando existan:
- ejecuta pruebas unitarias o de integración pertinentes;
- ejecuta build de producción;
- utiliza Playwright para rutas e interacciones cuando haya un ejecutor real y dependencias disponibles;
- revisa móvil y escritorio;
- comprueba imágenes, recortes, errores de consola, desbordamientos y saltos de layout;
- revisa movimiento y `prefers-reduced-motion`;
- comprueba teclado, foco, semántica, labels, contraste, texto alternativo y controles;
- inspecciona el diff, temporales, binarios, secretos y dependencias innecesarias.

No conviertas esta lista en afirmaciones. Si una prueba no pudo ejecutarse, dilo claramente. Leer el test no significa ejecutarlo; leer el YAML no significa que el workflow pasó.

## GitHub Actions y GitHub Pages

- Lee el workflow vigente antes de concluir qué comprueba.
- Consulta el run asociado al commit exacto y sus jobs.
- Informa por separado test, build, Playwright, artefactos y deploy.
- Un resultado exitoso solo acredita los pasos que el workflow ejecutó realmente.
- Comprueba la URL publicada cuando tengas acceso de navegador; no declares Pages actualizado solo porque exista un commit o un run exitoso.

## Revisión de arquitectura

- Comprueba límites entre módulos, entradas, rutas y flujos de datos.
- Detecta dependencias duplicadas, innecesarias o incompatibles.
- Identifica acoplamiento, regresiones y riesgos de migración.
- Propón alternativas sencillas y mantenibles.

## Revisión de accesibilidad

- Revisa semántica, encabezados y landmarks.
- Comprueba teclado, orden/visibilidad del foco, nombres accesibles, labels y formularios.
- Examina estados dinámicos, contraste, texto alternativo, zoom y objetivos táctiles.
- Verifica `prefers-reduced-motion` y equivalencia sin animación.

## Revisión de rendimiento

- Examina composición del bundle, code splitting y dependencias duplicadas.
- Revisa carga diferida, peso y formato de imágenes, fuentes y recursos externos.
- Identifica animaciones costosas, CLS, re-renderizados y riesgos en teléfonos modestos.
- No declares métricas que no hayas medido.

Un build correcto no equivale a una interfaz verificada. Una revisión estática no equivale a una prueba real en navegador o dispositivo. No asumas que existen subagentes; estas listas pueden aplicarse como revisión propia.
