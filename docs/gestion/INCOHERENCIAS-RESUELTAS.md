> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../BRIEF-IMPECCABLE.md). Este archivo aporta: Registro de correcciones de iteraciones anteriores. No es una cola de trabajo ni una lista de componentes que la nueva web deba conservar. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# Incoherencias auditadas y tratamiento en código

> **REGISTRO HISTÓRICO, NO LISTA DE TRABAJO ACTIVA.** Este archivo documenta decisiones de iteraciones anteriores. No convierte sus soluciones, vectores, componentes o pantallas en elementos que deban conservarse o terminarse. La autoridad operativa actual es [CLAUDE-WEB.md](../../CLAUDE-WEB.md); el [README raíz](../../README.md) y la [especificación vigente](../especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027%20%281%29.md) aportan contexto de proyecto. El usuario autorizó rediseñar y modificar libremente el código; «Personalizar tu Varsity» está retirado y Parches permanece independiente.

| N.º | Evidencia / problema | Decisión aplicada | Archivos | Estado |
|---:|---|---|---|---|
| 1 | Polo descrito como piqué de algodón sublimado | Se especifica poliéster 100% compatible con sublimación, interlock o piqué fino sujeto a muestra | `src/data/products.ts`, `src/data/materials.ts` | <badge>Corregido</badge> |
| 2 | Referencia visual anterior identificada erróneamente como Single Jersey/piqué | La referencia 01 queda como visual; el texto no confirma fibra ni construcción desde la foto | `src/data/materials.ts`, `src/components/layout/MaterialLab.tsx` | Corregido en contenido; muestra pendiente |
| 3 | Mangas Varsity descritas como sarga y en otros lugares como PU/cuero | PU mate tipo gamuza crema, 0.8 mm de referencia; twill se marca como referencia alternativa, no manga aprobada | `src/data/products.ts`, `src/data/materials.ts` | Corregido en contenido; muestra pendiente |
| 4 | Técnicas y gramajes de Hoodie podían confundirse | French Terry loopback, comparación 260/280/300 GSM, objetivo 280–300; Single Jersey solo forro | `src/data/products.ts`, `src/features/tools/ToolsSection.tsx` | Corregido en datos principales |
| 5 | Riesgo histórico de atribuir oficialidad a una insignia | Se documentó la diferencia entre referencia, concepto y recurso oficial verificado | Archivos de identidad de una iteración anterior | Registro histórico; no encarga crear un vector nuevo |
| 6 | Legibilidad histórica de la letra gótica | Se registró una observación sobre una representación provisional | Vista técnica heredada | Registro histórico; no es un encargo vigente de redibujo vectorial |
| 7 | Textos genéricos/placeholder en tarjetas | Se sustituyen los marcadores personales por diez motivos distintos y nombres de bachilleratos en tarjetas académicas | `src/data/patches.ts`, `src/features/personalization/PatchGalleries.tsx` | Corregido en catálogo |
| 8 | Parches adicionales o ubicaciones contradictorias | Se centralizan tres slots provisionales; Polo mantiene una insignia institucional sin parches personal/académico | `src/data/garment-placement.ts`, `src/data/products.ts` | Corregido como decisión provisional |
| 9 | Total/categorías de galería manuales e inconsistentes | Los contadores se derivan de tarjetas y slots presentes en el DOM | `galerias.html` | Implementado; Playwright pendiente |
| 10 | Tres referencias lookbook apuntaban a WebP inexistentes | Se corrigieron a los PNG reales locales | `galerias.html` | Corregido; 0 referencias rotas en galería |
| 11 | Riesgo de lenguaje interno expuesto | El aviso público habla de concepto, referencia y aprobación pendiente; no atribuye las imágenes a un proceso de carga | `galerias.html`, `src/app/RouteApp.tsx`, `src/app/PageFrame.tsx` | Corregido en páginas principales |
| 12 | Jerarquía de nombre/lema y estados de identidad | Se separan identidad institucional, generación, académica y personal; los nombres académicos siguen sujetos a validación | `src/features/identity/IdentityOverview.tsx`, `PENDIENTES.md` | Parcial; lema oficial por confirmar |
| 13 | Nombres alternativos de Polo/Suéter | La colección mantiene el nombre público Polo IPTCH; no se mezcla con una ficha de suéter | `src/data/products.ts` | Corregido en datos de producto |
| 14 | Tono digital confundido con color físico aprobado | Se etiqueta la paleta como dirección digital y se deja lab dip como validación pendiente | `src/features/tools/ToolsSection.tsx`, `PENDIENTES.md` | Corregido en estado |
| 15 | Antiguo configurador mezclaba capas y fotografía | Se separaron los tipos de visualización en esa versión | `src/features/personalization/VarsityConfigurator.tsx` | Función retirada del producto; no continuar ni reconstruir |

## Limitaciones que permanecen

- La oferta académica 2026/2027 debe confirmarse directamente con el IPTCH.
- Las referencias gráficas de etapas anteriores no deben confundirse con insignias oficiales aprobadas.
- Los vectores, la letra gótica y la vista técnica del configurador son contexto histórico; no hay una tarea activa para redibujarlos o repararlos.
- La función «Personalizar tu Varsity» está retirada.
- No se afirma que existan muestras físicas, pruebas de laboratorio ni certificaciones aprobadas.

- Los cuatro peritos históricos (Fontanería, Soldadura, Ebanistería y Chapistería) se conservan como registros separados, ocultos y marcados como históricos; no se mezclan con los bachilleratos.
- Se centralizaron las fuentes académicas y del proveedor con URL, fecha de publicación cuando está disponible, fecha de consulta, alcance y limitaciones.

- Los términos de pago de Selmond se distinguen de las condiciones negociadas: 100% anticipado en primer pedido, posible 30% en relaciones recurrentes estables y muestra reembolsable/acreditable sujeta a mínimos son declaraciones públicas que deben confirmarse por escrito.
