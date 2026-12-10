> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../BRIEF-IMPECCABLE.md). Este archivo aporta: Procedimiento de verificación y uso de Skills en Claude Web. No exige cargar herramientas en el entorno externo ni forma parte de los requisitos del sitio. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# Protocolo obligatorio de selección y uso de Skills — I.P.T.CH

> **Alcance:** obligatorio para toda tarea de producto, diseño, frontend, ingeniería, animación, prototipado, accesibilidad, depuración o documentación técnica realizada en este repositorio. Se aplica antes de implementar, no después de haber elegido arbitrariamente una herramienta.

La selección se decide automáticamente a partir de la naturaleza y el alcance de la solicitud: Claude identifica las especialidades, consulta la matriz y elige las Skills necesarias sin pedir al usuario que diseñe esa selección. «Automático» significa decisión operativa obligatoria en cada tarea; **no significa que Claude Web cargue o ejecute Skills en segundo plano**. Los archivos Markdown no instalan, cargan ni invocan por sí mismos una Skill.

## Procedimiento obligatorio

### 1. Analizar la solicitud

Identifica el resultado que el usuario espera, el área del producto afectada, las restricciones, el nivel de cambio y los criterios de aceptación. Distingue entre consultar, diseñar, implementar, corregir, optimizar, prototipar y verificar.

No selecciones una Skill solo por una palabra aislada. Interpreta el trabajo que realmente se va a realizar.

### 2. Identificar las especialidades involucradas

Clasifica la tarea en una o varias especialidades:

- UI/UX, dirección visual o diseño de producto.
- Frontend, componentes, estado, routing o arquitectura.
- Responsive, experiencia móvil, interacción táctil o gestos.
- Animación, coreografía, microinteracciones o rendimiento de movimiento.
- Prototipado y validación de conceptos.
- Accesibilidad.
- Depuración, pruebas, rendimiento o seguridad.
- Backend, datos, Supabase o integraciones externas.
- Documentación o creación de Skills.

Una tarea puede pertenecer a varias especialidades. No reduzcas artificialmente una tarea multidisciplinaria a una sola categoría.

### 3. Consultar la matriz de selección

Abre [MATRIZ-SELECCION-SKILLS.md](MATRIZ-SELECCION-SKILLS.md) y localiza las filas correspondientes. Consulta también el [inventario](INVENTARIO-SKILLS.md) para conocer los nombres documentados y su estado de verificación.

La matriz es la fuente de decisión por especialidad; el inventario es la fuente de nombres y evidencia de disponibilidad. Si no existe una Skill para el área, no inventes una.

### 4. Seleccionar el conjunto mínimo suficiente

Empieza por la necesidad concreta que la tarea no cubre adecuadamente con el criterio y las capacidades normales. Selecciona **solo las Skills que aporten una contribución especializada, distinta y necesaria** para el resultado.

- **Sin necesidad especializada:** ninguna Skill. Es una decisión válida, no un incumplimiento.
- **Una especialidad dominante:** normalmente una única Skill principal, la que mejor cubra el núcleo del trabajo.
- **Tarea compleja dentro de una especialidad:** añade una complementaria únicamente cuando resuelva una subtarea real que la principal no cubre.
- **Varias especialidades significativas:** combina Skills cuando existan líneas de trabajo diferenciadas que afecten al entregable. No cuentes como especialidad independiente cada aspecto incidental de la tarea.
- **Varias candidatas en una fila:** son opciones entre las que elegir, no una instrucción para utilizarlas todas.
- **Diseño e implementación:** combina criterio visual e implementación solo cuando la tarea incluya ambas actividades de forma sustantiva.
- **Creación y optimización:** añade Skills de rendimiento si optimizar o diagnosticar el rendimiento forma parte del objetivo, no por el simple hecho de crear una animación.

No existe un número mínimo o máximo rígido. La selección debe ser proporcional y defendible; evita duplicar criterios o añadir Skills por cobertura aparente. Antes de incorporar otra Skill, indica qué aporte concreto y no redundante se espera de ella.

### 5. Verificar disponibilidad real

Antes de contar una Skill como utilizable:

1. Busca su nombre exacto en las Skills, herramientas o catálogo que realmente aparezcan en la sesión actual.
2. Comprueba que corresponde a la Skill esperada y no a un nombre parecido.
3. Determina si puedes abrir sus instrucciones y si existe una forma real de invocarla/aplicarla.
4. Clasifícala como Referenciada, Detectada, Leída, Invocable, Aplicada, No disponible o No comprobada, según la evidencia.
5. No supongas que una Skill instalada en otra cuenta, herramienta, agente o sesión está disponible aquí.

