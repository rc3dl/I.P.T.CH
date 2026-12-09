# Hoja de ruta de evolución · IPTCH Promoción 2027

> **Directriz vigente:** el [README raíz](../../README.md) concede libertad completa para evolucionar el código, el diseño, la arquitectura, las tecnologías y la experiencia. Esta hoja de ruta orienta el propósito y las oportunidades; no es una lista cerrada ni una orden de conservar la implementación actual. Consulta la [especificación maestra](../especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027%20%281%29.md), el [historial](CAMBIOS.md) y las [referencias visuales](../../referencias_imagens.zip).

## A0. Objetivo prioritario: evolucionar la web

- [ ] Imaginar y construir una experiencia editorial mucho más completa y memorable que la versión actual. No limitarse a corregir bugs ni a pulir componentes heredados.
- [ ] Presentar primero el proyecto creativo y la colección propia del usuario: concepto, identidad, prendas, decisiones de diseño, materiales, acabados, personalización prevista y evolución hacia producción.
- [ ] Rediseñar libremente la arquitectura de información, navegación, páginas, composición, tipografía, fotografía, animaciones, interacciones y sistema visual. Crear, fusionar, separar o retirar secciones según aporten valor al propósito.
- [ ] Idear nuevas secciones, herramientas, comparativas, explicaciones y visualizaciones que ayuden a comprender el proyecto. Los apartados de empresa/fabricante, materiales, costes, planificación, logística, cronograma, cuidados y preguntas frecuentes son posibilidades, no un sitemap obligatorio.
- [ ] Utilizar imágenes de calidad apropiada para cada función. Si no existe una imagen exacta, escoger una alternativa visual coherente y de buena resolución; no dejar huecos ni deformar imágenes para forzar un encaje.
- [ ] Crear una experiencia profesional y agradable tanto en móvil como en escritorio. Las animaciones deben tener intención, buena ejecución, rendimiento y soporte de movimiento reducido.
- [ ] Revisar las referencias visuales del proyecto como inspiración para reinterpretar su identidad, no como una plantilla que haya que copiar.

## A1. Comunidad y Parches

- [ ] Rediseñar Comunidad como una galería para descubrir propuestas de compañeros, claramente separada de la colección principal del usuario.
- [ ] En Comunidad, mostrar el grado fijo **12°** y usar un campo de texto libre para el grupo/sección. La experiencia de explorar propuestas debe ser más importante que el formulario.
- [ ] Diseñar estados vacíos y demostraciones con honestidad. No hacer pasar una vista previa local por una propuesta publicada ni inventar autores, votos o aportaciones.
- [ ] Mantener Parches como sección independiente para explorar propuestas académicas/personales, nombres y referencias. No conectarla a un configurador de prenda.

## A2. Retirada de una función anterior

- [ ] Retirar de la experiencia pública «Personalizar tu Varsity»: navegación, CTA, enlaces, ruta/página, controles y lógica exclusiva de esa función.
- [ ] Revisar «Mi Kit» y conservar o rediseñar únicamente las herramientas que sigan teniendo utilidad independiente para el proyecto, por ejemplo planificación, presupuesto, comparación y control de calidad.
- [ ] Eliminar dependencias y código que queden sin uso después de retirar esa función. No reconstruirla ni proponer una versión nueva.

## A3. Contenido y datos del proyecto

- [ ] Completar secciones informativas sobre fabricante/empresa, materiales, composición, acabados, cantidades, costes estimados, planificación, plazos y logística cuando ayuden a explicar la colección.
- [ ] Usar estimaciones provisionales razonables cuando sea útil para desarrollar una explicación o una herramienta. Identificarlas claramente como «Estimación», «Provisional», «Ejemplo» o «Por confirmar»; nunca presentarlas como cotización, acuerdo o precio confirmado.
- [ ] Mantener diferenciados los datos propios del diseño, las declaraciones del proveedor, las referencias visuales, las muestras físicas, las aprobaciones y la producción confirmada.
- [ ] Confirmar nombres de programas académicos y términos institucionales solo con fuentes actuales y trazables. Mantener el contenido de Parches comprensible mientras haya denominaciones pendientes.

## A4. Calidad de la experiencia

- [ ] Comprobar que la navegación, las rutas, los enlaces y los estados interactivos correspondan con la nueva arquitectura.
- [ ] Probar móvil, tablet y escritorio con tamaños representativos; revisar desbordamientos, jerarquía, lectura, interacción táctil y controles.
- [ ] Verificar que las imágenes carguen correctamente, tengan calidad suficiente, mantengan proporciones y utilicen recortes apropiados.
- [ ] Medir rendimiento y tamaño de recursos después de cambios relevantes. Distinguir el peso total publicado de la descarga inicial real.
- [ ] Mantener pruebas unitarias y E2E alineadas con la experiencia que realmente exista. No conservar pruebas que exijan una función retirada.
- [ ] Verificar accesibilidad, teclado, estados de foco, contraste, textos alternativos y movimiento reducido.

## A5. Límites de esta hoja de ruta

Esta hoja de ruta **no** asigna trabajo para:

- Crear, vectorizar, reconstruir, reparar o redibujar insignias, escudos, monogramas, la letra gótica, parches o ilustraciones SVG.
- Perfeccionar los vectores o iconos generados en iteraciones anteriores.
- Crear bases fotográficas, capas o vistas técnicas para un configurador de Varsity.
- Recuperar, reconstruir o ampliar «Personalizar tu Varsity».

No conviertas esos trabajos anteriores en prioridades ni bloquees la evolución de la web por ellos. El contenido de Parches permanece como sección independiente y puede recibir un rediseño visual utilizando recursos apropiados, sin encargar una nueva colección vectorial.

## A6. Confirmaciones externas que sí pueden afectar al contenido

Estas cuestiones son dependencias de información, no tareas de ilustración ni motivos para detener el desarrollo:

- Instituto: confirmar la oferta académica completa de la Promoción 2027 y la denominación oficial de los programas.
- Instituto/equipo de promoción: confirmar qué información de identidad y lema puede presentarse como oficial.
- Selmond u otros proveedores: confirmar por escrito composición, gramajes, materiales, disponibilidad, muestras, cantidades mínimas, precios, pagos, plazos, envío y capacidades específicas de cada prenda.
- Responsable del proyecto: validar decisiones finales de diseño, presupuesto y producción antes de presentarlas como aprobadas.

Claude puede seguir desarrollando la experiencia mientras estas confirmaciones estén pendientes, usando estados transparentes y contenido provisional cuando proceda.

## A7. Registro y entrega

- Actualizar `CAMBIOS.md` con decisiones e implementaciones reales.
- Actualizar esta hoja de ruta cuando cambie la prioridad o una tarea quede verificada.
- Actualizar el informe de rendimiento únicamente con mediciones reproducibles.
- Registrar pruebas, resultados, limitaciones, commits y despliegues sin afirmar verificaciones que no se hayan realizado.

**Principio:** el objetivo es descubrir y construir una mejor versión de I.P.T.CH · Promoción 2027, no quedarse reparando indefinidamente decisiones heredadas.
