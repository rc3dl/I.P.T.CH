> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../BRIEF-IMPECCABLE.md). Este archivo aporta: Inventario referencial de Skills para sesiones de Claude Web. No demuestra instalación ni disponibilidad y no es parte de los requisitos de producto del nuevo sitio. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# Inventario y matriz rápida de decisión de Skills — I.P.T.CH

> **Función:** catálogo de Skills documentadas, estado verificable y acceso rápido a la selección por actividad. Este archivo no demuestra instalación ni disponibilidad. La decisión detallada está en la [Matriz de selección de Skills](MATRIZ-SELECCION-SKILLS.md); el uso obligatorio se rige por el [Protocolo de uso](PROTOCOLO-USO-SKILLS.md).

## Estados de verificación

- **Referenciada:** el nombre aparece en la documentación del repositorio; no demuestra que exista en la sesión.
- **Detectada:** se encontró su nombre exacto en un catálogo/herramienta real de la sesión actual.
- **Leída:** se abrieron sus instrucciones completas pertinentes.
- **Invocable:** existe un mecanismo real para llamarla en esa sesión.
- **Aplicada:** se invocó/utilizó y sus criterios influyeron en el trabajo.
- **No disponible:** se buscó en las fuentes reales accesibles y no se encontró.
- **No comprobada:** aún no se verificó disponibilidad en la sesión actual.

Los estados son independientes: leer una Skill no demuestra que sea invocable; invocarla no demuestra que influyera en el resultado. Registra fecha, fuente y evidencia cuando cambie un estado. Nunca avances estados por mencionar una Skill en un plan.

## Matriz rápida por actividad

Las Skills enumeradas son candidatas, no un conjunto que deba ejecutarse completo. Cuando una celda contenga varios nombres, elige la opción más adecuada y añade otras solo si aportan una especialidad distinta necesaria. La regla es utilizar el conjunto mínimo suficiente, incluida la posibilidad de no utilizar ninguna.

| Actividad detectada | Selección principal | Añadir solo cuando corresponda |
|---|---|---|
| UI/UX, interfaz o rediseño | Impeccable; design-taste-frontend; Learn taste | Break ui, Apple design, Emil design eng |
| Dirección de arte | Impeccable; Learn taste | Break ui, Apple design, design-taste-frontend |
| Implementación frontend | Emil design eng | design-taste-frontend, Impeccable, Pick ui library, Prototype |
| Arquitectura/refactor frontend | Emil design eng, si aplica | Pick ui library o Supabase según el cambio; no hay Skill general de arquitectura documentada |
| Responsive/móvil | Mobile native | design-taste-frontend, Impeccable, Apple design; Gestures si hay gestos |
| Animación nueva | Find animation opportunities, Animation vocabulary, Choreograph, Improve animations | Review animations, Gestures, Remove animations |
| Revisión de animación | Review animations, Improve animations | Choreograph, Animation vocabulary, Remove animations |
| Optimización de movimiento/CLS | Animation performance, Fix layout shift | Review animations, Remove animations |
| Prototipado | Prototype | Break ui, Impeccable, design-taste-frontend, Emil design eng, Pick ui library |
| Accesibilidad | No hay Skill especializada confirmada | Remove animations para movimiento; Mobile native para ergonomía móvil. Aplicar siempre regla 06 |
| Depuración frontend | Emil design eng si afecta frontend | Skills de animación/layout solo si ese es el origen |
| Depuración Supabase/backend | Supabase si el servicio está involucrado | Emil design eng si también cambia frontend |
| Librería UI | Pick ui library | Emil design eng, design-taste-frontend |
| Notificaciones/toasts | Ask sonner | Emil design eng si se implementa la interfaz |
| Swift / Expo | Write Swift / Animate Expo respectivamente | Solo si el stack real coincide |
| Google Workspace / importación de memoria | Google Workspace / Import memory | Solo en tareas explícitamente relacionadas |
| Crear una Skill reutilizable | Skill creator | Skill temática pertinente |

No hay Skills generales de arquitectura, accesibilidad, debugging o QA identificadas en el catálogo actual. No inventes nombres. Consulta la matriz completa para condiciones, combinaciones y exclusiones.

## Catálogo documentado y estado base

**Estado base de esta revisión:** los nombres siguientes están referenciados por documentos del repositorio. No existe evidencia en este archivo de que estén instalados, detectados o invocables en una sesión futura de Claude Web. Cada tarea debe comprobar el catálogo real antes de aplicar cualquiera.

### Diseño, interfaz y prototipado

