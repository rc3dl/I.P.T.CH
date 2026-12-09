> **Directriz vigente para Claude:** la autoridad creativa es el [README raíz](../../README.md). Existe libertad profesional para evolucionar la identidad visual y la experiencia digital de I.P.T.CH · Promoción 2027. Las restricciones visuales anteriores no impiden replantear la dirección de arte o sustituir soluciones débiles. Se mantienen requisitos funcionales, datos de producto, privacidad, seguridad, accesibilidad y veracidad.
>
> Referencias: [imagen principal](../referencias/direccion-visual-promocion-2027.webp) · [ZIP de 18 imágenes](../../referencias_imagens.zip) · [índice documental](../README.md).

# ESPECIFICACIÓN TÉCNICA MAESTRA
# IPTCH · Promoción 2027

**Documento de trabajo para el agente de programación**  
**Fecha de consolidación:** 6 de diciembre de 2026  
**Repositorio:** [rc3dl/I.P.T.CH](https://github.com/rc3dl/I.P.T.CH)  
**Sitio publicado:** [I.P.T.CH · Promoción 2027](https://rc3dl.github.io/I.P.T.CH/)  
**Auditoría de producto y fabricante incorporada:** `Auditoría real · Colección IPTCH Promoción 2027 (fabricante Selmond)`  
**Tipo de documento:** especificación de implementación, diseño, datos, interacción, calidad y entrega.

---

# 0. INSTRUCCIÓN PRINCIPAL

Actúa como **ingeniero frontend senior, diseñador de producto digital y especialista en interfaces editoriales de moda**. Tu tarea es continuar el repositorio real de IPTCH Promoción 2027 y llevarlo a una versión visualmente consistente, funcional, técnicamente sólida y honesta con respecto a la fabricación de las prendas.

No debes crear un proyecto nuevo ni reemplazar la aplicación existente por una web estática de HTML, CSS y JavaScript. El repositorio ya fue migrado a **React 19, TypeScript y Vite**. La implementación debe continuar sobre esa base, respetando sus componentes, sus utilidades, sus rutas, su configuración de compilación, las pruebas y el despliegue de GitHub Pages.

El objetivo no es solamente corregir textos o cambiar colores. Hay que terminar el trabajo visual y funcional que todavía está incompleto: el Material Lab, los estados de las muestras, las galerías de parches, la vista técnica del configurador Varsity, la coherencia de las insignias, la claridad de las fichas de producto, la calidad de las animaciones, el uso correcto de las imágenes y la transparencia de los datos del fabricante.

**No presentes como fabricadas prendas que solo existen como renders o visualizaciones generadas con IA. No presentes como aprobadas telas que todavía no han sido verificadas mediante muestras físicas. No conviertas estimaciones en hechos.**

## 0.1. Orden de autoridad de la información

Aplica las siguientes fuentes según el tipo de decisión:

1. **Instrucción más reciente y explícita del usuario.**
2. **README raíz:** autoridad vigente sobre autonomía de Claude, libertad creativa, dirección de arte, uso de skills, conectores, rama de trabajo y criterios de ejecución.
3. **Código y configuración actuales:** fuente para el comportamiento implementado, arquitectura real, dependencias, rutas y pruebas.
4. **Esta especificación técnica maestra:** fuente principal para requisitos de producto, prendas, materiales, datos, privacidad, seguridad, accesibilidad y límites de fabricación.
5. **Auditoría del fabricante Selmond:** fuente para registrar las declaraciones atribuidas al proveedor, sin tratarlas como validaciones independientes.
6. **Historiales y referencias visuales:** contexto y evidencia que debe interpretarse según fecha y procedencia.

La libertad creativa del README prevalece sobre las restricciones visuales antiguas de esta especificación. No inventes una solución cuando un dato de producto o fabricación siga abierto: conserva el estado **Por confirmar**, identifica al responsable y continúa con las partes que sí pueden implementarse.

## 0.2. Dirección de producto y creatividad vigente · 8 de diciembre de 2026

La web debe presentar y explicar primero la colección y el proyecto creativo propios del usuario. La Comunidad es una sección diferenciada para explorar propuestas de diseño de compañeros; no reemplaza ni desplaza la colección principal. El sitio actual es una base aprovechable, no el diseño, sitemap ni modelo funcional definitivo.

Claude puede idear y construir secciones nuevas, reorganizar la arquitectura, ampliar fichas, rediseñar formularios y añadir campos de empresa, materiales, costes y planificación. Puede completar espacios con contenido provisional y estimaciones ilustrativas visibles para dar contexto y generar ideas. Debe marcar claramente lo no confirmado y nunca presentar una hipótesis como hecho, cotización, acuerdo comercial, aprobación institucional o dato de fabricación.

En Comunidad el grado es siempre **12°**, sin selector de grado; el estudiante escribe su grupo/sección en un campo de texto libre. La sección debe priorizar la exploración de propuestas de compañeros y puede incluir un flujo para preparar o aportar diseños, rediseñando por completo la experiencia actual. No debe fingir que una vista previa local ya fue publicada en una galería.

Esta directriz supersede cualquier instrucción antigua de esta especificación que prohíba ampliar el presupuesto, añadir campos informativos, instalar dependencias, rediseñar la Comunidad o modificar el mapa de páginas. La información de producto, privacidad, seguridad, veracidad y límites de fabricación sigue siendo obligatoria.


## 0.2. Regla de no regresión

Antes de editar:

- Revisa `git status`, la rama actual, el último commit y el workflow más reciente.
- Sigue la directriz vigente del [README raíz](../../README.md) para trabajar en main. No crees ramas automáticamente; respeta cambios ajenos y consulta antes de operaciones destructivas.
- Lee `package.json`, `vite.config.*`, `tsconfig*.json`, los estilos globales, el README y los componentes existentes.
- Identifica qué componentes ya resuelven cada apartado.
- No reemplaces un componente funcional por otro equivalente solo para reorganizar el código.
- No cambies el `base` de Vite, las entradas multipágina, el workflow de GitHub Pages ni `.nojekyll` sin una razón técnica demostrable.
- No elimines archivos hasta verificar sus referencias, duplicados mediante hash y uso en producción.
- No borres la galería histórica ni rompas la URL `/I.P.T.CH/galerias.html`.

El último estado de despliegue confirmado en la revisión anterior fue el workflow **#52**, con resultado satisfactorio y commit **`29e22d5`**. Es un punto de referencia histórico, no una garantía de que siga siendo el `HEAD` actual. Verifica el repositorio antes de comenzar.

---

# 1. CONTEXTO REAL DEL PROYECTO

## 1.1. Propósito

El sitio corresponde al proyecto de colección que está desarrollando el usuario para la **Promoción 2027 del Instituto Profesional y Técnico de La Chorrera (IPTCH), Panamá**. Su objetivo principal es **presentar el trabajo propio del usuario y explicar su propuesta de colección**, no limitarse a mostrar una lista de prendas. La colección creada por el usuario debe ser el centro de la experiencia: el visitante debe comprender la idea, la identidad, las decisiones creativas, el propósito de cada prenda, sus detalles, materiales, acabados, personalizaciones y el estado real de desarrollo.

La web debe contar y explicar el proyecto de manera atractiva, editorial, visual e interactiva. Debe ayudar a descubrir las prendas Varsity, Hoodie y Polo, entender qué las diferencia, explorar sus elementos gráficos y materiales, consultar datos técnicos, conocer las opciones de personalización y seguir el proceso desde el concepto hasta una posible producción. También puede incorporar información sobre empresa/fabricante, proveedores, cantidades, costes estimados, planificación, plazos, comparativas, cuidados y cualquier otro aspecto que ayude a comprender el proyecto.

**No reduzcas el objetivo a un catálogo cerrado ni consideres que las secciones actuales son suficientes por definición.** Puedes proponer y desarrollar nuevas secciones, herramientas, comparativas, visualizaciones, fichas, recorridos y recursos interactivos que aporten claridad y valor. Usa criterio profesional para decidir qué necesita conocer el visitante y cómo presentarlo. La estructura actual es una base, no una arquitectura definitiva.

El sitio es una presentación de proyecto y una experiencia editorial/técnica, no una tienda electrónica. No debe procesar pagos, incluir checkout o carrito de compras, ni recopilar documentos de identidad o información personal sensible.

### Comunidad: un espacio independiente para las propuestas de compañeros

La Comunidad tiene un propósito diferente a la colección principal: debe permitir **explorar y descubrir diseños y propuestas creados por otros compañeros de la Promoción 2027**. Debe sentirse como una galería/comunidad de ideas, con una experiencia atractiva para recorrer propuestas, ver sus imágenes, entender qué planteó cada estudiante y consultar los datos que haya decidido compartir.

La Comunidad no sustituye ni se mezcla con la colección principal del usuario. Las propuestas de estudiantes deben identificarse como propuestas de la comunidad, nunca como prendas oficiales, diseños aprobados o parte confirmada de la colección principal.

La página actual de Comunidad y su formulario son únicamente una primera base. Puedes rediseñar por completo su presentación, estructura, formulario, vista previa y galería. La exploración de propuestas debe ser el propósito central de la sección; la opción de preparar o enviar una propuesta puede acompañarla cuando el flujo esté técnicamente habilitado.

En el formulario de propuestas, **el grado siempre es 12°**: no debe existir un selector de 10°, 11° o 12°. Muestra 12° como dato fijo y permite que el estudiante escriba su grupo/sección en un campo de texto libre (letra, número o código de grupo). Conserva la información útil que ya se solicita —por ejemplo, imagen, nombre o modo anónimo y descripción—, pero puedes rediseñarla y añadir campos opcionales pertinentes, como nombre de la propuesta, prenda/categoría, concepto, colores o materiales sugeridos.

No confundas una vista previa local con una publicación real. No inventes propuestas reales, autores ni votos. Si todavía no hay aportaciones verificadas o un sistema de publicación habilitado, diseña un estado vacío cuidado y explica qué está disponible; los ejemplos visuales deben identificarse como demostraciones o conceptos.

### Libertad para ampliar contenido y completar datos provisionales

Puedes añadir campos y apartados relevantes que el sitio todavía no tenga, por ejemplo empresa/fabricante, materiales, composición, gramaje, acabados, coste de materiales, mano de obra, coste estimado por prenda, cantidades mínimas, logística, plazos, personalización, mantenimiento, estado de muestras y validaciones. Decide qué datos aportan valor y cómo organizarlos.

Cuando falte información definitiva, **puedes completar los campos con contenido provisional, hipótesis razonables o estimaciones ilustrativas** para que la experiencia no quede vacía y también sirva como fuente de ideas para el usuario. Etiqueta cada dato claramente como «Provisional», «Estimación», «Ejemplo» o «Por confirmar». Explica supuestos, unidades y alcance cuando sea relevante. Una estimación propia nunca debe parecer una cotización real del fabricante, un precio acordado, una aprobación institucional o un dato verificado. Si no hay base suficiente para una cifra, utiliza «Por estimar» en lugar de inventar una precisión engañosa.

## 1.2. Los tres productos de la colección

La colección principal tiene tres prendas:

1. **Varsity:** chaqueta universitaria de cuerpo verde bosque, mangas crema, rib tricolor, letra frontal, bordados, parches y texto de promoción en la espalda.
2. **Hoodie:** sudadera con capucha verde bosque, interior de capucha dorado antiguo, detalles en twill, parche institucional, bolsillo canguro y personalización de nombre.
3. **Polo:** polo deportivo verde con diseño de jaguar sublimado, mangas negras, detalles dorados y bordado institucional.

No cambies los nombres de producto por sinónimos diferentes en cada sección. Utiliza siempre **Varsity**, **Hoodie** y **Polo**. La palabra «suéter» puede aparecer una sola vez como sinónimo local explicado en el texto del Polo, únicamente si se considera útil.

## 1.3. Base actual y capacidades que pueden evolucionar

La versión actual de la web es una **base de trabajo**, no el modelo visual, estructural ni funcional definitivo. La siguiente tabla es un inventario orientativo de lo que ya existe, no una orden de conservar su apariencia o arquitectura. Confirma cada elemento directamente en el código antes de editarlo.

Conserva los datos comprobados, las tres prendas, las referencias útiles y las funcionalidades que aportan valor. Sin embargo, puedes rediseñar la jerarquía, navegación, composición, páginas, formularios, componentes y recorridos completos. Puedes añadir, dividir, fusionar, reordenar o retirar secciones cuando la nueva propuesta explique mejor el proyecto. No empieces desde cero por rutina: utiliza lo que sirve y supera lo que limita el resultado.

| Área | Estado conocido | Instrucción |
|---|---|---|
| Migración a React 19 + TypeScript + Vite | Implementada | No volver a HTML estático ni iniciar otra aplicación |
| Tailwind CSS 4 | Implementado | Mantener el plugin de Vite y los estilos de marca |
| Hero editorial | Existe | Mejorar su ritmo y claridad sin destruir la composición actual |
| Sección de colección y tres prendas | Existe | Mantener los tres productos y mejorar presentación y jerarquía |
| Fichas / visor de producto | Existe | Conservar vistas y lookbook funcionales; corregir inconsistencias visuales |
| Material Lab | Existe con nueve referencias | Mejorar lectura, escala, jerarquía, estados y precisión de las etiquetas |
| Configurador Varsity | Existe | Terminar la representación técnica; no fingir que las capas son parches finales |
| Galería personal y académica | Existen | Sustituir placeholders genéricos por conceptos visuales diferenciados, con estado provisional |
| Identidad | Existe | Mejorar los elementos que todavía están representados como números o bloques genéricos |
| Proceso de producción | Existe | Mantener sus etapas y hacer más narrativa la secuencia visual |
| Zustand | Existe | Reutilizar el estado existente, no crear una segunda fuente de configuración |
| Motion y GSAP | Existen | Asignar tareas claras a cada librería y respetar movimiento reducido |
| Embla Carousel | Existe | Es la opción actual; mantenerlo si resuelve bien la experiencia o sustituirlo si otra herramienta ofrece una mejora justificada |
| Radix UI | Existe | Reutilizar los componentes accesibles existentes |
| Lucide React | Existe | Reutilizar los iconos instalados |
| Vitest, Testing Library y Playwright | Existen | Ampliar las pruebas; no sustituir el sistema de testing |
| GitHub Pages | Es el despliegue vigente | Mantener su compatibilidad y el workflow actual |

### Hallazgos concretos que deben resolverse

- En Material Lab las etiquetas de algunas muestras se perciben demasiado pequeñas (en torno a 6–9 px según la revisión CSS). No deben quedar ilegibles en escritorio.
- La composición del panel de muestras se siente densa; hay que dar protagonismo a cada tejido, no presentar nueve miniaturas diminutas como si fueran un selector técnico comprimido.
- La animación existe, pero varias secciones usan desplazamientos y cambios de opacidad discretos. La experiencia todavía no alcanza la fluidez editorial de las referencias de inspiración.
- Las galerías de parches contienen placeholders con números, degradados o rótulos como `PERSONAL` y `ACADEMIC`; no son diseños terminados.
- La vista fotográfica de Varsity conserva arte antiguo en una de las imágenes. No debe mostrarse como diseño definitivo ni ocultarse el aviso hasta que el recurso correcto exista.
- La vista de detalle de Varsity utiliza una composición de referencia y no siempre una fotografía limpia del detalle que se intenta explicar.
- La identidad presenta algunos elementos como números (`2027`, `09`, `10`) en vez de ilustraciones reales de la pieza o del concepto correspondiente.
- El Hero y las fichas deben dejar claro que las imágenes de prendas y modelos son visualizaciones conceptuales generadas con IA.
- Algunas tarjetas de producto utilizan `object-fit: cover`; una prenda puede quedar cortada si el encuadre no coincide con el contenedor.
- El avance de animación del proceso y el efecto de entrada de producto son moderados. Mejorar la narrativa sin añadir animaciones decorativas en todos los elementos.

## 1.4. Stack técnico que confirma el README actual

El README público del repositorio describe actualmente:

- React 19 + TypeScript + Vite en configuración multipágina.
- Tailwind CSS 4 a través del plugin oficial de Vite.
- Motion for React.
- GSAP + ScrollTrigger.
- Zustand + persist para el estado de una configuración local.
- Embla Carousel.
- Radix UI para Dialog, Tabs, Accordion, Select, Popover, Tooltip y Toast.
- Vitest + React Testing Library + Playwright.

El README también documenta `index.html` como entrada principal React y `galerias.html` como entrada histórica separada que debe conservarse. Los paneles de Material Lab y la vista 2D del configurador son ilustraciones conceptuales; el proyecto no tiene un modelo GLB propio y no debe simular 3D rotando fotografías.

Fuente de referencia del stack: [README de I.P.T.CH](https://github.com/rc3dl/I.P.T.CH/blob/main/README.md).

---

# 2. ALCANCE DE ESTA ITERACIÓN

## 2.1. Sí se debe hacer

1. Corregir incoherencias de producto y materiales a partir de la especificación maestra de este documento.
2. Mejorar el Hero, la colección, las fichas de las tres prendas y sus transiciones.
3. Rediseñar la jerarquía visual del Material Lab sin quitar las nueve referencias aportadas.
4. Terminar el configurador técnico de Varsity y su sistema de ubicación de parches.
5. Dar identidad visual distinta a los parches personales y a las posiciones académicas, sin inventar nombres de bachilleratos.
6. Corregir las ubicaciones provisionales de insignias en las prendas.
7. Mejorar la sección de identidad y la presentación del proceso.
8. Incorporar un bloque factual del fabricante Selmond, con declaraciones, límites y verificaciones pendientes.
9. Corregir las imágenes rotas, enlaces locales, rutas de recursos, duplicados demostrables y referencias externas usadas como imágenes.
10. Mejorar rendimiento, accesibilidad, responsive y pruebas automatizadas.
11. Actualizar README y producir informes de los cambios y pendientes.

## 2.2. Costes, empresa y planificación: alcance ampliable

La antigua exclusión absoluta de presupuesto queda **supersedida por la nueva dirección del usuario**. Claude puede crear, rediseñar o ampliar apartados informativos y herramientas de planificación económica cuando ayuden a explicar la colección y el proyecto.

Puede incorporar, según convenga, empresa/fabricante, desglose de materiales, costes por componente, estimación por prenda, cantidades mínimas, costes de muestra, mano de obra, transporte, impuestos, contingencia, presupuesto global, escenarios comparativos y valores por estudiante. No es obligatorio crear una calculadora compleja: decide qué nivel de detalle aporta utilidad real.

Cuando los valores no estén confirmados, rellena los apartados con estimaciones ilustrativas razonables y claramente etiquetadas. Diferencia coste estimado, precio público, cotización del proveedor y gasto real. Expón supuestos, unidades, fecha o alcance de la estimación cuando proceda. No presentes cifras provisionales como ofertas, compromisos o precios negociados con Selmond. Si no existe base suficiente para estimar, señala el dato como «Por estimar».

La sección del fabricante puede ampliarse con información útil sobre empresa, capacidades, materiales, procesos, MOQ, muestras, plazos, condiciones y verificaciones. Mantén la distinción entre declaraciones del proveedor y hechos comprobados.

## 2.3. Límites que siguen vigentes

- No migrar nuevamente a una arquitectura estática.
- No cambiar de framework o plataforma sin una razón técnica clara y una evaluación de impacto; sí puedes añadir o sustituir librerías, herramientas y dependencias especializadas cuando aporten una mejora real.
- No crear infraestructura externa, una base de datos o un backend solo para simular una función. Si la Comunidad necesita publicación real de propuestas, investiga primero si existe una solución aprobada y qué implica para privacidad, moderación, almacenamiento y protección de estudiantes. No crees proyectos externos ni incurras en costes sin autorización; mientras tanto, desarrolla una experiencia de galería honesta y distingue la vista previa local de una publicación efectiva.
- No crear un ecommerce ni integrar checkout, pagos o pasarelas.
- No poner formularios que reciban nombres, identificaciones, teléfonos o tallas de estudiantes en un endpoint no aprobado.
- No inventar nombres oficiales de bachilleratos, fechas de entrega, medidas de tallas, certificaciones o aprobaciones de muestras.
- No insertar fotografías descargadas de otros fabricantes o tiendas como si fueran muestras del proyecto.
- No mostrar logos de certificaciones de Selmond como certificaciones verificadas.
- No fingir un modelo 3D con rotación, volteo o deformación de una fotografía.
- No añadas dependencias redundantes sin motivo, pero puedes instalar o sustituir librerías cuando una alternativa aporte una mejora demostrable. La lista actual no limita tus opciones; consulta el README raíz para la autonomía de selección tecnológica.
- **Restricción visual anterior supersedida:** Claude puede replantear la dirección visual de forma integral y desarrollar una identidad original. Debe conservar o mejorar las funcionalidades útiles y comprobar que los cambios no introduzcan regresiones.

---

# 3. DIRECCIÓN VISUAL Y EXPERIENCIA

## 3.1. Concepto creativo

La dirección visual debe sentirse como una **campaña editorial de moda universitaria**, con mezcla de heritage collegiate, streetwear juvenil y fotografía de producto. Debe verse cuidada, con personalidad y coherente con el IPTCH.

Referencias de intención visual — tres sitios obligatorios:

1. **[Atelier Nord · Fashion e-commerce landing page](https://freedesignmd.com/landingpage/atelier-nord)** — referencia principal para el lenguaje editorial y Material Lab.
   - Tipografía de gran escala y estrecha, titulares que se revelan por letras y conviven con la fotografía.
   - Lookbook con zoom-parallax que parte de un encuadre cercano y termina en una retícula editorial asimétrica.
   - Fotografías macro de tejido que permiten leer trama, pliegues, relieve y acabado.
   - Selector de swatches que cambia el color/material mediante cross-fade sin perder continuidad de luz y textura.
   - Entradas por reveal y cambios de estado con sensación elástica; las animaciones deben responder a la interacción, no ejecutarse como decoración permanente.
   - En IPTCH se adapta el masthead, la retícula, el zoom-parallax y el cross-fade de Material Lab. No se copia el carrito, el quick-add de compra ni el lenguaje de tienda.

2. **[OUTFIT® by ++hellohello](https://outfit.hellohello.is/)** — referencia para la composición de moda y el ritmo visual.
   - Priorizar fotografía de prendas, imágenes grandes y una galería que construya la experiencia antes que el texto.
   - Mantener navegación compacta, jerarquía tipográfica clara y copy muy reducido.
   - Estudiar la continuidad entre imágenes, cambios de escena y comportamiento de navegación en la web viva; trasladar únicamente los movimientos que aporten continuidad y no ralenticen la exploración.
   - En IPTCH se adapta la sensación editorial limpia y la secuencia visual; se conservan los colores, identidad, navegación y contenido propios del colegio. No se sustituye la barra de navegación ni se copia la marca OUTFIT.

3. **[Salsa Apparel · Custom team uniforms & sublimated sportswear](https://www.salsaapparel.com/)** — referencia funcional para el configurador de prendas.
   - Flujo guiado y comprensible: selección de categoría/producto, personalización, datos y resultado; mostrar el progreso para que se entienda en qué etapa está el usuario.
   - Cambios de vista **Front / Back** visibles y directos, con controles separados de la imagen.
   - Previsualización del diseño mientras se modifican opciones; selección de paneles, colores, nombres, números y logotipos como patrón de interacción, adaptado solo a los elementos que IPTCH permite personalizar.
   - Diferenciar de forma explícita los renders/ilustraciones de previsualización de las fotografías de trabajos terminados.
   - En IPTCH se adapta el flujo por pasos y las vistas frontales, posteriores y de detalles de manga. No se copia el giro 3D por arrastre, la cotización, el roster de jugadores, el pago, la tienda ni el proceso de pedido; el configurador IPTCH sigue siendo una simulación local 2D, sin pedidos ni promesas de producción.

### Cómo se combinan las tres referencias

- **Atelier Nord = lenguaje visual, macrotexturas, lookbook y transiciones de Material Lab.**
- **OUTFIT = composición editorial, fotografía protagonista, ritmo y reducción del texto.**
- **Salsa Apparel = estructura de interacción del configurador, estados de selección y vistas por cara.**

### Reglas de movimiento que se deben respetar

- Cross-fade al cambiar muestra o producto; no reemplazar instantáneamente una imagen si la continuidad ayuda a comprender el cambio.
- Reveal tipográfico y de fotografía para abrir escenas; zoom-parallax solo en escenas editoriales de escritorio.
- Transiciones breves con easing suave y resortes solo para controles o estados activos; nunca hacer que el usuario espere para navegar.
- La vista Front / Back / Sleeve Details cambia con un fade corto y conserva las selecciones del usuario.
- No mezclar dos motores para animar la misma propiedad de un elemento. GSAP/ScrollTrigger dirige escenas de scroll; Motion dirige estados y transiciones; CSS resuelve hover/focus.
- Desactivar scrub, parallax, marquee y desplazamientos no esenciales cuando la preferencia de movimiento reducido está activa.
- No importar assets, fuentes, CSS o código de esos sitios. Usarlos como referencias de comportamiento y dirección; el contenido visual de IPTCH debe salir de sus recursos propios y estar etiquetado según su estado real.

No copies literalmente esas páginas. Traduce sus principios al lenguaje visual de la promoción, mantén la identidad verde bosque/dorado/crema y no comprometas rendimiento, legibilidad, accesibilidad ni rapidez de navegación.

## 3.2. Paleta

Mantén el sistema de colores ya establecido en el proyecto y ajústalo de manera coherente a la colección:

- Verde bosque oscuro: color visual principal de las prendas.
- Dorado antiguo: acento institucional y de detalles.
- Crema / marfil: mangas, textos claros y fondos secundarios.
- Carbón / negro suave: contraste y fondos oscuros.
- Blanco cálido: superficies de lectura.

No uses el color CSS como promesa de color físico. El tono del tejido se confirma mediante **lab dip** aprobado por el instituto. La web debe llamarlo «verde institucional (tono por confirmar con lab dip)» hasta recibir esa aprobación.

No cambies todos los valores hexadecimales de golpe. Primero identifica los tokens globales existentes y modifica el sistema central de variables, evitando reglas sueltas por componente.

## 3.3. Tipografía

Mantén la dirección tipográfica aprobada:

- **Barlow Condensed:** titulares, números grandes, nombres de colección y titulares de campaña.
- **Manrope:** párrafos, controles, descripciones y texto funcional.
- **DM Mono:** medidas, etiquetas técnicas, códigos y datos breves.

No uses DM Mono en párrafos largos. No conviertas todas las etiquetas en mayúsculas pequeñas; los datos deben ser legibles.

## 3.4. Menos lectura, más demostración visual

La página no debe parecer un documento de especificaciones pegado en pantalla. La información técnica se presenta mediante:

- fotografía principal o visualización de la prenda;
- título corto;
- una frase útil;
- etiquetas de estado;
- tres o cuatro atributos prioritarios;
- panel desplegable para especificaciones amplias;
- interacciones que explican los detalles sin obligar a leer párrafos extensos.

Los datos completos y las advertencias se conservan; lo que cambia es cómo se presentan. No elimines información importante para hacer una tarjeta más bonita.

## 3.5. Composición y jerarquía

- Utiliza espacios amplios y márgenes consistentes.
- No alinees todas las secciones en una cuadrícula idéntica.
- Alterna escenas visuales: Hero de dos columnas, presentación de producto grande, galería horizontal, bloque de textura macro, composición tipográfica y sección de proceso.
- Evita tarjetas idénticas repetidas en toda la web.
- El producto debe dominar visualmente a los párrafos.
- Usa fondos oscuros y claros de forma intencional, no una sucesión monótona.
- Mantén el menú fácil de entender y no ocultes navegación esencial dentro de animaciones.

---

# 4. ARQUITECTURA DEL PROYECTO

## 4.1. Arquitectura actual como punto de partida

El repositorio utiliza una aplicación React/Vite y un despliegue en GitHub Pages. Esa base técnica debe inspeccionarse y aprovecharse, pero la organización actual de páginas, rutas y secciones **no es un modelo definitivo**.

Tienes libertad para replantear la arquitectura de información y la navegación: puedes crear, combinar, dividir, reordenar o retirar páginas y secciones si el nuevo mapa explica mejor el proyecto. Puedes elegir una experiencia multipágina, una portada editorial con páginas de detalle u otra estructura coherente con las capacidades reales del stack.

Conserva compatibilidad con el despliegue y los enlaces que sigan teniendo valor, o prepara redirecciones/equivalencias cuando cambies rutas. No crees páginas vacías ni módulos repetitivos. Cada sección debe responder a una necesidad concreta del visitante y contener información útil.

## 4.2. Organización recomendada

Adapta esta organización a las carpetas que ya existen. No muevas todos los archivos por estética si los imports actuales están funcionando.

```text
src/
  app/
    App.tsx
    app.css
    providers/
  components/
    layout/
      SiteHeader.tsx
      SiteFooter.tsx
      SectionHeading.tsx
    ui/
      StatusBadge.tsx
      IconButton.tsx
      ImageFrame.tsx
      SectionReveal.tsx
  sections/
    HeroSection.tsx
    ProductSection.tsx
    IdentitySection.tsx
    ProcessSection.tsx
    ManufacturerSection.tsx
  features/
    product-viewer/
      ProductViewer.tsx
      ProductGallery.tsx
    material-lab/
      MaterialLab.tsx
      MaterialCard.tsx
      MaterialSwatchRail.tsx
      materialLab.types.ts
    varsity-configurator/
      VarsityConfigurator.tsx
      VarsityTechnicalView.tsx
      PatchGallery.tsx
      PatchPreview.tsx
      varsity.types.ts
    collection-kit/
      CollectionKit.tsx
      SizeGuide.tsx
    timeline/
      ProductionTimeline.tsx
  data/
    products.ts
    materials.ts
    techniques.ts
    supplier.ts
    patches.ts
    gallery.ts
    projectStatus.ts
    sources.ts
  hooks/
    useReducedMotionPreference.ts
    useEmblaControls.ts
  store/
    useCollectionStore.ts
  utils/
    assetUrl.ts
    imageSources.ts
    formatters.ts
  styles/
    tokens.css
    globals.css
    motion.css
  test/
    setup.ts

assets/
  material-lab/
  models/
  patches/
  identity/
  gallery/
```

Esta estructura es una guía, no una orden para duplicar archivos. Si el proyecto ya tiene `src/components/sections`, `src/components/features` o una estructura equivalente, sigue el patrón actual.

## 4.3. Una sola fuente de verdad

Toda la información que se repite en varias secciones debe salir de datos tipados compartidos. No mantengas una descripción del producto en el Hero, otra en el configurador y otra diferente en una tarjeta.

Utiliza módulos TypeScript en `src/data/` o la carpeta equivalente existente. Es preferible a introducir una carpeta JSON paralela que no se integra con la arquitectura React.

Datos que deben centralizarse:

- productos y componentes;
- materiales y muestras visuales;
- técnicas de decoración;
- estados de decisión;
- ubicaciones de insignias y parches;
- imágenes de cada prenda;
- declaraciones del fabricante;
- galería y contadores;
- fuentes consultadas;
- opciones provisionales de personalización.

La interfaz puede reorganizar estos datos, pero no puede cambiarlos silenciosamente.

---

# 5. LIBRERÍAS E IMPORTS

## 5.1. Regla general

Antes de instalar paquetes, inspecciona `package.json` y `package-lock.json`. El proyecto ya dispone de las herramientas principales. No agregues una segunda librería que haga lo mismo.

### Librerías que se deben reutilizar

| Necesidad | Librería existente | Uso recomendado |
|---|---|---|
| Componentes y renderizado | `react`, `react-dom` | Componentes funcionales y composición |
| Tipado | `typescript` | Tipos para prendas, muestras, estados y configuración |
| Compilación | `vite` | Mantener entradas multipágina y build actual |
| CSS | `tailwindcss` 4 + plugin Vite | Utilidades y tokens de marca centralizados |
| Transiciones de componentes | `motion` / Motion for React | Entrada/salida, cambios de estado y microinteracciones |
| Secuencias de scroll | `gsap` + `ScrollTrigger` | Hero editorial, narrativa y revelaciones de sección |
| Estado compartido | `zustand` | Selección del configurador y estado común |
| Persistencia existente | `zustand/middleware` | Solo preferencias no sensibles, si el proyecto ya lo usa |
| Carruseles | `embla-carousel-react` | Lookbook, parches y muestras horizontales |
| Componentes accesibles | Radix UI | Dialog, Tabs, Accordion, Select, Popover y Tooltip |
| Iconos | `lucide-react` | Iconos funcionales, pequeños y consistentes |
| Tests unitarios | `vitest` | Lógica de datos, estados y funciones |
| Tests de React | `@testing-library/react` | Interacción real de componentes |
| Tests e2e | `playwright` | Navegación, responsive y flujos completos |

## 5.2. Imports recomendados

Ajusta cada import al nombre y a la versión que realmente figuren en el repositorio. No cambies las dependencias para copiar literalmente estos ejemplos.

### React

```tsx
import { useEffect, useMemo, useRef, useState } from 'react';
```

Usa `useState` para estados locales, `useMemo` solo cuando exista un cálculo derivado que lo justifique, `useRef` para nodos DOM o instancias de librerías y `useEffect` para suscripciones y efectos con limpieza.

### Motion for React

```tsx
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
```

Usa Motion para transiciones de componentes, estados activos, paneles, tabs y cambios de imagen. No uses Motion y GSAP para animar simultáneamente las mismas propiedades del mismo elemento.

### GSAP y ScrollTrigger

```tsx
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
```

Registra el plugin una sola vez en el módulo o en el punto de inicialización establecido. No repitas registros dentro de cada render.

### Zustand

```tsx
import { create } from 'zustand';
```

Si ya existe un store con `persist`, reutilízalo. No crees un segundo store para la misma selección de prenda o parche.

### Embla

```tsx
import useEmblaCarousel from 'embla-carousel-react';
```

Utiliza la instancia devuelta por el hook para los controles de navegación. No agregues Swiper, Slick ni otro carrusel.

### Radix UI

Utiliza los wrappers de UI existentes si el repositorio ya los tiene. Si el componente se importa directamente desde Radix, utiliza el paquete concreto que esté instalado, por ejemplo:

```tsx
import * as Dialog from '@radix-ui/react-dialog';
import * as Tabs from '@radix-ui/react-tabs';
import * as Accordion from '@radix-ui/react-accordion';
```

No vuelvas a construir manualmente un diálogo, tabs o accordion si ya existe un wrapper accesible en el proyecto.

### Lucide React

```tsx
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RotateCcw,
  ZoomIn,
} from 'lucide-react';
```

Usa iconos para acciones comprensibles. No conviertas todos los títulos o etiquetas en iconos decorativos.

## 5.3. Selección abierta de librerías y tecnologías

La lista de dependencias existentes y las alternativas mencionadas abajo son referencias para evaluar, no prohibiciones. El usuario autoriza investigar, instalar, configurar, sustituir y combinar nuevas librerías y dependencias cuando mejoren de forma apreciable la experiencia o la implementación.

- Motion for React y GSAP son herramientas presentes, pero puedes incorporar otra solución de movimiento si ofrece una ventaja clara y evita conflictos.
- Embla es el carrusel actual; puedes mantenerlo o adoptar otra alternativa si el rediseño requiere capacidades superiores.
- Three.js, React Three Fiber o model-viewer pueden evaluarse para una experiencia 3D auténtica y útil. No los uses para fingir volumen mediante la rotación de una fotografía plana.
- Tailwind y Radix son parte del stack actual, no obligaciones visuales. Puedes complementarlos o sustituir componentes cuando la calidad, accesibilidad y mantenimiento lo justifiquen.
- Puedes incorporar routers, librerías de gráficos, formularios, visualización, edición de imágenes u otras herramientas si resuelven una necesidad real.

Antes de incorporar una dependencia, evalúa compatibilidad con React/Vite, mantenimiento, licencia, accesibilidad, seguridad, coste de bundle, rendimiento móvil y complejidad. La decisión ordinaria de instalar una dependencia no requiere autorización del usuario; los costes de servicios externos, suscripciones o infraestructura sí deben consultarse.

---

# 6. MODELO DE DATOS Y TIPOS

## 6.1. Estados oficiales de la información

Crea un único tipo compartido para que los badges, leyendas y filtros utilicen exactamente las mismas etiquetas.

| Estado | Significado | Presentación |
|---|---|---|
| `Fuente del proveedor` | Declaración publicada por Selmond | Debe enlazar la página y aclarar que es declaración del proveedor |
| `Decidido` | Decisión de diseño fijada en la especificación | Se muestra como decisión de la colección |
| `Decidido provisional` | Solución provisional autorizada por la auditoría | Debe indicar que puede reemplazarse por confirmación oficial |
| `Muestrear` | Depende de muestra física, prueba de color o strike-off | No debe representarse como aprobado |
| `Por confirmar` | Falta información o respuesta de un responsable | Debe indicar qué falta y quién lo debe aportar |
| `Referencia visual` | Imagen utilizada para ilustrar una textura o técnica | No equivale a una muestra física del proveedor |
| `Visualización IA` | Imagen generada con inteligencia artificial | Debe llevar el aviso de concepto visual |

No dependas solo del color para transmitir un estado. Cada badge debe tener texto legible.

## 6.2. Tipos compartidos

Crea o adapta tipos equivalentes a estos:

```ts
export type ProductId = 'varsity' | 'hoodie' | 'polo';

export type DecisionStatus =
  | 'Decidido'
  | 'Decidido provisional'
  | 'Muestrear'
  | 'Por confirmar'
  | 'Fuente del proveedor'
  | 'Referencia visual'
  | 'Visualización IA';

export interface ProductComponentSpec {
  id: string;
  part: string;
  material: string;
  technique?: string;
  description: string;
  status: DecisionStatus;
  alternative?: string;
  risk?: string;
  sourceIds?: string[];
}

export interface ProductSpec {
  id: ProductId;
  name: 'Varsity' | 'Hoodie' | 'Polo';
  shortDescription: string;
  intendedUse: string;
  heroImage: string;
  frontImage?: string;
  backImage?: string;
  detailImages: string[];
  components: ProductComponentSpec[];
  conceptDisclaimer: string;
}

export interface MaterialSpec {
  id: string;
  name: string;
  composition: string;
  targetWeight?: string;
  products: ProductId[];
  status: DecisionStatus;
  image?: string;
  imageAlt: string;
  isPhysicalSample: boolean;
  note?: string;
  sourceIds?: string[];
}

export interface SourceReference {
  id: string;
  title: string;
  url: string;
  accessedAt: string;
  sourceType: 'supplier' | 'repository' | 'platform-policy' | 'project-audit';
  supports: string;
  limitation?: string;
}
```

Estos tipos son un punto de partida. Respeta los tipos existentes si ya resuelven lo mismo.

## 6.3. Ejemplo de producto centralizado

```ts
export const products: Record<ProductId, ProductSpec> = {
  varsity: {
    id: 'varsity',
    name: 'Varsity',
    shortDescription: 'Chaqueta universitaria de la Promoción 2027.',
    intendedUse:
      'Prenda para ceremonias, espacios con aire acondicionado, noches y fotografías.',
    heroImage: '/assets/modelos_varsity.webp',
    frontImage: '/assets/varsity/front-reference.webp',
    backImage: '/assets/varsity/back-reference.webp',
    detailImages: [],
    components: [],
    conceptDisclaimer: 'Visualización conceptual generada con IA; no es una prenda fabricada.',
  },
  hoodie: {
    id: 'hoodie',
    name: 'Hoodie',
    shortDescription: 'Hoodie institucional con detalles en dorado antiguo.',
    intendedUse: 'Uso cotidiano, sujeto a la validación del gramaje y del ajuste.',
    heroImage: '/assets/modelos_hoodie.webp',
    detailImages: [],
    components: [],
    conceptDisclaimer: 'Visualización conceptual generada con IA; no es una prenda fabricada.',
  },
  polo: {
    id: 'polo',
    name: 'Polo',
    shortDescription: 'Polo con jaguar sublimado y detalles institucionales.',
    intendedUse: 'Prenda ligera de uso cotidiano, pendiente de validación de tejido y color.',
    heroImage: '/assets/modelos_polo.webp',
    detailImages: [],
    components: [],
    conceptDisclaimer: 'Visualización conceptual generada con IA; no es una prenda fabricada.',
  },
};
```

**Importante:** las rutas del ejemplo son ilustrativas. Sustitúyelas por las rutas reales del repositorio y por el helper `assetUrl()` existente. No crees rutas nuevas que no existan.

## 6.4. Reglas para mantener la única fuente de verdad

- La ficha, Hero, configurador, Material Lab y FAQ deben leer el mismo registro de producto.
- Los contadores de galerías deben derivarse del array de imágenes, no escribirse manualmente.
- La leyenda de estados debe proceder de la misma colección de estados que los badges.
- Las posiciones de parches deben salir de una configuración central, no de texto repetido en varios componentes.
- Las fuentes del fabricante deben almacenarse como registros con URL y fecha de consulta.
- Los textos visibles de «Por confirmar» deben explicar el pendiente de verdad. No utilices un placeholder vacío como si fuera una respuesta.

---

# 7. ESPECIFICACIÓN MAESTRA DE PRODUCTOS

Esta sección prevalece sobre las descripciones antiguas del sitio cuando se contradigan. Los gramajes, composiciones y acabados sujetos a muestra deben permanecer identificados como objetivos de desarrollo, no como propiedades confirmadas.

## 7.1. Varsity

### Concepto general

Chaqueta universitaria con cuerpo verde bosque oscuro, mangas crema mate, cuello y puños acanalados con franjas verde/crema/dorado, broches metálicos, letra gótica frontal, detalles académicos y espalda con «PROMOCIÓN 2027».

### Especificación por pieza

| Pieza | Especificación | Estado | Nota de implementación |
|---|---|---|---|
| Cuerpo | Melton de lana/nylon como referencia principal (80/20). La auditoría cita 24 oz como referencia comercial. Alternativa a muestrear: mezcla lana/poliéster de 400–450 g/m². | Muestrear | Exigir a Selmond el gramaje exacto en g/m² y la base de medición de «24 oz» antes de publicarlo como dato cuantitativo. No convertir ni asumir equivalencia sin confirmación. |
| Mangas | PU mate tipo gamuza en crema, referencia de espesor 0.8 mm. Alternativa: melton crema. | Muestrear | No describirlas unas veces como sarga y otras como cuero genuino. El PU no es cuero genuino. |
| Cuello, puños y cintura | Rib 2×2 con franjas crema, dorado y verde tejidas en el rib. | Decidido | Mostrar las tres franjas como parte del diseño. El tono físico requiere aprobación de muestra. |
| Letra frontal | Letra gótica **I**, en chenille sobre fieltro y borde bordado dorado. | Muestrear | La inicial debe leerse claramente como I, no como E. La imagen IA anterior no define el arte final. |
| «Class of 27» | Bordado plano. | Decidido | Mantener el texto tal como está fijado en la colección, salvo nueva instrucción institucional. |
| Laureles frontales | Bordado plano en poliéster. | Decidido | No utilizar una fotografía externa como si fuera el bordado final. |
| «PROMOCIÓN 2027» espalda | Tackle twill crema de una capa con borde satinado bordado. | Decidido | La técnica debe ser coherente con la representación del material. |
| Laurel dorado espalda | Bordado plano denso con hilo de poliéster dorado no metálico. | Muestrear | El tamaño, densidad y efecto real deben revisarse en strike-off. |
| Insignia institucional | Parche tejido oficial. | Decidido provisional | Usar solo la insignia institucional real. No inventar un escudo alternativo `IPTCH ★`. |
| Parche académico | Parche para la opción de bachillerato elegida. | Decidido provisional | Hasta recibir nombres oficiales, usar «Bachillerato 1» a «Bachillerato 9». |
| Parche personal | Un motivo entre diez conceptos provisionales. | Decidido provisional | Los diez conceptos se detallan en la sección 10. |
| Nombre | Bordado en cursiva legible. | Decidido | Relleno único: «Nombre Apellido». El arte tipográfico final debe probarse sobre la tela. |
| Forro | Satén de poliéster 60–80 g/m², sin acolchado. | Decidido | No añadir relleno térmico. |
| Broches | Broches metálicos de níquel. | Decidido | Mostrar broches, no cremallera, mientras no se apruebe un cambio. |

### Uso previsto

No describir la Varsity como una prenda fresca para uso diario durante todo el día en clima tropical. Su uso previsto es **ceremonias, espacios con aire acondicionado, noches y fotografías**. En la ficha se debe explicar el propósito de la selección de materiales y señalar que el peso definitivo depende de la muestra física.

### Ubicación provisional de los elementos

De acuerdo con la Parte IV de la auditoría:

- Manga izquierda: insignia oficial institucional.
- Manga derecha: parche académico del bachillerato.
- Pecho derecho: parche personal de tamaño pequeño.
- Pecho izquierdo: letra gótica I principal.
- Frente: «Class of 27» y laureles según el arte aprobado.
- Espalda: «PROMOCIÓN 2027» y laurel dorado.

Estas ubicaciones llevan el estado **Decidido provisional** hasta que el instituto las confirme.

## 7.2. Hoodie

### Concepto general

Hoodie verde bosque, capucha de doble capa con interior dorado antiguo, cordón crema en las tallas para las que sea adecuado, elementos IPTCH en twill, parche institucional, bolsillo canguro con ribete dorado y personalización de nombre.

### Especificación por pieza

| Pieza | Especificación | Estado | Nota de implementación |
|---|---|---|---|
| Cuerpo | French Terry de algodón o mezcla rica en algodón: 95/5 algodón/elastano o 80/20 algodón/poliéster. Objetivo 280–300 g/m², teñido en pieza y prelavado. Alternativa a muestrear: 320 g/m². | Muestrear | La composición y el peso final dependen de ficha técnica y muestra. No confundir French Terry con fleece/afelpado. |
| Capucha | Doble capa con forro ligero de Single Jersey en dorado antiguo. | Decidido | La muestra `08-single-jersey-ochre` es referencia visual del tejido y color, no prueba de que el tono final esté aprobado. |
| Cordón | Redondo, crema, con herrete dorado antiguo. | Decidido | No mostrar cordón en tallas infantiles o juveniles por prudencia de seguridad. No afirmar que una regla estadounidense equivale a una ley panameña. |
| «IPTCH» pecho | Twill aplicado con borde satinado. | Decidido | Mantener una técnica consistente con el «2027» de manga. No llamarlo chenille en una sección y bordado en otra. |
| «2027» manga | Twill aplicado con borde satinado. | Decidido | La dirección y tamaño exactos siguen el arte visual actual, sujeto a muestra. |
| Parche institucional | Parche tejido en manga izquierda. | Decidido provisional | Una sola insignia institucional; no agregar emblemas adicionales no confirmados. |
| Nombre | Bordado cursivo con estabilizador soluble. | Muestrear | Validar tamaño mínimo y legibilidad sobre French Terry. |
| Bolsillo | Bolsillo canguro con ribete dorado cosido en la boca. | Decidido | Este detalle no debe desaparecer en las vistas de producto. |
| Puños y cintura | Rib verde con elastano. | Decidido | El verde debe armonizar con el cuerpo, pero el tono físico se aprueba mediante lab dip. |

### Uso previsto

Hoodie de uso cotidiano, condicionado a validar gramaje, caída y comodidad en Panamá. No escribir que será «fresco» ni «ideal para todo clima» sin probarlo.

## 7.3. Polo

### Concepto general

Polo verde con diseño de jaguar grande sublimado en el cuerpo, mangas negras, franjas doradas en los puños, cuello verde con línea dorada, botones dorado antiguo y detalles institucionales.

### Decisión técnica importante

El jaguar de gran formato que aparece en la visualización requiere **sublimación en tejido de poliéster**. No describir esta versión como «piqué de algodón sublimado». El algodón no es el sustrato apropiado para obtener la sublimación propuesta.

### Especificación por pieza

| Pieza | Especificación | Estado | Nota de implementación |
|---|---|---|---|
| Tejido del cuerpo | Poliéster 100 %, interlock o piqué fino apto para sublimación, objetivo 160–220 g/m². | Muestrear | Selmond debe confirmar el tipo exacto de punto y el gramaje disponible. |
| Jaguar | Sublimación a gran formato en el cuerpo con prueba de color. | Decidido | Es el elemento visual principal. No sustituirlo por jacquard ni por un bordado pequeño sin aprobación. |
| Mangas | Negras, con franja dorada en el puño. | Decidido | La imagen de referencia muestra mangas negras; no las vuelvas verdes. |
| Cuello | Rib rayado verde y dorado, tejido. | Decidido | El rayado debe ser tejido en el rib, no simulado como una línea impresa en un render. |
| Botones | Poliéster dorado antiguo. | Decidido | Mantener el acabado dorado antiguo, no amarillo brillante. |
| «IPTCH» y laurel | Bordado plano de alta densidad. | Decidido | Usar topping/estabilización compatible con la superficie del tejido cuando el fabricante lo confirme. |
| Insignia institucional | Parche tejido en manga izquierda. | Decidido provisional | No añadir una insignia no oficial en la otra manga. |

### Plan B

Solo si el instituto cambia la prioridad: piqué de algodón con jaguar bordado o aplicado mediante otra técnica. Esta alternativa es menos fiel a la imagen actual y no debe aparecer mezclada con la especificación de poliéster sublimado.

---

# 8. MATERIAL LAB

## 8.1. Objetivo de experiencia

Material Lab debe sentirse como un laboratorio editorial de tejidos, no como una lista pequeña de muestras. Su trabajo es mostrar cómo se relacionan los materiales con cada prenda y qué tan confirmados están.

La experiencia debe permitir:

1. seleccionar un material;
2. observar una fotografía grande o textura macro;
3. identificar la prenda donde se utiliza;
4. leer composición y gramaje objetivo, si existe;
5. conocer la técnica de decoración relacionada;
6. distinguir entre referencia visual, material pendiente y muestra física aprobada.

## 8.2. Las nueve imágenes aportadas

Conserva las nueve referencias aportadas al repositorio. En el estado revisado están organizadas dentro de `assets/material-lab/`, con estos nombres y formatos:

| N.º | Archivo actual | Qué representa | Uso correcto |
|---:|---|---|---|
| 01 | `01-pique-forest-green.avif` | Tejido verde identificado como referencia de piqué | Polo. Mantener como referencia visual; la estructura del tejido debe confirmarse con una muestra identificada por Selmond. |
| 02 | `02-french-terry-green.webp` | French Terry verde | Hoodie. Referencia de textura, no muestra aprobada. |
| 03 | `03-melton-forest-green.webp` | Melton verde bosque | Cuerpo de Varsity. Referencia de textura y tono. |
| 04 | `04-twill-cream.webp` | Twill crema | Referencia de aplicación/tela para detalles de Varsity. No sustituye la decisión de mangas PU tipo gamuza. |
| 05 | `05-chenille-green-gold-cream.png` | Muestra de chenille; la imagen muestra una letra «S» | Técnica y textura de chenille. No utilizar como arte final de la letra I de la promoción. |
| 06 | `06-tackle-twill.jpg` | Tackle Twill | Letras y números aplicados de Varsity/Hoodie. |
| 07 | `07-rib-green-cream-gold.jpg` | Rib con franjas verde, crema y dorado | Cuello, puños y cintura de Varsity. Referencia; comprobar el orden y los tonos reales. |
| 08 | `08-single-jersey-ochre.jpg` | Single Jersey dorado/ocre | Forro interior de capucha del Hoodie. No confundir con piqué ni con French Terry. |
| 09 | `09-gold-laurel-embroidery.webp` | Bordado dorado de laurel | Referencia de técnica de bordado; no equivale al laurel final aprobado. |

No cambies los nombres sin revisar antes todos los imports. Utiliza el helper `assetUrl()` existente si es el mecanismo establecido por el proyecto para resolver los recursos.

## 8.3. Diseño de escritorio

- Mantén la fotografía/textura principal con un tamaño dominante.
- Utiliza una composición de dos zonas: visual principal y panel de selección/datos.
- Evita las nueve miniaturas comprimidas en tres columnas estrechas con textos diminutos.
- Presenta las muestras en una banda vertical amplia, en una rejilla de dos columnas bien espaciada o en una banda horizontal inferior; escoge la opción que mejor encaje con la estructura ya implementada.
- El nombre del material debe ser legible a primera vista.
- Las etiquetas técnicas secundarias no pueden bajar a tamaños microscópicos.
- La imagen debe mostrar textura real de la referencia, no una ilustración CSS que simule fibras.

## 8.4. Diseño móvil

- La imagen principal debe conservar un ancho generoso.
- Los swatches se convierten en carrusel horizontal con `scroll-snap`/Embla.
- El usuario debe poder cambiar material con toque y teclado.
- Evita que el panel de datos empuje la imagen varios pantallazos hacia abajo.
- El estado y la prenda asociada permanecen visibles en la tarjeta activa.

## 8.5. Interacción

Al seleccionar un swatch:

1. actualiza el estado seleccionado;
2. cambia la imagen principal con una transición de opacidad/clip suave;
3. actualiza el nombre, composición, gramaje objetivo, prenda asociada y estado;
4. anuncia el cambio de manera accesible para lectores de pantalla;
5. no reinicia el scroll global ni salta al inicio de la sección.

Duración sugerida de transición: aproximadamente 450–650 ms. Ajusta tras revisar la sensación real; no ralentices una interacción que debe sentirse inmediata.

## 8.6. Tratamiento de fotografías dudosas

- Retira la imagen antigua de «piqué» que el propio texto alternativo identifica como Single Jersey. No la presentes como piqué auténtico.
- Mantén la imagen nueva `01-pique-forest-green.avif` solo como referencia visual, sin afirmar que la estructura está confirmada.
- No uses la fotografía externa de laurel dorado cuyo origen fue cuestionado en la auditoría.
- La referencia local `09-gold-laurel-embroidery.webp` puede permanecer como referencia visual aportada, pero no como fotografía de una muestra oficial de Selmond.
- No incrustes imágenes remotas desde tiendas de tejidos, fabricantes o talleres externos. Enlazar una fuente informativa es distinto de hotlinkear su fotografía.

---

# 9. CONFIGURADOR VARSITY

## 9.1. Objetivo

El configurador debe mostrar con claridad dónde iría cada elemento en la chaqueta y permitir cambiar opciones visuales sin sugerir que el diseño final de producción ya está aprobado.

No lo conviertas en un editor industrial complejo. No añadas barras laterales con decenas de controles, capas de Photoshop, herramientas de dibujo ni una interfaz técnica difícil de usar.

## 9.2. Modos de visualización

Mantén diferenciadas la referencia completa, la configuración fotográfica 2D y la vista técnica:

### A. Referencia fotográfica actual

- Usa las fotografías/renders completos que ya existen solo como referencia conceptual.
- Conserva el tamaño y proporción natural de la imagen.
- No superpongas parches artificiales sobre una fotografía que ya contiene ilustraciones o decoraciones antiguas.
- Etiqueta el modo como **Visualización conceptual IA · referencia no definitiva** cuando el contenido gráfico no esté validado.
- Si la foto muestra un emblema, una letra, una manga o un arte anterior que no coincide con la especificación vigente, mantén el aviso de referencia no definitiva.

### B. Configurador fotográfico 2D — requisito de Visual Experience 2.1

Cuando existan bases limpias y coherentes, el configurador debe mostrar la prenda como fotografía conceptual 2D y permitir cambiar las capas seleccionables sin simular 3D.

Se necesitan tres recursos base independientes:

1. **FRONT:** chaqueta completa de frente, sin letras, textos, insignias, números, bordados ni parches incorporados.
2. **BACK:** chaqueta completa desde atrás, igualmente limpia y sin arte aplicado.
3. **SLEEVE DETAILS:** fotografía de detalle de mangas y zonas de aplicación, sin insignias ni bordados preexistentes.

Las tres imágenes deben representar el mismo modelo de chaqueta: proporciones, materiales, iluminación, escala, fondo y ángulo coherentes. Deben conservar espacio visible alrededor de la prenda y suficiente detalle para distinguir cuerpo, mangas, cuello, puños y rib.

Las capas de letras, textos, insignias y parches se ubican sobre esas bases mediante coordenadas normalizadas (porcentaje del ancho/alto o un mapa de anclajes único). Los elementos deben mantener su posición y proporción en escritorio y móvil. Cambiar Front / Back / Sleeve Details debe usar un cross-fade corto y conservar las selecciones; las capas solo aparecen en la vista donde corresponden.

Cada base se etiqueta como **Base fotográfica conceptual IA · no es muestra física**. Cada arte superpuesto mantiene su propio estado: conceptual, pendiente o aprobado. La fotografía limpia no convierte un parche conceptual en uno aprobado.

**No uses como base limpia** los archivos actuales `site_image_010.webp`, `site_image_011.webp`, `site_image_002.webp` ni `product_varsity_actual.webp`: ya contienen letras, textos, parches, bordados o composiciones de detalle. Tampoco elimines los adornos mediante máscaras o recortes que dañen la textura del tejido. Se deben incorporar recursos limpios creados para esta finalidad y revisados visualmente.

Si todavía no están disponibles las tres bases limpias, conserva la referencia fotográfica sin capas y la vista técnica SVG 2D como alternativas separadas. No presentes el SVG como fotografía ni bloquees el resto del configurador.

### C. Vista técnica 2D

- Conserva la ilustración vectorial técnica de frente y espalda como vista esquemática complementaria.
- Las zonas de aplicación de parches deben estar claramente separadas.
- Los parches se muestran como elementos gráficos diferenciados, no como simples rectángulos numerados.
- La vista debe actualizarse desde la configuración central y reflejar la ubicación seleccionada.
- Etiqueta la vista como **Previsualización de distribución · conceptual · pendiente de muestra física**.

No elimines un aviso de inconsistencia mientras el arte incorrecto siga visible en el modo fotográfico. Primero incorpora y verifica el recurso correcto y después actualiza el aviso.

## 9.3. Elementos y ubicaciones

La distribución provisional autorizada es:

| Zona | Elemento |
|---|---|
| Pecho izquierdo | Letra gótica I de chenille |
| Pecho derecho | Parche personal pequeño |
| Manga izquierda | Insignia oficial institucional |
| Manga derecha | Parche académico del bachillerato |
| Frente | «Class of 27» y laureles conforme a la composición actual |
| Espalda | «PROMOCIÓN 2027» en tackle twill y laurel dorado bordado |

Cada etiqueta debe decir qué se está viendo. No utilices `ACADEMIC` o `PERSONAL` como única explicación de un bloque gráfico genérico.

## 9.4. Flujo de configuración

El usuario debe realizar una secuencia corta:

1. seleccionar **Vista frontal** o **Vista posterior**;
2. seleccionar el elemento que desea revisar (institucional, académico o personal);
3. elegir una de las opciones disponibles;
4. ver cómo cambia en la ilustración técnica;
5. leer una nota de estado si la opción es provisional;
6. copiar un resumen de la selección, si ya existe esa función.

No añadas una acción de enviar pedido. El catálogo no debe recoger pedidos ni datos personales.

## 9.5. Modelo central de ubicaciones

Crea una estructura única, equivalente a:

```ts
export type PatchSlotId =
  | 'institutional-left-sleeve'
  | 'academic-right-sleeve'
  | 'personal-right-chest';

export interface PatchSlot {
  id: PatchSlotId;
  label: string;
  view: 'front' | 'back';
  status: 'Decidido provisional';
  description: string;
}

export const varsityPatchSlots: PatchSlot[] = [
  {
    id: 'institutional-left-sleeve',
    label: 'Insignia institucional',
    view: 'front',
    status: 'Decidido provisional',
    description: 'Manga izquierda, según la decisión provisional de la auditoría.',
  },
  {
    id: 'academic-right-sleeve',
    label: 'Parche académico',
    view: 'front',
    status: 'Decidido provisional',
    description: 'Manga derecha; la lista oficial de bachilleratos está pendiente.',
  },
  {
    id: 'personal-right-chest',
    label: 'Parche personal',
    view: 'front',
    status: 'Decidido provisional',
    description: 'Pecho derecho, en tamaño pequeño.',
  },
];
```

Ajusta las coordenadas del SVG desde un único mapa de posiciones. No dupliques coordenadas en CSS, JSX y JSON.

## 9.6. Requisitos del SVG técnico

- Utiliza `viewBox` estable y escalable.
- Conserva las proporciones reales de la prenda.
- Define zonas de parche como grupos SVG identificables.
- Añade `aria-label`, `title` o texto accesible donde corresponda.
- Mantén el orden de capas: silueta, piezas de tela, costuras, rib, bolsillos, arte decorativo y parches.
- No uses filtros pesados o texturas gigantes que incrementen innecesariamente el peso.
- Evita `object-fit: fill` sobre imágenes con proporciones distintas. El SVG debe escalar sin deformarse.
- Si el proyecto conserva el dibujo original, trabaja sobre esa base y no redibujes la silueta completa sin necesidad.

## 9.7. No simular bordados como si fueran reales

Puedes usar texturas y bordes vectoriales para una **previsualización conceptual**, pero no afirmes que representan la densidad, el relieve o la calidad exacta del bordado final. Etiqueta el preview como tal y deja la aprobación para la muestra física.

---

# 10. GALERÍAS DE PARCHES E IDENTIDAD

## 10.1. Opciones académicas

Hasta que el instituto entregue la lista oficial, las nueve opciones se llaman:

- Bachillerato 1
- Bachillerato 2
- Bachillerato 3
- Bachillerato 4
- Bachillerato 5
- Bachillerato 6
- Bachillerato 7
- Bachillerato 8
- Bachillerato 9

No inventes especialidades ni asignes símbolos que puedan atribuir una identidad académica falsa.

La galería académica debe mostrar nueve tarjetas diferentes en composición visual, pero con el nombre provisional visible. Puedes utilizar un identificador numerado sobrio acompañado de una estructura de parche bordado de ejemplo, siempre señalando que el arte académico está pendiente.

## 10.2. Diez conceptos personales provisionales

La Parte IV autoriza diez motivos genéricos:

1. Laurel.
2. Estrella.
3. Engranaje.
4. Libro.
5. Átomo.
6. Llave inglesa.
7. Rueda alada.
8. Martillo.
9. Compás.
10. Antorcha.

Los cuatro elementos que aparecen en la descripción del emblema y que pueden redibujarse de forma simplificada son engranaje, libro, átomo y rueda alada. No alteres el emblema institucional oficial para transformarlo en diez insignias diferentes.

Estos motivos son **conceptos provisionales**, no una colección final aprobada por el instituto.

## 10.3. Tratamiento visual

No mantengas tarjetas que sean solo:

- un degradado de fondo;
- un número gigante;
- un texto `PLACEHOLDER`;
- un título `PERSONAL` o `ACADEMIC`.

Cada parche debe tener un concepto gráfico diferenciable. Se recomienda construir ilustraciones SVG propias y ligeras, con:

- silueta de parche;
- borde cosido;
- un símbolo central legible;
- paleta limitada de la colección;
- texto breve cuando corresponda;
- textura visual discreta, sin exagerar el relieve.

Los diez iconos deben ser distintos. No copies y pegues un icono y cambies solo el número. Puedes usar Lucide como referencia estructural inicial, pero el arte final del parche debe dibujarse para el formato textil, con trazos suficientemente gruesos y sin detalles diminutos.

## 10.4. Selección de parches

- Cada tarjeta es seleccionable por mouse, teclado y tacto.
- Indica el estado seleccionado mediante borde, fondo y texto, no solo por color.
- La selección debe reflejarse en la vista técnica.
- El carrusel puede usar Embla si el catálogo es horizontal.
- No hagas autoplay obligatorio.
- No permitas seleccionar un parche inexistente.
- Mantén el estado sincronizado con el configurador existente mediante Zustand.

## 10.5. Insignia institucional

La insignia oficial debe conservarse como el recurso principal de identidad institucional. Su texto visible incluye «IPT DE LA CHORRERA» y el lema «Cultura · Trabajo · Progreso».

Las prendas usan la sigla «IPTCH». Hasta recibir confirmación institucional, utiliza:

- **IPTCH** en las prendas;
- **Instituto Profesional y Técnico de La Chorrera** en texto corrido;
- **IPT de La Chorrera** únicamente dentro de la insignia si así figura en el arte oficial.

No inventes una insignia sustituta con estrella ni un sello nuevo.

## 10.6. Lema de promoción

- Lema institucional visible en el emblema: «Cultura · Trabajo · Progreso».
- «IPTCH, soy yo» se mantiene como propuesta de lema de promoción, con estado **Decidido provisional**.

No lo presentes como lema oficial aprobado por la institución.

---

# 11. HERO, COLECCIÓN Y FICHAS DE PRODUCTO

## 11.1. Hero

Conserva la estructura editorial actual y mejora:

- la entrada del año 2027;
- la aparición escalonada de las letras IPTCH;
- la revelación del render de prenda;
- el contraste entre el mensaje y la imagen;
- la continuidad hacia la sección de colección.

No conviertas el Hero en una secuencia de efectos que impida entender qué promoción presenta.

Incluye un aviso discreto pero visible, asociado a la imagen y no escondido en el footer:

**«Visualización conceptual generada con IA. No representa una prenda fabricada ni una muestra aprobada.»**

La etiqueta debe ser legible y no debe tapar la prenda.

## 11.2. Colección de tres prendas

Las tres prendas deben aparecer juntas en la navegación principal de la colección. La composición puede alternar tamaños y posiciones para evitar que parezca una cuadrícula genérica.

Cada tarjeta necesita:

- nombre de la prenda;
- imagen completa sin cortes importantes;
- una frase corta;
- estado de visualización IA;
- enlace o acción para revisar detalles.

Usa `object-fit: contain` cuando la imagen sea un render aislado de la prenda sobre fondo limpio. Utiliza `cover` solo para fotografía editorial o lifestyle donde el recorte sea intencional.

## 11.3. Ficha de producto

Cada ficha debe mostrar:

1. imagen principal conceptual;
2. selector frontal/trasero/detalle cuando existan archivos independientes válidos;
3. nombre y breve descripción;
4. uso previsto;
5. tres o cuatro atributos principales;
6. componentes y técnicas en un panel expandible;
7. etiquetas de estado para materiales y acabados;
8. aviso visible de visualización IA;
9. vínculo al Material Lab o a la parte del configurador que explica el elemento.

No muestres tabs de frontal, espalda y detalle si en realidad todas usan la misma imagen o si el recurso de detalle es una composición que no muestra el elemento indicado. Oculta la pestaña o explica que se trata de un collage de referencia.

## 11.4. Texto

Mantén las descripciones cortas y útiles. La especificación completa se puede desplegar. Evita superlativos como «el mejor», «calidad superior» o «premium» si no hay una prueba o certificado que los respalde.

---

# 12. SECCIÓN DEL FABRICANTE SELMOND

## 12.1. Objetivo

Añade o mejora una sección informativa que explique qué declara el fabricante, qué datos se han publicado y qué debe verificarse antes de contratar. El tono debe ser neutral, factual y transparente.

No presentes a Selmond como proveedor contratado ni como fábrica auditada por el IPTCH. Es un **candidato principal evaluado**, no un proveedor ya aprobado.

## 12.2. Información pública consultada el 6 de diciembre de 2026

La web oficial de Selmond declara actualmente lo siguiente. Todos los datos de esta subsección deben llevar la etiqueta **Fuente del proveedor**:

| Tema | Declaración publicada por Selmond | Cómo mostrarlo |
|---|---|---|
| Inicio de operaciones | La empresa se presenta como fundada en 1998 en Humen/Dongguan, China. | «Según su web oficial…» |
| Experiencia | La web usa la expresión «28+ years» en fabricación de varsity y ropa de equipo. | Declaración comercial del proveedor; no verificación independiente. |
| Personal | Declara más de 200 empleados. | No convertirlo en evidencia de capacidad para este proyecto. |
| Capacidad mensual | Declara más de 80,000 piezas por mes. | Mantener como declaración, no como auditoría industrial independiente. |
| Clientes | Declara haber atendido más de 2,000 marcas y equipos. | No presentar testimonios de la web como referencias comprobadas. |
| MOQ Varsity | Declara desde 100 piezas por estilo y combinación de color. | Confirmar por escrito el MOQ aplicable a cada una de las tres prendas. |
| Técnicas | Declara bordado, chenille, tackle twill, sublimación, serigrafía y heat transfer en su área de decoración. | Es una declaración de capacidades generales, no una confirmación de cada combinación de materiales solicitada. |
| Muestras | Indica que realiza pruebas de arte, strike-offs y muestras físicas antes de producción. | Pedir el alcance exacto de cada muestra del proyecto. |
| Plazo de muestra | Indica normalmente 7–10 días tras aprobar el arte. | Confirmar si son días hábiles, cuándo empieza el conteo y qué se considera arte aprobado. |
| Producción Varsity | Indica 25–35 días tras confirmar la muestra y el depósito. | Plazo de la categoría Varsity según su web; no aplicarlo automáticamente a Hoodie y Polo. |
| Primer pedido | Indica que el primer pedido requiere el 100 % del pago antes de comenzar producción. | Riesgo contractual que debe negociarse y verificarse antes de cualquier pago. |
| Clientes recurrentes | Dice que las condiciones pueden bajar hasta un depósito del 30 % en relaciones estables, con saldo antes del envío. | No presentar esto como una condición conseguida para el IPTCH. |
| Muestras | Afirma que el coste de muestra puede ser reembolsable o acreditable a pedidos confirmados sujetos a mínimos acordados. | Solicitarlo por escrito para este proyecto. |

Fuentes oficiales consultadas:

- [Selmond — sitio oficial](https://selmond.com/)
- [Selmond — chaquetas varsity personalizadas](https://selmond.com/es/custom-varsity-jackets-3/)
- [Selmond — impresión por sublimación](https://selmond.com/es/sublimation-2/)

## 12.3. Límite importante sobre Hoodie y Polo

La navegación pública principal de Selmond presenta como familias destacadas jerseys de béisbol, gorras, beanies, chaquetas varsity y uniformes de béisbol. La web describe capacidades generales de sublimación y decoración y menciona categorías básicas en algunas descripciones, pero no se ha confirmado con evidencia suficiente una línea dedicada a fabricar exactamente el Hoodie French Terry y el Polo institucional de este proyecto.

Por tanto:

- No afirmar que Selmond ya confirmó la fabricación del Hoodie y del Polo.
- No extrapolar automáticamente los plazos Varsity a estas prendas.
- Pedir muestras físicas específicas del Hoodie y el Polo.
- Solicitar ficha técnica, composición y gramaje reales de cada tejido.
- Pedir fotografías o vídeo de la línea de producción y de las muestras del proyecto.
- Mantener abierta la posibilidad de evaluar un segundo proveedor para Hoodie y Polo, sin inventar un nombre.

## 12.4. Certificaciones

La página oficial muestra referencias visuales a ISO 9001, BSCI, WRAP, OEKO-TEX Standard 100 y GRS. La presencia de un logo en la web **no acredita** que el certificado esté vigente, que cubra esa fábrica o que aplique a los materiales del proyecto.

El bloque debe decir:

**«Certificaciones mostradas por el proveedor; copias, números, alcance y vigencia pendientes de verificación.»**

No reproduzcas los logos como badges de certificación obtenida por IPTCH ni como una validación del sitio.

## 12.5. Condiciones de pago y verificación

La web de Selmond declara que los primeros pedidos se pagan completamente antes de empezar producción y que las condiciones pueden mejorar para clientes recurrentes. Presenta diferentes medios de pago.

El sitio del IPTCH debe registrar esto como un **riesgo pendiente de negociación**, no recomendar transferir fondos ni afirmar que las condiciones han sido acordadas.

Checklist de verificación que debe mostrarse:

- licencia comercial y razón social;
- código de crédito social/registro comercial aplicable;
- dirección legal y dirección de la planta;
- confirmación de qué entidad fabrica físicamente las prendas;
- certificados completos con número, entidad emisora, alcance y vigencia;
- dos referencias comerciales que puedan verificarse, preferiblemente de América Latina;
- muestras físicas de las tres prendas;
- cotización escrita y especificación técnica por producto;
- condiciones de pago, depósito, saldo y reembolso/acreditación de muestras;
- inspección independiente de preembarque, si la contratación avanza.

No marques ninguno como verificado hasta que exista evidencia documental y una persona responsable lo confirme.

## 12.6. Contradicciones entre páginas del proveedor

La auditoría detectó información cambiante entre páginas de Selmond sobre precios, complementos, peso del PU y flete. No presentes ninguna de esas cifras como una cotización válida o una condición acordada. Si resulta útil explicar costes, muestra rangos o escenarios provisionales claramente identificados, explica sus supuestos y señala que requieren una oferta escrita del proveedor.

Sí debes conservar el criterio de transparencia: si una página futura del fabricante presenta condiciones distintas a otra, el dato se registra como contradicción pendiente y se exige una oferta escrita. No elijas automáticamente el valor más conveniente.

## 12.7. Diseño de la sección

Utiliza cuatro bloques compactos:

1. **Qué declara Selmond:** antigüedad, especialidad y técnicas, con enlaces a fuentes oficiales.
2. **Qué debe comprobarse:** certificados, identidad de la fábrica, hoodie/polo, referencias y muestras.
3. **Condiciones publicadas:** MOQ y plazos aplicables a Varsity, con sus límites claros.
4. **Checklist de diligencia:** estados de verificación, sin afirmar que ya se completaron.

No utilices testimonios comerciales publicados por el fabricante como casos de éxito comprobados. Si se muestran, identifícalos claramente como testimonios publicados en la propia web del proveedor; es preferible no mostrarlos en esta página.

---

# 13. GALERÍA HISTÓRICA Y GESTIÓN DE IMÁGENES

## 13.1. Mantener la galería accesible

La entrada histórica `galerias.html` debe seguir funcionando en `/I.P.T.CH/galerias.html`.

La auditoría anterior detectó posibles extensiones `.webp` solicitadas para modelos que en esa versión del repositorio existían como `.png`, además de discrepancias entre el total mostrado y la cantidad real de tarjetas. Como el código ha evolucionado, vuelve a comprobarlo antes de modificar:

- referencias solicitadas por `src`;
- nombres y extensiones reales;
- importaciones desde TypeScript;
- total de imágenes;
- total por categoría;
- numeración de tarjetas.

Si persiste la discrepancia, corrígela. No asumas que 134, 137 o 138 sea el total correcto sin volver a contar el archivo actual.

## 13.2. Contadores calculados

El total y los contadores por categoría deben calcularse a partir del array de datos:

```ts
const totalImages = galleryItems.length;

const countsByCategory = galleryItems.reduce<Record<string, number>>(
  (counts, item) => {
    counts[item.category] = (counts[item.category] ?? 0) + 1;
    return counts;
  },
  {},
);
```

No escribas el mismo total manualmente en el encabezado, las categorías y el footer.

## 13.3. Imágenes duplicadas

La auditoría de la versión estática detectó alrededor de 19 MB de duplicados y una carpeta de imágenes antiguas sin referencias. Este hallazgo debe volver a comprobarse mediante hashes en el repositorio actual.

Proceso obligatorio:

1. localizar cada archivo;
2. calcular hash;
3. identificar todos los imports y referencias;
4. confirmar si el archivo se utiliza en las páginas o en la compilación;
5. conservar una copia original en un archivo histórico si procede;
6. actualizar todas las referencias;
7. volver a compilar y abrir el sitio;
8. documentar el archivo retirado y el motivo.

No elimines imágenes por nombre parecido: dos renders pueden tener variaciones visuales aunque se llamen casi igual.

## 13.4. Imágenes de terceros

La auditoría identificó enlaces de imágenes alojados en webs ajenas, incluyendo páginas de tiendas, fábricas y bordadores. No deben seguir incrustados como imágenes del proyecto.

- Sustituye los hotlinks por recursos propios del repositorio, cuando existan.
- Si no hay recurso propio adecuado, muestra un placeholder honesto y el estado «Swatch pendiente».
- Puedes enlazar la fuente como referencia, pero no copiar su imagen y presentarla como muestra propia.
- No descargues imágenes adicionales de fabricantes para llenar huecos del sitio.

## 13.5. Etiquetado de imágenes

Cada imagen debe tener una categoría de uso:

- `ai-concept`: render generado con IA;
- `material-reference`: referencia visual de tejido/técnica;
- `official-emblem`: insignia institucional facilitada/validada;
- `physical-sample`: muestra física recibida;
- `technical-illustration`: ilustración vectorial de posiciones;
- `archive`: recurso histórico.

El atributo `alt` debe describir lo que se ve, no repetir «imagen de». No utilices texto alternativo como «entregada por el usuario» ni lenguaje interno del proceso de trabajo.

---

# 14. OPTIMIZACIÓN Y RENDIMIENTO

## 14.1. Primero medir

La auditoría de la versión estática registró una carpeta `assets/` de aproximadamente 64 MB. La revisión posterior de la aplicación React registró un artefacto de compilación del workflow #52 de aproximadamente 74.1 MB, y un artefacto de capturas de aproximadamente 2.62 MB.

Estas cifras corresponden a mediciones distintas y **no deben confundirse**:

- 64 MB: medición de assets en la versión auditada originalmente.
- 74.1 MB: artefacto de build registrado en la ejecución #52.
- 2.62 MB: artefacto de capturas asociado a ese workflow.

No afirmes que el usuario descarga 74.1 MB en la primera visita. Debes medir el peso total del build, los archivos individuales y el peso transferido al abrir la página.

## 14.2. Imágenes de modelos

Revisa los tres modelos principales y convierte los recursos pesados a WebP o AVIF cuando resulte compatible con el navegador y el pipeline existente.

Objetivos recomendados para trabajo inicial (se validan midiendo calidad real):

- Hero: imagen responsive, idealmente por debajo de 350 KB en el tamaño mostrado en móvil.
- tarjetas de producto: recursos optimizados con resolución suficiente, sin descargar el original de varios megabytes.
- fotografías que aparecen al hacer scroll: `loading="lazy"`.
- imagen principal del Hero: prioridad alta y no lazy.
- usar `srcSet`/`sizes` o `<picture>` cuando aporte una reducción real.

No sacrifiques detalle de la textura para alcanzar un número arbitrario. Compara visualmente el resultado a escala real y en pantalla retina.

## 14.3. Atributos de imagen

Cada imagen debe definir dimensiones intrínsecas o una proporción reservada para evitar saltos de layout. Utiliza:

- `width` y `height` cuando sea posible;
- `loading="lazy"` para imágenes fuera del primer viewport;
- `fetchPriority="high"` en el recurso principal del Hero;
- `decoding="async"` para imágenes no críticas;
- `object-fit` adecuado al contenido.

## 14.4. Peso de primera carga

Mide la primera carga real en móvil y escritorio. Como meta interna, procura que el contenido inicial no supere aproximadamente 2 MB transferidos en una conexión normal, salvo que un recurso visual principal necesite una excepción justificada. El objetivo es mejorar respecto al estado medido, no declarar una métrica sin evidencia.

## 14.5. Auditoría de imports

Busca:

- assets importados que nunca se usan;
- componentes duplicados;
- librerías innecesarias;
- fuentes que se descargan varias veces;
- SVG enormes o imágenes base64 de gran tamaño;
- imágenes externas en `src`;
- componentes que cargan la misma foto con dos rutas distintas.

---

# 15. ANIMACIÓN Y MOVIMIENTO

## 15.1. Principio

Las animaciones deben conducir la mirada y comunicar una transición de estado. La página debe sentirse viva, fluida y editorial, pero no debe parecer una demostración de plugins.

Usa:

- **GSAP + ScrollTrigger** para secuencias grandes ligadas al scroll y escenas narrativas.
- **Motion** para microinteracciones, cambios de estado, paneles y transiciones de componentes.
- **CSS** para hover, focus, estados sencillos y transiciones pequeñas.

No animes la misma propiedad de un mismo elemento desde dos librerías.

## 15.2. Secuencia del Hero

Orden sugerido:

1. composición de fondo aparece;
2. año 2027 entra con una máscara/revelación controlada;
3. letras IPTCH se revelan de forma escalonada;
4. render de la prenda entra desde una máscara lateral o recorte editorial;
5. titular y llamada principal se estabilizan;
6. al comenzar el scroll, la imagen acompaña unos pocos puntos de parallax.

No muevas el texto y la imagen en direcciones que hagan perder legibilidad.

## 15.3. Transición entre productos

- Cambio de prenda con crossfade o clip-path medido.
- El nombre, descripción y etiquetas cambian al mismo tiempo que la imagen.
- No mantengas información del producto anterior durante el nuevo estado.
- Evita rotación de 360 grados de una foto para aparentar una vista 3D.

## 15.4. Material Lab

- Crossfade claro al seleccionar una textura.
- Zoom suave solo cuando el usuario solicita ampliar.
- Parallax discreto en escritorio, desactivado en móvil si interfiere con el scroll.
- No animar la textura como si fuera un tejido real en movimiento.

## 15.5. Parches

- Transición de borde/fondo al seleccionar.
- Pequeño cambio de escala o elevación en la tarjeta activa.
- La previsualización técnica actualiza la zona de parche con un fade breve.
- No animar cada tarjeta continuamente.

## 15.6. Proceso

Mantén las etapas actuales, pero mejora la progresión para que se entienda el recorrido desde idea y arte hasta muestra y producción. La línea de progreso debe estar sincronizada con las etapas visibles. No inventes fechas.

## 15.7. Limpieza GSAP

En React, cada animación debe revertirse o limpiarse al desmontar el componente. Usa `gsap.context()` o la estrategia ya establecida en el proyecto.

Ejemplo orientativo:

```tsx
import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function EditorialSection() {
  const rootRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (reduceMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        '[data-reveal]',
        { y: 32, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            once: true,
          },
        },
      );
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section ref={rootRef}>
      {/* Contenido real de la sección */}
    </section>
  );
}
```

Ajusta el ejemplo al componente y al sistema de animación existentes. No copies selectores que no existan.

## 15.8. Motion con movimiento reducido

```tsx
import { motion, useReducedMotion } from 'motion/react';

export function RevealCard({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
```

Si el usuario prefiere movimiento reducido, la información debe seguir siendo visible y el sitio debe funcionar sin depender de animaciones.

---

# 16. ESTADO COMPARTIDO Y CONFIGURACIÓN

## 16.1. Zustand

La selección de prenda, vista y parche debe utilizar el store existente si ya resuelve esa función.

Ejemplo de estructura:

```ts
import { create } from 'zustand';
import type { ProductId, PatchSlotId } from '../data/types';

interface CollectionState {
  activeProduct: ProductId;
  activeView: 'front' | 'back';
  selectedPatches: Partial<Record<PatchSlotId, string>>;
  setActiveProduct: (product: ProductId) => void;
  setActiveView: (view: 'front' | 'back') => void;
  setPatch: (slot: PatchSlotId, patchId: string) => void;
  resetConfiguration: () => void;
}

const initialState = {
  activeProduct: 'varsity' as ProductId,
  activeView: 'front' as const,
  selectedPatches: {},
};

export const useCollectionStore = create<CollectionState>((set) => ({
  ...initialState,
  setActiveProduct: (activeProduct) => set({ activeProduct }),
  setActiveView: (activeView) => set({ activeView }),
  setPatch: (slot, patchId) =>
    set((state) => ({
      selectedPatches: {
        ...state.selectedPatches,
        [slot]: patchId,
      },
    })),
  resetConfiguration: () => set(initialState),
}));
```

No crees este store si el repositorio ya tiene otro que cubre las mismas necesidades. Integra las acciones en el store existente.

## 16.2. Persistencia

La persistencia existente puede conservar preferencias de interfaz y la configuración no sensible si ya está implementada.

No guardes nombres de estudiantes, teléfonos, identificaciones, direcciones, tallas asociadas a personas ni pedidos en `localStorage`. El nombre utilizado para ver el bordado debe permanecer en memoria de la sesión y desaparecer al recargar o cerrar la pestaña, salvo aprobación expresa de un mecanismo de privacidad distinto.

## 16.3. Botón de reinicio

Si la configuración tiene botón de reinicio:

- restaura la selección inicial;
- muestra un estado visual claro;
- no recarga toda la página;
- no modifica otros controles de la web.

---

# 17. MI KIT Y GUÍA DE TALLAS

## 17.1. Función

La interfaz de Mi Kit es una previsualización, no un formulario de pedido. Puede permitir revisar:

- prenda;
- bachillerato provisional;
- parche personal;
- nombre de ejemplo;
- talla cuando existan datos oficiales.

La selección debe actualizar la vista previa y generar un resumen copiable si la función ya existe.

## 17.2. Nombre de ejemplo

- Relleno único: **Nombre Apellido**.
- Validar caracteres para que el preview no rompa el layout.
- No mostrar ejemplos mal escritos como «Nombre Apelliido» o «Nombre Apellida».
- No enviar ese texto a ningún servicio externo.
- No persistir el nombre en `localStorage`.

## 17.3. Bachilleratos

Mientras no se reciba la lista oficial, usa `Bachillerato 1` a `Bachillerato 9`. Muestra el badge `Decidido provisional`.

## 17.4. Tallas

No inventes medidas corporales ni tablas asiáticas, estadounidenses o europeas. La tabla de tallas debe mostrar:

**«Medidas oficiales pendientes de la hoja graduada del fabricante.»**

Cuando la fábrica envíe la hoja, incorpora los valores exactos, su fecha y la fuente. Hasta entonces, cualquier recomendación de ajuste debe aparecer como una sugerencia de validación, no como una tabla oficial.

---

# 18. CALENDARIO Y PROCESO

## 18.1. Fechas

No existe todavía una fecha de entrega final confirmada en la información revisada. Por tanto, no inventes un calendario con fechas absolutas.

Puede existir una línea de proceso que muestre hitos relativos:

1. definir el diseño y el archivo de arte;
2. revisar la ficha técnica;
3. aprobar arte y color;
4. recibir muestra física;
5. aprobar muestra;
6. producir;
7. inspeccionar;
8. embarcar;
9. completar aduana;
10. distribuir.

Cada duración publicada debe tener etiqueta y fuente. Los tiempos publicados para Varsity por Selmond son declaraciones del fabricante y no deben aplicarse automáticamente al Hoodie y al Polo.

## 18.2. Proceso visual

Conserva el componente de proceso actual y utiliza una narrativa de etapas con imagen, titular breve y una explicación de una línea. Los detalles adicionales pueden desplegarse.

No conviertas un calendario estimado en una fecha de promesa pública.

---

# 19. CONTENIDO, LENGUAJE Y TRANSPARENCIA

## 19.1. Voz institucional

Todo el contenido debe estar en español claro de Panamá, con acentos, ñ, signos de apertura y términos textiles coherentes.

No uses lenguaje interno como:

- «lo que compartiste»;
- «tu insignia»;
- «entregada por el usuario»;
- «según la imagen que me pasaste»;
- «como pediste»;
- «placeholder» dentro de la interfaz pública.

Los comentarios de desarrollo sí pueden utilizar nombres técnicos en inglés si el código o la librería lo requieren. La interfaz pública debe usar español claro, manteniendo términos textiles relevantes como French Terry, Chenille, Tackle Twill, Single Jersey, Melton y Rib cuando sean necesarios.

## 19.2. Textos prohibidos o que deben corregirse

Busca y corrige todas las apariciones de:

- `Apelliido`;
- `Apellida` como relleno incorrecto;
- `piqué de algodón` para la versión de polo sublimado;
- `jaguar tonal` si se refiere al jaguar grande sublimado;
- «muestra aprobada» cuando solo existe una referencia visual;
- textos que afirman que una prenda está fabricada;
- mensajes internos sobre archivos compartidos por el usuario.

La búsqueda debe realizarse en TS/TSX, JSX, HTML, JSON, CSS, README y datos.

## 19.3. Avisos de IA y referencias

Toda representación conceptual de una prenda debe llevar un aviso cercano:

**«Visualización conceptual generada con IA. No es una prenda fabricada ni una muestra aprobada.»**

Las imágenes de tejidos deben distinguir entre:

- referencia visual aportada;
- muestra enviada por el fabricante;
- muestra física recibida;
- muestra aprobada por el instituto.

No eleves una imagen de una categoría a otra sin evidencia.

## 19.4. Página o bloque de transparencia

Incluye un registro que muestre:

- decisión;
- estado;
- responsable de confirmar;
- evidencia requerida;
- última actualización.

No inventes fechas límites. Si la fecha aún no está definida, muestra «Sin fecha asignada».

---

# 20. GITHUB PAGES Y RESTRICCIONES DE PUBLICACIÓN

El sitio debe seguir siendo un catálogo editorial y educativo sin transacciones comerciales integradas.

La documentación oficial de GitHub indica que Pages no está destinado ni permitido como hosting gratuito para un negocio en línea, ecommerce u otro sitio cuyo objetivo principal sea facilitar transacciones comerciales o prestar un SaaS. También publica límites de tamaño del sitio y límites de uso, como un máximo de 1 GB para el sitio publicado y un límite flexible de ancho de banda de 100 GB mensuales.

Fuente: [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

Reglas de implementación:

- No incorporar checkout ni pagos.
- No guardar documentos o información sensible.
- No convertir el catálogo en una tienda.
- No enviar formularios personales a un endpoint desconocido.
- Si en el futuro se requiere un formulario aprobado, utilizar un proveedor externo autorizado y revisar privacidad, protección de menores y permisos institucionales antes de enlazarlo.
- Mantener el sitio estático y compatible con GitHub Pages.

---

# 21. ACCESIBILIDAD

Implementa y verifica:

- `lang="es"` en el documento;
- enlace «Saltar al contenido»;
- orden de tabulación lógico;
- foco visible con contraste suficiente;
- botones reales para acciones;
- etiquetas asociadas a controles;
- `aria-label` para icon buttons;
- estado seleccionado anunciado mediante `aria-pressed`, `aria-selected` o el patrón correcto del componente;
- carrusel navegable por teclado;
- pausa o control cuando exista movimiento automático;
- respeto de `prefers-reduced-motion`;
- contraste WCAG AA como objetivo para textos y controles;
- tablas con encabezados reales;
- badges con texto, no solo color;
- `alt` útil en cada imagen informativa;
- no usar texto dentro de una imagen como única fuente de información.

No ocultes controles esenciales hasta que se active un hover; en pantallas táctiles debe existir una forma clara de acceder a todas las acciones.

---

# 22. PRUEBAS AUTOMATIZADAS

Usa las herramientas ya instaladas. Amplía los tests actuales.

## 22.1. Tests de datos

Comprobar que:

- existen exactamente tres productos principales;
- los nombres son Varsity, Hoodie y Polo;
- el Polo no contiene la descripción «piqué de algodón» para la versión sublimada;
- el Polo define poliéster 100 % como objetivo de sublimación y mantiene el estado de muestra;
- los materiales tienen estados válidos;
- las nueve referencias de Material Lab existen y tienen los recursos correctos;
- no se asigna la imagen de chenille con letra S como arte final de la I;
- la galería calcula sus contadores desde los datos;
- los nueve bachilleratos usan nombres provisionales y no especialidades inventadas;
- existen diez conceptos personales distintos.

## 22.2. Tests de componentes

Comprobar que:

- seleccionar un material actualiza imagen, nombre y datos;
- cambiar de prenda actualiza la ficha completa;
- cambiar frontal/espalda/detalle de manga en Varsity conserva las selecciones y actualiza la vista con transición breve;
- las bases fotográficas limpias solo aceptan capas 2D cuando FRONT, BACK y SLEEVE DETAILS existen y corresponden al mismo modelo;
- las fotografías conceptuales actuales con adornos incorporados nunca reciben parches superpuestos;
- seleccionar un parche actualiza la zona asignada;
- reset devuelve al estado inicial;
- los badges incluyen texto accesible;
- el aviso de visualización IA aparece junto a los renders.

## 22.3. Tests e2e

Usa Playwright para verificar:

1. carga de `/I.P.T.CH/`;
2. navegación hasta Material Lab;
3. selección de los nueve materiales;
4. apertura de la ficha de cada producto;
5. cambio de vista frontal/trasera;
6. selección de parche personal y académico;
7. navegación a `/I.P.T.CH/galerias.html`;
8. ausencia de imágenes rotas;
9. layout en móvil y escritorio;
10. movimiento reducido;
11. reload sin errores de consola;
12. compilación y preview local compatibles con Pages.

## 22.4. Comandos de verificación

Respeta los scripts actuales del README. La referencia vigente indica:

```bash
npm install
npm run dev
npm run build
npm run preview
npm test
npm run test:e2e
```

No cambies estos comandos sin verificar `package.json`.

---

# 23. REVISIÓN VISUAL OBLIGATORIA

Antes de dar por terminado el trabajo, revisa el resultado renderizado. No basta con inspeccionar JSX y decir que se ve bien.

## 23.1. Tamaños mínimos de revisión

- Escritorio amplio: 1440 × 900.
- Escritorio estándar: 1366 × 768.
- Tablet: 768 × 1024.
- Móvil: 390 × 844.
- Móvil estrecho: 360 × 800.

Si Playwright ya está configurado, crea capturas de las rutas y estados principales. No uses capturas falsas ni imágenes generadas para sustituir la evidencia del navegador.

## 23.2. Revisión del Hero

- El año y el nombre del instituto se leen sin esfuerzo.
- El producto no queda cortado.
- Las animaciones no bloquean la primera interacción.
- El aviso IA no tapa la prenda.
- En móvil el Hero no se convierte en una columna interminable.

## 23.3. Revisión de productos

- Se identifican inmediatamente las tres prendas.
- No se cortan las siluetas.
- Las imágenes de detalle corresponden al detalle nombrado.
- El usuario puede distinguir una ilustración IA de una muestra.

## 23.4. Revisión de Material Lab

- Las nueve muestras se distinguen.
- Los nombres no están en tipografía microscópica.
- El material seleccionado tiene mayor jerarquía.
- La textura se ve de verdad, no como un bloque de color.
- El estado del material está visible.

## 23.5. Revisión de configurador

- La vista técnica no deforma la chaqueta.
- La letra frontal se lee como I.
- Las posiciones de insignias y parches son coherentes.
- No se superponen capas sobre fotografía de referencia.
- Los conceptos provisionales se distinguen de los diseños oficiales.

## 23.6. Revisión de responsive

- Cero scroll horizontal involuntario.
- Carruseles utilizables con tacto.
- Menús y diálogos no salen fuera del viewport.
- Texto y controles tienen tamaño suficiente.
- El sticky header no tapa los anclajes.

---

# 24. PLAN DE EJECUCIÓN POR FASES

No realices todos los cambios al mismo tiempo sin checkpoints. Ejecuta las fases en orden y comprueba la compilación después de cada una.

## Fase 1 — Inventario y seguridad

1. Revisar `git status`, rama, commit y workflows.
2. Inspeccionar `package.json`, Vite, TSConfig y README.
3. Localizar componentes actuales de Hero, colección, Material Lab, configurador, parches, identidad y proceso.
4. Identificar el estado real de las nueve imágenes de Material Lab.
5. Localizar las referencias externas y las imágenes duplicadas.
6. Crear una tabla de «ya funciona / hay que corregir / falta implementar».
7. No eliminar nada todavía.

**Salida de la fase:** inventario del repositorio y mapa de componentes.

## Fase 2 — Datos y coherencia de producto

1. Centralizar los tres productos.
2. Actualizar las especificaciones de Varsity, Hoodie y Polo.
3. Corregir el texto de poliéster sublimado para el Polo.
4. Centralizar los estados.
5. Centralizar materiales y sus nueve imágenes.
6. Centralizar ubicaciones y opciones de parches.
7. Crear los registros de fuentes del proveedor.
8. Asegurar que las páginas leen de una fuente compartida.

**Salida de la fase:** modelo de datos tipado y coherente.

## Fase 3 — Material Lab

1. Corregir nombres y estados.
2. Rediseñar composición de escritorio.
3. Rediseñar carrusel de móvil.
4. Mejorar tipografía y escala.
5. Añadir crossfade de selección.
6. Añadir zoom controlado.
7. Probar las nueve referencias y estados.

**Salida de la fase:** Material Lab terminado y legible.

## Fase 4 — Varsity y sistema de parches

1. Revisar el SVG técnico actual.
2. Corregir la letra gótica I.
3. Configurar las tres ubicaciones provisionales.
4. Crear los diez motivos personales diferenciados.
5. Mantener nueve opciones académicas provisionales.
6. Sincronizar selección con Zustand.
7. Separar la referencia fotográfica de la vista técnica.
8. Retirar o etiquetar arte antiguo incorrecto.

**Salida de la fase:** configurador entendible, coherente y honesto.

## Fase 5 — Identidad, producto y proceso

1. Revisar el Hero.
2. Mejorar tarjetas de las tres prendas.
3. Corregir fichas y galerías front/back/detail.
4. Corregir la sección de identidad.
5. Mejorar el relato visual del proceso.
6. Añadir sección factual del fabricante.
7. Incorporar transparencia de estados y pendientes.

**Salida de la fase:** experiencia editorial coherente de principio a fin.

## Fase 6 — Rendimiento y recursos

1. Corregir extensiones rotas.
2. Generar formatos optimizados cuando convenga.
3. Corregir `width`, `height`, `loading`, `fetchPriority` y `alt`.
4. Retirar hotlinks externos.
5. Eliminar duplicados comprobados, con registro.
6. Medir carpeta de assets, build y transferencia inicial.

**Salida de la fase:** informe de rendimiento antes/después.

## Fase 7 — Calidad y despliegue

1. Ejecutar tests unitarios.
2. Ejecutar tests de componentes.
3. Ejecutar Playwright.
4. Probar tamaños responsive.
5. Revisar movimiento reducido y teclado.
6. Ejecutar `npm run build`.
7. Revisar GitHub Actions.
8. Confirmar que el sitio publicado corresponde al build validado.

**Salida de la fase:** despliegue satisfactorio y documentación final.

---

# 25. ENTREGABLES OBLIGATORIOS

Al terminar, entrega estos documentos dentro del repositorio:

## 25.1. `CAMBIOS.md`

Debe contener:

- qué cambió;
- archivo y componente;
- motivo del cambio;
- cómo se implementó;
- librerías reutilizadas;
- pruebas ejecutadas;
- resultado.

No escribas «mejoras generales» sin especificar qué cambió.

## 25.2. `INCOHERENCIAS-RESUELTAS.md`

Incluye los problemas de la auditoría y el lugar del código donde se corrigieron:

1. descripción del Polo y compatibilidad de sublimación;
2. muestra equivocada presentada como piqué;
3. ambigüedad sobre mangas Varsity;
4. inconsistencias de texto en técnicas de Hoodie;
5. insignia no oficial;
6. letra gótica que se lee como E;
7. textos incorrectos de relleno;
8. parches extra no aprobados;
9. galería con total/categorías/numeración incoherentes;
10. fotos de terceros usadas como propias;
11. lenguaje interno expuesto al público;
12. nombre y lema institucional sin jerarquía;
13. nombre alternativo de Polo/Suéter;
14. tono digital confundido con color aprobado de tela;
15. configurador con capas provisionales que parecían finales.

Para cada registro incluye: evidencia, decisión, archivo afectado y estado final.

## 25.3. `PENDIENTES.md`

Incluye únicamente asuntos que necesitan confirmación externa:

- lista oficial de bachilleratos;
- aprobación final de parches personales;
- sigla oficial y jerarquía de lemas;
- arte vectorial definitivo de la letra I;
- ubicación final de insignia y parches;
- tono de verde y dorado por lab dip;
- composición y gramaje definitivos de tejidos;
- aclaración de gramaje/unidad del Melton;
- muestra física de Varsity, Hoodie y Polo;
- tamaño y técnica final de bordados y aplicaciones;
- ficha graduada de tallas;
- certificados con número y vigencia;
- verificación de razón social y planta;
- capacidad por escrito para Hoodie y Polo;
- referencias comerciales verificables;
- condiciones de pago y envío acordadas;
- cualquier otro dato que el repositorio marque como pendiente.

No inventes responsables ni fechas límite. Puedes indicar «Instituto», «Selmond» o «equipo de promoción» cuando ese responsable se desprenda claramente del pendiente.

## 25.4. `README.md`

Actualiza instrucciones, arquitectura real, scripts, estructura de secciones y límites de las visualizaciones. El README no debe afirmar que las ilustraciones conceptuales son muestras físicas ni que existe un visor 3D.

## 25.5. Informe de imágenes y rendimiento

Debe incluir:

- assets totales antes/después;
- tamaño del directorio de build;
- tamaño individual de los recursos principales;
- transferencia estimada/medida de primera carga;
- lista de recursos convertidos;
- lista de duplicados retirados;
- lista de archivos movidos a archivo;
- lista de hotlinks retirados;
- prueba de que las rutas locales siguen funcionando.

## 25.6. Evidencia visual

Genera capturas reales del navegador para Hero, colección, Material Lab, configurador, identidad, proceso y versión móvil. Si una captura no pudo producirse, dilo claramente.

---

# 26. CRITERIOS DE ACEPTACIÓN FINAL

El trabajo no está terminado hasta que se cumpla todo lo siguiente:

| Criterio | Aprobado cuando… |
|---|---|
| Arquitectura | Sigue utilizando React 19 + TypeScript + Vite |
| Build | `npm run build` finaliza sin errores |
| GitHub Pages | El workflow actual despliega correctamente |
| Rutas | `index.html` y `galerias.html` siguen abriendo en sus URLs actuales |
| Productos | Varsity, Hoodie y Polo coinciden con la especificación maestra |
| Polo | No se presenta como piqué de algodón sublimado |
| Imágenes IA | Todas las visualizaciones conceptuales llevan aviso visible |
| Material Lab | Las nueve referencias existen, son legibles y tienen estado correcto |
| Configurador | Vista fotográfica, configurador fotográfico 2D (cuando existan las tres bases limpias) y vista técnica SVG están claramente diferenciados; no hay capas sobre fotos con arte antiguo |
| Letra Varsity | Se entiende como una I gótica |
| Parches | Diez motivos personales diferenciados y nueve opciones académicas provisionales |
| Ubicaciones | Insignia izquierda, parche académico derecha y parche personal pecho derecho, como decisión provisional |
| Fabricante | Los datos se presentan como declaraciones de Selmond, no como hechos auditados |
| Certificaciones | No aparecen como verificadas sin documentos |
| Hoodie/Polo Selmond | No se afirma que la fábrica los haya confirmado sin evidencia escrita |
| Galería | Contadores dinámicos y cero imágenes rotas |
| Recursos | No quedan hotlinks de imágenes externas sin justificación |
| Responsive | Sin scroll horizontal involuntario a 360, 390, 768 y 1440 px |
| Accesibilidad | Teclado, foco, etiquetas, contraste y movimiento reducido revisados |
| Pruebas | Vitest, Testing Library y Playwright ejecutados según corresponda |
| Costes y planificación | Si se incluyen, distinguir estimaciones ilustrativas de cotizaciones y valores confirmados; documentar supuestos y unidades |
| Documentación | `CAMBIOS.md`, `INCOHERENCIAS-RESUELTAS.md`, `PENDIENTES.md` y README actualizados |
| Evidencia | Se entregan capturas reales y registro de pruebas |

---

# 27. PROMPT DE EJECUCIÓN PARA EL AGENTE DE PROGRAMACIÓN

El siguiente bloque es un prompt histórico de una iteración anterior. **No lo copies ni lo trates como instrucción vigente**, porque sus exclusiones de presupuesto, límites de librerías y mapa fijo de páginas quedaron supersedidos por la dirección actual del usuario y por el README raíz. Consúltalo solo como registro histórico.

```text
ROL
Eres un ingeniero frontend senior especializado en React, TypeScript, Vite, diseño editorial de moda, animaciones web y accesibilidad.

OBJETIVO
Continúa el repositorio existente de IPTCH Promoción 2027. No crees un proyecto nuevo. El proyecto ya usa React 19, TypeScript, Vite multipágina, Tailwind CSS 4, Motion, GSAP/ScrollTrigger, Zustand, Embla, Radix UI, Lucide React, Vitest, React Testing Library y Playwright. Reutiliza las dependencias y los componentes existentes.

FUENTES DE VERDAD
Lee primero la especificación técnica maestra completa. Sus decisiones de producto prevalecen sobre textos antiguos del código cuando exista contradicción. Revisa también el repositorio y su README. Confirma las rutas, recursos y estado del código antes de cambiar archivos.

NO REGRESIÓN
No reescribas la aplicación como HTML estático. Mantén `index.html` como entrada React, conserva `galerias.html` como entrada histórica, respeta el `base` de Vite, el workflow de Pages y `.nojekyll`. No borres componentes funcionales ni assets sin revisar imports, referencias y hashes.

ALCANCE
Mejora Hero, colección, fichas de producto, Material Lab, configurador Varsity, galerías de parches, identidad, proceso, bloque informativo de Selmond, transparencia, imágenes, responsive, rendimiento, accesibilidad y pruebas.

PRESUPUESTO EXCLUIDO
No crees ni dupliques calculadoras, tablas, secciones ni contenido de presupuesto. Si existe un módulo previo, déjalo intacto. No incorpores precios unitarios, impuestos ni estimaciones de importación en esta tarea.

REGLAS DE PRODUCTO
- Varsity: cuerpo Melton, mangas PU mate tipo gamuza crema sujetas a muestra, rib tricolor, letra gótica I en chenille, Class of 27, laureles, Promoción 2027 en tackle twill, forro de satén y broches metálicos. Insignia institucional en manga izquierda, parche académico en manga derecha y parche personal pequeño en pecho derecho como decisión provisional.
- Hoodie: French Terry 280–300 g/m² como objetivo de muestreo; capucha doble con Single Jersey dorado; IPTCH y 2027 en twill; parche institucional en manga izquierda; bolsillo canguro con ribete dorado; nombre bordado a validar.
- Polo: poliéster 100 % para sublimación, interlock o piqué fino sujeto a muestra; jaguar sublimado; mangas negras con franja dorada; cuello rib verde/dorado; botones dorado antiguo; bordado plano y parche institucional izquierdo.
- Las imágenes de prendas y modelos son visualizaciones conceptuales generadas con IA, no prendas fabricadas.
- Los materiales y gramajes pendientes deben mostrarse como objetivos de desarrollo o por confirmar.

MATERIAL LAB
Conserva las nueve imágenes locales y su asignación semántica. Rediseña el panel para que el material seleccionado sea grande y legible. No utilices la imagen de chenille con una S como letra final I. No confundas Single Jersey con piqué ni French Terry con fleece. Las imágenes son referencias visuales, salvo que el proyecto registre una muestra física validada.

CONFIGURADOR
Separa la referencia fotográfica actual de la vista técnica SVG 2D. No superpongas parches sobre una fotografía con arte antiguo. Para la experiencia fotográfica 2D de Visual Experience 2.1, incorpora solo cuando existan las tres bases limpias FRONT, BACK y SLEEVE DETAILS definidas en 9.2.B; ubica las capas con coordenadas normalizadas y sincronízalas con el store existente. Mientras falten esas bases, conserva la vista de referencia sin capas y el SVG técnico como alternativas. No simules 3D rotando fotografías.

PARCHES
Mantén nueve opciones académicas provisionales llamadas Bachillerato 1–9. Construye diez motivos personales distintos: laurel, estrella, engranaje, libro, átomo, llave inglesa, rueda alada, martillo, compás y antorcha. Identifícalos como conceptos provisionales, no como diseños oficiales.

SELMOND
Presenta únicamente declaraciones de su web oficial con etiqueta Fuente del proveedor. La web declara MOQ desde 100 unidades por estilo/color para Varsity, muestras generalmente de 7–10 días tras aprobar arte y producción Varsity de 25–35 días tras confirmar muestra y depósito. También declara pago completo por adelantado para el primer pedido y mejores condiciones para clientes recurrentes. No generalices esos plazos a Hoodie y Polo. No marques certificados como verificados. No muestres logos como certificados aprobados. Pide evidencia documental, muestras físicas y confirmación escrita de capacidades para Hoodie y Polo.

ARQUITECTURA Y CÓDIGO
Centraliza productos, materiales, técnicas, estados, ubicaciones de parches, fuentes y galería en módulos TypeScript tipados. Reutiliza `assetUrl()` y el store existente. Utiliza Motion para microinteracciones y estados; GSAP/ScrollTrigger para secuencias de scroll; Embla para carruseles; Radix para componentes accesibles; Lucide para iconos. Evita librerías duplicadas y no añadas dependencias sin justificación.

CALIDAD
Optimiza imágenes, corrige extensiones rotas, calcula contadores desde los arrays, retira hotlinks y duplicados solo después de verificar imports. Añade width/height, loading, fetchPriority y alt adecuados. Respeta prefers-reduced-motion y teclado. Ejecuta build, tests y Playwright; revisa 360, 390, 768, 1366 y 1440 px.

ENTREGABLES
Actualiza CAMBIOS.md, INCOHERENCIAS-RESUELTAS.md, PENDIENTES.md, README.md y un informe de rendimiento/activos. Adjunta capturas reales del sitio local o publicado. No declares que algo está terminado si no lo has verificado.

FORMA DE TRABAJO
Trabaja por fases: inventario, datos, Material Lab, configurador/parches, secciones editoriales, fabricante/transparencia, imágenes/rendimiento, pruebas/despliegue. Después de cada fase comprueba que compila. Antes de finalizar, entrega un resumen claro de lo implementado, lo que no pudo completarse y lo que necesita confirmación del instituto o Selmond.
```

---

# 28. FUENTES Y TRAZABILIDAD

## 28.1. Fuentes del proyecto

1. **Auditoría aportada por la promoción:** `Auditoría real · Colección IPTCH Promoción 2027 (fabricante Selmond)`. Contiene análisis de materiales, técnicas, incoherencias, decisiones provisionales y revisión del proveedor. La Parte II prevalece sobre la Parte I y la Parte IV autoriza decisiones provisionales.
2. **Repositorio:** [https://github.com/rc3dl/I.P.T.CH](https://github.com/rc3dl/I.P.T.CH).
3. **README técnico:** [https://github.com/rc3dl/I.P.T.CH/blob/main/README.md](https://github.com/rc3dl/I.P.T.CH/blob/main/README.md).
4. **Sitio publicado:** [https://rc3dl.github.io/I.P.T.CH/](https://rc3dl.github.io/I.P.T.CH/).

## 28.2. Fuentes públicas actuales del fabricante

Consultadas el 6 de diciembre de 2026:

- [Selmond — Home / capacidades / FAQs / condiciones](https://selmond.com/).
- [Selmond — Chaquetas universitarias personalizadas](https://selmond.com/es/custom-varsity-jackets-3/).
- [Selmond — Impresión por sublimación](https://selmond.com/es/sublimation-2/).

**Limitación:** son páginas del propio proveedor. Se utilizan para saber qué declara Selmond, no para verificar independientemente su capacidad, certificaciones, cantidad de personal, clientes, planta o calidad real.

## 28.3. Fuente de publicación

- [GitHub Docs — GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

Se utiliza para mantener el sitio como catálogo estático, sin transacciones ni recopilación de datos sensibles, y para revisar los límites de publicación y uso.

---

# 29. CIERRE Y REGLA DE ENTREGA

La prioridad es **desarrollar la mejor presentación posible del proyecto**, aprovechando la base existente sin tratar su diseño o mapa de secciones como definitivo. El agente puede ampliar, reorganizar y rediseñar la experiencia para explicar mejor la colección propia, integrar la Comunidad como espacio independiente de propuestas de compañeros y añadir información útil —incluidas estimaciones provisionales— con estados transparentes.

El agente debe trabajar sobre el repositorio real, mantener una fuente de verdad coherente para los datos de producto, conservar la trazabilidad de materiales y decisiones y distinguir lo conceptual de lo confirmado.

Una prenda representada en pantalla no es una prenda fabricada. Un material de referencia no es una muestra aprobada. Un dato publicado por Selmond no es una auditoría independiente. Una decisión provisional no es una autorización institucional definitiva.

La versión final debe ser atractiva, fluida, fácil de usar y técnicamente verificable, sin sacrificar la precisión de la información.
# 30. NUEVA ARQUITECTURA DE PÁGINAS: DIVIDIR EL CONTENIDO Y ALIGERAR EL INICIO

## 30.1. Decisión obligatoria de experiencia

La página de inicio debe presentar con claridad el proyecto del usuario y su colección, y conducir a una exploración profunda de sus prendas, decisiones y procesos. Puede ser una portada editorial, una experiencia narrativa más desarrollada o una combinación de ambas; Claude debe decidir la mejor estructura. Evita una página interminable, pero no conviertas la brevedad de Inicio en una regla que impida explicar lo importante. La jerarquía debe priorizar la colección propia; Comunidad es un espacio separado para explorar propuestas de otros compañeros.

El objetivo es doble:

1. Que el visitante entienda rápidamente qué es la colección y encuentre la sección que busca sin perderse desplazándose por una página excesivamente larga.
2. Que cada sección tenga espacio visual propio y pueda cargar únicamente los componentes, fotografías y datos que necesita.

No se trata de eliminar contenido ni de esconder información importante: se trata de distribuirlo en páginas separadas, con navegación clara y rutas directas.

## 30.2. Mapa de páginas recomendado

La siguiente tabla es un mapa de posibilidades basado en la estructura de una iteración anterior, no un sitemap obligatorio ni un límite. Úsala para evaluar el contenido necesario. Puedes añadir otras secciones relevantes, cambiar nombres, fusionar rutas, dividir páginas o proponer una arquitectura superior. Antes de crear rutas, inspecciona las actuales y evita duplicaciones. La página de Comunidad debe añadirse o conservarse como destino independiente para explorar propuestas de compañeros; no es una subsección de la colección propia.

| Ruta propuesta | Nombre visible | Propósito | Contenido principal |
|---|---|---|---|
| `/` | Inicio | Presentación breve | Hero, identidad Promoción 2027, tres tarjetas visuales de prendas, accesos a las secciones y CTA |
| `/coleccion` | Colección | Explorar los tres productos | Polo, Varsity y Hoodie, comparación visual y enlaces a detalle |
| `/coleccion/polo` | Polo | Página independiente del Polo | Fotos front/back/detalles, descripción corta, materiales, especificaciones y galería |
| `/coleccion/varsity` | Varsity | Página independiente de la Varsity | Fotos, detalles, insignias, mangas, espalda, parches y acceso al configurador |
| `/coleccion/hoodie` | Hoodie | Página independiente del Hoodie | Fotos front/back/detalles, construcción, capucha, forro, cordones y manga |
| `/materiales` | Materiales | Explorar textiles | Material Lab con nueve referencias, muestras, macrofotografía, composición objetivo y advertencias de validación |
| `/galeria` | Galería | Ver dirección visual y arte conceptual | Moodboards, bocetos, renders, composiciones, referencias de textiles y propuestas visuales claramente etiquetadas |
| `/parches` | Parches | Explorar insignias por bachiller | Parches académicos, nombres oficiales de bachilleres confirmados, estilos y reglas de ubicación |
| `/configurador/varsity` | Personalizar Varsity | Selección de opciones | Vista frontal/trasera/detalles, selección de parche académico y personal, nombre y vista previa |
| `/proceso` | Proceso | Explicar el desarrollo de la colección | Etapas visuales desde concepto hasta producción, sin repetir detalles de materiales |
| `/identidad` | Identidad | Explicar símbolos de Promoción 2027 | Escudo, monograma, tipografía, colores, laureles y significado de los elementos |

Las rutas pueden ajustarse a la estructura actual del proyecto, pero deben conservar la separación funcional. No crear diez páginas vacías o repetitivas: cada página debe tener un propósito claro y contenido real.

## 30.3. Navegación global

Crear o adaptar un `SiteHeader` compartido con enlaces a Inicio, Colección, Materiales, Galería, Parches y Proceso. Los enlaces secundarios como Identidad pueden ir dentro de un menú desplegable o del footer si el encabezado se satura.

Requisitos:

- El logo/nombre IPTCH debe volver a `/`.
- El elemento activo debe distinguirse visualmente y también mediante `aria-current="page"`.
- El menú móvil debe abrir/cerrar correctamente, cerrar al navegar y permitir uso por teclado.
- El encabezado no debe ocupar demasiado alto en desktop ni móvil.
- Añadir breadcrumbs en páginas de detalle: Inicio → Colección → Varsity, por ejemplo.
- Cada página debe tener un título H1 único y descriptivo.
- Los CTA deben llevar a la ruta exacta, no a anclas ambiguas dentro de una página gigante.
- El footer compartido debe incluir navegación secundaria, créditos y enlaces relevantes.

No añadir una barra de navegación con demasiadas opciones. En móvil, usar menú compacto o navegación desplegable; no comprimir todos los enlaces en una sola fila.

## 30.4. Implementación de rutas en React

Primero inspeccionar `package.json`, el punto de entrada, la estructura `src/`, el router existente y los aliases de TypeScript. Mantén la solución actual si es adecuada; si una librería o arquitectura de routing diferente ofrece una ventaja sustancial, puedes adoptarla tras evaluar compatibilidad, impacto y rutas del despliegue.

Si no hay router, usar React Router (preferiblemente la versión compatible con React 19 que el proyecto pueda instalar sin conflictos). Ejemplo orientativo con `react-router-dom`; adaptar imports y APIs a la versión realmente instalada:

```tsx
import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SiteLayout from '@/layouts/SiteLayout';
import PageLoader from '@/components/ui/PageLoader';

const HomePage = lazy(() => import('@/pages/HomePage'));
const CollectionPage = lazy(() => import('@/pages/CollectionPage'));
const PoloPage = lazy(() => import('@/pages/products/PoloPage'));
const VarsityPage = lazy(() => import('@/pages/products/VarsityPage'));
const HoodiePage = lazy(() => import('@/pages/products/HoodiePage'));
const MaterialsPage = lazy(() => import('@/pages/MaterialsPage'));
const GalleryPage = lazy(() => import('@/pages/GalleryPage'));
const PatchesPage = lazy(() => import('@/pages/PatchesPage'));
const VarsityConfiguratorPage = lazy(
  () => import('@/pages/configurator/VarsityConfiguratorPage'),
);
const ProcessPage = lazy(() => import('@/pages/ProcessPage'));
const IdentityPage = lazy(() => import('@/pages/IdentityPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

export function AppRouter() {
  return (
    <BrowserRouter>
      <SiteLayout>
        <Suspense fallback={<PageLoader label="Cargando sección…" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/coleccion" element={<CollectionPage />} />
            <Route path="/coleccion/polo" element={<PoloPage />} />
            <Route path="/coleccion/varsity" element={<VarsityPage />} />
            <Route path="/coleccion/hoodie" element={<HoodiePage />} />
            <Route path="/materiales" element={<MaterialsPage />} />
            <Route path="/galeria" element={<GalleryPage />} />
            <Route path="/parches" element={<PatchesPage />} />
            <Route
              path="/configurador/varsity"
              element={<VarsityConfiguratorPage />}
            />
            <Route path="/proceso" element={<ProcessPage />} />
            <Route path="/identidad" element={<IdentityPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </SiteLayout>
    </BrowserRouter>
  );
}
```

Este fragmento es una guía, no una orden para reemplazar sin revisar el router existente. Si el proyecto usa ya `createBrowserRouter`, layouts anidados o rutas tipadas, mantener esa arquitectura y aplicar la carga diferida equivalente.

## 30.5. Estructura de carpetas sugerida

Ajustar al árbol real del repositorio. Evitar mover masivamente componentes estables si no hace falta.

```text
src/
  app/
    App.tsx
    router.tsx
  layouts/
    SiteLayout.tsx
  pages/
    HomePage.tsx
    CollectionPage.tsx
    MaterialsPage.tsx
    GalleryPage.tsx
    PatchesPage.tsx
    ProcessPage.tsx
    IdentityPage.tsx
    NotFoundPage.tsx
    products/
      PoloPage.tsx
      VarsityPage.tsx
      HoodiePage.tsx
    configurator/
      VarsityConfiguratorPage.tsx
  components/
    navigation/
      SiteHeader.tsx
      MobileNavigation.tsx
      SiteFooter.tsx
      Breadcrumbs.tsx
    home/
    collection/
    products/
    gallery/
    materials/
    patches/
    process/
    configurator/
  data/
    products.ts
    materials.ts
    academicPrograms.ts
    patches.ts
```

No crear componentes duplicados con nombres diferentes para hacer lo mismo. Compartir los elementos de UI que realmente se repiten y mantener las composiciones de página separadas.

## 30.6. Rendimiento y carga por página

- Usar `React.lazy` y `Suspense` para que Material Lab, Galería, Parches, Configurador y páginas de producto no se descarguen todas al entrar a Inicio.
- Dividir el código por rutas; comprobar el resultado real del build con el analizador disponible o `vite --debug`/visualizador de bundle si ya está instalado.
- Cargar imágenes de secciones no visibles de forma diferida (`loading="lazy"` o el mecanismo del componente de imagen actual).
- Para la imagen LCP del Hero, no aplicar lazy loading si es la imagen principal visible al abrir; optimizarla y usar prioridad alta cuando corresponda.
- Evitar importar GSAP, Embla o galerías pesadas en el layout global si solo se usan en una página. Importar esas dependencias en el módulo de la sección que las necesita.
- Registrar y limpiar contextos/animaciones GSAP en `useEffect` o `useGSAP`, respetando el patrón actual del proyecto.
- Evitar que un `Zustand` store global contenga estados locales de cada página. Mantener en global únicamente selecciones que deban persistir al navegar, por ejemplo el parche seleccionado si el flujo del configurador lo requiere.
- No duplicar la carga de fuentes ni de iconos.
- No cargar todas las imágenes de la Galería al abrir Inicio.
- Medir el bundle antes y después; reportar chunks iniciales, chunks diferidos y recursos más pesados. No declarar una mejora sin medición.

## 30.7. La página de Inicio: qué debe quedarse y qué debe salir

**Debe quedarse:**

1. Hero con identidad de Promoción 2027.
2. Presentación breve de la colección.
3. Tres tarjetas visuales de Polo, Varsity y Hoodie.
4. Un teaser pequeño de Materiales y otro de Galería.
5. Accesos claros a Parches y Configurador.
6. Footer y navegación.

**Debe moverse a páginas propias:**

- El detalle técnico extenso de cada prenda.
- El catálogo completo de textiles.
- Las nueve referencias de Material Lab y sus fichas.
- La Galería completa y todos sus filtros.
- Las galerías completas de parches.
- Las herramientas y controles del configurador.
- Las explicaciones largas del proceso.
- La descripción detallada de cada símbolo de identidad.

La página principal debe ser visual y rápida. No convertirla en un catálogo técnico interminable.

## 30.8. Transiciones entre páginas

Mantener transiciones elegantes y cortas. La navegación no debe sentirse como una presentación que obliga a esperar. Se puede usar Motion para un fade/slide muy ligero del contenido de página, pero:

- Respetar `prefers-reduced-motion`.
- No animar simultáneamente todos los elementos al navegar.
- No bloquear clics mientras se reproduce una transición.
- No animar el layout global en cada render si solo cambió un estado interno.
- No montar dos páginas completas durante demasiado tiempo.
- Las transiciones deben preservar la sensación editorial premium, no sacrificar rapidez.

---

# 31. PÁGINA GALERÍA: EXPLICAR DESDE EL PRINCIPIO QUE ES ARTE CONCEPTUAL

## 31.1. Objetivo y mensaje obligatorio

Al entrar a `/galeria`, antes de mostrar las imágenes o como encabezado inmediatamente visible, explicar de forma clara que el contenido es **arte conceptual y material de exploración visual**. No presentar los renders, bocetos, mockups, composiciones digitales, propuestas de parches ni referencias textiles como productos finales ya fabricados o aprobados.

La página debe comunicar que estas imágenes sirven para visualizar la dirección creativa de la Promoción 2027 y explorar posibles acabados, combinaciones y detalles antes de confirmar la producción.

## 31.2. Texto introductorio recomendado

Usar este texto como base, con una jerarquía visual editorial y sin convertirlo en un párrafo enorme:

> **Arte conceptual — Promoción 2027**
>
> Esta galería reúne ideas, bocetos, renders y referencias visuales creadas para explorar la identidad de nuestra colección. Son propuestas conceptuales para visualizar estilos, materiales, colores y posibles detalles. No todas las imágenes representan prendas terminadas ni diseños aprobados para producción; los acabados finales pueden cambiar después de revisar muestras y confirmar cada elemento.

Versión breve para un rótulo o etiqueta:

> **ARTE CONCEPTUAL · REFERENCIA VISUAL · NO ES UNA MUESTRA FINAL DE PRODUCCIÓN**

No esconder esta aclaración en el footer, tooltip o un modal. Debe ser visible al abrir la Galería.

## 31.3. Jerarquía de la página

1. Encabezado grande: `THE CONCEPT GALLERY` o `GALERÍA CONCEPTUAL`.
2. Etiqueta visible: `CONCEPT ART / EXPLORACIÓN VISUAL`.
3. Texto introductorio breve de la sección 31.2.
4. Filtros sencillos: `Todo`, `Polo`, `Varsity`, `Hoodie`, `Parches`, `Texturas`, `Identidad`.
5. Grid editorial de imágenes con formatos variados y composición asimétrica.
6. Visor de imagen o lightbox accesible, con cerrar, anterior y siguiente.
7. Pie de cada imagen con nombre, categoría y estado de referencia.

No convertir los filtros en un panel complicado. Deben ser botones simples, legibles y funcionales.

## 31.4. Clasificación y etiquetas de veracidad

Cada recurso visual debe tener una categoría y un estado. Definir tipos en datos, no inferirlos por el nombre del archivo:

```ts
export type GalleryAssetType =
  | 'concept-art'
  | 'digital-mockup'
  | 'sketch'
  | 'textile-reference'
  | 'embroidery-reference'
  | 'production-photo';

export type GalleryApprovalStatus =
  | 'concept-only'
  | 'reference-only'
  | 'pending-review'
  | 'approved';

export interface GalleryAsset {
  id: string;
  title: string;
  category: 'polo' | 'varsity' | 'hoodie' | 'patches' | 'textiles' | 'identity';
  type: GalleryAssetType;
  status: GalleryApprovalStatus;
  src: string;
  alt: string;
  description?: string;
}
```

Reglas:

- Las imágenes conceptuales existentes deben etiquetarse `concept-only`.
- Las nueve fotos textiles del Material Lab son referencias visuales; no son pruebas de muestras físicas aprobadas.
- La imagen de Chenille con una letra distinta a la I de IPTCH debe describirse como referencia de técnica/textura, no como arte final del monograma.
- La imagen de rib con franjas debe considerarse referencia, no confirmación de la combinación final.
- Solo marcar `approved` cuando exista aprobación documentada por el responsable del proyecto.
- `production-photo` se reserva a fotografías reales de prendas/muestras producidas. No etiquetar renders como fotografía de producción.
- No inventar fotos de prendas reales ni presentar renders como si fueran imágenes del fabricante.

## 31.5. Diseño visual

La Galería debe sentirse como un editorial de moda universitaria: imágenes grandes, fondos limpios, espacios amplios, tipografía expresiva, alternancia de imágenes verticales y horizontales, y captions pequeños pero legibles. Evitar un grid uniforme de tarjetas pequeñas como un dashboard.

Las imágenes deben mantener proporciones correctas. Usar `object-fit: contain` para renders de prendas completas y `cover` solo para fotografías editoriales donde el recorte sea intencional. No cortar escudos, parches, mangas, bordados ni detalles de confección.

## 31.6. Accesibilidad y comportamiento

- Alt text descriptivo real, no `image 1`.
- Lightbox usable con teclado, Escape para cerrar y foco controlado.
- Botones de filtros con estado activo accesible.
- No depender solo del color para indicar `conceptual`.
- No descargar la galería entera al cargar Inicio.

---

# 32. INVESTIGACIÓN DE BACHILLERATOS DEL IPTCH Y SISTEMA DE PARCHES ACADÉMICOS

## 32.1. Qué se pudo verificar con fuentes públicas

La investigación encontró fuentes de distinta fecha y autoridad. Es importante separar la información reciente de las listas históricas:

### Evidencia pública reciente

Una nota de la Asamblea Nacional del 4 de febrero de 2025, sobre una inspección al IPTCH, identifica al director del plantel como Donis Pérez y reporta una matrícula aproximada de 3,000 estudiantes. La nota menciona expresamente que en el colegio se imparten bachilleratos como **Electrónica, Tecnología Mecánica, Refrigeración, Marítima e Informática, entre otros**. La expresión «entre otros» indica que no es una lista completa.

Fuente: Asamblea Nacional, “Inspeccionan escuelas insignia en La Chorrera”, 4 de febrero de 2025:
https://www.asamblea.gob.pa/Noticias/Noticias/INSPECCIONAN-ESCUELAS-INSIGNIA-EN-LA-CHORRERA-

### Oferta académica histórica publicada por el propio IPTCH

Una página titulada “Oferta Académica”, publicada el 20 de noviembre de 2017 en el blog `panamiptch.blogspot.com`, enumera estos bachilleratos:

- Bachiller Industrial en Electricidad.
- Bachiller Industrial en Electrónica.
- Bachiller Industrial en Construcción.
- Bachiller Industrial en Tecnología Mecánica.
- Bachiller Industrial en Autotrónica.
- Bachiller Industrial en Refrigeración.
- Bachiller Marítimo.

Y, como modalidades de perito/carrera intermedia, enumera:

- Perito en Fontanería.
- Perito en Soldadura.
- Perito en Ebanistería.
- Perito en Chapistería.

Fuente histórica (2017):
https://panamiptch.blogspot.com/2017/11/oferta-academica.html

Una segunda página antigua del blog institucional/estudiantil enumera también las especialidades y muestra que la oferta ha cambiado a través del tiempo:
https://iptchsoy-yo.blogspot.com/2011/08/personal-administrativo.html

### Cambios legales y denominación del plantel

El Decreto Ejecutivo No. 39 de 7 de agosto de 2023 documenta la implementación del Bachillerato en Tecnología e Informática en el IPTCH y el cambio temporal de denominación a Centro Educativo La Chorrera:
https://www.gacetaoficial.gob.pa/storage/gacetas/2023/08/29841_A/99905.pdf

El Decreto Ejecutivo No. 72 de 14 de diciembre de 2023 modificó esa denominación y la cambió nuevamente a Instituto Profesional y Técnico de La Chorrera:
https://www.gacetaoficial.gob.pa/storage/gacetas/2023/12/29930_A/GacetaNo_29930a_20231214.pdf

## 32.2. Lista de bachilleratos para la primera implementación de parches

Con base en la evidencia pública revisada, la interfaz debe poder representar como **programas mencionados en la fuente reciente de 2025**:

1. Bachiller en Electrónica.
2. Bachiller en Tecnología Mecánica.
3. Bachiller en Refrigeración.
4. Bachiller Marítimo.
5. Bachiller en Informática / Tecnología e Informática.

La denominación exacta que se muestre en la web debe validarse con el plantel. La fuente de 2025 utiliza “Informática”; el decreto de 2023 usa “Bachillerato en Tecnología e Informática”. No resolver esa diferencia inventando una equivalencia: conservar ambos nombres en los metadatos y marcar la denominación visible como pendiente de confirmación hasta obtener la nomenclatura actual del colegio.

La oferta histórica de 2017 añade Electricidad, Construcción y Autotrónica. No hay evidencia reciente suficiente en las fuentes consultadas para asegurar que esas tres opciones sigan activas en el año lectivo 2026/2027. Por ello:

- Preparar sus registros como `historical-unconfirmed` o mantenerlos fuera del catálogo público inicial.
- No presentarlos como bachilleratos vigentes confirmados.
- No crear un parche final para ellos hasta confirmar su continuidad con una fuente oficial actual del plantel.

Los Peritos de Fontanería, Soldadura, Ebanistería y Chapistería son modalidades históricas separadas. No etiquetarlos automáticamente como bachilleratos ni mezclarlos en la lista de bachilleres. Si el colegio confirma que deben tener parches, crear una categoría separada `peritos`.

## 32.3. Qué significa “poner el nombre en donde debe ir su parche”

La página `/parches` debe organizar los diseños por bachillerato y mostrar el nombre completo del bachiller junto al parche correspondiente. El visitante debe poder reconocer de inmediato qué parche identifica cada especialidad.

En la galería y en el configurador de Varsity:

- Cada parche académico debe estar asociado a un `programId` estable.
- El nombre oficial del bachiller debe aparecer debajo o al lado del parche, no solo en una tooltip.
- El parche debe aparecer en la sección `ACADEMIC` / `BACHILLERATO`, nunca mezclado con parches personales.
- La selección de un bachiller debe actualizar la vista previa en la ubicación académica prevista de la prenda.
- El texto debe ser legible en móvil y desktop.
- Si un bachiller no tiene arte final aprobado, mostrar una tarjeta de diseño conceptual con la etiqueta `DISEÑO DEL PARCHE PENDIENTE`, conservando el nombre correcto del bachiller.
- No usar números genéricos `01`, `02`, `03` como sustituto del nombre.
- No generar emblemas arbitrarios con engranajes, barcos, circuitos o edificios como si fueran insignias oficiales. Se pueden proponer conceptos, pero deben estar identificados como propuestas.

## 32.4. Datos tipados para programas académicos

Centralizar los nombres y el estado de verificación en un archivo `src/data/academicPrograms.ts` (o el directorio equivalente existente). No escribir los nombres manualmente en varios componentes.

```ts
export type AcademicProgramStatus =
  | 'recently-reported'
  | 'historical-unconfirmed'
  | 'officially-confirmed'
  | 'pending-school-confirmation';

export interface AcademicProgram {
  id: string;
  officialName: string;
  shortName: string;
  category: 'bachillerato' | 'perito';
  status: AcademicProgramStatus;
  sourceLabel: string;
  patchAsset?: string;
  patchApproval: 'approved' | 'concept' | 'pending';
  visible: boolean;
}

export const academicPrograms: AcademicProgram[] = [
  {
    id: 'electronica',
    officialName: 'Bachiller en Electrónica',
    shortName: 'Electrónica',
    category: 'bachillerato',
    status: 'recently-reported',
    sourceLabel: 'Asamblea Nacional · 04-02-2025',
    patchApproval: 'pending',
    visible: true,
  },
  {
    id: 'tecnologia-mecanica',
    officialName: 'Bachiller en Tecnología Mecánica',
    shortName: 'Tecnología Mecánica',
    category: 'bachillerato',
    status: 'recently-reported',
    sourceLabel: 'Asamblea Nacional · 04-02-2025',
    patchApproval: 'pending',
    visible: true,
  },
  {
    id: 'refrigeracion',
    officialName: 'Bachiller en Refrigeración',
    shortName: 'Refrigeración',
    category: 'bachillerato',
    status: 'recently-reported',
    sourceLabel: 'Asamblea Nacional · 04-02-2025',
    patchApproval: 'pending',
    visible: true,
  },
  {
    id: 'maritimo',
    officialName: 'Bachiller Marítimo',
    shortName: 'Marítimo',
    category: 'bachillerato',
    status: 'recently-reported',
    sourceLabel: 'Asamblea Nacional · 04-02-2025',
    patchApproval: 'pending',
    visible: true,
  },
  {
    id: 'informatica',
    officialName: 'Bachiller en Informática',
    shortName: 'Informática',
    category: 'bachillerato',
    status: 'pending-school-confirmation',
    sourceLabel: 'Asamblea Nacional 2025 / Decreto Ejecutivo 39 de 2023',
    patchApproval: 'pending',
    visible: true,
  },
];
```

Los valores `recently-reported` no significan que la oferta 2027 esté confirmada administrativamente. Significan que aparece en la fuente pública reciente consultada. Tras recibir confirmación directa del colegio, actualizar el estado a `officially-confirmed` y registrar quién confirmó, cuándo y mediante qué documento o comunicación.

No añadir los programas históricos como visibles sin confirmación. Si se decide conservarlos para documentación interna, `visible: false` y `status: 'historical-unconfirmed'`.

## 32.5. Estructura de datos de los parches

Separar el programa académico de la ilustración del parche. Un bachiller puede existir aunque todavía no tenga un diseño gráfico aprobado.

```ts
export interface AcademicPatch {
  id: string;
  programId: string;
  title: string;
  image?: string;
  thumbnail?: string;
  placement: 'academic-sleeve' | 'academic-chest' | 'academic-back';
  status: 'concept' | 'pending' | 'approved';
  alt: string;
}
```

Reglas para los componentes:

- `PatchesPage` consulta `academicPrograms` y relaciona cada parche por `programId`.
- `PatchGallery` separa claramente `ACADEMIC PATCHES` de `PERSONAL PATCHES`.
- `VarsityConfigurator` solo permite seleccionar parches académicos de la categoría correspondiente.
- El parche seleccionado se posiciona en el lugar académico establecido para la Varsity; no debe reemplazar ni solaparse con el parche personal.
- Si la ubicación exacta todavía no está definida en el arte de la prenda, mantenerla como variable de configuración y dejarla pendiente; no inventar coordenadas definitivas.
- Los parches conceptuales llevan un distintivo textual `CONCEPT` o `PROPUESTA`.
- No mostrar `APPROVED` hasta tener aprobación.

## 32.6. Propuesta de lenguaje visual para cada parche

El agente puede desarrollar bocetos conceptuales que ayuden a visualizar cada área, pero debe respetar la identidad de la colección: verde forestal, crema, oro antiguo, carbón, tipografía universitaria y lenguaje collegiate. Los símbolos pueden inspirarse en el campo técnico de cada bachiller, pero no deben afirmar que son emblemas oficiales del colegio.

Direcciones conceptuales posibles (no diseños oficiales):

| Bachiller | Dirección gráfica conceptual | Precaución |
|---|---|---|
| Electrónica | Circuito, pistas, componente electrónico abstracto | No usar un circuito genérico como escudo institucional aprobado |
| Tecnología Mecánica | Engranaje, herramienta mecánica o esquema técnico | No confundir con Autotrónica |
| Refrigeración | Flujo de aire, copo geométrico o sistema térmico | Evitar símbolos infantiles o clipart |
| Marítimo | Silueta náutica, brújula, ola o elemento de navegación | No afirmar que representa una especialidad concreta de marina sin confirmación |
| Informática / Tecnología e Informática | Patrón de datos, cursor o arquitectura digital | Confirmar nombre oficial antes de fijar texto en el parche |

Todos estos elementos son propuestas creativas. El texto oficial del bachiller es el dato principal y debe permanecer correcto aunque el diseño cambie.

## 32.7. Diseño de la página de Parches

La página debe iniciar con un encabezado como `YOUR FIELD. YOUR PATCH.` y un texto corto que explique que los parches académicos identifican el bachiller. Mostrar los bachilleratos en tarjetas grandes con:

1. Área de visualización del parche (arte aprobado o placeholder conceptual bien identificado).
2. Nombre completo del bachiller.
3. Etiqueta de estado (`Diseño conceptual`, `Pendiente de confirmación` o `Aprobado`).
4. Acción `Ver en Varsity` o `Personalizar Varsity` que abra el configurador con ese `programId` preseleccionado, si el estado permite previsualización.

No crear una lista de tarjetas diminutas ni una cuadrícula de 5 columnas en pantallas estrechas. La prioridad es que el nombre se lea y el parche se entienda.

## 32.8. Confirmación institucional pendiente: no inventar

Las fuentes públicas consultadas no proporcionan una lista oficial completa y actualizada para el año lectivo 2026/2027, ni el arte oficial de los parches de cada bachiller. La fuente reciente de 2025 confirma cinco áreas por nombre, pero dice “entre otros”. La lista del blog de 2017 es histórica.

Por eso, antes de presentar el catálogo como definitivo, el responsable del proyecto debe confirmar con la Dirección/Secretaría del IPTCH:

- Lista completa de bachilleratos que efectivamente se imparten en 2026/2027.
- Nombre oficial exacto que debe imprimirse en cada parche.
- Si los peritos/carreras intermedias tendrán parches propios o no.
- Qué programas corresponden a la Promoción 2027.
- Ubicación del parche académico en la Varsity.
- Si existe escudo, emblema o diseño institucional aprobado que deba respetarse.

No retrasar la construcción técnica: dejar el sistema de datos preparado y publicar solo los programas confirmados por la fuente disponible, con su estado visible.

---

# 33. ACTUALIZACIONES OBLIGATORIAS AL PLAN DE EJECUCIÓN Y AL PROMPT DEL AGENTE

## 33.1. Añadir una fase de arquitectura de páginas

Antes de pulir animaciones o crear nuevos efectos, ejecutar:

1. Inventariar las secciones actuales y sus componentes.
2. Diseñar el mapa de rutas de la sección 30.2.
3. Implementar `SiteLayout`, navegación y páginas separadas sin romper URLs existentes.
4. Mover el detalle de productos a páginas independientes.
5. Separar Material Lab, Galería, Parches y Configurador.
6. Añadir carga diferida por ruta.
7. Verificar que Inicio solo carga sus componentes y recursos esenciales.
8. Probar navegación directa a cada URL, refresco de página, atrás/adelante del navegador y enlaces internos.

## 33.2. Orden actualizado de implementación

| Orden | Trabajo | Resultado esperado |
|---|---|---|
| 1 | Auditoría de rutas y estructura actual | No duplicar rutas ni romper navegación existente |
| 2 | Separar páginas y navegación | Inicio corto y secciones independientes |
| 3 | Página Galería conceptual | Aclaración visible y etiquetas correctas |
| 4 | Datos de bachilleratos y página Parches | Nombres de programas asociados al parche correcto y estado de verificación |
| 5 | Integración con Varsity Configurator | Selección académica por `programId` |
| 6 | Mejoras visuales y animaciones | Experiencia editorial y motion consistente |
| 7 | Optimización y pruebas | Carga por rutas, accesibilidad y build estable |

## 33.3. Bloque histórico de ejecución — supersedido

El bloque siguiente refleja instrucciones de una etapa anterior. No debe imponerse sobre la dirección vigente del README ni sobre la actualización del apartado 0.2. En particular, no son obligatorias su lista fija de páginas ni sus restricciones antiguas de presupuesto y dependencias. Puede consultarse como contexto, no como prompt vigente.

```text
NUEVOS REQUISITOS OBLIGATORIOS

A. DIVIDIR LA WEB EN PÁGINAS REALES
No sigas agregando todas las secciones a la página principal. Quiero una web multipágina con rutas independientes. Inicio debe ser una portada breve, visual y fácil de entender. Crea páginas separadas para Colección, Polo, Varsity, Hoodie, Materiales, Galería, Parches, Configurador, Proceso e Identidad, reutilizando el código actual. Implementa navegación clara, breadcrumbs y rutas que funcionen al entrar directamente o refrescar el navegador. Usa lazy loading por página. No descargues las galerías ni los configuradores al abrir Inicio.

B. GALERÍA = ARTE CONCEPTUAL
Al abrir Galería, el visitante debe leer claramente que las imágenes son arte conceptual, bocetos, renders, mockups y referencias visuales. No son necesariamente prendas finales ni muestras aprobadas. Usa el texto introductorio de la sección 31.2. Cada imagen debe tener tipo y estado: conceptual, referencia, pendiente de revisión o aprobada. Nunca presentes un render como fotografía de producción.

C. BACHILLERATOS Y PARCHES
Investiga y usa los nombres de bachilleratos del IPTCH con la trazabilidad de la sección 32. La fuente reciente de la Asamblea Nacional de 2025 menciona Electrónica, Tecnología Mecánica, Refrigeración, Marítima e Informática, entre otros. La lista del blog de 2017 es histórica; no la trates como oferta vigente completa. Los nombres históricos adicionales (Electricidad, Construcción, Autotrónica) solo deben mostrarse como vigentes si se confirman con el plantel. Mantén los peritos separados de los bachilleratos.

En la página Parches, cada parche académico debe mostrar el nombre completo del bachiller al que pertenece. Relaciona el arte con un programId estable. En Varsity Configurator, la selección debe mostrar el parche correcto en la ubicación académica, separado del parche personal. Si todavía no hay arte final, muestra un placeholder elegante con el nombre correcto y la etiqueta DISEÑO CONCEPTUAL o PENDIENTE; no inventes un emblema oficial. La fuente reciente no confirma la lista 2027 completa: conserva estados de verificación y documenta qué falta confirmar.

D. PRESERVAR LO EXISTENTE
No rehagas la migración tecnológica ni reemplaces componentes estables sin necesidad. No borres funcionalidades existentes. Antes de modificar, revisa rutas, dependencias, stores, datos, imágenes y CSS. Conserva las tres prendas y las nueve referencias textiles. Mantén las funcionalidades de presupuesto ya existentes intactas: no crear módulos, tablas, cálculos o páginas de presupuesto nuevos ni duplicar los que ya estén implementados.

E. ENTREGA Y PRUEBAS
Entrega mapa de rutas, lista de archivos creados/modificados, dependencias nuevas justificadas, pruebas de cada URL, prueba de carga directa y refresh, revisión responsive, reporte de bundle inicial frente a chunks diferidos y capturas de las páginas principales. No declares que una sección está terminada si contiene placeholders sin etiquetar.

F. APLICAR LAS TRES REFERENCIAS WEB
Usa Atelier Nord para escala editorial, macrotexturas, swatches, cross-fade y zoom-parallax; OUTFIT para la composición image-first, continuidad y copy mínimo; Salsa Apparel para el flujo de configurador y vistas Front/Back. La adaptación concreta, los elementos que sí se toman y los que se excluyen están detallados en la sección 3.1. No copies sus marcas, fotografías ni código. IPTCH no tendrá giro 3D, carrito, checkout, cotización ni envío de pedidos. Las tres referencias deben verse reflejadas en las decisiones de interfaz y en las pruebas de aceptación, no limitarse a aparecer como enlaces en la documentación.
```

## 33.4. Criterios de aceptación históricos y adaptables

Los puntos siguientes pertenecen al mapa de trabajo de una etapa anterior. Úsalos como comprobaciones útiles, no como obligación de conservar exactamente aquel sitemap. La nueva arquitectura debe evaluarse frente al objetivo principal de presentar la colección propia y la sección secundaria Comunidad.

- [ ] La página Inicio es una portada breve y no contiene todos los módulos.
- [ ] Las páginas de Polo, Varsity y Hoodie tienen URL propia.
- [ ] Materiales, Galería, Parches, Configurador, Proceso e Identidad tienen rutas independientes.
- [ ] Los enlaces funcionan al navegar, al abrir una URL directamente y al refrescar.
- [ ] Las páginas pesadas se cargan bajo demanda.
- [ ] La Galería muestra la aclaración de arte conceptual en la primera vista.
- [ ] Cada imagen de Galería tiene un tipo y un estado de aprobación.
- [ ] Los renders no se presentan como fotografías reales de producción.
- [ ] Los cinco bachilleratos nombrados en la fuente reciente están registrados en los datos de la web.
- [ ] La denominación Informática/Tecnología e Informática queda marcada para validación institucional.
- [ ] Los programas históricos no confirmados no se publican como vigentes.
- [ ] Los peritos no se mezclan con bachilleratos.
- [ ] Cada tarjeta de parche muestra el nombre del bachiller asociado.
- [ ] El configurador asocia el parche mediante `programId`, no por índices frágiles de arrays.
- [ ] Los parches sin arte aprobado están etiquetados como conceptuales o pendientes.
- [ ] El parche académico no se confunde ni se solapa con el parche personal.
- [ ] Si se añaden campos o herramientas de costes, sus valores provisionales están identificados y no se presentan como cotizaciones confirmadas.
- [ ] Las pruebas y el build pasan después de la separación de páginas.

## 33.5. Fuentes consultadas y límites de verificación

1. Asamblea Nacional de Panamá, inspección al IPTCH, 4 de febrero de 2025. Fuente reciente para cinco bachilleratos nombrados y contexto del plantel:
   https://www.asamblea.gob.pa/Noticias/Noticias/INSPECCIONAN-ESCUELAS-INSIGNIA-EN-LA-CHORRERA-
2. IPTCH Panamá, Oferta Académica, 20 de noviembre de 2017. Fuente histórica para Electricidad, Electrónica, Construcción, Tecnología Mecánica, Autotrónica, Refrigeración, Marítimo y modalidades de perito:
   https://panamiptch.blogspot.com/2017/11/oferta-academica.html
3. Gaceta Oficial Digital, Decreto Ejecutivo No. 39, 7 de agosto de 2023. Implementación del Bachillerato en Tecnología e Informática y cambio temporal de nombre del plantel:
   https://www.gacetaoficial.gob.pa/storage/gacetas/2023/08/29841_A/99905.pdf
4. Gaceta Oficial Digital, Decreto Ejecutivo No. 72, 14 de diciembre de 2023. Restablece la denominación Instituto Profesional y Técnico de La Chorrera:
   https://www.gacetaoficial.gob.pa/storage/gacetas/2023/12/29930_A/GacetaNo_29930a_20231214.pdf
5. IPTCH, blog histórico de especialidades, 2011:
   https://iptchsoy-yo.blogspot.com/2011/08/personal-administrativo.html

**Límite:** esta investigación no ha encontrado un catálogo institucional público, completo y actualizado que certifique todas las ofertas académicas vigentes para la Promoción 2027. La fuente de 2025 usa “entre otros”, por lo que no debe interpretarse como lista exhaustiva. La web debe distinguir explícitamente entre lo mencionado en una fuente reciente, lo histórico y lo confirmado directamente por el colegio.
