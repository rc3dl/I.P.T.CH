# Informe final

## 1. Resumen
Web de una página para la Promoción 2027, revisada con `impeccable` siguiendo la imagen de referencia. No se modificó el repositorio ni se publicó nada.

## 2. Arquitectura
HTML, CSS y JavaScript sin dependencias ni compilación. Contenido en `js/data.js`; ilustraciones SVG en `js/app.js`; fuentes locales; rutas relativas.

## 3. Secciones
Portada, accesos a Materiales, Parches y Estado, Polo, Varsity, Hoodie, Materiales, Parches, Comunidad y Estado.

## 4. Funciones
Navegación con sección activa, filtro de materiales, selector de parches, desplegables y salto al contenido.

## Cambios de la revisión
- Portada: titular serif con cursiva dorada, tres prendas superpuestas, dos botones y tres tarjetas.
- Prendas ilustradas en lugar de bloques de color.
- EB Garamond para titulares y navegación; Archivo para texto.
- Dorado antiguo, crema y verde profundo; espaciado y radios unificados.
- Cabecera con laurel y adaptación desde 320 px.

## Contraste
| Problema | Corrección |
|---|---|
| Texto de las tarjetas sobre zonas claras (hasta 1,1:1) | Texto sobre fondo sólido |
| Pie de ilustración atenuado | Opacidad completa |
| Destello al cambiar de pestaña en Parches | Cambio instantáneo |

Resultado: ningún aviso de contraste en el detector y ningún fallo en la medición propia del texto renderizado a 390 y 1440 px.

## 5 a 7. Skills
En esta revisión solo se usó `impeccable`: se leyeron SKILL.md y `craft-floor.md` y se ejecutaron `context` y `detect`. No se ejecutó `init`; las capturas se hicieron con Playwright.

El detector deja tres avisos intencionados: titular serif en cursiva y fondo crema (vienen de la referencia) y degradados repetidos (texturas textiles).

## 8. Imágenes y fuentes
Ninguna fotografía; la referencia no se incrustó. Ilustraciones y texturas propias. EB Garamond y Archivo desde `@fontsource-variable` (OFL).

## 9. Pendiente de sustituir
Foto de grupo de la portada, fotos de las tres prendas, muestras de materiales, artes de parches y del jaguar. La foto de grupo no tiene campo propio: hoy la portada toma las imágenes de cada prenda.

## 10. Pruebas (Chromium)
- 390, 768 y 1440 px con carga lenta: sin errores de consola ni desbordes (también con textos extremos), CLS máximo 0,001, filtros y anclas correctos, movimiento reducido respetado.
- 320, 390, 900, 901 y 1440 px: menú completo, sección activa, tarjetas y desplegables funcionando.
- `node --check` correcto.

No probado: Safari, Firefox, teléfonos reales, lector de pantalla, Lighthouse ni linter. El detector sobre la página renderizada no pudo arrancar su navegador.

## 11. Limitaciones
Requiere JavaScript. Las ilustraciones son aproximaciones, no fichas técnicas.

## 12. Por confirmar
- El titular «Más que una generación. Una identidad.» sale de la imagen de referencia.
- El laurel con «I» es un dibujo decorativo, no una insignia oficial.
- La posición de «CLASS OF 27» y de las insignias (círculo punteado) es ilustrativa.
- El pie dice que no es el sitio oficial del instituto.
- No se incluyeron «Mi Kit» ni «Configurador» (excluidos), ni Galería, Proceso o Identidad (sin contenido).
- Los pendientes de fabricación que muestra la sección Estado.
- `referencia6.jpg` del repositorio es una página HTML, no una imagen.

## Anexo: Skills de la primera versión
Parte de esas decisiones se sustituyó en la revisión.
Las 11 del documento y las 5 añadidas en el mensaje estaban disponibles. Solo `frontend-design` se leyó completa; de las demás se leyó un fragmento y no se ejecutaron sus scripts.

| Skill | Aplicación real |
|---|---|
| frontend-design | Dirección visual, paleta, tipografía, composición |
| apple-design | Respuesta al pulsar |
| impeccable | Revisión visual manual en tres anchos; sin su herramienta |
| break-ui | Prueba con textos extremos; sin conmutador de demostración |
| emil-design-eng | Curva de salida y hover solo con puntero |
| animate, animation-vocabulary, choreograph | Una sola entrada (revelado por recorte), pulsación, elevación al pasar y fundido |
| animation-performance | Solo transform, opacity y clip-path |
| fix-layout-shift | CLS medido y corregido; sin vídeo |
| review-animations | Autorrevisión parcial (tabla abajo) |
| design-taste-frontend | Márgenes iguales y comprobación móvil; sin su verificador |
| mobile-native | Áreas seguras, objetivos táctiles de 44 px; sin teléfono real |
| pick-ui-library | Decisión: no usar bibliotecas |
| learn-taste | Sin escribir reglas. Propuesta: conservar proporciones en imágenes pendientes |
| prototype | **No aplicada**: no se construyeron variantes |

| Antes | Después | Motivo |
|---|---|---|
| `:hover` anulaba `:active` | `:hover:not(:active)` | Se perdía la respuesta al pulsar |
| Desplazamiento suave | Eliminado | No animar la navegación por teclado |
| Contenido insertado sin reserva | Espacio reservado con `:empty` | CLS 0,60 a 0 |

