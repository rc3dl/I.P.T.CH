# 01 · Arquitectura local

~~~
src/
  game/          motor, contenido, balance, mapas y guardado
  components/    tablero, HUD, cartas, campamento y ajustes
  routes/        navegación entre pantallas
  lib/           estado compartido React
  vault/         notas breves
electron/
  main.cjs       ventana y diálogos de archivos para Windows
  preload.cjs    puente IPC limitado
capacitor.config.json
index.html
~~~

## Flujo

Vite compila una salida estática y Electron/Capacitor cargan el mismo juego.
El motor, las cartas y las reglas no se duplican por plataforma. El renderer
conserva los sprites y escala el reto 16×16 dentro del Canvas habitual 320×320.

## Regla de oro

- src/game no importa React ni componentes.
- Los componentes modifican el perfil mediante GameProvider.commit().
- save.js conserva el formato del perfil.
- backup.js valida y sanea la transferencia.
- Los cambios de movilidad se mantienen en engine.js/maps.js/config.js.
