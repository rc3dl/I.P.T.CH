---
name: cierre-sesion
description: Verifica trabajo, pruebas, Git y continuidad y actualiza ESTADO-TRABAJO.md al cerrar una intervención sustancial.
user-invocable: true
---
# Cierre de sesión

Invoca esta skill al terminar trabajo sustancial, un hito o una sesión que haya cambiado el estado del proyecto.

1. Revisa git status --short --branch, git diff, git diff --cached y archivos afectados.
2. Confirma rama y HEAD. No atribuyas a un commit cambios que no estén registrados.
3. Registra resultados exactos de pruebas: pasaron, fallaron, se omitieron o no pudieron ejecutarse.
4. Distingue test local, build local, Playwright local, CI y deployment.
5. Registra solo las skills invocadas y aplicadas y los subagents realmente utilizados.
6. Comprueba idioma, archivos temporales, binarios y posibles secretos.

Actualiza docs/gestion/ESTADO-TRABAJO.md con objetivo, fase, rama/HEAD, decisiones, trabajo completado, archivos principales, pruebas, skills/subagents utilizados, limitaciones, pendientes, commit, push, deployment y próxima acción concreta.

No guardes tokens, credenciales, datos personales ni grandes copias de logs. Si un resultado no fue comprobado, escribe Pendiente o No verificado.

Actualiza CAMBIOS.md solo para hitos o decisiones relevantes. Actualiza PENDIENTES.md cuando cambien prioridades o tareas; no lo uses como bitácora de cada acción.

No declares la web publicada porque exista un commit. No llames verificación visual a una compilación. No marques una fotografía definitiva si sigue siendo provisional.

Deja un resumen breve, verificable y concreto para la siguiente sesión.