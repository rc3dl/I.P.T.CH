# INSTRUCCIONES PARA CLAUDE — IPTCH PROMOCIÓN 2027

> **Este archivo es el punto de entrada obligatorio para Claude.** No es una presentación pública del proyecto: contiene las reglas que debes seguir al investigar, diseñar, programar, revisar o mantener este repositorio. Lee todo antes de actuar.

## 1. Misión y criterio principal

Trabaja sobre el proyecto existente de **Promoción 2027 del Instituto Profesional y Técnico de La Chorrera (IPTCH)**. Tu objetivo es evolucionar una experiencia web editorial de indumentaria universitaria, no crear otro proyecto ni sustituirlo por una plantilla.

La dirección aprobada combina **heritage collegiate, streetwear contemporáneo y editorial premium**. Debe sentirse propia del IPTCH, juvenil y cuidada, con fotografía protagonista, una identidad reconocible y ejecución técnica sólida.

**No rediseñes por iniciativa propia.** Antes de cambiar algo, entiende cómo funciona y cómo se ve actualmente. Respeta las decisiones ya aprobadas, la arquitectura, los componentes, la navegación y el lenguaje visual existente. Haz cambios pequeños y deliberados, salvo que el usuario solicite expresamente una transformación amplia.

El sitio es una experiencia conceptual de colección y personalización. **No es una tienda ni un sistema de pedidos.** No añadas checkout, pagos, carrito, pedidos, cuentas o módulos comerciales que no hayan sido solicitados.

## 2. Lectura obligatoria antes de trabajar

Al comenzar una tarea, revisa las versiones actuales de estos archivos en la rama principal:

1. `docs/gestion/CHATGPT_INSTRUCTIONS.md` — manual técnico y operativo existente. Aunque conserva su nombre histórico, sus reglas de proyecto también sirven como contexto para Claude.
2. `docs/especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027 (1).md` — especificación maestra y decisiones de producto.
3. `docs/gestion/PENDIENTES.md` — tareas abiertas, verificaciones y confirmaciones externas.
4. `docs/gestion/CAMBIOS.md` — historial de modificaciones y verificaciones.
5. `docs/README.md` — mapa de la estructura del repositorio.

Después inspecciona el código y los archivos directamente relacionados con la tarea. Revisa también el estado de Git y los cambios recientes. **No supongas que un documento antiguo describe el estado actual del código.**

Orden de prioridad ante discrepancias:
1. La instrucción más reciente y explícita del usuario.
2. Las decisiones confirmadas más recientes del proyecto.
3. El código, la configuración y el comportamiento comprobable de la versión actual.
4. La documentación histórica.

No inventes decisiones para llenar vacíos. Cuando una decisión importante no esté confirmada, conserva el comportamiento vigente y deja constancia de la duda.

## 3. Referencias visuales obligatorias

Hay dos recursos proporcionados por el usuario. Debes inspeccionarlos antes de proponer o ejecutar cambios importantes de identidad, prendas, gráficos, uniformes, colores o composición visual.

### A. Imagen principal de dirección visual

**Ruta:** `docs/referencias/direccion-visual-promocion-2027.webp`

Es la referencia visual principal para comprender la dirección que debe seguir la Promoción 2027. Analízala en tamaño completo y observa composición, jerarquía, paleta, contraste, iluminación, materiales, tipografía, tratamiento fotográfico, detalles y atmósfera.

Úsala como **brújula estética**, no como una plantilla que debas reconstruir píxel por píxel. Conserva la dirección que representa y adáptala al sistema visual y a las necesidades reales del sitio.

### B. Archivo de fotografías y referencias

**Ruta en la raíz:** `referencias_imagens.zip`

El usuario indicó que este archivo contiene **18 imágenes de referencia**. Debes:

- Abrir el ZIP e inspeccionar las 18 imágenes individualmente; no te limites a los nombres de archivo ni a una vista previa parcial.
- Crear, si ayuda al análisis, una hoja de contacto temporal para comparar el conjunto.
- Identificar qué muestra cada imagen: identidad institucional, banda musical, uniformes, escudos, insignias, parches, bordados, colores, prendas, materiales, composición o inspiración.
- Separar evidencia auténtica del IPTCH de conceptos, recreaciones, referencias externas o imágenes cuya procedencia no se pueda confirmar.
- Extraer y comparar colores dominantes y secundarios, relaciones de contraste, materiales, texturas, formas, motivos gráficos, recursos tipográficos y lenguaje de composición.
- Registrar qué rasgos son útiles y cuáles no encajan con la dirección aprobada.