| Skill | Especialidad / decisión | Estado base |
|---|---|---|
| Impeccable | Revisión visual y pulido integral; principal en rediseños/revisiones visuales importantes | Referenciada; sesión por comprobar |
| design-taste-frontend | Criterio de diseño frontend | Referenciada; sesión por comprobar |
| Learn taste | Criterio y evaluación visual | Referenciada; sesión por comprobar |
| Break ui | Cuestionar patrones previsibles y explorar alternativas | Referenciada; sesión por comprobar |
| Emil design eng | Diseño e implementación frontend; puente entre UI y código | Referenciada; sesión por comprobar |
| Ask emil | Consulta de diseño/ingeniería | Referenciada; sesión por comprobar |
| Prototype | Prototipado de conceptos e interacciones | Referenciada; sesión por comprobar |
| Pick ui library | Evaluación y selección de librerías UI | Referenciada; sesión por comprobar |
| Apple design | Referencia de claridad e interacción; no copiar identidad | Referenciada; sesión por comprobar |

### Animación, movimiento y layout

| Skill | Especialidad / decisión | Estado base |
|---|---|---|
| Find animation opportunities | Detectar oportunidades donde el movimiento aporta valor | Referenciada; sesión por comprobar |
| Animation vocabulary | Definir intención y lenguaje de movimiento | Referenciada; sesión por comprobar |
| Choreograph | Ritmo, secuencia y coordinación de animaciones | Referenciada; sesión por comprobar |
| Improve animations | Crear o mejorar animaciones | Referenciada; sesión por comprobar |
| Review animations | Revisar consistencia, calidad y comportamiento | Referenciada; sesión por comprobar |
| Animation performance | Rendimiento de animaciones | Referenciada; sesión por comprobar |
| Fix layout shift | Estabilidad del layout y CLS | Referenciada; sesión por comprobar |
| Gestures | Interacción basada en gestos | Referenciada; sesión por comprobar |
| Remove animations | Reducir/eliminar movimiento cuando corresponde, incluida alternativa accesible | Referenciada; sesión por comprobar |
| Ask sonner | Consulta relacionada con notificaciones/toasts | Referenciada; sesión por comprobar |
| Animate Expo | Animación en proyectos Expo; solo cuando el stack sea Expo | Referenciada; sesión por comprobar |

### Ingeniería y especialidades

| Skill | Especialidad / condición | Estado base |
|---|---|---|
| Mobile native | Ergonomía e interacción móvil | Referenciada; sesión por comprobar |
| Supabase | Backend y servicios Supabase | Referenciada; sesión por comprobar |
| Write Swift | Desarrollo Swift | Referenciada; sesión por comprobar |
| Google Workspace | Servicios Google Workspace | Referenciada; sesión por comprobar |
| Import memory | Importación de memoria/contexto | Referenciada; sesión por comprobar |
| Morning | Flujo auxiliar específico | Referenciada; sesión por comprobar |
| Skill creator | Creación/mantenimiento de Skills reutilizables | Referenciada; sesión por comprobar |

## Gaps del catálogo

El inventario actual no identifica una Skill dedicada a:
- accesibilidad web general;
- arquitectura de software general;
- debugging/diagnóstico general;
- estrategia de testing/QA general.

Esto no exime de realizar esos trabajos. Aplica las reglas 05 y 06, reproduce y localiza el problema, y usa una Skill especializada únicamente si aparece realmente en la sesión. Si descubres una Skill adicional, verifica el nombre y sus instrucciones, añádela aquí con fuente y estado correcto, y actualiza la matriz cuando aporte valor.

## Reglas de mantenimiento y uso

1. Antes de cualquier tarea pertinente, consulta [MATRIZ-SELECCION-SKILLS.md](MATRIZ-SELECCION-SKILLS.md) y sigue [PROTOCOLO-USO-SKILLS.md](PROTOCOLO-USO-SKILLS.md).
2. No pruebes todo el catálogo ni selecciones todos los nombres de una fila. Empieza por ninguna y elige el conjunto mínimo suficiente según especialidad, necesidad y evidencia.
3. Abre instrucciones completas antes de aplicar una Skill disponible.
4. Si la Skill no aparece o no es invocable, no simules su uso: continúa con capacidades normales.
5. Mantén separados los estados Referenciada, Detectada, Leída, Invocable y Aplicada.
6. No tomes rutas antiguas .claude/skills/ como prueba de instalación. Las Skills locales de Claude Code fueron retiradas del flujo activo; estos procedimientos Markdown no son Skills instaladas.
7. No describas comandos slash, hooks, subagentes ni automatizaciones como Skills disponibles sin comprobarlos.
8. Registra las Skills realmente usadas en el informe de cada tarea sustancial; no marques una Skill como aplicada por haberla mencionado.

## Auditoría de referencia del repositorio

- **Repositorio:** rc3dl/I.P.T.CH.
- **Fuente:** nombres preservados en la documentación de migración y en registros históricos del repositorio.
- **Resultado de disponibilidad:** no comprobada para otra sesión de Claude Web. Se requiere comprobar el catálogo real al iniciar cada tarea.
- **Skills aplicadas por este documento:** ninguna. La creación/actualización de esta matriz es trabajo documental; no se afirma haber invocado las Skills listadas.
