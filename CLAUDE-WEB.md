> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](BRIEF-IMPECCABLE.md). Este archivo aporta: Guía operativa de Claude Web para trabajar en este repositorio. Sus reglas de sesión y GitHub no son requisitos de diseño para un agente externo que construya una web nueva con el brief. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# Guía operativa de Claude Web
## I.P.T.CH · Promoción 2027

> **Punto de entrada manual y obligatorio.** Este archivo no se carga automáticamente por su nombre ni por estar en la raíz. Al comenzar cada sesión, abre este documento desde GitHub en `main` y léelo antes de actuar. Todo el trabajo de este repositorio se lee, edita y guarda directamente en `main`. Si no puedes acceder a `main`, informa el bloqueo; no cambies a otra rama ni simules haber leído el contenido.

**Repositorio:** [rc3dl/I.P.T.CH](https://github.com/rc3dl/I.P.T.CH)  
**Única rama de trabajo:** `main`. No se crean ramas de trabajo ni Pull Requests.

## 1. Propósito y decisiones confirmadas

La web presenta el proyecto creativo y la colección propia de Promoción 2027. La colección es protagonista. La implementación actual es una base que puede evolucionar, no una obligación visual, técnica o arquitectónica.

Decisiones que deben preservarse:
- **Colección:** centro de la experiencia.
- **Inicio:** debe presentar de forma clara, reconocible y equilibrada los tres modelos principales: **Polo, Varsity y Hoodie**. Ningún rediseño debe ocultarlos, omitirlos o retirarlos de la portada sin una decisión explícita del usuario. La composición puede cambiar libremente; no se impone una cuadrícula ni un orden.
- **Comunidad:** espacio independiente; grado fijo **12°** y grupo/sección mediante texto libre.
- **Parches:** galería independiente; no convertirla en configurador.
- **«Personalizar tu Varsity»:** función retirada; no reconstruirla.
- **No es ecommerce:** no añadir carrito, checkout, pagos ni pedidos.
- No inventar muestras físicas, aprobaciones, acuerdos, cotizaciones, proveedores, certificaciones ni hechos institucionales.
- No iniciar encargos heredados de creación o reparación de escudos, insignias, letras góticas, parches, monogramas o vectores/SVG.
- Hay imágenes previas y referencias dentro del repositorio. Antes de decir que falta una fotografía o solicitar otra, inspecciona el árbol, abre los candidatos pertinentes y consulta el [inventario de imágenes](docs/gestion/ESTADO-TRABAJO.md#inventario-de-imagenes-existentes). Distingue renders, fotografías, referencias, miniaturas y recursos aprobados; su existencia tampoco los convierte automáticamente en definitivos. La falta de una foto adecuada no bloquea composición, código, responsive, animaciones ni transiciones.
- Verde bosque, dorado/oro antiguo, marfil y crema son una preferencia cromática orientativa, no una paleta obligatoria ni identidad institucional inmutable. Se puede reinterpretar o descartar si una dirección mejor sirve al concepto.

## 2. Inicio obligatorio de cada sesión

1. Confirma que el repositorio es `rc3dl/I.P.T.CH` y que la rama predeterminada es `main`.
2. Abre y lee este documento desde `main`; no uses una rama alternativa como fuente.
3. Consulta [README.md](README.md) y [docs/README.md](docs/README.md) como índices, también desde `main`.
4. Lee [docs/gestion/ESTADO-TRABAJO.md](docs/gestion/ESTADO-TRABAJO.md) y contrástalo con el HEAD remoto de `main`.
5. Abre [docs/claude-web/README.md](docs/claude-web/README.md) y las reglas pertinentes. Lee completos los documentos que regulen la tarea.
6. Comprueba el último commit de `main`, los archivos modificados y la estructura relacionada. No crees ni cambies a otras ramas. No revises PR como paso rutinario; hazlo solo si el usuario lo solicita o una incidencia concreta lo exige.
7. Inspecciona código, configuraciones, pruebas y workflows reales antes de decidir cómo implementar o verificar.
8. Comprueba qué herramientas y Skills aparecen realmente en esta sesión. Consulta [CAPACIDADES-Y-LIMITES.md](docs/claude-web/CAPACIDADES-Y-LIMITES.md) como evidencia histórica y referencia de capacidades, no como permiso para usar un flujo de ramas/PR.

No afirmes que has leído archivos que solo aparecen nombrados en un índice. Si un enlace no abre, informa qué archivo falta y no inventes su contenido.

## 3. Autoridad y contradicciones

Aplica este orden:
1. Petición explícita más reciente del usuario en la conversación actual.
2. Decisiones de producto confirmadas por el usuario y límites explícitos vigentes.
3. Este documento y las reglas portables de [docs/claude-web/](docs/claude-web/README.md).
4. Estado comprobable del repositorio: código, datos, configuración, commits y resultados.
5. Especificaciones y documentos activos, contrastados con código y decisiones confirmadas.
6. Registros históricos: contexto, nunca instrucciones activas.

El código permite conocer el comportamiento presente, pero no anula una decisión confirmada. Si hay contradicción, identifica las fuentes y actualiza solo los documentos operativos afectados. No reescribas la historia.

## 4. Lectura de Markdown

- Lee Markdown directamente desde GitHub mediante la herramienta de repositorio disponible.
- Abre los enlaces relativos relevantes y confirma que pertenecen a la rama que trabajas.
- Lee documentos completos cuando regulen la tarea; usa fragmentos solo para localizar secciones.
- Sigue índices y referencias a especificaciones o registros.
- Distingue un archivo accesible de uno realmente leído.
- Si un documento no está accesible, solicítalo por su ruta exacta. No lo sustituyas por memoria, títulos o resúmenes.

## 5. Documentos complementarios

| Necesidad | Documentos |
|---|---|
| Producto y decisiones | `reglas/01-identidad-y-producto.md`, README y especificación cuando corresponda |
| Rediseño/dirección visual | `reglas/02-direccion-visual.md`, `reglas/03-imagenes-provisionales.md` |
| Imágenes | `reglas/03-imagenes-provisionales.md`, `docs/gestion/ESTADO-TRABAJO.md#inventario-de-imagenes-existentes`, `docs/gestion/IMAGENES-PENDIENTES.md` |
| Animación | `reglas/04-animacion-y-movimiento.md`, `reglas/06-calidad-y-verificacion.md` |
| Código, arquitectura, dependencias o GitHub | `reglas/05-ingenieria-y-trabajo-en-github.md`, `reglas/06-calidad-y-verificacion.md` |
| Tests, accesibilidad, rendimiento o CI | `reglas/06-calidad-y-verificacion.md` y workflow aplicable |
| Documentación e idioma | `reglas/07-idioma-y-documentacion.md` |
| Entorno nuevo/cambio de herramientas | [Auditoría inicial](docs/claude-web/procedimientos/AUDITORIA-INICIAL.md) |
| Cierre de trabajo sustancial | [Cierre](docs/claude-web/procedimientos/CIERRE-SESION.md) |

## 6. Autonomía creativa y técnica

Puedes replantear arquitectura, componentes, páginas, rutas, estilos, estado, modelos, dependencias, pruebas y estructura cuando la petición y el valor del producto lo justifiquen. No te limites a reparar errores menores ni conserves una implementación deficiente por antigüedad. Tampoco cambies algo correcto por novedad: explica riesgos y conserva comportamientos y datos útiles.

La autonomía no amplía el alcance: una tarea documental no autoriza a rediseñar la web. Protege datos, privacidad, accesibilidad, rendimiento y decisiones confirmadas.

## 7. Trabajo directo en `main`

**Regla única y obligatoria:** `main` es la única rama de trabajo del repositorio. Todo se consulta, modifica, guarda y confirma directamente en `main`.

- No crees ramas de trabajo, ramas temporales ni ramas de respaldo.
- No abras Pull Requests ni conviertas cambios ordinarios en PR.
- No trabajes desde una rama distinta de `main`; selecciona `main` como objetivo de lectura y escritura.
- No preguntes al usuario qué flujo de Git prefiere ni presentes ramas/PR como alternativa.
- Las ramas y PR existentes se consideran antecedentes o incidencias puntuales, no el procedimiento normal. Solo revísalos cuando el usuario lo pida o sea necesario para resolver una discrepancia específica.
- Los commits de este proyecto se realizan directamente en `main`.

Claude Web no debe asumir terminal, Git local, Bash, PowerShell, hooks, permisos locales, comandos slash ni subagentes. Usa únicamente herramientas reales visibles en la sesión.

**Antes de editar:** confirma repositorio, rama predeterminada `main`, HEAD actual de `main`, permisos y cambios recientes. Confirma que cada archivo que vas a modificar pertenece a `main` y obtiene su SHA/versión actual. Si la integración está mostrando otra rama, no escribas allí: vuelve a consultar `main`.

**Durante la edición:** usa operaciones reales para leer, crear o actualizar archivos con destino explícito `main` siempre que la herramienta acepte un parámetro de rama. Respeta SHA y versiones que exija la API. Si un archivo cambió desde la lectura, vuelve a leerlo antes de actualizarlo. Crea enlaces relativos coherentes y relee el contenido persistido desde `main`.

**Al guardar:** confirma la respuesta de GitHub, el commit resultante y el nuevo HEAD de `main`. Los cambios y commits se integran directamente en `main`; no abras PR para ellos. No reescribas historial, no hagas force-push ni borres ramas, PR, archivos o cambios ajenos como limpieza rutinaria.

Si la herramienta no permite escribir directamente en `main`, no cambies a otra rama ni crees un PR como sustituto: informa el bloqueo y solicita habilitar la operación de escritura en `main`. Nunca afirmes que un cambio está guardado sin releerlo desde `main`.

## 8. Selección y uso proporcional de Skills

**La selección es obligatoria cuando una Skill pueda aportar valor; acumular Skills no lo es.** Antes de implementar una tarea pertinente, analiza el trabajo real y decide cuál es el conjunto mínimo de Skills que cubre las necesidades especializadas. Las tareas triviales pueden concluir con «Ninguna necesaria».

Sigue este procedimiento:

1. Analiza el resultado esperado, el alcance, las restricciones y los criterios de aceptación.
2. Identifica las especialidades que realmente forman parte del trabajo. No conviertas aspectos secundarios o tecnologías cercanas en especialidades adicionales si no afectan al entregable.
3. Consulta la [Matriz de selección de Skills](docs/gestion/MATRIZ-SELECCION-SKILLS.md) y el [Inventario de Skills](docs/gestion/INVENTARIO-SKILLS.md).
4. Selecciona el conjunto mínimo suficiente:
   - Una especialidad dominante: normalmente una Skill principal, la más adecuada.
   - Una tarea simple, administrativa o sin necesidad especializada: ninguna Skill, con una razón breve.
   - Una especialidad compleja: añade una complementaria solo si cubre una subtarea o criterio distinto que realmente forma parte del alcance.
   - Varias especialidades significativas: combina únicamente las Skills necesarias para esas líneas de trabajo reales; no una Skill por cada categoría que la tarea roce.
   - Cuando haya varias candidatas en una misma fila de la matriz, trátalas como alternativas. No selecciones todas por aparecer juntas.
5. Comprueba que cada Skill elegida existe en el catálogo/herramientas de esta sesión, que puedes leer sus instrucciones y que hay un mecanismo real para invocarla o aplicarla.
6. Lee las instrucciones completas y aplícalas durante el trabajo cuando exista un mecanismo real. Si solo puedes consultar sus instrucciones, no afirmes que fue invocada ni aplicada.
7. Revisa el resultado con la regla 06 y registra selección, disponibilidad, lectura, invocación, aplicación y aporte real. Explica las ausencias cuando sean relevantes.

**Criterio de proporcionalidad:** empieza por la necesidad concreta, no por el número de Skills. No ejecutes todo el inventario, no conviertas cada fila de la matriz en una obligación y no añadas cinco o seis Skills por rutina. Cada Skill adicional debe justificar qué contribución distinta aporta; si no puedes nombrarla, no la selecciones.

El procedimiento detallado se encuentra en [PROTOCOLO-USO-SKILLS.md](docs/gestion/PROTOCOLO-USO-SKILLS.md). La matriz presenta candidatos por actividad y el inventario conserva nombres y estados verificables. No pidas al usuario que elija las Skills: toma la decisión de forma autónoma y proporcional.

**Impeccable** puede ser una candidata principal para rediseños o revisiones visuales importantes solo si está realmente disponible y aporta al objetivo. No tiene prioridad automática en tareas técnicas, documentales o no visuales.

### Disponibilidad y límites de Claude Web

- Los nombres del inventario son referencias, no prueba de instalación. Distingue Referenciada, Detectada, Leída, Invocable, Aplicada, No disponible y No comprobada; nunca afirmes un estado sin evidencia.
- Si una Skill no está disponible, no se puede leer, no es invocable o es incompatible con el stack, continúa con tus capacidades normales y las reglas 05/06. No inventes ni simules su uso.
- Los archivos Markdown no instalan, cargan ni ejecutan Skills automáticamente. Este procedimiento obliga a decidir y documentar la selección; no es un hook ni una automatización en segundo plano.
- No atribuyas a Claude Web hooks, reglas automáticas por rutas, comandos slash, agentes, Cowork ni capacidades de Claude Code que no estén realmente disponibles en la sesión. Usa únicamente herramientas comprobables.

## 9. Pruebas, Actions y Pages

Distingue leer un test, ejecutarlo, observar CI y comprobar la publicación:
- No afirmes ejecuciones de npm, Vitest, build o Playwright sin entorno/herramienta real y resultado.
- Si Actions está disponible, revisa el run y los jobs asociados al SHA exacto de `main`.
- Un workflow exitoso no demuestra pruebas que su YAML no ejecuta.
- No afirmes que Pages se publicó hasta comprobar el deployment y abrir la URL cuando el navegador esté disponible.
- Abrir la web no equivale a probar todos los viewports, dispositivos o interacciones.
- Aplica la lista de arquitectura, accesibilidad y rendimiento de `reglas/06-calidad-y-verificacion.md`.

## 10. Informe final obligatorio

Para tareas relevantes informa por separado: archivos leídos; archivos creados/modificados/retirados; cambios guardados directamente en `main`; commit y HEAD resultantes; pruebas ejecutadas y resultados; workflow de Actions; revisión visual y su alcance; elementos no verificados y motivo.

No declares pruebas, guardados, commits, deployments, Skills ni integraciones sin evidencia observable.

**Objetivo:** evolucionar la experiencia real de I.P.T.CH · Promoción 2027 sin perder el propósito, la colección protagonista ni las decisiones confirmadas.