La presencia de un nombre en este repositorio, un índice, un historial o una ruta antigua .claude/skills/ no demuestra que exista en Claude Web.

### 6. Leer las instrucciones de cada Skill seleccionada

Abre y lee las instrucciones completas de cada Skill disponible que vayas a aplicar. Consulta sus referencias adicionales cuando sean necesarias para la tarea.

No basta con leer el título, la descripción o una mención en otro documento. Si no puedes acceder al contenido, no afirmes que la leíste ni que la aplicaste.

### 7. Aplicar las Skills durante el desarrollo

Invoca o utiliza realmente las Skills seleccionadas mediante el mecanismo disponible en esa sesión y aplica sus criterios al trabajo.

- Deja que la Skill aporte método, evaluación o criterios concretos; no la menciones como decoración.
- Combina sus instrucciones con las reglas del proyecto, la petición del usuario, el stack real y los límites de seguridad.
- No ejecutes todo el catálogo.
- No instales dependencias, cambies de framework ni añadas servicios solo para satisfacer una Skill.
- Si no hay mecanismo de invocación, aplica solo las instrucciones que hayas podido leer, dejando claro que fueron consultadas, no invocadas. No confundas consulta con aplicación.
- Si no está disponible, continúa con las capacidades normales y las reglas de calidad del repositorio.

### 8. Revisar el resultado

Al terminar, comprueba si el uso de las Skills mejoró el resultado y si se cubrieron las especialidades seleccionadas. Revisa también los criterios de [calidad y verificación](../claude-web/reglas/06-calidad-y-verificacion.md).

Si una Skill aporta una recomendación que contradice una decisión confirmada, el alcance o la arquitectura real, no la sigas ciegamente. El criterio profesional y la jerarquía de [CLAUDE-WEB.md](../../CLAUDE-WEB.md) prevalecen.

### 9. Registrar las Skills utilizadas realmente

En el informe de la tarea, registra:

| Campo | Qué indicar |
|---|---|
| Tipo de tarea | Especialidades identificadas. |
| Selección | Skills principales y complementarias elegidas. |
| Disponibilidad | Detectada, no disponible o no comprobada. |
| Lectura | Cuáles instrucciones completas fueron abiertas. |
| Aplicación | Cuáles fueron invocadas y aplicadas efectivamente; indicar el aporte concreto. |
| Exclusiones | Skills consideradas pero no seleccionadas y razón, cuando sea relevante. |
| Alternativa | Cómo se continuó cuando una Skill no estaba disponible. |

No marques como «Aplicada» una Skill que solo fue recomendada, nombrada o leída. No declares que una tarea usó Skills si no hubo aplicación real. Para tareas triviales, basta indicar «Ninguna necesaria» y el motivo.

## Gestión de ausencia o incompatibilidad

- **Skill no encontrada:** registra No disponible solo si buscaste en las fuentes reales accesibles; de lo contrario, No comprobada.
- **Skill detectada pero sin instrucciones:** no la apliques a ciegas; solicita acceso solo si bloquea una necesidad crítica. De lo contrario, continúa con criterio propio.
- **Skill no invocable:** puedes indicar que sus instrucciones se consultaron, pero no que fue invocada o aplicada. Continúa sin simular.
- **Skill incompatible con el stack:** descártala. Ejemplo: Animate Expo no aplica a la web React/Vite si no existe Expo.
- **Sin Skill específica:** aplica las reglas 05/06, reproduce el problema, usa herramientas reales y documenta límites. No fabriques una Skill de accesibilidad, arquitectura o debugging.

## Relación con el resto del sistema

- [CLAUDE-WEB.md](../../CLAUDE-WEB.md) es la autoridad operativa y obliga a ejecutar este protocolo antes de cada tarea pertinente.
- [MATRIZ-SELECCION-SKILLS.md](MATRIZ-SELECCION-SKILLS.md) define qué Skills escoger por actividad.
- [INVENTARIO-SKILLS.md](INVENTARIO-SKILLS.md) mantiene el catálogo, estados y evidencias.
- [PROTOCOLO-SESIONES-CLAUDE.md](PROTOCOLO-SESIONES-CLAUDE.md) incorpora este procedimiento al ciclo normal de trabajo.
- [Regla 06 · Calidad y verificación](../claude-web/reglas/06-calidad-y-verificacion.md) establece controles de calidad que siguen siendo obligatorios, haya o no Skills disponibles.
