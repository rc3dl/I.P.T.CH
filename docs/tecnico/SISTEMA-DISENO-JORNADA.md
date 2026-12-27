# Sistema de diseño «Jornada»

Vigente desde el 27-12-2026. El mismo muro del colegio a tres horas: Polo por la mañana, Varsity al atardecer y Hoodie de noche. Las razones y la investigación están en Central Brain (`PROJECTS/IPTCH/DIRECCION-VISUAL.md`).

## Dónde vive cada cosa

| Parte | Archivos |
|---|---|
| Inicio, Colección, Polo, Varsity, Hoodie y Participar | `index.html` + `public/vivo/` (JavaScript y CSS sin compilar). Vistas: `#inicio #coleccion #polo #varsity #hoodie #participar` |
| Textos y puntos de cada prenda | `public/vivo/datos.js` |
| Escena de la portada (WebGL propio, sin librerías) | `public/vivo/jornada.js`, `luz.js` |
| Decorados y su generador | `public/vivo/decorado/`, `scripts/decorado/` |
| Materiales, Parches, Comunidad, Identidad, Transparencia, Fabricante, Herramientas, Archivo | React en `src/`; colores en `src/styles/tokens.css` y piezas en `src/styles/jornada.css` |
| Direcciones anteriores | `coleccion.html`, `polo.html`, `varsity.html`, `hoodie.html` y `configurador.html` redirigen a su vista |

`public/` se copia tal cual al compilar: si cambias algo ahí, `npm run build` no lo revisa; ejecuta las pruebas de Playwright.

## Colores

Esmeralda `#0B7A52`, verde profundo `#0A4A33`, tinta `#08271B`, oro `#F8CE0E` (acento, nunca pantalla completa), crema de paño `#F1E6CC` (Varsity), celeste `#C9E6FC` (Hoodie), marino `#16304F`, asfalto `#2B3236`, muro `#F1EAD8`.

## Letra

Aleo 900 en títulos y Hanken Grotesk en el texto. Las dos tienen licencia OFL y se sirven desde `public/vivo/fuentes/`. Sin cursivas ni mayúsculas forzadas.

## Piezas

Estandarte de raso con vara y fleco, bandas de lema, franja calada y calle con el 2027 pintado. Todo es CSS, foto o decorado; no hay SVG de prendas, parches ni insignias.

## Movimiento

- La portada tiene botón de pausa y recuerda la elección. Se detiene fuera de la vista.
- Con «reducir movimiento» no se mueve nada solo.
- Sin WebGL se ven el decorado y la prenda quietos.
- Las páginas de lectura no tienen movimiento ambiental.

## Reglas de contenido

- La firma es «Diseño original de Cristhian». No son uniformes oficiales.
- La insignia es la imagen auténtica, con el aviso de que esta no es la web oficial.
- Participar dice «en preparación» mientras no exista un servidor revisado. No se muestran votos, nombres ni propuestas de ejemplo.
- El año 1972 no aparece hasta confirmarlo con el colegio.
