# Sistema de trabajo de Claude Code
## I.P.T.CH · Promoción 2027

Lee primero CLAUDE.md. Este índice organiza reglas, skills, procedimientos, revisores y protecciones.

## Reglas del proyecto

Las reglas sin frontmatter paths se cargan globalmente. Las reglas con paths se aplican cuando Claude trabaja con archivos que coinciden con esos patrones. No conviertas una regla crítica global en una regla condicionada por rutas.

| Archivo | Alcance |
|---|---|
| rules/01-identidad-y-producto.md | Global: propósito, secciones y límites del producto. |
| rules/02-direccion-visual.md | Frontend, páginas, composición, estilos y diseño. |
| rules/03-imagenes-provisionales.md | Componentes, assets, imágenes y registro de pendientes. |
| rules/04-animacion-y-movimiento.md | Código frontend y estilos con movimiento. |
| rules/05-ingenieria-autonoma.md | Código, tests, scripts, dependencias y configuración. |
| rules/06-calidad-y-verificacion.md | Código, tests, scripts, workflows y configuración. |
| rules/07-idioma-y-documentacion.md | Global: comentarios, documentación y textos. |

## Skills propias del repositorio

- /auditoria-inicial: primera sesión en nuevo clon/equipo/entorno o cuando cambien herramientas, permisos, dependencias o skills.
- /cierre-sesion: cierre de intervención sustancial, verificación de resultados y actualización de continuidad.

## Skills externas: catálogo, no prueba de instalación

Comprueba en cada entorno qué skills existen realmente, desde qué origen y si puedes leer sus instrucciones e invocarlas. Actualiza docs/gestion/INVENTARIO-SKILLS.md.

### Diseño y evolución visual
| Skill | Aplicación |
|---|---|
| Impeccable | Revisión anti-genérica y pulido integral; prioritaria en rediseños importantes. |
| design-taste-frontend | Criterio de frontend visual. |
| Learn taste | Criterio y evaluación visual. |
| Break ui | Cuestionar patrones previsibles. |
| Emil design eng | Diseño e implementación frontend. |
| Ask emil | Consulta de diseño/ingeniería. |
| Prototype | Probar conceptos e interacciones. |
| Pick ui library | Evaluar librerías UI. |
| Apple design | Referencia de claridad y calidad de interacción; no copiar identidad. |

### Animación y movimiento
Find animation opportunities, Animation vocabulary, Choreograph, Improve animations, Review animations, Animation performance, Fix layout shift, Gestures, Remove animations y Ask sonner. Selecciona según la tarea. Animate Expo solo si el proyecto realmente usa Expo; no convertir esta web React/Vite en Expo.

### Especialidades técnicas
Mobile native para ergonomía web móvil; Supabase para tareas reales de backend; Write Swift para Swift; Google Workspace, Import memory, Morning y Skill creator solo cuando la tarea lo solicite o requiera.

### Reglas de uso
1. No ejecutes todas las skills por rutina.
2. Identifica las adecuadas, invócalas realmente y lee sus instrucciones completas.
3. No cuentes una skill como usada si solo fue mencionada, listada o vista en un inventario.
4. Distingue referenciada, detectada, leída, invocable y aplicada.
5. No pruebes indiscriminadamente skills que puedan actuar sobre servicios externos.
6. Si no está disponible, no simules su ejecución; continúa con criterio alternativo y comunica la limitación si afecta el resultado.
7. En una evolución visual importante usa Impeccable como eje y elige complementos según las necesidades.

## Subagents especializados

Los agentes de .claude/agents/ son revisores de solo lectura. Úsalos cuando una segunda evaluación independiente aporte valor, no todos en cada tarea.

| Agente | Responsabilidad |
|---|---|
| revisor-arquitectura | Dependencias, módulos, flujos y riesgo de migración. |
| revisor-accesibilidad | Semántica, teclado, foco, contraste y movimiento reducido. |
| revisor-rendimiento | Bundle, carga, imágenes, CLS y animaciones. |

El agente principal prioriza, implementa y verifica. Los revisores no modifican archivos ni sustituyen pruebas reales.

## Hooks y permisos

La configuración del repositorio está en .claude/settings.json:
- SessionStart carga el estado operativo como contexto adicional.
- PreToolUse examina comandos Git destructivos antes de ejecutarlos.
- Los permisos piden aprobación para push remoto y otras operaciones sensibles.
- Force-push, reset hard y git clean destructivo se bloquean.

Comprueba /hooks, /permissions, /status y /doctor para confirmar qué configuración está activa en la sesión. Los controles del repositorio son defensa adicional, no sustituto de protección GitHub ni revisión humana.

## Ciclo de trabajo

1. En un entorno nuevo, ejecuta /auditoria-inicial.
2. Lee docs/gestion/ESTADO-TRABAJO.md y contrástalo con Git.
3. Trabaja con autonomía y selecciona capacidades pertinentes.
4. Para cambios visuales importantes, obtiene evidencia del navegador si Playwright está disponible.
5. Al terminar una intervención sustancial, ejecuta /cierre-sesion.
6. No repitas auditorías si el entorno no ha cambiado.

Más información: docs/gestion/PROTOCOLO-SESIONES-CLAUDE.md.