# Informe de imágenes y rendimiento

## Cambios realizados
- Se conservaron las nueve referencias locales de Material Lab.
- Se corrigieron las rutas de las tres imágenes lookbook de la galería histórica: los archivos disponibles son PNG, no WebP.
- La portada carga el Hero y un resumen visual de las tres prendas; Material Lab, Parches, Configurador, Proceso e Identidad se cargan como módulos diferidos en páginas independientes.
- Se preservó el copiado de la carpeta de assets y .nojekyll durante el build de Vite.

## Etiquetado y veracidad
- La galería informa que reúne arte conceptual, renders, mockups y referencias visuales.
- Cada tarjeta histórica incorpora una nota de estado: archivo visual conceptual/referencia, aprobación no confirmada.
- Polo: la sublimación requiere poliéster 100%; la composición y gramaje siguen sujetos a ficha y muestra.
- Varsity: la referencia local de twill no representa el PU mate tipo gamuza especificado para las mangas.

## Contadores
Los totales por categoría y el total del archivo se calculan en navegador a partir de las tarjetas y slots presentes; no se mantiene un total manual separado.

## Métricas pendientes
No se declaran tamaños de build, peso de primera carga, LCP, transferencia ni reducciones por compresión hasta que una ejecución de producción complete build y permita medir los chunks. El tamaño del directorio de build no equivale al peso descargado en la primera visita.

## Pendientes
- Calcular hashes de assets para detectar duplicados reales.
- Auditar todas las referencias externas y hotlinks.
- Medir los tres recursos principales del Hero y las imágenes de lookbook en tamaño real.
- Adjuntar capturas de navegador una vez que Playwright complete las nuevas rutas.
