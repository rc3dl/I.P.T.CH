# Estado de trabajo — I.P.T.CH · Promoción 2027

> Resumen de continuidad. Verifica siempre este registro contra GitHub y las herramientas de la sesión antes de decidir.

## Estado de la migración Claude Web

- **Objetivo:** trasladar el sistema de instrucciones de Claude Code a documentos portables para Claude Web, conservando reglas útiles y la capacidad de trabajo real con GitHub cuando la integración lo permita.
- **Repositorio:** [rc3dl/I.P.T.CH](https://github.com/rc3dl/I.P.T.CH).
- **Rama principal:** `main`.
- **HEAD de main utilizado como base:** `a367315f670894194a989237992702c90dd5a03a` (9 de diciembre de 2026).
- **Rama de trabajo:** [`docs/claude-web-migration`](https://github.com/rc3dl/I.P.T.CH/tree/docs/claude-web-migration).
- **Commit de migración inicial:** [`880f6a1`](https://github.com/rc3dl/I.P.T.CH/commit/880f6a122eeade1c1c444227e4103880008be8a4).
- **Pull Request:** [#10 · Migrar instrucciones del proyecto a Claude Web](https://github.com/rc3dl/I.P.T.CH/pull/10), abierto y sin fusionar.
- **Alcance:** documentación y flujo de trabajo; no modificar páginas, estilos, assets ni funcionalidades.

## Decisiones de producto vigentes

- Colección propia protagonista.
- Comunidad independiente; grado fijo 12° y grupo/sección texto libre.
- Parches permanece como galería independiente.
- «Personalizar tu Varsity» está retirada; no reconstruir.
- No ecommerce ni afirmaciones inventadas de fabricación, muestras, acuerdos o aprobaciones.
- Verde bosque, oro antiguo, marfil y crema son una preferencia orientativa que puede reinterpretarse o descartarse.
- La ausencia de fotografías definitivas no bloquea diseño ni animación.

## Resultado de auditoría y migración

- Se comprobó repositorio, rama predeterminada, HEAD, ramas, PR abiertos y estructura de las carpetas operativas relevantes.
- Se leyeron README, CLAUDE.md anterior, reglas, índice Claude Code, hooks, settings, Skills propias, agentes, registros de gestión y workflow Pages.
- Se añadieron 13 archivos, se actualizaron 10 y se retiraron 18 archivos de Claude Code del árbol activo: 41 archivos cambiados según GitHub.
- Se trasladaron siete áreas temáticas a `docs/claude-web/reglas/`; la auditoría inicial y el cierre son ahora procedimientos Markdown manuales, no comandos slash ni Skills instaladas.
- `CLAUDE.md`, `.claude/README.md`, reglas automáticas, settings, hooks, scripts, Skills locales y agentes ejecutables fueron retirados del flujo activo.
- Se conserva contexto histórico en `docs/gestion/CLAUDE-HISTORICO.md` y `docs/gestion/historico/CLAUDE-CODE-OPERATIVO-ANTERIOR.md`.
- La especificación maestra, README, índice docs, pendientes, inventario, protocolo y registros de gestión enlazan el nuevo sistema.

## GitHub, CI y Pages

- Rama de trabajo creada desde el SHA auditado de `main`.
- Commit confirmado: `880f6a122eeade1c1c444227e4103880008be8a4`.
- PR #10 abierto hacia `main`; no fusionado.
- Run #226 sobre el commit base `a367315`: completed/success. Ejecutó `npm ci`, `npm test`, script de imágenes, build y despliegue de Pages.
- El workflow de Pages no ejecuta Playwright y está configurado para push a `main` o ejecución manual. No apareció un run para la rama de PR.
- No se ha comprobado visualmente el sitio publicado ni el deployment de esta rama.

## Verificación no realizada

- No se ejecutaron npm, Vitest, build local ni Playwright desde esta conversación.
- No se hizo prueba táctil en un teléfono físico.
- No se validó Pages para la rama de migración; el PR no publica la rama.
- No se usaron Skills externas durante esta migración; su disponibilidad debe comprobarse en cada sesión.
- La estructura inspeccionada cubrió la raíz y carpetas operativas relevantes, no una auditoría exhaustiva de todos los assets binarios.

## Próxima acción

Revisar el [Pull Request #10](https://github.com/rc3dl/I.P.T.CH/pull/10). Mantenerlo sin fusionar hasta que el usuario lo apruebe expresamente. No se requiere intervención técnica adicional para que Claude Web comience a utilizar el sistema desde la rama del PR; el punto de entrada debe abrirse manualmente.