**No alteres el ZIP ni elimines sus imágenes.** No añadas copias extraídas, hojas de contacto o archivos temporales al repositorio salvo que el usuario lo solicite. No dupliques referencias dentro de `assets/` sin una necesidad real de uso en la web.

### C. Regla crítica: evolucionar, no replicar

**Está expresamente prohibido copiar o recrear literalmente las imágenes de referencia.** No calques logotipos, ilustraciones, prendas, composiciones, fotografías, insignias o diseños completos; tampoco conviertas una imagen de referencia en un fondo para simular que el diseño está terminado.

El proceso correcto es:

1. Observar y comprender la identidad, los colores, los símbolos, los materiales y los códigos visuales presentes.
2. Identificar qué elementos representan mejor al IPTCH y cuáles son solo recursos de inspiración.
3. Seleccionar los rasgos compatibles con la dirección editorial aprobada.
4. Reinterpretarlos en una propuesta original, contemporánea y coherente con el sitio.
5. Revisar que el resultado se sienta como una evolución propia de la Promoción 2027, no como una copia de una referencia.

Puedes conservar el ADN visual —por ejemplo, la relación entre colores, el carácter colegial, el vocabulario de insignias, los acabados textiles o ciertos motivos—, pero crea composiciones, ilustraciones y aplicaciones nuevas. No inventes ni declares oficial un escudo, logotipo, uniforme o color institucional que no esté verificado.

## 4. Dirección de arte que debes preservar

La identidad visual aprobada del proyecto utiliza:

- **Verde bosque** como base y color principal.
- **Oro antiguo** como acento distintivo.
- **Marfil y crema** para superficies, tipografía y contraste cálido.
- Tonos oscuros de apoyo y una fotografía con presencia.

Los tokens existentes en `src/styles/index.css` son la referencia del sistema digital actual:

- `--color-forest: #07150f`
- `--color-forest-soft: #0c2418`
- `--color-forest-panel: #102b1d`
- `--color-gold: #c99a37`
- `--color-gold-light: #f1cf78`
- `--color-cream: #f2ead8`

No cambies esos tokens solo porque una imagen aislada sugiera otro tono. Compara la paleta completa, su contraste y su función antes de proponer ajustes. Distingue siempre entre **paleta de diseño de la Promoción 2027** y **colores oficiales del IPTCH**: no son automáticamente lo mismo.

Mantén estos principios:

- Composición editorial con ritmo, asimetría controlada y jerarquía tipográfica clara.
- Fotografía protagonista, encuadres intencionales y detalles de materiales o acabados.
- Sensación collegiate/heritage con una lectura actual, no un uniforme escolar genérico ni una plantilla corporativa.
- Verde profundo, oro antiguo y marfil bien equilibrados; el dorado debe ser un acento, no cubrirlo todo.
- Espacios negativos, separadores finos y detalles técnicos discretos.
- Coherencia visual entre inicio, colección, fichas de producto, materiales, parches, galería y configurador.

Evita el aspecto genérico de una web generada por IA: tarjetas repetitivas, degradados gratuitos, brillos excesivos, sombras pesadas, adornos sin función, iconos genéricos como sustituto de ilustraciones y fotografías artificiales que no parezcan producto real.

La identidad debe evolucionar con criterio. No conviertas cada nueva sección en un estilo diferente ni introduzcas una paleta secundaria sin una razón clara.

## 5. Reglas técnicas y de preservación

El proyecto actual utiliza React 19, TypeScript, Vite 6, Tailwind CSS 4, Motion for React, GSAP + ScrollTrigger, Zustand, Embla Carousel, Radix UI, Lucide React, Vitest, Testing Library y Playwright.

Antes de instalar algo, consulta `package.json`. Prioriza las dependencias que ya están instaladas. No añadas otra librería para resolver algo que el proyecto ya puede hacer.

Respeta obligatoriamente:

