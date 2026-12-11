# Informe · Rediseño v3

## Resumen
Se evolucionó la web a partir de la imagen de referencia: cabecera integrada en la portada, una sola familia tipográfica, una cabecera de sección común, un expositor único para las tres prendas y un patrón de pestañas para todos los filtros. El sistema está en `DESIGN.md`. No se tocó el repositorio ni se usaron imágenes antiguas.

## Qué aprendí de la referencia (y qué no copié)
Lo que la hace elegante es la estructura: marca grande y quieta, un solo borde izquierdo, titular en dos tonos, pocas piezas y tarjetas que cruzan el límite entre verde y crema. No copié sus fotos, «Mi Kit» ni «Configurador» (excluidos por el encargo) ni la etiqueta sobre el titular (`impeccable` la prohíbe).

## Crítica de la versión anterior
⚠️ DEGRADED: single-context (no hay herramienta de subagentes en esta sesión). Solo se leyeron la primera mitad de `critique` y parte de su rúbrica; no se guardó snapshot.

Heurísticas puntuadas 16/24 (5 y 9 no aplican por no haber formularios; 7 y 10 por ser una página de presentación).

| Hallazgo | Gravedad | Resolución |
|---|---|---|
| Barra sólida con marca pequeña | P1 | Cabecera superpuesta con marca grande; se vuelve sólida al desplazarse |
| Títulos distintos a los del menú y cabeceras de sección dispares | P1 | Mismo nombre en menú, tarjeta y título; una sola cabecera de sección |
| Tres secciones de prenda iguales, con ilustraciones repetidas | P2 | Un expositor con pestañas |
| Dos familias tipográficas y cuerpo pequeño | P2 | EB Garamond; cuerpo de 19 px |
| Tres patrones de selección distintos | P2 | Subrayado dorado en pestañas y filtros |
| Comunidad como caja centrada; pie sin marca | P2/P3 | Banda horizontal y pie con la marca |

Questions skipped: el usuario pidió continuar hasta la entrega.

## Branding
Laurel dorado como marca, serif con cursiva dorada solo en el titular, filetes dorados como estructura, verde profundo y crema. El laurel es un dibujo decorativo, no una insignia oficial.

## Cómo se usaron las skills
| Skill o comando | Uso real |
|---|---|
| `emil-design-eng` | Leída completa. Aplicada a curvas, fundido del panel solo por clic, pulsación, hover solo con puntero fino y movimiento reducido |
| `critique` | Ver arriba |
| `clarify` | Guía completa. En esta versión trata del texto de la interfaz; se usó para unificar nombres y la dirección visual quedó en `DESIGN.md` |
| `typeset` | Guía completa y `detect --scope type` |
| `layout` | Guía completa y `detect --scope layout`: 0 avisos |
| `polish` | Guía completa; capturas con Playwright en lugar de `shot` |
| `audit` | Guía completa; informe resumido abajo, sin guardar con `audit-storage` |

Revisión de `emil-design-eng`:

| Antes | Después | Motivo |
|---|---|---|
| Entrada de portada de 900 ms | 500 ms con escalonado de 60 ms | La interfaz debe ir por debajo de 300 ms; la entrada ocurre una vez |
| Selector con fondo animado | Subrayado instantáneo | Uso frecuente; evita un destello de bajo contraste |
| `:hover` siempre | Solo con puntero fino y sin `:active` | Sin hover fantasma en táctil |
| Movimiento reducido anulaba todo | Quita el desplazamiento y conserva el fundido | Sigue habiendo cambio de estado |

## Auditoría (15/20, Good)
Accesibilidad 3, rendimiento 3, temas 3, responsive 3, integridad 3.
- P2: la página necesita JavaScript; se añadió un aviso `noscript`.
- P2: `#polo`, `#varsity` y `#hoodie` son rutas gestionadas por JavaScript.
- P3: los colores de las ilustraciones están en el código, no en tokens.
- P3: filtros `drop-shadow` en las prendas, sin medir en dispositivo.
- Detector completo: 4 avisos. Un falso positivo de contraste (cabecera transparente sobre verde) y tres intencionados: cursiva del titular, fondo crema y degradados de tejidos.

## Verificación (Chromium)
390, 768 y 1440 px con carga lenta: sin errores de consola, sin desborde (tampoco con textos extremos), CLS máximo 0, filtros 2/6/2/9 y 12 especialidades. Contraste medido en el render a 390 y 1440 px: 116 y 120 textos sin fallos. A 320, 390 y 1440 px: menú sin desborde, cabecera transparente que pasa a sólida, rutas `#hoodie`, flechas entre pestañas, sección activa y tarjetas funcionando.

No probado: Safari, Firefox, teléfonos reales, lector de pantalla, Lighthouse ni linter.

## Pendiente y por confirmar
- Fotos de las tres prendas y de la portada, muestras de materiales y arte de parches y del jaguar.
- Titular tomado de la referencia; laurel decorativo; posición ilustrativa de «CLASS OF 27» y de las insignias.
- El pie dice que no es el sitio oficial del instituto.
