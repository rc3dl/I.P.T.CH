# Snake Evolution — edición Pixel Mobile

Esta edición conserva el estilo pixel art y adapta la interfaz y los controles para teléfonos. No cambia el motor ni las reglas principales del juego.

## Probar en el navegador

Requisitos: Node.js 22.12 o superior (o una versión compatible con Vite 8) y npm.

```bash
npm install
npm run build
npm run dev
```

Abre la dirección local que indique Vite. Para probar controles táctiles desde un teléfono, el ordenador y el teléfono deben estar en la misma red; utiliza la dirección de red que muestre Vite.

## Preparar Android

Instala Android Studio y el Android SDK. Desde la carpeta del proyecto: 

```bash
npm install
npm run android:init
npm run android:sync
npm run android:open
```

`android:init` se ejecuta una sola vez, porque crea la carpeta `android`. Después de modificar la aplicación web, ejecuta `npm run android:sync` y compila desde Android Studio.

También hay un workflow manual en `.github/workflows/android-apk.yml` para generar un APK de depuración en GitHub Actions.

## Controles en teléfono

- Desliza el dedo sobre el tablero para cambiar de dirección.
- La dirección se procesa solo durante la partida; los menús, cartas y botones mantienen sus propios toques.
- Las habilidades y opciones de cartas se activan tocando sus botones.
- Pausa y Abandonar están en la franja inferior.

## Diseño adaptable

El campamento pasa a una columna desplazable en vertical; la partida prioriza el tablero cuadrado y mantiene HUD compacto. No hay cruceta superpuesta al tablero. En horizontal, el tablero utiliza el espacio central y la cruceta se compacta. Se respetan las áreas seguras del dispositivo.
