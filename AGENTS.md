# Snake Evolution — guía de desarrollo local

## Objetivo
Snake Evolution es un roguelike de serpiente en pixel art. El mismo código se
compila como aplicación de escritorio de Windows (Electron) y aplicación Android
(Capacitor). No requiere cuentas, servicios web ni conexión a Internet.

## Reglas
1. Mantener lógica y balance en src/game; no duplicarlos por plataforma.
2. No añadir autenticación, backend, analítica remota ni dependencias Base44.
3. Guardar progreso y preferencias localmente. Las copias JSON son el mecanismo
   manual para mover datos entre dispositivos.
4. Todo perfil importado debe pasar por sanitize() en src/game/save.js.
5. Toda preferencia importada debe pasar por sanitizeSettings() en src/game/settings.js.
6. Las copias deben validarse en src/game/backup.js antes de actualizar stores.
7. Mantener docs/knowledge-base y src/vault sincronizadas.
8. src/game no importa React, DOM ni componentes.
9. La navegación usa TanStack Router con hash history.

## Estructura
- src/game: motor, balance, contenido, mapas, progreso y backups.
- src/components: interfaz, campamento, tablero, HUD, cartas y ajustes.
- src/routes: pantallas; el plugin genera routeTree.gen.ts.
- src/lib: stores React.
- electron: proceso principal y puente IPC mínimo.
- docs/knowledge-base: documentación técnica.
- src/vault: notas resumidas dentro del juego.

## Comandos
npm install · npm run dev · npm run build · npm run desktop:dev ·
npm run desktop:dist · npm run android:init (una vez) ·
npm run android:sync · npm run android:open · npm run lint.

## Seguridad
Mantener contextIsolation activado y nodeIntegration desactivado en Electron.
No exponer ipcRenderer ni APIs de Node a la interfaz. Toda comunicación nativa
debe añadirse como función explícita en electron/preload.cjs y validarse en
electron/main.cjs.