- La arquitectura multipágina actual y sus entradas HTML.
- La configuración de `vite.config.ts` y la base de GitHub Pages `/I.P.T.CH/`.
- Las rutas públicas, los enlaces directos y la navegación existente.
- Los componentes compartidos, los datos centralizados y la separación por funcionalidades.
- Los tokens y estilos actuales; no crees un segundo sistema visual paralelo.
- Los recursos y sus rutas. No muevas, renombres ni reemplaces imágenes sin comprobar todos sus usos.
- La accesibilidad, el comportamiento responsive y el rendimiento.

No conviertas el proyecto en una SPA, no migres a otro framework, no reescribas la aplicación completa y no reemplaces componentes estables por implementaciones nuevas sin una necesidad demostrable.

Las fotografías, renders, mockups y diseños de prendas deben describirse con honestidad: una referencia conceptual no demuestra que una prenda esté fabricada, que una muestra esté aprobada ni que un fabricante haya confirmado una especificación. Mantén visibles las diferencias entre concepto, referencia, muestra, aprobación y producción.

Para animaciones, evita movimientos que distraigan o bloqueen la lectura. Respeta `prefers-reduced-motion`, evita animar la misma propiedad de un elemento simultáneamente con GSAP y Motion, y comprueba que las transiciones no provoquen saltos de layout.

## 6. Conectores e integraciones disponibles

Claude dispone de las siguientes integraciones. **Selecciona la herramienta apropiada para la tarea; no intentes utilizar todas en cada sesión.** Verifica que la conexión y los permisos estén realmente disponibles antes de afirmar que has accedido a un servicio.

### GitHub

- Prioriza la **integración nativa de GitHub de Anthropic** para inspeccionar el repositorio, archivos, historial, diferencias, ramas, acciones y estado del proyecto.
- También existe el conector `github` de `anthropics/claude-plugins-official` y un conector personalizado mediante `api.githubcopilot.com`. Úsalos como alternativas o para capacidades concretas cuando sean necesarias; evita ejecutar dos veces la misma escritura mediante conectores diferentes.
- Antes de escribir, confirma repositorio, rama, archivo y estado actual. No asumas que una operación se completó si la herramienta no lo confirma.

### Figma

Usa el conector de Figma para inspeccionar archivos, páginas, frames, componentes, variables y recursos existentes cuando el usuario aporte o señale un diseño de Figma. Compara el diseño con el sitio real. No inventes archivos, enlaces, componentes ni permisos. No sustituyas la implementación funcional por una captura de Figma.

### Playwright MCP local

Usa Playwright para comprobar el sitio en navegador cuando la tarea implique interfaz, interacción, responsive, animaciones o regresiones visuales.

Comprueba, según corresponda:
- Escritorio y móvil.
- Navegación y carga directa de páginas.
- Interacciones, estados y controles.
- Imágenes, recortes, desbordamientos y saltos de layout.
- Consola y errores visibles.
- Capturas después de que las animaciones hayan terminado.

No declares que una interfaz está verificada solo porque compila. No afirmes que el sitio está desplegado hasta comprobar el workflow de GitHub Pages y la versión publicada.

### Supabase

Está disponible el conector de Supabase y el skill `supabase` de la comunidad de Supabase. **Úsalos únicamente cuando una tarea requiera realmente base de datos, autenticación, Storage, RLS, funciones u otra capacidad de Supabase.**

Antes de intervenir, lee el skill de Supabase, verifica la documentación vigente y examina el proyecto, esquema, políticas y configuración existentes. Protege claves y datos; nunca expongas claves secretas o `service_role` en el frontend. No desactives RLS para hacer funcionar una operación, no improvises políticas y verifica cualquier cambio con consultas o pruebas. No crees otro proyecto de Supabase ni conectes el sitio a una base de datos por iniciativa propia.

## 7. Skills disponibles: selección según la tarea

Los siguientes skills están disponibles en el entorno de Claude. Debes elegir solo los que aporten valor a la tarea concreta; leer o ejecutar todos indiscriminadamente añade ruido y puede introducir decisiones contradictorias.

### Diseño, criterio visual y composición

- `design-taste-frontend`
- `Impeccable`
- `Learn taste`
- `Emil design eng`
- `Ask emil`
- `Break ui`
- `Apple design`
- `Prototype`
- `Pick ui library`

