> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../BRIEF-IMPECCABLE.md). Este archivo aporta: Informe de mediciones y auditorías históricas. No tomar tamaños, chunks ni resultados antiguos como métricas actuales de la web nueva. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# Informe de imágenes y rendimiento

> **Informe de mediciones históricas.** Las cifras pertenecen a workflows concretos y no son métricas actuales garantizadas. Consulta el [README raíz](../../README.md), el [índice documental](../README.md) y el [historial](../gestion/CAMBIOS.md). Actualiza este informe solo con mediciones nuevas y reproducibles del build vigente.
>
> Este informe es evidencia de una implementación anterior, no una orden de preservar sus páginas, módulos, chunks o dependencias. Los datos de VarsityConfigurator/personalization-store son históricos: «Personalizar tu Varsity» está retirado y no debe reconstruirse. No hay encargos activos para crear o reparar vectores.

## Evidencia de build más reciente

**Workflow #98 · commit `afd0af791b30d4ed062b4f50bfb6c0a2d79e7e5d` · 7 de diciembre de 2026**

- Unit tests: 3 archivos de pruebas aprobados.
- Build de producción: completado.
- Playwright E2E y capturas visuales: completados.
- Despliegue a GitHub Pages: completado.
- Tamaño de `dist/`: **83 MB**.
- Archivos en `dist/`: **479**.
- El tamaño de `dist` incluye todos los recursos de publicación; no equivale a la descarga inicial de una visita.

### Chunks JavaScript reportados por Vite (#98)

| Recurso | Tamaño | Gzip |
|---|---:|---:|
| main | 253.74 KB | 80.89 KB |
| proxy shared | 124.85 KB | 40.82 KB |
| ScrollTrigger | 115.02 KB | 45.65 KB |
| VarsityConfigurator | 31.74 KB | 11.19 KB |
| ToolsSection | 29.30 KB | 9.74 KB |
| embla-carousel-react | 19.78 KB | 8.11 KB |
| MaterialLab | 13.75 KB | 4.54 KB |
| ProductSection | 13.16 KB | 4.74 KB |
| personalization-store | 7.17 KB | 2.45 KB |
| HeroSection | 6.13 KB | 2.33 KB |
| PatchGalleries | 5.61 KB | 2.34 KB |
| PatchArtwork | 5.09 KB | 1.85 KB |
| ProcessSection | 7.36 KB | 2.83 KB |
| IdentityOverview | 2.31 KB | 1.06 KB |

Los módulos de página continúan separados en chunks diferidos. El tamaño gzip de un chunk no representa por sí solo la transferencia real de la página: depende de qué módulos y recursos cargue cada ruta.

## Métricas históricas (no usar como build actual)

- Workflow #84: `dist/` registró 83 MB; su inventario de imágenes y archivos no sustituye la medición de #98.
- Workflow #83: chunk principal 246.88 KB (79.07 KB gzip).
- Workflow #70: tabla de chunks histórica; no corresponde al estado actual del bundle.
- La auditoría histórica de `galerias.html` registró 281 ocurrencias, 275 rutas únicas y cero referencias locales faltantes tras corregir tres extensiones. Repeticiones de rutas no equivalen necesariamente a archivos duplicados.

## Auditoría de galería previamente registrada

- Ocurrencias locales de rutas revisadas: 281.
- Rutas locales únicas: 275.
- Referencias faltantes tras corregir las tres extensiones de lookbook: 0.
- Etiquetas `src`/`data-full` externas de imágenes en `galerias.html`: 0.
- Imágenes HTML en el archivo histórico: 142.
- Las seis ocurrencias repetidas son referencias repetidas, no seis archivos duplicados demostrados. Hace falta análisis por hash antes de retirar recursos.

## No medido todavía

- Transferencia real de primera carga en móvil.
- LCP y métricas Core Web Vitals en dispositivo móvil.
- Duplicados físicos por hash en todo el repositorio.
- Hotlinks externos fuera de la galería histórica.
- Ahorro real tras conversión adicional a WebP/AVIF.
- Efecto de las imágenes sobre la experiencia con conexión lenta.

No publicar porcentajes de ahorro, LCP ni transferencia que no hayan sido medidos. Repetir esta auditoría después de cambios importantes de imágenes o dependencias.
