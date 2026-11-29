# Registro de cambios — Rediseño del campamento y depuración

Fecha: 29-11-2026. Copia de seguridad del estado anterior: el ZIP original
(`Snake-Evolution-HUD-Vampire-Style.zip`) no se ha tocado.

## 1. Qué se hizo

**Rediseño visual**
- Campamento nuevo: escena nocturna con ruinas, luna, dos braseros, brasas y la
  serpiente sobre una plataforma de piedra. Cabecera con monedas, título,
  nivel máximo, poder y progreso hacia el próximo cofre.
- Navegación con iconos pixel art (Árbol, Tienda, Equipo, Cofres, Registro,
  Ayuda). Las cuatro primeras abren una hoja sobre la escena; los puntos
  rojos avisan de que hay algo que comprar o reclamar.
- Adaptado a escritorio, móvil vertical y móvil horizontal.

**Serpiente en pixel art con animación real**
- `serpiente-guardian.png` (imagen fija) ya no se usa: se eliminó.
- Spritesheet propio generado por `herramientas/generar_serpiente.py`:
  37 fotogramas de 160 × 160, 24 colores, sin semitransparencias; mismo modelo
  anatómico en todos los fotogramas.
- Clips: idle, parpadeo, amenaza, siseo, cola, ataque y regreso.
- `ControladorAnimacion` (clips, estados, transiciones, eventos) independiente
  de React, y `SecuenciaJugar` (guion de JUGAR).

**Depuración**
- Reglas de progresión sacadas de `Home.jsx` a `game/acciones.js` (funciones
  puras, comprobadas contra la lógica original).
- Eliminado código sin uso y CSS duplicado/contradictorio (ver sección 3).
- Funciones de guardado renombradas a español. **No** se renombró ninguna
  clave del guardado, así que los progresos existentes siguen cargando.

## 2. Estructura nueva

```
herramientas/generar_serpiente.py
pruebas/                         controladorAnimacion, secuenciaJugar, acciones (+ referencia/homeOriginal.js)
src/animacion/                   controladorAnimacion.js, secuenciaJugar.js
src/assets/sprites/              serpiente-guardian.png / .json
src/estilos/campamento.css
src/components/camp/             PantallaCampamento, SerpienteGuardian, EscenarioCampamento,
                                 BarraEstado, BarraNavegacion, HojaSeccion
src/components/ui/               IconoPixel.jsx, iconosPixel.js
src/game/acciones.js
```

## 3. Archivos

**Creados:** los de la estructura anterior, más `REGISTRO-DE-CAMBIOS.md`.

**Modificados**
- `src/pages/Home.jsx` — reescrito sobre `acciones.js`; nombres en español.
- `src/main.jsx` — importa `estilos/campamento.css`.
- `src/App.jsx` — sin router.
- `src/index.css` — retiradas 69 reglas/animaciones del campamento antiguo
  (había un bloque «cinematográfico» que sobrescribía al original).
- `src/game/save.js` — `loadSave→cargarGuardado`, `writeSave→guardarProgreso`,
  `resetSave→reiniciarGuardado`, `defaultSave→guardadoPorDefecto`,
  `slotCount→numeroRanurasConsumibles`, `amuletSlots→numeroRanurasAmuleto`.
- `src/components/camp/EquipmentPanel.jsx`, `ChestSlots.jsx` — se quitó el
  título interno (ahora lo muestra la hoja); el primero usa los nombres nuevos.
- `package.json` — scripts `probar` y `sprites`; dependencias retiradas:
  `react-router-dom`, `clsx`, `tailwind-merge` (solo las usaban código muerto
  y la ruta única). **Hay que ejecutar `npm install`.**
- `README.md` — estructura, animación, scripts y lista de comprobación.

**Eliminados** (se comprobó antes que nada los importaba)
`CampScreen.jsx`, `CampStatus.jsx`, `CampSnake.jsx` (sustituidos),
`ui/PixelUI.jsx` (sustituido por `IconoPixel`), `ui/ScrollToTop.jsx`,
`hooks/use-size.jsx`, `hooks/use-mobile.jsx`, `lib/authReturnTo.js`,
`lib/utils.js`, `public/images/serpiente-guardian.png`.

## 4. Cambios de comportamiento (intencionados)
1. El campamento ya no muestra árbol, tienda, equipo y cofres a la vez: se
   abren desde la barra de iconos (lo pide el nuevo diseño). Las pantallas
   Registro y Ayuda se mantienen.
2. **Enter** inicia la partida solo si no hay una hoja abierta ni un botón
   enfocado. Antes, Enter sobre un botón lo activaba *y* arrancaba la partida.
3. JUGAR ahora tarda ~1,8 s (secuencia). Cualquier tecla o clic la acelera.
4. Al quitar el router, la app ya no mostrará «404» si se aloja en una
   subcarpeta.

## 5. Funcionalidades verificadas (ejecutadas de verdad)
- **Empaquetado con esbuild** de todo el código: sin errores de sintaxis ni
  importaciones rotas.
