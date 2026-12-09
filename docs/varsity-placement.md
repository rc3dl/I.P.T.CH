> **Referencia técnica complementaria.** La autonomía y dirección creativa vigentes están en el [README raíz](../README.md). Los requisitos de producto están en la [especificación maestra](especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027%20%281%29.md). Comprueba las coordenadas activas en src/data/garment-placement.ts y revisa [pendientes](gestion/PENDIENTES.md) antes de asumir que esta distribución sigue vigente. Recursos: [ZIP de referencias](../referencias_imagens.zip).

# Distribución de insignias — Varsity IPTCH 2027

Distribución única para el configurador:

- **Manga derecha de quien viste la chaqueta:** insignia institucional IPTCH fija.
- **Manga izquierda, parte superior:** emblema académico seleccionado.
- **Manga izquierda, parte inferior:** parche personal seleccionado.

Las coordenadas relativas viven en `src/data/garment-placement.ts`. Desde el frente, la manga derecha de quien viste queda a la izquierda de la imagen. Desde atrás, queda a la derecha de la imagen.

## Límite de la fotografía actual

`assets/site_image_010.webp` (frente) y `assets/site_image_011.webp` (espalda) son fotografías de referencia del diseño, no bases limpias: conservan aplicaciones antiguas. El configurador muestra capas superpuestas de personalización para indicar posición y selección; las fotos maestras no se borraron ni se retocaron. La vista SLEEVE DETAILS usa el collage original `assets/site_image_002.webp`. No presentar las capas como bordado final ni como prototipo físico.
