# Arquitectura local

El motor no conoce las plataformas. src/game contiene las reglas y los datos;
React presenta la interfaz; Electron y Capacitor aportan el contenedor nativo y
las operaciones de archivo.

~~~mermaid
flowchart TB
  subgraph Juego["Lógica común"]
    CFG[config.js]
    CNT[content.js]
    ENG[engine.js]
    SAVE[save.js]
    BACKUP[backup.js]
  end
  subgraph UI["Interfaz React"]
    ROUTES[routes]
    CAMP[camp]
    GAME[game UI]
    SETTINGS[settings]
    STORES[stores React]
  end
  subgraph Apps["Distribución local"]
    VITE[Vite: dist estático]
    ELECTRON[Electron: Windows]
    CAP[Capacitor: Android]
  end
  CFG --> ENG
  CNT --> ENG
  ENG --> GAME
  SAVE --> STORES
  BACKUP --> SETTINGS
  ROUTES --> CAMP
  ROUTES --> GAME
  ROUTES --> SETTINGS
  VITE --> ELECTRON
  VITE --> CAP
~~~

Vite genera dist/. TanStack Router usa hash history para no necesitar un servidor.
Electron abre dist/index.html y expone dos operaciones de archivos controladas
por preload. Capacitor empaqueta el mismo dist/ y usa Filesystem + Share.

El flujo es: compilar una vez → cargar el mismo juego en la plataforma → leer
perfil y preferencias desde localStorage → ejecutar motor y renderer → permitir
exportar una copia JSON. No existe backend ni sincronización automática.