- **36 pruebas automáticas** (`npm run probar`), todas correctas:
  - Controlador: coherencia clips↔estados↔hoja, bucle de reposo, impacto una
    sola vez, estados que se mantienen, variaciones, estado desconocido, pausa,
    saltos de tiempo grandes.
  - Secuencia: orden de fases, dura < 2,5 s, no se duplica, saltar, reducir
    movimiento, cancelar.
  - Acciones: comparación con la lógica original de `Home.jsx` en 5 guardados
    distintos y todos los ids de amuletos, consumibles, nodos del árbol y
    cofres (resultados idénticos); ida y vuelta de guardado; guardado corrupto.
- **Chromium** (sin errores ni avisos en consola en ninguna ejecución):
  - Campamento en 1280×720, 390×844 (táctil) y 844×390.
  - JUGAR: fases amenaza → siseo → embestida → impacto → transición, partida
    iniciada una sola vez (también con doble pulsación).
  - Comprar en la tienda, abrir un cofre y persistencia tras recargar
    (servido por HTTP).
  - Hojas de árbol, tienda y equipo; Escape las cierra; avisos de novedad.
  - Enter con botón enfocado / sin foco; pantalla de Registro.
  - Cruceta táctil visible y sin errores al tocarla.
- Spritesheet: 24 colores, alfa solo 0/255, ningún fotograma toca el borde.

## 6. Lo que NO se pudo comprobar
- `npm install`, `npm run build` (Vite), `npm run lint` y la APK: no hay red
  en el entorno de trabajo. La prueba se hizo con esbuild, un sustituto de
  `lucide-react` (los iconos de interfaz, p. ej. la X, salían como cuadrados),
  Tailwind 4 en lugar de la 3 y sin las fuentes. **Hay que hacer
  `npm install && npm run build` y mirar el campamento con las fuentes reales.**
- Pruebas en un teléfono real.
- Que la cruceta *cambie la dirección*: se comprobó que los toques no dan
  errores, no el efecto sobre la serpiente de la partida.
- Las mecánicas de la partida (mapas, cartas, combos, obstáculos…). El motor
  y el renderizado **no se modificaron**, pero no se ejecutaron más allá de
  arrancar una partida.
- React: el proyecto declara la 18; la prueba usó la 19.

## 7. Pendientes y hallazgos de la auditoría
1. `game/engine.js` (1631 líneas) y `game/renderer.js` (865) no se
   simplificaron: no existen pruebas del motor y refactorizarlo sin ellas
   rompería la regla de «no perder funcionalidad». Siguiente paso
   recomendado: escribir pruebas del motor con un generador aleatorio
   fijo y después dividirlo (movimiento, colisiones, cartas, progresión).
2. Siguen en inglés muchos identificadores del motor y propiedades entre
   componentes (`onBuyNode`, `runOptions`, `levelState`…) y las claves del
   guardado (deben conservarse por compatibilidad). Se tradujo lo nuevo y lo
   tocado.
3. `CONFIG.debug.enabled` está en `true`: el motor imprime en consola cada
   muerte y cada choque con margen. Conviene ponerlo en `false` para
   publicar (no se cambió: es un valor de configuración).
4. Posible fallo existente (conservado a propósito): al quitar el amuleto
   principal, `amuletSelected` queda en `null`.
5. Restos del andamiaje: `components.json` (shadcn), `tailwindcss-animate` en
   `tailwind.config.cjs` y `README-MOBILE.md` duplican información.
6. Los componentes del campamento que no se tocaron (`CampShop`,
   `EquipmentPanel`, `ChestSlots`, `SkillTreePanel`, `TreeNode`, `NodeDetail`)
   conservan nombres en inglés.
7. En móvil horizontal la serpiente se ve a escala 2 (la altura útil es
   pequeña); en vertical, a escala 2 en pantallas de ~390 px de ancho.


## Adaptación móvil y rendimiento Android — 29/11/2026

- Reorganicé la cabecera y la navegación del campamento para teléfonos: accesos en dos filas, botones con área táctil mayor y tipografía adaptable.
- Ajusté las hojas de Tienda, Equipo, Cofres y Árbol para que respeten el alto disponible, tengan desplazamiento interno y no desborden el ancho de la pantalla.
- Eliminé la cruceta direccional en pantalla. En Android, el jugador cambia de dirección deslizando sobre el tablero; las habilidades, pausa y abandono siguen siendo botones.
- Actualicé la ayuda y la documentación para describir los controles nuevos.
- Reduje el coste gráfico móvil: Canvas con DPR máximo de 1,5, render del tablero limitado a unos 40 FPS y partículas del campamento reducidas a 48 con actualización de 30 FPS.
- La simulación y los ticks del motor conservan su reloj independiente; los cambios afectan al renderizado, no a las reglas de juego.
- Verificación local: ESLint sobre `src`, análisis sintáctico de ambos CSS y 18 pruebas de animación/secuencia correctas. La compilación Vite y la prueba de acciones quedaron bloqueadas por dependencias ausentes en el entorno (`rolldown` nativo y `esbuild`); falta verificar en un emulador y teléfono físicos.
