---
name: auditoria-inicial
description: Audita repositorio, Claude Code, Skills, plugins, Git, dependencias, Playwright y herramientas antes del primer trabajo sustancial en un entorno nuevo o cambiado.
user-invocable: true
---
# Auditoría inicial del entorno I.P.T.CH

Ejecuta este procedimiento en un equipo, clon o entorno nuevo, o cuando cambien herramientas, permisos, skills o dependencias. No lo repitas en cada sesión si el entorno no ha cambiado.

## Repositorio y Git
1. Obtén la raíz con git rev-parse --show-toplevel y confirma rc3dl/I.P.T.CH.
2. Consulta git remote -v, git branch --show-current, git status --short --branch, git diff --stat y git diff --cached --stat.
3. Identifica cambios locales, archivos sin seguimiento y trabajo ajeno. No sobrescribas, guardes en stash ni descartes.
4. Revisa los últimos ocho commits y compara HEAD con origin/main si está disponible.
5. El proyecto trabaja directamente sobre main y no crea ramas por rutina. Si rama o estado local impiden trabajar con seguridad, conserva todo y explica la discrepancia.

## Instrucciones y continuidad
1. Lee CLAUDE.md y .claude/README.md.
2. Lee docs/gestion/ESTADO-TRABAJO.md y contrástalo con Git.
3. Consulta docs/README.md, PENDIENTES.md y CAMBIOS.md.
4. Comprueba las reglas activas y que sus patrones paths correspondan al árbol real.
5. Los documentos históricos son contexto, no directivas activas.

## Claude Code y capacidades
1. Comprueba versión y salud con mecanismos disponibles, por ejemplo claude --version y /doctor.
2. Revisa /status, /permissions, /hooks y /agents cuando estén disponibles.
3. Valida .claude/settings.json y la existencia de scripts de hooks.
4. Inspecciona ubicaciones accesibles de skills del proyecto, usuario y plugins.
5. Para cada skill registra origen, nombre, ruta o identificador, presencia, acceso a instrucciones, invocabilidad y utilidad.
6. Distingue referenciada, detectada, leída, invocable y aplicada. La documentación no demuestra instalación; listar una skill no demuestra que se usó.
7. No ejecutes todas las skills para probarlas ni acciones externas no relacionadas.
8. Actualiza docs/gestion/INVENTARIO-SKILLS.md con resultados y limitaciones, sin guardar rutas privadas, credenciales o tokens.

## Proyecto y herramientas
1. Inspecciona árbol, package.json, lockfile, Vite, TypeScript, Vitest, Playwright y GitHub Actions.
2. Comprueba scripts y dependencias.
3. Verifica si Playwright y sus navegadores están disponibles. No descargues navegadores o paquetes grandes solo para completar la auditoría.
4. Comprueba herramientas de navegador, capturas, accesibilidad y rendimiento realmente disponibles.
5. Inspecciona pages.yml: en la configuración consultada al preparar este sistema E2E no forma parte del job de publicación; comprueba de nuevo el archivo y el run actual.
6. Ejecuta baseline de test y build solo si dependencias y estado del repositorio lo permiten. E2E es opcional si faltan navegadores. Registra resultados exactos.

## Resultado
Actualiza INVENTARIO-SKILLS.md y ESTADO-TRABAJO.md con repositorio, rama, HEAD, estado local, versión Claude Code, hooks/permisos/agentes, skills detectadas/leídas/invocables/no disponibles, scripts, pruebas, herramientas y próxima acción.

No modifiques código de la web, instales herramientas, cambies permisos globales, ejecutes migraciones ni publiques durante esta auditoría. Solo actualiza los documentos de auditoría y continuidad con datos reales. Después, si el usuario pidió continuar y no hay tarea más específica, evalúa la web y elige una mejora de alto valor; no conviertas la auditoría en un bloqueo permanente.