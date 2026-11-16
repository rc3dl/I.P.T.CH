# Rutas y navegación

La interfaz usa TanStack Router con rutas generadas desde src/routes y hash
history. Así funciona desde file:// en Electron y desde el origen local de
Capacitor. index.html es la entrada estática que Vite compila en dist/.

No hay rutas API, SSR ni funciones de servidor. Para añadir una pantalla, crea su
archivo en src/routes y el plugin genera routeTree.gen.ts durante el build.
