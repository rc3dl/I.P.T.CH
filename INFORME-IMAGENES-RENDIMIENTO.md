# Informe de imágenes y rendimiento

## Evidencia de build

**Workflow #83 · commit b6bdfe2 · 7 de diciembre de 2026**

- `npm run build`: completó correctamente.
- Directorio `dist/`: **83 MB** en esa ejecución.
- Esta cifra incluye los recursos copiados para publicación y no representa el peso descargado en la primera visita.
- Unit tests, build, Playwright E2E, capturas visuales y despliegue a GitHub Pages completaron correctamente en esta ejecución.

## Chunks medidos por Vite

Tamaño reportado por Vite en el build #70 (KB sin comprimir / gzip):

| Recurso | Tamaño | Gzip |
|---|---:|---:|
| main shared JS | 246.88 KB | 79.07 KB |
| proxy shared JS | 124.85 KB | 40.82 KB |
| ScrollTrigger | 115.02 KB | 45.65 KB |
| ToolsSection | 29.30 KB | 9.74 KB |
| VarsityConfigurator | 30.02 KB | 10.56 KB |
| ProductSection | 13.04 KB | 4.74 KB |
| MaterialLab | 13.31 KB | 4.47 KB |
| PatchGalleries | 10.36 KB | 3.80 KB |
| ProcessSection | 7.36 KB | 2.83 KB |
| HeroSection | 6.13 KB | 2.33 KB |
| IdentityOverview | 2.31 KB | 1.06 KB |

Los módulos de Material Lab, Parches, Configurador, Proceso, Identidad y Herramientas son importaciones diferidas desde rutas separadas. El tamaño total de build no debe interpretarse como descarga inicial. En el build #83 el chunk principal fue 246.88 KB (79.07 KB gzip), y los módulos de página se separaron en chunks diferidos.

## Auditoría de galería

- Ocurrencias locales de rutas revisadas: 281.
- Rutas locales únicas: 275.
- Referencias faltantes tras corregir las tres extensiones de lookbook: 0.
- Etiquetas `src`/ `data-full` externas de imágenes en `galerias.html`: 0.
- Imágenes HTML en el archivo histórico: 142.
- Las seis ocurrencias repetidas no se consideran seis archivos duplicados; son referencias repetidas y requieren análisis por hash antes de retirar recursos.

## Cambios realizados

- Se corrigieron tres rutas históricas que solicitaban `modelos_polo.webp`, `modelos_varsity.webp` y `modelos_hoodie.webp`; los recursos reales son PNG.
- Se conservaron las nueve referencias locales de Material Lab.
- Se centralizaron las nueve referencias en `src/data/materials.ts` con producto relacionado, estado y marca de muestra física.
- Se separó el contenido de las páginas mediante imports diferidos.
- Se añadieron avisos de estado conceptual/referencia a las tarjetas de la galería.

## No realizado / no medido todavía

- No se han convertido imágenes adicionales a WebP/AVIF en esta fase.
- No se han eliminado duplicados físicos por hash.
- No se ha completado la auditoría global de hotlinks fuera de la galería histórica.
- No se midió LCP ni transferencia real de primera carga en un perfil móvil.
- Workflow #83 completó unit tests, build, Playwright E2E, capturas visuales y despliegue a GitHub Pages correctamente.

No se publican porcentajes de ahorro ni cifras de transferencia que no hayan sido medidas.
