> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../BRIEF-IMPECCABLE.md). Este archivo aporta: Documento operativo sobre capacidades de Claude Web y evidencia histórica de herramientas. No describe el producto ni limita las herramientas del agente externo. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# Capacidades y límites verificables
## Claude Web e integración de GitHub

Las capacidades cambian según cuenta, permisos, herramientas conectadas y contexto. **No supongas que otra sesión dispone de lo mismo.** La integración GitHub usada durante esta migración es la visible en esta conversación, no una garantía de las capacidades de una sesión futura de Claude Web.

## Estados válidos

- **Comprobada:** operación ejecutada con resultado observable.
- **Disponible, no probada:** existe herramienta en la sesión, pero no se ejecutó.
- **No disponible:** no existe herramienta accesible para esa operación.
- **Desconocida:** no hay información suficiente.

La política activa es trabajar solo en `main`: todas las lecturas, escrituras y commits van directamente a esa rama. Verifica por separado lectura, edición/guardado en `main`, commit en `main`, Actions y Pages. Crear ramas y abrir PR no forman parte del flujo de este proyecto y no deben presentarse como pasos ni alternativas.

## Evidencia requerida

| Capacidad | Evidencia |
|---|---|
| Leer repositorio | Obtener metadatos del repositorio correcto. |
| Leer Markdown | Abrir archivos y comprobar contenido desde `main`. |
| Consultar estructura | Listar raíz y directorios pertinentes de `main`; anotar límites. |
| Editar/crear en `main` | Ejecutar escritura con destino explícito `main` y comprobar respuesta del servidor. |
| Guardar cambios en `main` | Releer contenido desde `main` tras guardar. |
| Crear commit en `main` | Confirmar SHA, padre, árbol y archivos incluidos en el commit directo a `main`. |
| Ramas y Pull Requests | Fuera del flujo operativo; no crear ramas ni abrir PR. |
| Consultar Actions | Asociar runs y jobs con el SHA exacto de `main` y leer conclusión. |
| Comprobar Pages | Revisar job de despliegue, deployment y URL publicada. Abrirla si hay navegador. |

No simules una operación que no existe. No afirmes que ejecutaste terminal, npm, tests, Playwright o navegación interactiva si no hay una herramienta real.

## Auditoría de esta migración · 9 de diciembre de 2026

> Registro histórico de la conversación de migración. La rama temporal y el PR se usaron entonces para esa migración; ese procedimiento quedó sustituido por la política actual de trabajo exclusivo en `main`. No traslades estos estados de herramientas a otra sesión sin repetir la comprobación.

| Capacidad | Estado observado | Evidencia / límite |
|---|---|---|
| Metadatos del repositorio | Comprobada | Repositorio `rc3dl/I.P.T.CH`, rama predeterminada `main`; permiso `push` visible en esta conexión. |
| Lectura de Markdown | Comprobada | Se abrieron README, guía previa, reglas, hooks, settings, Skills propias, agentes y gestión. |
| Estructura | Comprobada | Se listaron raíz, `.claude/`, sus subcarpetas, `docs/`, gestión y workflow. No se declara auditoría exhaustiva de todos los binarios/assets. |
| Crear rama | Comprobación histórica | Se creó `docs/claude-web-migration` durante la migración documental previa; esta operación ya no forma parte del flujo vigente. |
| Editar/crear archivos | Comprobada | Se crearon 13 documentos y se actualizaron 10 archivos mediante operaciones reales de GitHub. |
| Guardado persistente | Comprobada | La actualización de la referencia fue confirmada y los documentos clave se releyeron desde la rama temporal de migración. |
| Crear commits | Comprobada | Commit [880f6a1](https://github.com/rc3dl/I.P.T.CH/commit/880f6a122eeade1c1c444227e4103880008be8a4) creado en la rama temporal de migración anterior. |
| Abrir Pull Requests | Comprobación histórica | PR [#10](https://github.com/rc3dl/I.P.T.CH/pull/10) se abrió durante la migración y quedó fusionado en `main` el 9 de diciembre de 2026, commit [`a003276`](https://github.com/rc3dl/I.P.T.CH/commit/a003276f2b143a3dd535649e40ead50f903cc14d). No es el flujo vigente. |
| Consultar Actions | Comprobada | Run #226 de `pages.yml`, SHA `a367315f670894194a989237992702c90dd5a03a`: `completed / success`. |
| Revisar workflow Pages | Comprobada | Ejecuta `npm ci`, `npm test`, script de imágenes, `npm run build` y Deploy to Pages. El YAML aplaza Playwright. |
| Abrir deployment/Pages | Desconocida | No se declara validación visual de la web publicada en este registro. |
| Terminal, Bash, PowerShell local | No disponible | No se expuso una herramienta de terminal local en esta conversación. |
| Ejecución local de npm/Playwright | No disponible | No se ejecutaron procesos locales desde esta sesión. |

### Evidencia CI de main antes de la migración

- Commit base: [a367315](https://github.com/rc3dl/I.P.T.CH/commit/a367315f670894194a989237992702c90dd5a03a).
- Workflow #226: [IPTCH React · Build, test and deploy](https://github.com/rc3dl/I.P.T.CH/actions/runs/48233147745).
- Resultado observado: `completed / success`.
- Este run corresponde al commit base anterior a la migración, no al commit fusionado.
- Playwright no se ejecutó según el YAML leído.

## Política vigente y actualización

Desde la corrección del 9 de diciembre de 2026, todo trabajo se realiza directamente en `main`: no crear ramas ni abrir PR. Este documento conserva evidencia histórica de que esas operaciones fueron posibles durante la migración, no una instrucción para repetirlas. Actualiza estados de herramientas solo con evidencia de la sesión actual; añade fecha, `main`, SHA y enlaces. No reutilices marcas «Comprobada» en otra cuenta o conversación sin repetir la operación.
