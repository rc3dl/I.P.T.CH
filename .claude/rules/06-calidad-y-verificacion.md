---
paths:
  - "src/**/*"
  - "tests/**/*"
  - "scripts/**/*"
  - "*.config.*"
  - "package.json"
  - "package-lock.json"
  - ".github/workflows/**/*"
---
# Calidad y verificación

Antes de cerrar una tarea de código o interfaz:
- ejecuta pruebas unitarias o de integración pertinentes;
- ejecuta build de producción;
- usa Playwright para rutas, interacciones y revisión visual cuando esté disponible;
- revisa móvil y escritorio;
- comprueba imágenes, recortes, errores de consola, desbordamientos y saltos de layout;
- comprueba animaciones, rendimiento y `prefers-reduced-motion` si hubo movimiento;
- revisa accesibilidad básica, foco, contraste y controles;
- inspecciona el diff para detectar cambios accidentales, archivos temporales o dependencias innecesarias.

No confundas un build correcto con una interfaz verificada. No afirmes deployment hasta revisar GitHub Actions y la publicación real. Comunica exactamente qué comprobaste y qué no pudiste comprobar.
