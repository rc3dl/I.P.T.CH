# Informe de trabajo
## 1. Resumen
Web nueva de una sola página, con el concepto de pliego de patronaje. No se modificó el repositorio ni se publicó nada.
## 2. Arquitectura
HTML, CSS y JS estáticos; contenido en `js/data.js`; Archivo variable local; rutas relativas.
## 3. Secciones
Portada, Polo, Varsity, Hoodie, Materiales, Parches, Comunidad y Estado (pendientes y proveedor en evaluación).
## 4. Funciones
Navegación por anclas, filtro de materiales, selector de parches, desplegables y salto al contenido.
## 5 a 7. Skills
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

## 8. Imágenes
Ninguna fotografía. Las 9 texturas son ilustraciones CSS originales. Tipografía de `@fontsource-variable/archivo` (OFL).
## 9. Pendiente de sustituir
Fotos de Polo, Varsity y Hoodie; fotos de muestras de materiales; artes de parches.
## 10. Pruebas
Chromium (Playwright) a 390, 768 y 1440 px, servidor local con retardo de 0,5 s por petición: sin errores de consola, sin desborde (tampoco con textos extremos), CLS 0, fuente cargada, filtros 2/6/2/9, 12 especialidades, sin anclas rotas, foco inicial en el salto y movimiento reducido respetado. `node --check` correcto. Después se ajustó el menú móvil y se volvió a ejecutar.

Primera pasada fallida (ya corregida): CLS 0,60 a 768 px, desborde de 57 px a 390 px y fuente bloqueada con `file://`.

No ejecutado: linter, pruebas unitarias, Safari, Firefox, dispositivos reales, lector de pantalla, auditoría de contraste y Lighthouse. No hay TypeScript ni paso de compilación.
## 11. Limitaciones
Requiere JavaScript. El entorno no permitía descargar fotografía de bancos de imágenes.
## 12. Por confirmar
- Oferta académica, parches, motivos, insignias, fichas y muestras, prototipos, tallas y proveedor.
- El pie dice que no es el sitio oficial del instituto: confírmalo.
- Contradicciones resueltas a favor del encargo: el brief antiguo permitía reutilizar imágenes; las instrucciones permanentes pedían commits en `main`; la referencia visual incluye configurador y «Mi Kit».
- En `referencias_imagens.zip`, `referencia6.jpg` es una página HTML, no una imagen.
