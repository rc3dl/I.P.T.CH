# Sistema de trabajo de Claude
## I.P.T.CH · Promoción 2027

Lee primero el [CLAUDE.md raíz](../CLAUDE.md). Este documento explica cómo seleccionar las reglas y skills de la sesión.

## Reglas del proyecto

Claude Code debe consultar las reglas pertinentes de `.claude/rules/` antes de implementar. No conviertas reglas de una tarea en obligaciones irrelevantes para todas las demás.

| Archivo | Cuándo aplicarlo |
|---|---|
| [01-identidad-y-producto.md](rules/01-identidad-y-producto.md) | Siempre: propósito, secciones y límites del producto. |
| [02-direccion-visual.md](rules/02-direccion-visual.md) | Diseño, composición, color, tipografía, identidad o rediseño. |
| [03-imagenes-provisionales.md](rules/03-imagenes-provisionales.md) | Cualquier tarea con imágenes, fotografías, placeholders o recursos pendientes. |
| [04-animacion-y-movimiento.md](rules/04-animacion-y-movimiento.md) | Animaciones, transiciones, scroll, gestos e interacciones. |
| [05-ingenieria-autonoma.md](rules/05-ingenieria-autonoma.md) | Código, arquitectura, refactorización, migración y nuevas funciones. |
| [06-calidad-y-verificacion.md](rules/06-calidad-y-verificacion.md) | Antes de cerrar cambios de código o interfaz. |
| [07-idioma-y-documentacion.md](rules/07-idioma-y-documentacion.md) | Siempre que se creen o modifiquen textos, comentarios o documentos. |

## Matriz de skills

Los nombres siguientes corresponden al inventario de skills comunicado para este entorno. Verifica disponibilidad real en la sesión y lee las instrucciones del skill antes de usarlo.

### Diseño y mejora integral de sitios web

| Skill | Uso recomendado |
|---|---|
| **Impeccable** | Revisión y pulido integral de sitios web; crítica visual, eliminación de patrones genéricos, refinamiento de jerarquía, composición y acabado. Es el skill prioritario para elevar la calidad del sitio. |
| `design-taste-frontend` | Criterio de frontend visual, calidad de interfaces y decisiones de diseño. |
| `Learn taste` | Desarrollar criterio visual y evaluar referencias. |
| `Break ui` | Cuestionar patrones previsibles y explorar soluciones menos convencionales. |
| `Emil design eng` | Conectar dirección de diseño con implementación frontend. |
| `Ask emil` | Consultar criterios de diseño/ingeniería cuando el skill lo permita. |
| `Prototype` | Probar ideas, interacciones y alternativas antes de consolidarlas. |
| `Pick ui library` | Elegir una librería de interfaz cuando realmente aporte valor. |
| `Apple design` | Inspiración para claridad, detalle y calidad de interacción; no copiar su identidad visual. |

**Uso esperado:** en un rediseño o evolución visual importante, emplea Impeccable y selecciona varios skills complementarios según el problema. No basta con mencionarlos en el informe: aplica sus instrucciones y criterios.

### Animación y movimiento

| Skill | Uso recomendado |
|---|---|
| `Find animation opportunities` | Detectar oportunidades de movimiento útiles incluso cuando falten imágenes. |
| `Animation vocabulary` | Elegir técnicas y vocabulario de movimiento. |
| `Choreograph` | Diseñar secuencias, ritmos, entradas y transiciones. |
| `Improve animations` | Mejorar continuidad, timing y expresividad. |
| `Review animations` | Revisar coherencia y calidad de movimiento. |
| `Animation performance` | Optimizar fluidez y coste de renderizado. |
| `Fix layout shift` | Evitar saltos de layout y cambios de geometría. |
| `Gestures` | Diseñar interacciones gestuales cuando correspondan. |
| `Remove animations` | Simplificar o retirar movimiento que perjudique la experiencia. |
| `Ask sonner` | Utilizar solo si el trabajo de notificaciones/toasts lo requiere. |
| `Animate Expo` | Solo para un proyecto Expo; no es requisito para esta web. |

### Ingeniería y tareas especializadas

- `Mobile native`: ergonomía móvil aplicada a una web responsive; no implica crear una app nativa.
- `supabase`: solo para tareas reales de base de datos, autenticación, Storage o RLS; leer su guía antes de intervenir.
- `Write swift`: solo si se solicita trabajo en Swift.
- `google-workspace`: solo para documentos o servicios de Google conectados.
- `import-memory`: solo si se solicita importar o recuperar memoria.
- `morning`: solo cuando se solicite ese flujo.
- `skill-creator`: solo para crear o modificar skills.

## Selección autónoma

- No ejecutes todos los skills por rutina.
- No esperes a que el usuario te diga qué skill corresponde: decide según el objetivo.
- Si una tarea combina diseño, imágenes y animación, aplica las tres reglas y selecciona skills de cada ámbito.
- Si una skill no está disponible, no simules su ejecución. Usa el mejor criterio alternativo y continúa.
- No conviertas el uso de skills en un ritual burocrático: su finalidad es mejorar el resultado.
