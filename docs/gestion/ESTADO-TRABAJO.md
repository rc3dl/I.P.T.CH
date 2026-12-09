# Estado operativo — I.P.T.CH · Promoción 2027

> Resumen de continuidad entre sesiones. Verificar siempre contra Git y el entorno antes de decidir.

## Estado
- **Objetivo:** evolucionar la experiencia web real con autonomía visual y técnica, preservando el concepto del proyecto.
- **Fase:** sistema autónomo preparado; falta auditar la instalación local de Claude Code donde se ejecutará el desarrollo.
- **Repositorio:** rc3dl/I.P.T.CH.
- **Rama objetivo:** main.
- **HEAD comprobado antes de esta actualización:** aa9e87aed5a824459fdd7d5f555cc666f6305f86.
- **Estado local:** no comprobado desde esta actualización.
- **Deployment:** no verificado.

## Decisiones vigentes
- Colección propia protagonista.
- Comunidad separada; grado fijo 12° y sección como texto libre.
- Parches galería independiente.
- «Personalizar tu Varsity» retirada; no reconstruir.
- No ecommerce; no inventar datos de producción, acuerdos o aprobaciones.
- Verde/dorado/marfil/crema es preferencia opcional, descartable.
- Implementación actual es base, no estructura protegida.
- Fotos definitivas no bloquean desarrollo ni animaciones.
- Trabajo directo sobre main; sin ramas/PR por rutina.
- Push remoto requiere aprobación; force-push, reset hard y git clean destructivo están bloqueados.

## Cambios de esta actualización
- CLAUDE.md ampliado con inicialización, continuidad, autonomía segura y verificación.
- .claude/README.md actualizado con catálogo de skills, procedimientos, hooks y subagents.
- Skills propias añadidas: auditoria-inicial y cierre-sesion.
- Reglas especializadas ahora declaran paths.
- Hooks SessionStart y PreToolUse, permisos sensibles y tres revisores de solo lectura añadidos.
- Inventario de Skills creado; disponibilidad externa queda pendiente de comprobación local.
- Documentación de paleta y autoridad operativa alineada.
- No se modificaron componentes, estilos, assets ni funcionalidades de la web.

## Auditoría local pendiente
- Confirmar ruta, rama, HEAD, estado de Git y remoto.
- Comprobar versión y salud de Claude Code.
- Confirmar que settings.json, hooks y permisos están cargados.
- Auditar Skills reales, origen, instrucciones completas e invocabilidad.
- Comprobar carga de subagents.
- Revisar dependencias, scripts, Playwright y navegadores.
- Ejecutar baseline test/build si el entorno está preparado.
- Comprobar navegador y guardar evidencia visual si está disponible.
- Revisar GitHub Actions y GitHub Pages actuales.

## Próxima acción concreta
Ejecutar /auditoria-inicial en el entorno local. Actualizar INVENTARIO-SKILLS.md y este archivo con resultados reales. Después, inspeccionar la web en navegador y elegir una primera mejora de alto impacto. No limitarse a reparaciones menores ni rehacer documentación ya completada.

## Evidencia y límites
- HEAD indicado procede de la lectura remota previa a crear este cambio.
- No se ejecutaron npm test, npm run build ni Playwright en la máquina local.
- No se verificó Pages ni la URL publicada.
- No se ha comprobado qué skills externas están instaladas o disponibles en el equipo local.