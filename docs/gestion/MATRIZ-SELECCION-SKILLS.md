> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../BRIEF-IMPECCABLE.md). Este archivo aporta: Matriz operativa para elegir Skills durante trabajo del repositorio actual. Sus candidatas no son una lista de herramientas obligatorias para el agente externo. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# Matriz de selección de Skills — I.P.T.CH · Promoción 2027

> Documento operativo de decisión. Claude debe consultarlo antes de iniciar cualquier trabajo de diseño, producto, frontend, ingeniería, animación, prototipado, accesibilidad o depuración. La selección proporcional es obligatoria; acumular Skills no lo es.

Esta matriz es un **mapa de candidatas**, no un paquete de Skills que deba ejecutarse completo. Los nombres no prueban instalación. La disponibilidad y la invocabilidad se comprueban en cada sesión mediante el protocolo de uso. Las listas de una misma celda muestran alternativas y posibles complementos; no implican que todos deban seleccionarse.

## Cómo interpretar la matriz

- **Principal:** elige normalmente una sola Skill que cubra el núcleo de la actividad y que esté realmente disponible. Si aparecen varios nombres como principales, son alternativas según el enfoque concreto, no una lista acumulativa.
- **Complementaria:** añádela solo si cubre una necesidad diferenciada que forma parte real del alcance; no se ejecuta por rutina.
- **Conjunto mínimo suficiente:** empieza con ninguna y añade únicamente la Skill cuya contribución concreta puedas explicar. No elijas una Skill por cada fila o palabra clave relacionada.
- **Condición:** explica cuándo corresponde la Skill y cuándo no.
- Si no hay una Skill específica para la especialidad, no inventes un nombre ni simules su uso: aplica las reglas técnicas del repositorio y continúa con criterio profesional.
- Una tarea multidisciplinaria activa varias filas. Combina las Skills necesarias y elimina las redundantes.

## Matriz por tipo de trabajo

