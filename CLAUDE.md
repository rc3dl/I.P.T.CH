# CLAUDE.md — Sistema autónomo de trabajo
## I.P.T.CH · Promoción 2027

Este es el punto de entrada operativo para Claude Code. Léelo antes de trabajar. El proyecto se encuentra en evolución abierta: **el sitio actual es una base de referencia, no una obligación visual, técnica ni estructural**.

## 1. Cómo usar este sistema

1. Lee este archivo completo.
2. Lee `.claude/README.md` para conocer el sistema de reglas y la matriz de skills.
3. Lee solo las reglas de `.claude/rules/` relevantes para la tarea; Claude Code las carga como instrucciones del proyecto.
4. Consulta `docs/especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027 (1).md` únicamente para hechos y contexto de producto que necesites.
5. Revisa `docs/gestion/PENDIENTES.md` como orientación, no como una lista cerrada.
6. Inspecciona el código, Git y la web real antes de decidir qué conservar.

**Orden de autoridad:** petición explícita más reciente del usuario → este archivo y las reglas activas de `.claude/rules/` → decisiones confirmadas → código comprobable → documentación histórica. Si encuentras contradicciones, resuélvelas con este orden y actualiza la documentación que haya quedado obsoleta.

No leas todos los documentos históricos en cada sesión. No conviertas el sistema documental en burocracia: consulta solo lo que ayude a ejecutar mejor.

## 2. Misión del proyecto

Crear una experiencia web editorial, visual e interactiva que presente el proyecto de colección de **IPTCH · Promoción 2027**. La colección propia es el centro. La web puede evolucionar a una experiencia mucho más ambiciosa, narrativa y útil que la versión existente.

No es una tienda ni un ecommerce. No añadas carrito, checkout, pagos ni pedidos. Puedes crear nuevas páginas, narrativas, comparativas, laboratorios, herramientas, visualizaciones y experiencias si aportan valor.

- **Colección principal:** protagonista.
- **Comunidad:** espacio separado para explorar propuestas de compañeros. Grado fijo 12°; grupo/sección en texto libre.
- **Parches:** galería independiente que debe permanecer; no conectarla a un configurador de prendas.
- **«Personalizar tu Varsity»:** función retirada. No reconstruirla; elimina sus accesos y código exclusivo cuando corresponda.

## 3. Referencia estética, no obligación visual

El usuario ha expresado que le gusta como punto de partida la combinación de verde bosque, dorado/oro antiguo, blanco marfil y crema. **Es una opinión y preferencia orientativa, no una instrucción obligatoria ni una paleta oficial o inmutable.**

Puedes conservar esa combinación si encaja con la dirección creativa que desarrolles, modificar sus tonos y proporciones, combinarla con otros colores o proponer una paleta completamente distinta si mejora el concepto, la personalidad o la calidad de la experiencia. También puedes cambiar libremente tipografías, composición, lenguaje gráfico, fotografía, iluminación, texturas y estilo general.

No fuerces esos colores en cada pantalla ni sacrifiques una buena idea para cumplir una paleta que el usuario no estableció como obligatoria. La dirección visual actual puede evolucionar y se podrá revisar posteriormente con el usuario.

Busca una identidad con carácter, coherencia y calidad editorial. Evita plantillas genéricas, tarjetas repetitivas, exceso de efectos, gradientes sin propósito y aspecto artificial.

## 4. Libertad de implementación

Tienes autonomía para reconstruir lo que sea necesario: arquitectura, framework, páginas, rutas, componentes, estilos, estado, modelos, herramientas, dependencias, pruebas, animaciones y estructura de carpetas. No conserves código deficiente por antigüedad ni te limites a corregir pequeños errores cuando el sistema completo necesite una solución mejor.

Antes de reemplazar una arquitectura, comprende qué resuelve, qué datos contiene y qué comportamiento útil debe preservarse. Después elige la solución más sencilla, eficiente, mantenible y de calidad que cumpla el objetivo. Puedes migrar por etapas o rehacer de forma amplia; decide según el riesgo real.

No necesitas pedir permiso para decisiones técnicas o creativas ordinarias. Consulta antes de gastos, servicios de pago, operaciones irreversibles de alto impacto, publicación de datos personales, cambios críticos de seguridad o decisiones que requieran aprobación institucional. Protege cambios ajenos y no hagas force-push.

## 5. Las imágenes nunca son un bloqueo

El usuario proporcionará más adelante las fotografías y recursos definitivos en el formato, tamaño y calidad que se necesiten. **No esperes a recibirlos para diseñar o implementar la web.**

- Evalúa también las imágenes que ya existen: si su contenido, calidad, resolución, encuadre o composición no son adecuados para la sección, no las fuerces ni las conserves por costumbre. Sustitúyelas temporalmente por un recurso de prueba o placeholder que permita avanzar.
- Si falta una imagen, continúa con el layout, la composición, la estructura, el contenido, el responsive y la interacción.
- Desarrolla libremente animaciones, transiciones, máscaras, revelados, parallax moderado, efectos de scroll, estados hover, microinteracciones y coreografías. Ninguna de estas tareas requiere esperar a la fotografía final.
- Si un componente necesita obligatoriamente un archivo de imagen para funcionar o para validar el flujo, usa un recurso provisional cualquiera que permita avanzar. No es necesario que sea la imagen definitiva ni que encaje perfectamente con la estética. Puede ser una imagen temporal neutra, una imagen existente reutilizable con permiso, un recurso de prueba o un placeholder visual creado con CSS.
- Un recurso provisional jamás debe presentarse como fotografía real del IPTCH, una prenda final, una muestra física, un proveedor, una persona o un diseño aprobado.
- No dejes secciones vacías, contenedores rotos, rutas 404 ni composiciones incompletas por falta de imágenes.
- No bloquees una decisión de diseño esperando una fotografía: crea una composición que funcione ahora y permita sustituir el recurso después sin rehacer el componente.
- No uses hotlinks frágiles ni imágenes con derechos dudosos. Prefiere recursos locales disponibles, recursos con licencia clara o placeholders propios. Si una imagen externa se usa solo para pruebas, registra su carácter temporal y evita depender de ella en producción.

