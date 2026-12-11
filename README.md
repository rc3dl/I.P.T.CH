# I.P.T.CH · Promoción 2027 (web nueva)
HTML, CSS y JavaScript sin dependencias ni compilación.

## Ejecutar
    python3 -m http.server 8000
Abre http://localhost:8000. Usa un servidor: con doble clic el navegador puede bloquear la tipografía.

## Sustituir las imágenes
1. Copia el archivo a `assets/img/`.
2. Prendas (formato 4:5): en `js/data.js` cambia `img:null` por `img:'assets/img/polo.webp'`.
3. Materiales (formato 8:5): añade la ruta como cuarto elemento de la fila en `MATS`.

Publica solo fotos con permiso; no uses fotos de otras marcas como si fueran prendas propias.

## Estructura
`index.html`, `css/styles.css`, `js/data.js` (contenido), `js/app.js`, `assets/fonts/` (EB Garamond, OFL), `DESIGN.md` (sistema de marca).
