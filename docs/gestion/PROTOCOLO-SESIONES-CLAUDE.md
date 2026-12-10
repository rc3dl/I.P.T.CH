> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../BRIEF-IMPECCABLE.md). Este archivo aporta: Procedimiento operativo de sesión para Claude Web sobre este repositorio. No es un flujo de diseño ni una regla de implementación para un proyecto web independiente. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# Protocolo de sesiones — Claude Web
## I.P.T.CH · Promoción 2027

Este procedimiento complementa [CLAUDE-WEB.md](../../CLAUDE-WEB.md). Los pasos deben ejecutarse manualmente mediante las herramientas disponibles; no depende de comandos slash, hooks ni automatizaciones locales.

## Inicio

1. Abrir y leer `CLAUDE-WEB.md` desde `main`.
2. Confirmar repositorio, rama predeterminada, HEAD y permisos de escritura en `main`.
3. Leer `docs/gestion/ESTADO-TRABAJO.md` y contrastarlo con el HEAD remoto de `main`.
4. Leer `docs/claude-web/README.md` y las reglas pertinentes desde `main`.
5. Identificar la petición, revisar los archivos afectados y comprobar cambios recientes en `main`.
6. En entornos nuevos o cuando cambien permisos/herramientas, seguir el [procedimiento de auditoría inicial](../claude-web/procedimientos/AUDITORIA-INICIAL.md).
7. Trabajar siempre directamente en `main`: sin ramas de trabajo y sin Pull Requests.

## Autonomía y protección

| Acción | Regla |
|---|---|
| Leer e inspeccionar archivos | Siempre desde `main`. |
| Editar código, páginas, estilos o documentos | Directamente en `main`, dentro del alcance solicitado y mediante operaciones reales de escritura. |
| Crear una rama | No se crean ramas de trabajo ni temporales. |
| Crear archivos o actualizar contenido | Guardar directamente en `main`; comprobar resultado y releer. |
| Crear commits | Directamente en `main`, después de revisar los cambios. |
| Abrir Pull Request | No forma parte del flujo del proyecto; no abrir PR. |
| Modificar `main` directamente | Es el procedimiento normal y obligatorio. |
| Force-push o reescritura de historial | Prohibido. |
| Borrar datos, archivos originales, ramas o PR ajenos | No hacerlo como limpieza rutinaria; requiere autorización y justificación. |
| Costes externos o suscripciones | Requieren autorización. |
| Cambios de datos, seguridad o infraestructura crítica | Requieren evaluación y autorización. |

La lectura de GitHub no implica escritura. La escritura debe confirmarse con su resultado; un commit debe verificarse por su SHA y por el nuevo HEAD de `main`. No uses ramas ni PR como alternativa si una operación de escritura no está disponible: informa el bloqueo.

## Selección y aplicación de Skills

Antes de empezar cada tarea pertinente, sigue el [Protocolo obligatorio de uso de Skills](PROTOCOLO-USO-SKILLS.md). No basta con mencionar una Skill en el plan.

1. Analiza la solicitud e identifica todas las especialidades.
2. Consulta la [Matriz de selección](MATRIZ-SELECCION-SKILLS.md) y selecciona Skills principales/complementarias.
3. Comprueba disponibilidad, lee instrucciones y aplica solo las Skills reales y pertinentes.
4. Revisa el resultado y registra las Skills efectivamente aplicadas, las que no estaban disponibles y la alternativa utilizada.

El [Inventario de Skills](INVENTARIO-SKILLS.md) conserva nombres y estados verificables. Para tareas simples puede corresponder «Ninguna necesaria»; para tareas multidisciplinarias combina las especialidades requeridas. No preguntes al usuario qué Skills elegir: toma esa decisión según la matriz. Si una Skill falta, continúa con capacidades normales y la regla 06. Nunca simules su uso.

## Verificación

Adapta la comprobación al alcance: pruebas y build mediante entorno real; E2E con Playwright solo si existe ejecutor y navegador; CI con Actions y SHA asociado; publicación con deployment y URL observables; revisión visual con navegador y viewports comprobados; accesibilidad, movimiento reducido, imágenes, rendimiento y seguridad según las reglas portables.

Separa resultados locales, CI y publicación. Si no se puede ejecutar algo, indica «No verificado» y por qué.

## Cierre

Sigue el [procedimiento de cierre de trabajo](../claude-web/procedimientos/CIERRE-SESION.md). Actualiza estado e historial solo con hechos confirmados. No registres como completado algo que únicamente se analizó.