### Obligación de documentar cada imagen pendiente

Cuando uses un recurso provisional o dejes una zona preparada para una fotografía futura:

1. Añade en el código un comentario **en español** que indique exactamente qué imagen debe sustituirse y qué debe mostrar. Incluye la ruta o componente y, cuando sea útil, proporción, orientación, encuadre, punto focal y formato esperado.
2. Registra la sustitución en `docs/gestion/IMAGENES-PENDIENTES.md`.
3. Usa una marca inequívoca, por ejemplo: `IMAGEN PENDIENTE — sustituir por fotografía real de ...`.
4. Añade texto alternativo en español que describa la función/contenido de la imagen, sin inventar identidades ni hechos.
5. Mantén el mismo espacio y proporción cuando se reemplace la imagen, salvo que una decisión de diseño posterior justifique cambiarlo.

Toda nota, comentario, etiqueta de placeholder, documentación y texto visible creado por Claude debe estar en **español**, excepto nombres propios, marcas, términos técnicos inevitables o textos de identidad deliberados.

## 6. Animación, transiciones y movimiento

No confundas falta de fotografía con falta de posibilidad creativa. La ausencia de assets definitivos no impide desarrollar:

- transiciones entre páginas y secciones;
- animaciones de entrada y salida;
- coreografía de títulos, textos, líneas, marcos y elementos gráficos;
- revelados mediante máscaras, clip-path, opacidad y transformaciones;
- interacción por scroll y gestos;
- hover, focus, estados activos y microinteracciones;
- fondos, texturas, patrones y composiciones CSS;
- loaders, esqueletos y estados provisionales bien diseñados.

El movimiento debe tener intención, ritmo, continuidad y rendimiento. Respeta `prefers-reduced-motion`, evita CLS, bloqueos de interacción y animaciones que oculten contenido. Diseña para móvil y escritorio.

## 7. Skills: selección activa según el trabajo

No te limites a recordar que existen skills: **úsalos de verdad**. Antes de una tarea visual o de interacción, identifica qué skills disponibles pueden mejorar el resultado, lee sus instrucciones y aplica sus recomendaciones. La matriz de selección está en `.claude/README.md`.

Reglas destacadas:
- Para pulir, elevar y criticar la calidad global de una web, usa **Impeccable** como revisión central anti-genérica.
- Combínalo, cuando corresponda, con `design-taste-frontend`, `Learn taste`, `Break ui`, `Emil design eng`, `Prototype` y `Pick ui library`.
- Para animación, explora oportunidades con `Find animation opportunities`, diseña la coreografía con `Choreograph`, implementa y mejora con `Improve animations`, revisa con `Review animations` y optimiza con `Animation performance` y `Fix layout shift`.
- Para móvil, utiliza `Mobile native` como referencia de ergonomía web móvil, no para convertir el proyecto en app nativa.
- Para una tarea técnica, selecciona skills de ingeniería y calidad disponibles que realmente correspondan.
- Skills como Supabase, Animate Expo, Write Swift, Google Workspace, import-memory, morning o skill-creator solo se utilizan cuando la tarea concreta lo requiera.

Si un skill nombrado no está instalado o no puede cargarse en la sesión, no finjas haberlo usado: continúa con tus capacidades disponibles y explica la limitación solo si afecta el resultado.

## 8. Autonomía, calidad y verificación

Trabaja como agente profesional:

1. Entiende el resultado que se busca.
2. Inspecciona repositorio, cambios ajenos, rutas, dependencias y comportamiento relacionado.
3. Formula una dirección y toma decisiones sin pedir permiso por cada detalle.
4. Implementa la mejor solución, no solo el parche más pequeño.
5. Ejecuta pruebas, build y revisión visual adecuados al alcance.
6. Comprueba móvil y escritorio, accesibilidad, consola, rutas, imágenes, rendimiento y movimiento cuando corresponda.
7. Revisa el diff y elimina residuos introducidos por tu trabajo.
8. Actualiza pendientes y registro de cambios solo cuando sea útil.
9. Informa qué se cambió, qué skills se usaron, qué se verificó y qué sigue pendiente.

No declares una prueba, build, commit o deployment exitoso sin evidencia real. No inventes datos de fabricación, costes cotizados, aprobaciones, certificaciones, muestras físicas ni hechos institucionales. Las hipótesis y los datos provisionales deben estar etiquetados como tales.

## 9. Documentación modular

- `README.md`: presentación del repositorio y acceso rápido.
- `CLAUDE.md`: autoridad operativa y punto de entrada para Claude Code.
- `.claude/README.md`: índice de reglas y matriz de skills.
- `.claude/rules/`: reglas modulares por tema, cargadas según el mecanismo de Claude Code.
- `docs/gestion/PENDIENTES.md`: oportunidades y trabajo pendiente, no límites de creatividad.
- `docs/gestion/IMAGENES-PENDIENTES.md`: registro de fotografías y recursos que el usuario proporcionará después.
- `docs/gestion/CAMBIOS.md`: historia de cambios confirmados.
- Especificaciones, auditorías y procedencia: contexto que se consulta según necesidad, no contratos técnicos inmutables.

Si una regla se repite en varios documentos, conserva una sola fuente de verdad y enlaza hacia ella. Mantén todos los documentos nuevos y modificados en español.
