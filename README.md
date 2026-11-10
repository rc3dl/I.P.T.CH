# Snake: Evolution — versión independiente

Esta es una copia funcional del juego original, preparada para ejecutarse fuera de la plataforma anterior y servir como **versión de referencia** para crear una segunda edición propia.

## Qué se conservó
- Juego y motor Snake.
- Campamento, niveles y modo desafío.
- Cartas, reliquias, amuletos y consumibles.
- Árbol de mejoras y economía.
- Obstáculos, peligros, mapas, habilidades y transiciones.
- Interfaz, HUD, Canvas, estilos y animaciones existentes.
- Guardado local del progreso mediante LocalStorage.

## Qué se retiró
- SDK, plugin, configuración y archivos de la plataforma anterior.
- Autenticación, MFA, OAuth y páginas de cuenta que dependían de la plataforma anterior.
- Redirecciones y consultas al backend de la plataforma anterior.
- Referencias de marca externas de la plataforma anterior.

## Requisitos
- Node.js 20.19+ o 22.12+ recomendado (por Vite 8).
- npm.

## Ejecutar localmente
```bash
npm install
npm run dev
```
Abre la dirección local que indique Vite.

## Compilar
```bash
npm run build
npm run preview
```

## Publicar en Vercel
1. Sube esta carpeta a un repositorio nuevo de GitHub.
2. En Vercel, importa ese repositorio.
3. Framework Preset: Vite.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Deploy.

No hacen falta variables de entorno ni una base de datos para esta versión. El progreso se conserva en el navegador donde juegas, mediante LocalStorage. Si más adelante quieres sincronizar partidas entre dispositivos, puedes implementar un backend independiente en tu segunda versión.

## Crear tu segunda versión
Recomendación: conserva este proyecto intacto como `IPTCH-original-independiente` y crea otro repositorio/copia, por ejemplo `IPTCH-reconstruccion`. Así puedes comparar el comportamiento del juego original con tu implementación propia.

## Nota sobre el inicio de sesión
La autenticación la plataforma anterior se ha retirado por completo. Esta versión abre directamente el juego y utiliza guardado local. No simula cuentas ni afirma que exista autenticación online.
