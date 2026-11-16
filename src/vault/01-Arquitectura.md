# 01 · Arquitectura local

~~~
src/
  game/          motor, contenido, balance, guardado y backup JSON
  components/    tablero, HUD, cartas, campamento y ajustes
  routes/        navegación entre pantallas
  lib/           estado React
  vault/         notas del proyecto
electron/
  main.cjs       ventana y diálogos de archivos
  preload.cjs    puente IPC limitado
capacitor.config.json
index.html
~~~

## Flujo

~~~
Vite compila el proyecto
        |
        v
   dist estático
     /      \
    v        v
 Electron  Capacitor
 Windows   Android
     \      /
      v    v
   Mismo juego React
         |
         v
  Motor y guardado local
~~~

## Regla de oro
- src/game no importa React ni componentes.
- Los componentes modifican el perfil mediante GameProvider.commit().
- save.js conserva el formato del perfil.
- backup.js valida y sanea la transferencia.
- Las plataformas solo aportan funciones nativas.
