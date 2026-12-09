# Incoherencias auditadas y tratamiento en código

> **Auditoría histórica, no directriz visual inmutable.** Las decisiones visuales pueden evolucionar bajo la libertad creativa del [README raíz](../../README.md). Este documento registra inconsistencias y tratamientos de una versión concreta; comprueba el código actual y la [especificación maestra](../especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027%20%281%29.md) antes de asumir que un estado sigue igual. Consulta el [índice](../README.md) y los [pendientes activos](PENDIENTES.md).

| N.º | Evidencia / problema | Decisión aplicada | Archivos | Estado |
|---:|---|---|---|---|
| 1 | Polo descrito como piqué de algodón sublimado | Se especifica poliéster 100% compatible con sublimación, interlock o piqué fino sujeto a muestra | `src/data/products.ts`, `src/data/materials.ts` | <badge>Corregido</badge> |
| 2 | Referencia visual anterior identificada erróneamente como Single Jersey/piqué | La referencia 01 queda como visual; el texto no confirma fibra ni construcción desde la foto | `src/data/materials.ts`, `src/components/layout/MaterialLab.tsx` | Corregido en contenido; muestra pendiente |
| 3 | Mangas Varsity descritas como sarga y en otros lugares como PU/cuero | PU mate tipo gamuza crema, 0.8 mm de referencia; twill se marca como referencia alternativa, no manga aprobada | `src/data/products.ts`, `src/data/materials.ts` | Corregido en contenido; muestra pendiente |
| 4 | Técnicas y gramajes de Hoodie podían confundirse | French Terry loopback, comparación 260/280/300 GSM, objetivo 280–300; Single Jersey solo forro | `src/data/products.ts`, `src/features/tools/ToolsSection.tsx` | Corregido en datos principales |
| 5 | Riesgo de insignias institucionales inventadas | El configurador usa una distribución esquemática con aviso conceptual; se conserva la insignia original de referencia | `src/features/personalization/VarsityConfigurator.tsx`, `src/features/identity/IdentityOverview.tsx` | Parcial; vector institucional final pendiente |
| 6 | Letra gótica podía leerse como E | La vista técnica representa explícitamente una I; arte vectorial final sigue pendiente | `src/features/personalization/VarsityConfigurator.tsx` | Parcial; arte final pendiente |
| 7 | Textos genéricos/placeholder en tarjetas | Se sustituyen los marcadores personales por diez motivos distintos y nombres de bachilleratos en tarjetas académicas | `src/data/patches.ts`, `src/features/personalization/PatchGalleries.tsx` | Corregido en catálogo |
| 8 | Parches adicionales o ubicaciones contradictorias | Se centralizan tres slots provisionales; Polo mantiene una insignia institucional sin parches personal/académico | `src/data/garment-placement.ts`, `src/data/products.ts` | Corregido como decisión provisional |
| 9 | Total/categorías de galería manuales e inconsistentes | Los contadores se derivan de tarjetas y slots presentes en el DOM | `galerias.html` | Implementado; Playwright pendiente |
| 10 | Tres referencias lookbook apuntaban a WebP inexistentes | Se corrigieron a los PNG reales locales | `galerias.html` | Corregido; 0 referencias rotas en galería |
| 11 | Riesgo de lenguaje interno expuesto | El aviso público habla de concepto, referencia y aprobación pendiente; no atribuye las imágenes a un proceso de carga | `galerias.html`, `src/app/RouteApp.tsx`, `src/app/PageFrame.tsx` | Corregido en páginas principales |
| 12 | Jerarquía de nombre/lema y estados de identidad | Se separan identidad institucional, generación, académica y personal; los nombres académicos siguen sujetos a validación | `src/features/identity/IdentityOverview.tsx`, `PENDIENTES.md` | Parcial; lema oficial por confirmar |
| 13 | Nombres alternativos de Polo/Suéter | La colección mantiene el nombre público Polo IPTCH; no se mezcla con una ficha de suéter | `src/data/products.ts` | Corregido en datos de producto |
| 14 | Tono digital confundido con color físico aprobado | Se etiqueta la paleta como dirección digital y se deja lab dip como validación pendiente | `src/features/tools/ToolsSection.tsx`, `PENDIENTES.md` | Corregido en estado |
| 15 | Configurador superponía capas sobre foto de referencia | La foto se muestra sin capas; la distribución se dibuja en SVG 2D separado | `src/features/personalization/VarsityConfigurator.tsx` | Implementado; revisión visual pendiente |

## Limitaciones que permanecen

- La oferta académica 2026/2027 debe confirmarse directamente con el IPTCH.
- El arte final de la letra I, la insignia y los parches requiere aprobación.
- La vista técnica es una distribución esquemática, no un patrón de confección.
- No se afirma que existan muestras físicas, pruebas de laboratorio ni certificaciones aprobadas.

- Los cuatro peritos históricos (Fontanería, Soldadura, Ebanistería y Chapistería) se conservan como registros separados, ocultos y marcados como históricos; no se mezclan con los bachilleratos.
- Se centralizaron las fuentes académicas y del proveedor con URL, fecha de publicación cuando está disponible, fecha de consulta, alcance y limitaciones.

- Los términos de pago de Selmond se distinguen de las condiciones negociadas: 100% anticipado en primer pedido, posible 30% en relaciones recurrentes estables y muestra reembolsable/acreditable sujeta a mínimos son declaraciones públicas que deben confirmarse por escrito.
