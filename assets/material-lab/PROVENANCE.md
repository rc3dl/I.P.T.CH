> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../BRIEF-IMPECCABLE.md). Este archivo aporta: Registro de procedencia de las nueve referencias textiles. Sirve para identificar qué representa cada archivo y qué no puede inferirse de una fotografía. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

> **Procedencia y límites de materiales.** Consulta la dirección creativa activa en el [README raíz](../../README.md), la [especificación maestra](../../docs/especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027%20%281%29.md), el [índice documental](../../docs/README.md), la [imagen principal](../../docs/referencias/direccion-visual-promocion-2027.webp) y el [ZIP de 18 referencias del IPTCH](../../referencias_imagens.zip). Las nueve imágenes textiles de este documento son referencias de Material Lab; no deben confundirse con las 18 referencias históricas/institucionales del ZIP.

# IPTCH Material Lab — referencias visuales suministradas

Los nueve archivos originales se subieron al directorio raíz del repositorio en el commit `f650ac82f0c9d5b12d951a310031865d4e303d3e`. Se conservan intactos. Las copias de esta carpeta se integran en la página mediante `assetUrl()` y la canalización existente de Vite, que copia `assets/` a `dist/assets/`.

| Orden | Archivo integrado | Original preservado | Uso visual |
|---:|---|---|---|
| 01 | `01-pique-forest-green.avif` | `/1.avif` | Piqué verde oscuro · Polo |
| 02 | `02-french-terry-green.webp` | `/2.webp` | French Terry loopback · Hoodie |
| 03 | `03-melton-forest-green.webp` | `/3.webp` | Melton forest · cuerpo Varsity |
| 04 (en uso) | `04-render-manga.webp` | recorte de `assets/site_image_002.webp` | Render propio de la Varsity · manga crema |
| 05 (en uso) | `05-render-chenille.webp` | recorte de `assets/site_image_002.webp` | Render propio de la Varsity · I gótica |
| 04 (sin uso desde el 31-12-2026: era sarga y la manga no lo es) | `04-twill-cream.webp` | `/4.webp` | Sarga crema · mangas Varsity |
| 05 (sin uso desde el 31-12-2026: mostraba una letra S ajena) | `05-chenille-green-gold-cream.webp` | `/5.png` | Chenille · letra S |
| 06 | `06-render-class-of-27.webp` | recorte de `assets/site_image_002.webp` | Render propio de la Varsity · CLASS OF 27 |
| 07 | `07-rib-green-cream-gold.jpg` | `/7.jpg` | Rib 2×2 tricolor · cuello, puños y cintura |
| 08 | `08-single-jersey-ochre.jpg` | `/8.jpg` | Single Jersey dorado · solo forro de capucha |
| 09 | `09-render-laurel.webp` | recorte de `assets/site_image_002.webp` | Render propio de la Varsity · laurel dorado |

## Sustitución del 26-12-2026

Las fotos aportadas 06 y 09 se retiraron de la web: la primera mostraba el nombre «Delaware Valley University» y la segunda un laurel parecido al logotipo de Fred Perry. No volver a publicarlas. Las sustituyen dos detalles de un render del propio proyecto, que no documentan la textura real de la técnica. Las notas siguientes describen las siete fotos que quedan.

## Integridad y límites

- Las copias mantienen el formato y los bytes originales; no se recomprimieron ni alteraron.
- La referencia #01 se mantiene en AVIF, #02–04 y #09 en WebP, #05 en PNG y #06–08 en JPEG.
- No se infiere composición de fibra ni GSM desde la apariencia visual.
- Los rangos 200–220 GSM (Polo), 260/280/300 GSM a comparar (Hoodie), 320–360 GSM (cuerpo Varsity), 240–280 GSM (mangas Varsity) y 160–190 GSM (forro Single Jersey) son objetivos de desarrollo, no propiedades aprobadas por estas imágenes.
- Chenille y Tackle Twill son técnicas distintas.
- Estado de los nueve elementos: **VISUAL TEXTILE REFERENCE**. No hay constancia de solicitud, recepción ni aprobación de muestras físicas.

Estas imágenes se usan como referencias visuales aportadas para el proyecto, no como pruebas de calidad o muestras de producción aprobadas.
