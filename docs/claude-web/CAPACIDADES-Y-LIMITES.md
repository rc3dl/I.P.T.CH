# Capacidades y límites verificables
## Claude Web e integración de GitHub

Las capacidades cambian según cuenta, permisos, herramientas conectadas y contexto. **No supongas que otra sesión dispone de lo mismo.** La integración GitHub usada durante esta migración es la visible en esta conversación, no una garantía de las capacidades de una sesión futura de Claude Web.

## Estados válidos

- **Comprobada:** operación ejecutada con resultado observable.
- **Disponible, no probada:** existe herramienta en la sesión, pero no se ejecutó.
- **No disponible:** no existe herramienta accesible para esa operación.
- **Desconocida:** no hay información suficiente.

Verifica por separado lectura, escritura, creación de rama, guardado, commit, PR, Actions y Pages. Poder leer no implica escribir; poder escribir blobs no demuestra que se actualizó una rama; un commit no demuestra que el PR se creó.

## Evidencia requerida

| Capacidad | Evidencia |
|---|---|
| Leer repositorio | Obtener metadatos del repositorio correcto. |
| Leer Markdown | Abrir archivos y comprobar contenido, rama y SHA. |
| Consultar estructura | Listar raíz y directorios pertinentes; anotar límites. |
| Editar/crear | Ejecutar escritura necesaria y comprobar respuesta del servidor. |
| Crear ramas | Crear desde SHA confirmado y leer luego HEAD. |
| Guardar cambios | Releer contenido desde la rama tras guardar. |
| Crear commits | Consultar SHA, padre, árbol y archivos incluidos. |
| Abrir PR | Confirmar número, URL, rama base y rama origen. |
| Consultar Actions | Asociar runs y jobs con SHA exacto y leer conclusión. |
| Comprobar Pages | Revisar job de despliegue, deployment y URL publicada. Abrirla si hay navegador. |

No simules una operación que no existe. No afirmes que ejecutaste terminal, npm, tests, Playwright o navegación interactiva si no hay una herramienta real.

## Auditoría de esta migración · 9 de diciembre de 2026

> Registro de la conversación de migración. No traslades estos estados a otra sesión sin repetir la comprobación.

| Capacidad | Estado observado | Evidencia / límite |
|---|---|---|
| Metadatos del repositorio | Comprobada | Repositorio `rc3dl/I.P.T.CH`, rama predeterminada `main`; permiso `push` visible en esta conexión. |
| Lectura de Markdown | Comprobada | Se abrieron README, guía previa, reglas, hooks, settings, Skills propias, agentes y gestión. |
| Estructura | Comprobada | Se listaron raíz, `.claude/`, sus subcarpetas, `docs/`, gestión y workflow. No se declara auditoría exhaustiva de todos los binarios/assets. |
| Crear rama | Comprobada | Se creó `docs/claude-web-migration` desde el HEAD auditado de `main`. |
| Editar/crear archivos | Disponible, no probada | La integración expone operaciones de creación/actualización; la escritura de esta migración debe verificarse con el guardado. |
| Guardado persistente | Disponible, no probada | Requiere releer contenido desde la rama. |
| Crear commits | Disponible, no probada | Hay operaciones Git de creación de blobs/árbol/commit/ref. |
| Abrir Pull Requests | Disponible, no probada | Existe operación para abrir PR. |
| Consultar Actions | Comprobada | Run #226 de `pages.yml`, SHA `a367315f670894194a989237992702c90dd5a03a`: `completed / success`. |
| Revisar workflow Pages | Comprobada | Ejecuta `npm ci`, `npm test`, script de imágenes, `npm run build` y Deploy to Pages. El YAML aplaza Playwright. |
| Abrir deployment/Pages | Desconocida | No se declara validación visual de la web publicada en este registro. |
| Terminal, Bash, PowerShell local | No disponible | No se expuso una herramienta de terminal local en esta conversación. |
| Ejecución local de npm/Playwright | No disponible | No se ejecutaron procesos locales desde esta sesión. |

### Evidencia CI de main antes de la migración

- Commit base: [a367315](https://github.com/rc3dl/I.P.T.CH/commit/a367315f670894194a989237992702c90dd5a03a).
- Workflow #226: [IPTCH React · Build, test and deploy](https://github.com/rc3dl/I.P.T.CH/actions/runs/48233147745).
- Resultado observado: `completed / success`.
- Este run pertenece al commit base en `main`, no a la rama de migración.
- Playwright no se ejecutó según el YAML leído.

## Actualización

Actualiza los estados solo con evidencia de la sesión actual. Añade fecha, rama, SHA y enlaces. No reutilices marcas «Comprobada» en otra cuenta o conversación sin repetir la operación.
