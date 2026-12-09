# Estado de trabajo — I.P.T.CH · Promoción 2027

> Resumen de continuidad. Verifica siempre este registro contra GitHub y las herramientas de la sesión antes de decidir.

## Estado de la migración Claude Web

- **Objetivo:** trasladar el sistema de instrucciones de Claude Code a documentos portables para Claude Web, conservando las reglas útiles y el trabajo real sobre GitHub cuando la integración lo permita.
- **Repositorio:** [rc3dl/I.P.T.CH](https://github.com/rc3dl/I.P.T.CH).
- **Rama principal:** `main`.
- **HEAD de main auditado:** `a367315f670894194a989237992702c90dd5a03a` (9 de diciembre de 2026).
- **Rama de migración:** `docs/claude-web-migration`, creada desde el SHA anterior.
- **Alcance:** documentación y mecanismos de trabajo; no modificar páginas, estilos, assets ni funcionalidades.

## Decisiones de producto vigentes

- Colección propia protagonista.
- Comunidad independiente; grado fijo 12° y grupo/sección texto libre.
- Parches permanece como galería independiente.
- «Personalizar tu Varsity» está retirada; no reconstruir.
- No ecommerce ni afirmaciones inventadas de fabricación, muestras, acuerdos o aprobaciones.
- Verde bosque, oro antiguo, marfil y crema son una preferencia orientativa que puede reinterpretarse o descartarse.
- La ausencia de fotografías definitivas no bloquea desarrollo ni animación.

## Resultado de auditoría documental

- Se comprobó repositorio, rama predeterminada, HEAD, ramas, PR abiertos y estructura de las carpetas operativas.
- Se leyeron README, CLAUDE.md, reglas, índice Claude Code, hooks, settings, Skills propias, agentes, documentos de gestión y workflow de Pages.
- Las reglas de identidad, visual, imágenes, animación, ingeniería, calidad e idioma se están trasladando a `docs/claude-web/`.
- Los procedimientos de auditoría inicial y cierre se adaptan a pasos manuales verificables; no son slash commands ni Skills instaladas.
- La carpeta `.claude/` y el antiguo `CLAUDE.md` se retiran del flujo activo. La guía previa se conserva como documento histórico.
- La matriz de Skills se conserva como referencias pendientes de verificación en cada sesión.

## GitHub y CI comprobados antes de la migración

- La integración GitHub de esta conversación expone lectura y permiso de escritura; la rama `docs/claude-web-migration` fue creada desde el HEAD confirmado.
- Run #226, commit `a367315`: completed/success.
- El workflow vigente ejecuta instalación bloqueada, tests unitarios, script de imágenes, build y despliegue a Pages. Playwright está explícitamente diferido.
- No se da por comprobado el deployment visual ni el comportamiento real de la web desde un dispositivo.

## Pendiente de completar en esta rama

- Guardar los documentos portables y retirar los archivos de Claude Code.
- Releer archivos guardados y revisar diff/enlaces.
- Confirmar commit y abrir Pull Request.
- Consultar el run de Actions asociado al commit de migración y comprobar Pages.
- Actualizar este estado con resultados observados, sin asumir éxito anticipado.

## Herramientas y Skills

Las capacidades de la integración cambian por conversación y cuenta. Consulta [CAPACIDADES-Y-LIMITES.md](../claude-web/CAPACIDADES-Y-LIMITES.md). Los nombres de Skills externos no prueban instalación ni invocabilidad. No se usaron Skills externas para esta migración.

## Evidencia no disponible todavía

- No se ejecutaron npm, Vitest, build local ni Playwright desde este entorno.
- No se realizó prueba táctil en un teléfono físico.
- No se afirmó aún que Pages haya publicado la rama de migración.
