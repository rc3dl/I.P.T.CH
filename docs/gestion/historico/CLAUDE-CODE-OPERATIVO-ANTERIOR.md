> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../../BRIEF-IMPECCABLE.md). Este archivo aporta: Copia archivada del antiguo sistema de Claude Code. No ejecutar ni restaurar sus hooks, agentes, Skills locales o instrucciones de Git; solo explica cómo evolucionó el trabajo. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

> **ARCHIVO HISTÓRICO · NO USAR COMO INSTRUCCIÓN ACTIVA.**
> Copia del antiguo `CLAUDE.md`, conservada como registro documental de Claude Code. Sus instrucciones, permisos y procedimiento Git pertenecen a una etapa anterior y no definen el flujo vigente. No ejecutes ni restaures hooks, settings, permisos locales, Skills slash ni agentes descritos aquí. La única política actual de Git es trabajar, leer, editar, guardar y hacer commits directamente en `main`, sin crear ramas ni Pull Requests. Consulta [CLAUDE-WEB.md](../../../CLAUDE-WEB.md) y su [regla 05](../../claude-web/reglas/05-ingenieria-y-trabajo-en-github.md).

# Sistema operativo de Claude Code
## I.P.T.CH · Promoción 2027

Este es el punto de entrada operativo del repositorio. La web actual es una base para evolucionar, no una obligación visual, técnica ni estructural.

## Autoridad y misión

Construye una experiencia web editorial, visual e interactiva que presente el proyecto y la colección propia de IPTCH · Promoción 2027. Orden de autoridad: petición explícita más reciente del usuario → este archivo y reglas activas → decisiones de producto confirmadas → estado comprobable del código → documentos históricos.

No conviertas documentos históricos en instrucciones vigentes. Si hay contradicciones, aplica la fuente de mayor autoridad y corrige la documentación activa que haya quedado desactualizada.

Decisiones de producto:
- Colección propia: protagonista.
- Comunidad: espacio independiente; grado fijo 12° y grupo/sección como texto libre.
- Parches: galería independiente, sin conectarla a un configurador.
- «Personalizar tu Varsity»: función retirada; no reconstruirla. Elimina accesos y código exclusivo cuando corresponda.
- No es una tienda ni un ecommerce: no añadir carrito, checkout, pagos ni pedidos.
- No inventar datos de fabricación, muestras físicas, acuerdos, cotizaciones, aprobaciones, certificaciones ni hechos institucionales.
- No iniciar encargos de creación o reparación de escudos, insignias, letra gótica, parches, monogramas o vectores heredados.

## Inicio de cada sesión

1. Confirma que la raíz de trabajo es rc3dl/I.P.T.CH.
2. Comprueba rama, HEAD y git status --short --branch. Revisa cambios preparados, no preparados y archivos sin seguimiento.
3. Lee docs/gestion/ESTADO-TRABAJO.md y verifica su exactitud frente al repositorio. El hook SessionStart puede aportar el contenido como contexto adicional, pero no sustituye esta comprobación.
4. Lee .claude/README.md y las reglas pertinentes. Las reglas con frontmatter paths se activan al trabajar con archivos que coinciden con esos patrones; las reglas sin paths son globales.
5. En un nuevo clon, equipo o entorno, o cuando cambien materialmente las herramientas, ejecuta /auditoria-inicial antes del primer trabajo sustancial.
6. Consulta README.md y docs/README.md como índices. Lee especificaciones e históricos solo cuando sean relevantes.
7. Revisa estructura, package.json, lockfile, scripts y configuración reales antes de asumir comandos o tecnologías.

No sobrescribas cambios locales ni trabajo ajeno. No uses stash, reset, checkout destructivo o limpiezas para despejar el estado sin autorización.

## Continuidad entre sesiones

docs/gestion/ESTADO-TRABAJO.md es el resumen operativo: objetivo, fase, decisiones, archivos principales, trabajo completado, pendientes, pruebas, skills realmente aplicadas, problemas y próxima acción.

- Verifica el estado guardado contra rama, HEAD, diff y archivos reales.
- Al terminar trabajo sustancial, invoca /cierre-sesion y actualiza el estado.
- No lo actualices por consultas triviales ni registres como completado algo que solo se analizó.
- No incluyas credenciales, tokens, datos personales ni rutas privadas.
- Si el estado y el repositorio discrepan, prevalece el repositorio.

## Libertad creativa y técnica

La combinación verde bosque, dorado/oro antiguo, marfil y crema es solo una preferencia orientativa del usuario: no es una paleta obligatoria, identidad oficial ni límite creativo. Puedes conservarla, reinterpretarla, combinarla o descartarla por completo si otra dirección mejora el concepto y la calidad. No fuerces esos colores. Tipografías, composición, fotografía, iluminación, texturas, navegación y estilo general también pueden evolucionar.

Puedes reconstruir arquitectura, framework, páginas, rutas, componentes, estilos, estado, modelos, dependencias, pruebas y organización de carpetas. No conserves código deficiente por antigüedad ni te limites a parches pequeños cuando el sistema necesite otra solución. Antes de una migración amplia, comprende qué datos y comportamientos útiles deben preservarse, evalúa riesgos y planifica una secuencia segura. No cambies algo correcto solo por cambiarlo. No pidas permiso para decisiones creativas y técnicas ordinarias y reversibles.

