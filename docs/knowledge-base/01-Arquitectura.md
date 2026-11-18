# Arquitectura local

El motor no conoce las plataformas. src/game contiene reglas y datos; React
presenta la interfaz; Electron y Capacitor solo aportan el contenedor nativo y
las operaciones de archivo.

El cambio de movilidad y progresión conserva esta separación:

- src/game/engine.js mantiene el objeto de partida mutable y procesa los ticks.
- src/game/maps.js describe mapas manuales, obstáculos móviles, temporales y
  barrido final.
- src/game/config.js centraliza velocidades, tamaños, probabilidades, duraciones
  y multiplicadores.
- src/game/renderer.js conserva los sprites y el estilo; escala la cuadrícula de
  desafío 16×16 al mismo Canvas de 320×320.
- components/game conserva HUD, controles, cartas, habilidades, pausa y
  resultados; solo recibe el nuevo snapshot de valor/longitud.

Vite genera dist/. TanStack Router usa hash history. Electron abre dist/index.html;
Capacitor empaqueta la misma salida. El progreso permanece local y se exporta en
JSON desde Ajustes → Datos.

No se duplica el motor ni se mantiene una implementación distinta por plataforma.
