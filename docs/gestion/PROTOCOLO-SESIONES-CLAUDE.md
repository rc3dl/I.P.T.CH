# Protocolo de sesiones — Claude Web
## I.P.T.CH · Promoción 2027

Este procedimiento complementa [CLAUDE-WEB.md](../../CLAUDE-WEB.md). Los pasos deben ejecutarse manualmente mediante las herramientas disponibles; no depende de comandos slash, hooks ni automatizaciones locales.

## Inicio

1. Abrir y leer `CLAUDE-WEB.md` en la rama actual.
2. Confirmar repositorio, rama predeterminada, HEAD y permisos.
3. Leer `docs/gestion/ESTADO-TRABAJO.md` y contrastarlo con GitHub.
4. Revisar ramas, PR abiertos y cambios recientes.
5. Leer `docs/claude-web/README.md` y las reglas pertinentes.
6. En entornos nuevos o cuando cambien permisos/herramientas, seguir el [procedimiento de auditoría inicial](../claude-web/procedimientos/AUDITORIA-INICIAL.md).
7. Identificar el alcance solicitado y elegir la mejora de mayor valor que corresponda a esa petición.

## Autonomía y protección

| Acción | Regla |
|---|---|
| Leer e inspeccionar archivos | Autónoma cuando la integración lo permita. |
| Editar código, páginas, estilos o documentos | Solo dentro del alcance solicitado y mediante operaciones reales de escritura. |
| Crear una rama | Preferida para cambios sustanciales; confirmar el SHA de origen. |
| Crear archivos o actualizar contenido | Permitido si la acción está disponible; comprobar resultado y releer. |
| Crear commits | Permitido en rama de trabajo después de revisar el diff. |
| Abrir Pull Request | Preferido para revisión; no fusionar sin autorización. |
| Modificar `main` directamente | No hacerlo sin autorización expresa. |
| Force-push o reescritura de historial | Prohibido. |
| Borrar datos, archivos originales, ramas o PR ajenos | No hacerlo como limpieza rutinaria; requiere autorización y justificación. |
| Costes externos o suscripciones | Requieren autorización. |
| Cambios de datos, seguridad o infraestructura crítica | Requieren evaluación y autorización. |

La lectura de GitHub no implica escritura. La escritura de archivos no implica commit. Un commit no implica PR. Confirma cada operación por separado.

## Skills y herramientas

Comprueba capacidades reales de la sesión. Distingue Skill referenciada, detectada, leída, invocable y aplicada. Los Skills documentados son opcionales; si no están disponibles, continúa sin simularlos. No asumas agentes independientes, terminal o navegador interactivo.

## Verificación

Adapta la comprobación al alcance: pruebas y build mediante entorno real; E2E con Playwright solo si existe ejecutor y navegador; CI con Actions y SHA asociado; publicación con deployment y URL observables; revisión visual con navegador y viewports comprobados; accesibilidad, movimiento reducido, imágenes, rendimiento y seguridad según las reglas portables.

Separa resultados locales, CI y publicación. Si no se puede ejecutar algo, indica «No verificado» y por qué.

## Cierre

Sigue el [procedimiento de cierre de trabajo](../claude-web/procedimientos/CIERRE-SESION.md). Actualiza estado e historial solo con hechos confirmados. No registres como completado algo que únicamente se analizó.
