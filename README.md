# Snake Evolution

Roguelike de serpiente en pixel art, con campaña de diez niveles, cinco biomas,
cartas, reliquias, amuletos, consumibles, árbol de mejoras y campamento. El motor
y la interfaz se comparten entre Windows y Android.

## Plataforma y funcionamiento

- **Windows:** Electron empaqueta la aplicación local y genera instalador y
  versión portable.
- **Android:** Capacitor empaqueta el mismo sitio estático dentro de una app nativa.
- **Guardado:** perfil y ajustes se almacenan en el propio dispositivo.
- **Copias:** Ajustes → Datos permite exportar e importar un archivo JSON.
- **Sin servicios externos:** no hay Base44, cuenta, autenticación, servidor,
  analítica remota ni conexión necesaria para jugar.

Los datos de un dispositivo no aparecen automáticamente en el otro. Para
transferir una partida, exporta una copia JSON en el origen e impórtala en destino.

## Requisitos
- Node.js 22.12 o posterior y npm.
- Windows 10/11 de 64 bits para generar la versión de escritorio.
- Android Studio y SDK Android para compilar la app móvil.

## Preparar y probar el proyecto en otro equipo
1. Descarga el repositorio o clona la rama main y extrae el ZIP.
2. Abre PowerShell o una terminal dentro de la carpeta del proyecto.
3. Instala las dependencias con `npm install`.
4. Para probar el juego en el navegador, ejecuta `npm run dev`.
5. Abre en el navegador la dirección que muestra Vite (por defecto `http://127.0.0.1:5173`).

**Importante:** no abras `index.html` con doble clic desde el Explorador. Es la entrada que Vite procesa; el proyecto necesita el servidor local para resolver React y los módulos. Para comprobar la versión compilada, ejecuta `npm run build` y luego `npm run preview`.

## Windows
Modo desarrollo:

~~~bash
npm run desktop:dev
~~~

Generar instalador y versión portable (en Windows):

~~~bash
npm run desktop:dist
~~~

Los archivos quedan en release/. El instalador permite elegir ubicación; el
paquete portable se ejecuta sin instalación.

## Android
La plataforma nativa se genera una sola vez después de instalar dependencias:

~~~bash
npm run android:init
npm run android:sync
npm run android:open
~~~

Android Studio abre el proyecto. Desde allí puedes ejecutar en un dispositivo o
emulador y generar un APK/AAB firmado. Tras modificar el código web, ejecuta
android:sync antes de compilar.

## Guardado y copias
El progreso se conserva en el almacenamiento local de la app. En Ajustes → Datos:

- **Exportar copia JSON:** Windows abre diálogo nativo; Android abre el menú
  nativo para compartir o guardar.
- **Importar copia JSON:** permite elegir una copia anterior. El formato se valida
  y el perfil y los ajustes se sanea antes de sustituir el estado.

Conserva el archivo JSON fuera de la aplicación: es el medio para mover partidas
entre Windows y Android.

## Estructura
- src/game/: motor, contenido, mapas, balance, guardado y backups.
- src/components/: tablero, HUD, campamento, cartas y ajustes.
- src/routes/: pantallas y navegación local.
- src/lib/: stores React.
- electron/: contenedor y operaciones de archivos para Windows.
- capacitor.config.json: configuración Android.
- docs/knowledge-base/: documentación técnica.
- src/vault/: notas que se muestran dentro del juego.

Los binarios APK/EXE se generan localmente con Android Studio o electron-builder;
no se incluyen en el repositorio.