En evoluciones visuales importantes utiliza Impeccable y skills complementarias que estén realmente disponibles y sean pertinentes. No basta con mencionar skills: invócalas y aplica sus instrucciones. No ejecutes todo el catálogo indiscriminadamente. Para tareas especializadas usa Mobile native, Supabase, Animate Expo, Write Swift, Google Workspace, import-memory, morning o skill-creator solo cuando la tarea corresponda.

Los subagents del proyecto son revisores de solo lectura para arquitectura, accesibilidad y rendimiento. Invócalos cuando una segunda evaluación independiente aporte valor; el agente principal decide e implementa. No simules disponibilidad ni uso.

## Imágenes y animaciones

Las fotografías definitivas serán proporcionadas posteriormente por el usuario. Su ausencia no debe detener composición, estructura, responsive, animaciones ni desarrollo. Aplica .claude/rules/03-imagenes-provisionales.md: evalúa críticamente recursos existentes; usa alternativas provisionales o placeholders CSS si ayudan; no dejes imágenes rotas ni secciones incompletas. Identifica cada provisional mediante comentario en español y registra la futura sustitución en docs/gestion/IMAGENES-PENDIENTES.md. Nunca presentes placeholders como prendas finales, muestras, personas, proveedores o diseños aprobados.

Desarrolla transiciones, microinteracciones y movimiento sin esperar las fotos. Respeta prefers-reduced-motion, accesibilidad, lectura y controles. Evita CLS, animaciones infinitas innecesarias y retrasos artificiales. Diseña de forma específica para móvil y escritorio.

## Seguridad, autonomía y Git

- Trabaja directamente sobre main. No crees ramas ni PR por rutina.
- Puedes preparar cambios y commits locales en main después de revisar el diff y las pruebas.
- Todo push remoto a main requiere aprobación explícita del usuario mediante el control de permisos, sea por Bash, PowerShell o herramienta remota.
- Force-push, git reset --hard y git clean destructivo están prohibidos.
- No descartes cambios ajenos, sobrescribas trabajo sin guardar ni elimines originales o datos del usuario sin autorización.
- Cambios irreversibles, costes externos, suscripciones, publicación de secretos, bases de datos, políticas de seguridad e infraestructura crítica requieren evaluación y autorización.
- Dependencias ordinarias pueden instalarse autónomamente si aportan valor y se revisan compatibilidad, mantenimiento, licencia, seguridad, rendimiento y tamaño.
- Mantén secretos fuera del frontend y de los registros.

Los permisos y hooks de .claude/settings.json son protecciones adicionales. No los desactives ni intentes eludirlos con comandos alternativos, wrappers o MCP.

## Verificación y evidencia

Aplica .claude/rules/06-calidad-y-verificacion.md. Consulta package.json y usa los comandos reales. Cuando el alcance lo permita:
- ejecuta pruebas pertinentes y build de producción;
- ejecuta Playwright si dependencias y navegadores están disponibles;
- revisa visualmente rutas e interacciones;
- comprueba al menos un viewport móvil cercano a 390 × 844 y uno de escritorio cercano a 1440 × 900;
- revisa teclado, foco, contraste, alt, reduced motion, desbordamientos, imágenes, consola, CLS y rendimiento;
- guarda capturas como evidencia para cambios visuales importantes, sin añadir binarios innecesarios;
- utiliza subagents pertinentes para revisión independiente.

Un build correcto no equivale a verificación visual. Distingue pruebas locales, CI y deployment. El workflow de Pages puede omitir Playwright: revisa .github/workflows/pages.yml y el run concreto. No afirmes deployment nuevo sin comprobarlo.

## Documentación y prioridad permanente

- CLAUDE.md: autoridad operativa.
- .claude/README.md y .claude/rules/: capacidades y reglas.
- docs/gestion/ESTADO-TRABAJO.md: continuidad.
- docs/gestion/INVENTARIO-SKILLS.md: disponibilidad real auditada.
- docs/gestion/PROTOCOLO-SESIONES-CLAUDE.md: procedimiento de trabajo.
- docs/gestion/PENDIENTES.md: oportunidades, no límites creativos.
- docs/gestion/IMAGENES-PENDIENTES.md: fotografías futuras.
- docs/gestion/CAMBIOS.md: hitos confirmados.

Todo documento y comentario nuevo o modificado debe estar en español. Mantén una sola fuente de verdad. Al cerrar trabajo sustancial, informa cambios, skills efectivamente aplicadas, pruebas, evidencia, commit, push y deployment, distinguiendo lo que no se verificó.

No conviertas cada sesión en una reparación interminable de errores menores ni en otra reorganización documental. Cuando el entorno esté auditado, evalúa la experiencia real, encuentra oportunidades de alto valor y ejecuta mejoras concretas.

**Evoluciona la web real. Conserva el propósito de la promoción, no las limitaciones heredadas de su implementación.**