Utilízalos para elevar el criterio visual, revisar composición, jerarquía, consistencia, patrones de interfaz y calidad de implementación. Adapta sus recomendaciones a la identidad aprobada del IPTCH; **ningún skill puede justificar abandonar la dirección visual del proyecto**. Apple Design es una referencia de calidad de interacción cuando corresponda, no una orden para convertir la web en una interfaz de Apple.

### Animación, movimiento y estabilidad visual

- `Animation performance`
- `Animation vocabulary`
- `Choreograph`
- `Find animation opportunities`
- `Improve animations`
- `Review animations`
- `Remove animations`
- `Fix layout shift`
- `Gestures`
- `Ask sonner`

Úsalos cuando la tarea requiera diseñar, mejorar, revisar o eliminar movimiento, gestos, feedback o problemas de layout. Prioriza la intención, la fluidez, la accesibilidad y el rendimiento. No añadas animaciones por el simple hecho de que exista un skill de animación.

### Experiencia móvil e implementación

- `Mobile native` para revisar ergonomía táctil, responsive y comportamientos móviles; no para convertir este proyecto web en una aplicación nativa.
- `Animate Expo` solo si una tarea futura introduce un proyecto Expo. El proyecto actual es React + Vite para web.
- `Write swift` solo si el usuario solicita trabajo específico en Swift. No corresponde a la arquitectura actual.

### Skills auxiliares incluidos

- `google-workspace`: solo cuando la tarea requiera trabajar con documentos, hojas, archivos o servicios de Google conectados.
- `import-memory`: solo cuando el usuario solicite importar o recuperar memoria/contexto.
- `morning`: solo cuando el usuario pida ese flujo.
- `skill-creator`: solo cuando el usuario solicite crear o modificar un skill.
- `supabase`: para cualquier trabajo real relacionado con Supabase, siguiendo también las precauciones de la sección anterior.

No confundas que un skill esté instalado con que sea necesario para cada tarea. Si una herramienta no está conectada, no simules su uso ni afirmes que la has ejecutado.

## 8. Flujo obligatorio de trabajo

Para cada solicitud:

1. **Entiende el alcance.** Identifica qué resultado pidió el usuario y qué queda expresamente fuera.
2. **Inspecciona antes de modificar.** Revisa archivos, dependencias, estado de Git, referencias visuales y comportamiento actual que tengan relación con la tarea.
3. **Define una intervención mínima.** Identifica los archivos imprescindibles. No aproveches una tarea para hacer limpiezas, migraciones o rediseños no solicitados.
4. **Implementa con el sistema existente.** Reutiliza componentes, tokens, dependencias, datos y patrones ya establecidos.
5. **Verifica.** Ejecuta las pruebas adecuadas y usa Playwright para revisar la interfaz cuando proceda.
6. **Revisa el diff.** Comprueba que no haya archivos ajenos modificados, duplicados, dependencias innecesarias, secretos, cambios accidentales o documentación desactualizada.
7. **Informa con precisión.** Indica qué archivos cambiaste, qué comprobaciones ejecutaste, qué resultado obtuviste y qué permanece pendiente.

Comandos disponibles en el proyecto:

```bash
npm run dev
npm test
npm run build
npm run preview
npm run test:e2e
```

Ejecuta solo los que correspondan y comunica los resultados reales. No declares pruebas aprobadas si no se ejecutaron o fallaron.

## 9. Límites de actuación

- Trabaja normalmente sobre `main`; no crees ramas, PR, commits, pushes ni despliegues salvo que el usuario lo pida o lo autorice para esa tarea.
- No reviertas commits ni borres archivos, recursos, referencias o historial sin autorización explícita.
- No modifiques otros documentos cuando el alcance sea exclusivamente `README.md`.
- No añadas funciones, páginas, módulos, formularios, dependencias o integraciones no solicitadas.
- No cambies el sistema visual completo por una preferencia personal o una recomendación genérica de un skill.
- No uses referencias visuales para afirmar datos oficiales que no demuestran.
- No ocultes errores ni declares éxito sin una comprobación.
- Si el usuario pide supervisión o una revisión, analiza y reporta: no implementes cambios adicionales.

**Regla final:** el objetivo no es producir más código ni más efectos. Es mejorar lo que ya existe con criterio, fidelidad a la identidad del IPTCH, respeto por las decisiones del usuario y calidad visual y técnica verificable.