| Tipo de trabajo | Skills principales | Skills complementarias | Cuándo seleccionarlas |
|---|---|---|---|
| Diseño UI/UX, interfaz nueva o rediseño visual | **Impeccable**, **design-taste-frontend**, **Learn taste** | **Break ui**, **Apple design**, **Emil design eng** | Interfaz nueva, jerarquía visual, layout, tipografía, composición, consistencia o crítica visual. Impeccable para revisión/pulido integral; design-taste-frontend y Learn taste para criterio y evaluación. |
| Dirección de arte y exploración visual | **Impeccable**, **Learn taste** | **Break ui**, **Apple design**, **design-taste-frontend** | Cuando se define o cuestiona una dirección visual, se comparan conceptos o se busca evitar patrones genéricos. Apple design es referencia de claridad e interacción, no una identidad para copiar. |
| Desarrollo frontend de una interfaz | **Emil design eng** | **design-taste-frontend**, **Impeccable**, **Pick ui library**, **Prototype** | Emil design eng cuando el trabajo combina diseño e implementación. Añade criterio visual si cambia la presentación; Pick ui library solo si hay que evaluar una librería; Prototype si conviene validar el flujo antes de integrarlo. |
| Arquitectura frontend, refactor o decisiones de estructura | **Emil design eng** (si está disponible y la tarea es frontend) | **Pick ui library**, **Supabase** si interviene backend/datos | No existe una Skill de arquitectura general confirmada en el inventario. Usa la Skill de ingeniería pertinente y las reglas 05/06; inspecciona dependencias, límites, rutas, estado y pruebas. No fuerces una Skill visual en un refactor interno. |
| Responsive, experiencia móvil y ergonomía táctil | **Mobile native** | **design-taste-frontend**, **Impeccable**, **Apple design**, **Gestures** | Mobile native para ergonomía móvil y patrones de interacción. Añade Gestures solo si se diseñan gestos reales; Impeccable o design-taste-frontend si también cambia la interfaz visual. |
| Diseño de interacción y microinteracciones | **Emil design eng** o **design-taste-frontend**, según predomine diseño o implementación | **Gestures**, **Apple design**, **Impeccable**, **Prototype** | Para estados, feedback, navegación, controles, transiciones pequeñas y comportamiento de componentes. Prototype si el flujo todavía debe explorarse. |
| Crear animaciones o movimiento nuevo | **Find animation opportunities**, **Animation vocabulary**, **Choreograph**, **Improve animations** | **Review animations**, **Gestures**, **Remove animations** | Find animation opportunities para detectar dónde aporta movimiento; Animation vocabulary para expresar intención; Choreograph para ritmo, secuencia y coordinación; Improve animations para implementar/pulir. Gestures si el movimiento depende de gestos. |
| Revisar o mejorar animaciones existentes | **Review animations**, **Improve animations** | **Animation vocabulary**, **Choreograph**, **Remove animations** | Cuando hay movimiento inconsistente, torpe, poco claro o difícil de mantener. Revisa intención, continuidad, duración, estados y alternativa sin movimiento. |
| Optimizar rendimiento de animaciones o corregir CLS | **Animation performance**, **Fix layout shift** | **Review animations**, **Remove animations** | Cuando existen saltos de layout, animaciones costosas, jank, re-renderizados o problemas en dispositivos modestos. No uses métricas no medidas como evidencia. |
| Prototipar conceptos, páginas o interacciones | **Prototype** | **Break ui**, **Impeccable**, **design-taste-frontend**, **Emil design eng**, **Pick ui library** | Prototype es principal cuando el objetivo es explorar o validar una idea. Añade Break ui para cuestionar el patrón, Impeccable para pulir el concepto y Emil design eng si el prototipo se convierte en implementación. |
| Accesibilidad | **No hay una Skill especializada confirmada en el inventario actual** | **Remove animations** si afecta movimiento; **Mobile native** si el problema es ergonomía móvil | No inventes una Skill de accesibilidad. Aplica obligatoriamente la sección de accesibilidad de la regla 06: semántica, teclado, foco, nombres accesibles, labels, contraste, texto alternativo, zoom, objetivos táctiles y movimiento reducido. Si aparece una Skill de accesibilidad real, descúbrela y lee sus instrucciones. |
| Depuración de errores frontend | **Emil design eng** (si el fallo está en UI/componentes/estado) | **Review animations**, **Animation performance**, **Fix layout shift**, **design-taste-frontend** según el síntoma | Selecciona después de localizar la capa del fallo. No uses Skills visuales para un error de lógica sin impacto visual. Reproduce, inspecciona consola/stack y corrige la causa, no solo el síntoma. |
| Depuración backend, consultas o persistencia | **Supabase** cuando el backend afectado sea Supabase | **Emil design eng** si también cambia el consumo frontend | Solo si Supabase participa realmente. Comprueba políticas, consultas, esquemas, funciones y permisos. No selecciones Supabase para una tarea que no toca ese servicio. |
| Depuración de movimiento, layout o interacción táctil | **Review animations** o **Animation performance**, según el problema | **Fix layout shift**, **Gestures**, **Mobile native** | Para defectos de animación, saltos de layout o gestos. Elige según evidencia, no por el nombre del bug. |
| Diseño/elección de una librería UI | **Pick ui library** | **Emil design eng**, **design-taste-frontend**, **Impeccable** | Úsala solo cuando exista una decisión real de seleccionar, sustituir o evaluar una librería. No añadas dependencias solo para satisfacer una Skill. |
| Notificaciones/toasts | **Ask sonner** | **Emil design eng** si se implementa el flujo frontend | Solo si el cambio afecta notificaciones/toasts o su integración. |
| Backend Supabase | **Supabase** | **Emil design eng** cuando haya integración frontend | Esquemas, consultas, Auth, RLS, Storage, Edge Functions o comportamiento del servicio. |
| Desarrollo Swift | **Write Swift** | Otras solo si el alcance incluye otra especialidad documentada | Úsala exclusivamente en trabajo real de Swift. No aplica al frontend React/Vite por defecto. |
| Desarrollo con Expo | **Animate Expo** cuando la tarea sea específicamente de animación en Expo | Skills de animación pertinentes | El proyecto web no usa Expo por el mero hecho de ser móvil. No convertir React/Vite en Expo para utilizar esta Skill. |
| Servicios Google Workspace | **Google Workspace** | **Morning** solo si la tarea es ese flujo auxiliar | Solo si se trabaja realmente con servicios o datos de Google Workspace. |
| Importar contexto/memoria | **Import memory** | Ninguna por defecto | Solo cuando la solicitud requiera importar o estructurar memoria/contexto. |
| Crear o mantener una Skill reutilizable | **Skill creator** | Skill especializada del tema que se documentará | Solo cuando el entorno permita crear Skills y la tarea sea crear/mantener una Skill reutilizable. No confundir documentos Markdown del repositorio con Skills instaladas. |

