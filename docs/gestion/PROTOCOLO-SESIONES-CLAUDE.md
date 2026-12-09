# Protocolo operativo de sesiones — Claude Code
## I.P.T.CH · Promoción 2027

## Inicio
1. Confirmar repositorio rc3dl/I.P.T.CH.
2. Comprobar rama, HEAD, remoto y estado de Git.
3. Proteger cambios ajenos y locales antes de editar.
4. Leer ESTADO-TRABAJO.md y verificarlo.
5. Leer CLAUDE.md, .claude/README.md y reglas pertinentes.
6. Ejecutar /auditoria-inicial en entornos nuevos o modificados.
7. Identificar la petición y escoger la mejora de mayor valor.

No es necesaria una auditoría completa en cada sesión. Repetirla solo cuando cambie el entorno o la auditoría anterior quede obsoleta.

## Autonomía operativa

| Acción | Regla |
|---|---|
| Leer e inspeccionar | Autónoma. |
| Cambiar componentes, páginas, estilos, tests y documentos | Autónoma, protegiendo cambios existentes. |
| Crear o retirar funciones coherentes con el producto | Autónoma, sin destruir datos. |
| Instalar dependencias normales | Autónoma tras evaluar mantenimiento, licencia, seguridad, compatibilidad, tamaño y rendimiento. |
| Planear migraciones | Autónomo; documentar alcance, alternativas, riesgos y conservación de comportamiento. |
| Ejecutar migraciones | Permitido con secuencia segura; autorización si afecta datos, servicios, seguridad o infraestructura crítica. |
| Crear ramas/PR | No hacerlo por rutina; trabajar directamente sobre main. |
| Commit local | Permitido tras revisar diff y pruebas. |
| Push remoto a main | Requiere aprobación explícita del usuario mediante permisos. |
| Force-push, reset hard y git clean destructivo | Bloqueados. No eludir controles. |
| Borrar datos, archivos originales u objetos remotos | Requiere autorización y evaluación del impacto. |
| Servicios de pago, suscripciones y costes | Requieren autorización. |
| Secretos, credenciales, seguridad e infraestructura crítica | Requiere revisión y autorización. |

Los permisos y hooks ayudan, pero no cubren todos los wrappers, herramientas o MCP. Mantén el criterio de protección aunque una acción no pase por Bash.

## Continuidad
ESTADO-TRABAJO.md es un resumen verificable, no una copia del chat. Se actualiza tras trabajo sustancial. El inventario de Skills refleja solo disponibilidad comprobada; repite la auditoría si cambia el entorno.

## Skills y subagents
Invoca skills pertinentes y lee instrucciones completas. Distingue skills referenciadas, detectadas, leídas, invocables y aplicadas. Los revisores son de solo lectura; el agente principal integra hallazgos e implementa.

## Verificación
Adapta pruebas al alcance:
- unitarias/integración: scripts reales de package.json;
- build: compilación de producción;
- E2E: Playwright si dependencias y navegadores están disponibles;
- visual: navegador, rutas, interacciones y capturas;
- responsive: móvil y escritorio;
- accesibilidad: teclado, foco, semántica, labels, contraste, alt y reduced motion;
- rendimiento: imágenes, CLS, animaciones, bundle y carga;
- seguridad: secretos, permisos, inputs, dependencias y acciones externas;
- Git: diff, archivos no rastreados y cambios accidentales.

Separa resultados locales, CI y deployment. Si algo no pudo comprobarse, identifícalo como pendiente.

## Cierre
Ejecuta /cierre-sesion. Actualiza ESTADO-TRABAJO.md y CAMBIOS.md solo cuando proceda. Especifica la próxima acción concreta.