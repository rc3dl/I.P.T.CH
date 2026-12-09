# Guía operativa de Claude Web
## I.P.T.CH · Promoción 2027

> **Punto de entrada manual.** Este archivo no se carga automáticamente por su nombre ni por estar en la raíz. Al comenzar cada sesión sobre este repositorio, ábrelo desde GitHub en la rama que vas a modificar y léelo antes de actuar. Si no puedes acceder, dilo y solicita acceso al archivo concreto; no finjas haberlo leído.

**Repositorio:** [rc3dl/I.P.T.CH](https://github.com/rc3dl/I.P.T.CH)  
**Rama principal de referencia:** `main`.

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

1. Confirma que el repositorio es `rc3dl/I.P.T.CH` y consulta la rama actual y la rama predeterminada.
2. Abre este documento en la rama actual. No des por hecho que el contexto o una conversación anterior lo contiene.
3. Consulta [README.md](README.md) y [docs/README.md](docs/README.md) como índices.
4. Lee [docs/gestion/ESTADO-TRABAJO.md](docs/gestion/ESTADO-TRABAJO.md) y contrástalo con el estado remoto.
5. Abre [docs/claude-web/README.md](docs/claude-web/README.md) y las reglas pertinentes. Lee completos los documentos que regulen la tarea.
6. Revisa rama, último commit, ramas relevantes, PR abiertos, archivos modificados y estructura relacionada.
7. Inspecciona código, configuraciones, pruebas y workflows reales antes de decidir cómo implementar o verificar.
8. Comprueba qué herramientas y Skills aparecen realmente en esta sesión. Consulta [CAPACIDADES-Y-LIMITES.md](docs/claude-web/CAPACIDADES-Y-LIMITES.md) como procedimiento y evidencia histórica, no como garantía para otra sesión.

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

## 7. Trabajo real con GitHub

Claude Web no debe asumir terminal, Git local, Bash, PowerShell, hooks, permisos locales, comandos slash ni subagentes. Usa únicamente herramientas reales visibles en la sesión.

**Antes de editar:** confirma repositorio, rama, SHA, permisos, cambios recientes, archivos afectados y PR abiertos. Lee instrucciones y documentos. Identifica cambios concurrentes. Para trabajo sustancial, crea una rama desde el HEAD comprobado de `main`, si la integración lo permite.

**Durante la edición:** usa operaciones reales para leer, crear o actualizar archivos. Respeta SHA y versiones que exija la API. Crea enlaces relativos coherentes. Relee el contenido persistido desde la rama. No presentes texto del chat como si estuviera guardado en GitHub.

**Al guardar:** crea commits descriptivos y un PR hacia `main` cuando sea posible. No edites `main` directamente, no fusiones PR ni reescribas historial sin autorización expresa. No hagas force-push. No cierres PR, borres ramas, archivos ni cambios ajenos como limpieza rutinaria.

Si falta una operación, informa cuál y continúa con lo seguro. Si no puedes crear rama, no escribas directamente en `main` sin autorización. Lectura, escritura, guardado, commit y PR son capacidades separadas; confirma cada una con su resultado real.

## 8. Skills y herramientas externas

Los nombres documentados no prueban instalación ni disponibilidad. Antes de usar una Skill, comprueba que aparece en esta sesión, abre sus instrucciones y úsala solo si es pertinente. Registra nombre y aporte solo si realmente se aplicó.

**Impeccable** es una referencia opcional prioritaria para revisiones visuales importantes si está disponible. Otras Skills de diseño, animación, prototipado o especialidades son complementos, no dependencias. Si no existen, continúa con criterio propio.

No atribuyas a Claude Web hooks, reglas automáticas por rutas, comandos slash, agentes, Cowork ni Skills que no estén comprobados. No simules mecanismos de Claude Code.

## 9. Pruebas, Actions y Pages

Distingue leer un test, ejecutarlo, observar CI y comprobar la publicación:
- No afirmes ejecuciones de npm, Vitest, build o Playwright sin entorno/herramienta real y resultado.
- Si Actions está disponible, revisa el run y los jobs asociados al SHA exacto de tu rama o PR.
- Un workflow exitoso no demuestra pruebas que su YAML no ejecuta.
- No afirmes que Pages se publicó hasta comprobar el deployment y abrir la URL cuando el navegador esté disponible.
- Abrir la web no equivale a probar todos los viewports, dispositivos o interacciones.
- Aplica la lista de arquitectura, accesibilidad y rendimiento de `reglas/06-calidad-y-verificacion.md`.

## 10. Informe final obligatorio

Para tareas relevantes informa por separado: archivos leídos; archivos creados/modificados/retirados; cambios guardados; rama, commit y PR con enlaces; pruebas ejecutadas y resultados; workflow de Actions; revisión visual y su alcance; elementos no verificados y motivo.

No declares pruebas, guardados, commits, deployments, Skills ni integraciones sin evidencia observable.

**Objetivo:** evolucionar la experiencia real de I.P.T.CH · Promoción 2027 sin perder el propósito, la colección protagonista ni las decisiones confirmadas.