## Reglas para combinar Skills

1. **Una especialidad dominante:** normalmente basta una Skill principal. Añade una complementaria solo si cubre una necesidad concreta que la principal no atiende.
2. **Dos o más especialidades reales:** combina Skills solo para líneas de trabajo diferenciadas que influyan materialmente en el entregable. Ejemplo: si se diseña e implementa una interfaz móvil con animación, puede corresponder una Skill de diseño, Mobile native y una Skill de animación; selecciona cada una solo si esas tres actividades son parte sustantiva del trabajo. Añade rendimiento únicamente si también se optimiza o diagnostica.
3. **Diseño más implementación:** combina criterio visual (Impeccable/design-taste-frontend) con Emil design eng cuando la misma tarea también construya frontend.
4. **Creación más optimización:** Find animation opportunities/Choreograph/Improve animations sirven para crear o diseñar movimiento; Animation performance/Fix layout shift se añaden cuando el objetivo incluye optimización.
5. **Accesibilidad transversal:** se revisa en toda interfaz, aunque no exista una Skill dedicada. No la sustituyas por una Skill visual ni la omitas por no encontrar una Skill especializada.
6. **Depuración basada en evidencia:** primero localiza la capa y el síntoma; después elige Skill. La palabra «bug» por sí sola no selecciona una Skill concreta.
7. **No duplicar criterio:** si dos Skills ofrecen el mismo tipo de evaluación, escoge la más pertinente. Usa una segunda solo si aporta una perspectiva diferenciada.
8. **Tecnología condicionante:** Animate Expo y Write Swift solo aplican cuando el stack real lo requiere. Nunca cambies la arquitectura para encajar una Skill.

## Cuándo no utilizar Skills

- Consultas breves, cambios triviales de texto o tareas administrativas que no requieren una especialidad adicional.
- Lecturas, búsquedas, listados o verificaciones simples cuando una Skill no aporte un método adicional.
- Una tarea técnica puramente interna si el catálogo disponible solo contiene Skills visuales.
- Cuando la Skill no está disponible, sus instrucciones no se pueden leer o no es invocable en la sesión.
- Cuando el coste de cargar/aplicar la Skill supera claramente su utilidad para el alcance.

En esos casos registra «Ninguna necesaria» o «No disponible; se continuó sin ella» según corresponda. Esto no elimina la obligación de revisar calidad, seguridad y alcance.

## Límites del catálogo actual

El inventario del repositorio no contiene una Skill especializada identificada para accesibilidad general, arquitectura general, debugging general ni pruebas automatizadas. No inventes nombres ni conviertas checklists de las reglas 05/06 en Skills. En cada sesión puedes descubrir una Skill adicional si aparece realmente en el catálogo conectado; antes de usarla, verifica su nombre exacto, disponibilidad e instrucciones y actualiza el inventario con evidencia.

## Relación con el procedimiento

La matriz indica **qué seleccionar**. El [Protocolo de uso de Skills](PROTOCOLO-USO-SKILLS.md) indica **cómo verificar, leer, aplicar y registrar** la selección. La referencia operativa superior sigue siendo [CLAUDE-WEB.md](../../CLAUDE-WEB.md).
