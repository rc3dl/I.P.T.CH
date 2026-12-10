> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../../BRIEF-IMPECCABLE.md). Este archivo aporta: Procedimiento manual de auditoría del repositorio y herramientas. No es una fase obligatoria de diseño de producto para un proyecto independiente. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# Procedimiento de auditoría inicial para Claude Web

Utiliza este procedimiento al iniciar trabajo sustancial en un repositorio, cuando cambien permisos/herramientas o cuando el estado anterior sea dudoso. Es una guía manual; no es un comando slash ni un Skill instalado.

## 1. Repositorio y GitHub

1. Abre los metadatos de `rc3dl/I.P.T.CH` y verifica nombre, URL, rama predeterminada y permisos visibles.
2. Confirma que `main` es la rama predeterminada y consulta su HEAD, fecha y mensaje del último commit.
3. Todas las lecturas y operaciones del proyecto deben apuntar a `main`. No enumeres ni cambies a otras ramas como paso de rutina.
4. No revises PR abiertos de forma rutinaria. Consulta PR o ramas históricas solo si el usuario lo solicita o una incidencia concreta exige investigar su relación con `main`.
5. Identifica cambios recientes y concurrencia sobre `main`. No sobrescribas ni elimines cambios ajenos.
6. Si la herramienta no permite escribir directamente en `main`, informa el bloqueo. No crees una rama o PR como sustituto.

## 2. Estructura y documentos

1. Lista la raíz y las carpetas pertinentes para la tarea.
2. Lee `CLAUDE-WEB.md`, `README.md`, `docs/README.md`, el estado de trabajo y el índice portable.
3. Abre las reglas completas que afecten el trabajo.
4. Lee especificaciones, auditorías, imágenes pendientes y registros cuando sean relevantes.
5. Antes de afirmar que faltan imágenes o pedir más al usuario, inventaría el árbol visual completo de `main`: recursos aportados anteriormente, `assets/`, galerías, miniaturas, `docs/referencias/`, SVG y archivos comprimidos. Consulta `docs/gestion/ESTADO-TRABAJO.md#inventario-de-imagenes-existentes`, abre los candidatos pertinentes y evalúa utilidad, calidad, procedencia y estado. Registra archivos/ZIP que no se pudieron inspeccionar sin afirmar que estén vacíos o ausentes.
6. Busca referencias a `Claude Code`, `CLAUDE.md`, `.claude/`, hooks, settings, slash commands, terminal, Bash, PowerShell, subagentes y automatizaciones.
6. Clasifica cada resultado: conservar, adaptar, retirar del flujo activo o histórico.
7. Sigue enlaces relativos y confirma que los enlaces y referencias apuntan a archivos de `main`.

## 3. Capacidades reales de esta sesión

Verifica individualmente lectura desde `main`, edición/creación de archivos directamente en `main`, guardado, commit en `main`, Actions, deployments, Pages, Skills y herramientas externas. La creación de ramas y Pull Requests no forma parte del flujo del proyecto y no debe presentarse como una capacidad necesaria.

Asigna a cada capacidad uno de estos estados: Comprobada, Disponible/no probada, No disponible o Desconocida. La documentación no prueba una capacidad; debe existir una operación y una evidencia observable.

No supongas terminal, navegador interactivo, ejecución de Node/npm, tests, Playwright, hooks, comandos slash, agentes ni Skills. Si la integración solo permite leer o no permite escribir en `main`, no declares ni simules escritura.

## 4. Código, configuración y workflows

1. Inspecciona archivos relacionados con la petición, package.json, lockfiles, scripts y configuración real.
2. Lee el workflow aplicable y determina qué pasos ejecuta.
3. Separa inspección estática de ejecución. No declares test, build o Playwright si no hay resultado.
4. Si Actions está disponible, identifica el run por SHA y lee conclusión y jobs.
5. Si Pages es relevante, comprueba el deployment y la URL; una ejecución exitosa no prueba interacciones visuales.

## 5. Resultado

Actualiza inventario y estado solo después de reunir evidencia. Registra repositorio, `main` y SHA; documentos y áreas revisadas; referencias Claude Code y clasificación; herramientas y Skills visibles/leídas/invocables; pruebas realmente ejecutadas; Actions/Pages; límites, riesgos y próxima acción.

No modifiques la web durante una auditoría documental salvo que la petición también solicite expresamente una evolución de código.
