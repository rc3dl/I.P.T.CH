# Organización del repositorio

## Estructura
- `src/app/`: composición y páginas.
- `src/components/layout/`: componentes de presentación compartidos.
- `src/features/`: funcionalidades por dominio.
- `src/data/`: catálogo, materiales, fuentes y estados.
- `src/stores/`: estado compartido.
- `src/styles/`: estilos globales.
- `assets/galeria/`: archivo fotográfico, referencias y miniaturas.
- `assets/material-lab/`: referencias textiles.
- `docs/especificaciones/`: especificación maestra.
- `docs/gestion/`: pendientes, historial e incoherencias resueltas.
- `docs/tecnico/`: informes técnicos y mediciones.
- `docs/referencias/`: dirección visual y referencias no destinadas a publicarse como contenido de la web.
- `tests/`: pruebas E2E; las pruebas unitarias permanecen junto a los módulos.

## Archivos que permanecen en la raíz
Los HTML (`index.html`, `coleccion.html`, etc.) son entradas multi-page declaradas en `vite.config.ts`. También permanecen en la raíz los archivos de configuración estándar de Vite, TypeScript, Playwright, Vitest, npm y GitHub Pages. Moverlos sin modificar la configuración rompería el build o el despliegue.

## Convenciones
- No duplicar imágenes entre carpetas.
- No mover recursos de `assets/` sin actualizar sus referencias en código.
- Mantener nombres descriptivos para nuevos recursos.
- Consultar la documentación desde este árbol, no desde copias antiguas.
