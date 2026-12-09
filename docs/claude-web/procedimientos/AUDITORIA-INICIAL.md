# Procedimiento de auditoría inicial para Claude Web

Utiliza este procedimiento al iniciar trabajo sustancial en un repositorio, cuando cambien permisos/herramientas o cuando el estado anterior sea dudoso. Es una guía manual; no es un comando slash ni un Skill instalado.

## 1. Repositorio y GitHub

1. Abre los metadatos de `rc3dl/I.P.T.CH` y verifica nombre, URL, rama predeterminada y permisos visibles.
2. Consulta `main`, HEAD, fecha y mensaje del último commit.
3. Lista las ramas relevantes y los PR abiertos; distingue PR cerrados y fusionados.
4. Comprueba si la rama actual tiene cambios nuevos respecto de `main`.
5. Identifica cambios ajenos o concurrentes. No los sobrescribas ni elimines.
6. Para una modificación sustancial, crea una rama desde el SHA base confirmado si la operación está disponible.

## 2. Estructura y documentos

1. Lista la raíz y las carpetas pertinentes para la tarea.
2. Lee `CLAUDE-WEB.md`, `README.md`, `docs/README.md`, el estado de trabajo y el índice portable.
3. Abre las reglas completas que afecten el trabajo.
4. Lee especificaciones, auditorías, imágenes pendientes y registros cuando sean relevantes.
5. Antes de afirmar que faltan imágenes o pedir más al usuario, inventaría el árbol visual completo de la rama: recursos aportados anteriormente, `assets/`, galerías, miniaturas, `docs/referencias/`, SVG y archivos comprimidos. Consulta `docs/gestion/ESTADO-TRABAJO.md#inventario-de-imagenes-existentes`, abre los candidatos pertinentes y evalúa utilidad, calidad, procedencia y estado. Registra archivos/ZIP que no se pudieron inspeccionar sin afirmar que estén vacíos o ausentes.
6. Busca referencias a `Claude Code`, `CLAUDE.md`, `.claude/`, hooks, settings, slash commands, terminal, Bash, PowerShell, subagentes y automatizaciones.
6. Clasifica cada resultado: conservar, adaptar, retirar del flujo activo o histórico.
7. Sigue enlaces relativos y confirma que la rama coincide con la rama que se va a editar.

## 3. Capacidades reales de esta sesión

Verifica individualmente lectura, Markdown, estructura, creación de rama, crear/actualizar archivos, guardado, commit, PR, Actions, deployments, Pages, Skills y herramientas externas.

Asigna a cada capacidad uno de estos estados: Comprobada, Disponible/no probada, No disponible o Desconocida. La documentación no prueba una capacidad; debe existir una operación y una evidencia observable.

No supongas terminal, navegador interactivo, ejecución de Node/npm, tests, Playwright, hooks, comandos slash, agentes ni Skills. Si la integración solo permite leer, no declares ni simules escritura.

## 4. Código, configuración y workflows

1. Inspecciona archivos relacionados con la petición, package.json, lockfiles, scripts y configuración real.
2. Lee el workflow aplicable y determina qué pasos ejecuta.
3. Separa inspección estática de ejecución. No declares test, build o Playwright si no hay resultado.
4. Si Actions está disponible, identifica el run por SHA y lee conclusión y jobs.
5. Si Pages es relevante, comprueba el deployment y la URL; una ejecución exitosa no prueba interacciones visuales.

## 5. Resultado

Actualiza inventario y estado solo después de reunir evidencia. Registra repositorio, rama y SHA; documentos y áreas revisadas; referencias Claude Code y clasificación; herramientas y Skills visibles/leídas/invocables; pruebas realmente ejecutadas; Actions/Pages; límites, riesgos y próxima acción.

No modifiques la web durante una auditoría documental salvo que la petición también solicite expresamente una evolución de código.
