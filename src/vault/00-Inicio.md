# 00 · Inicio — Snake Evolution

Estas notas explican el motor, las reglas, el estilo y la arquitectura.

## Qué es
Roguelike de serpiente en pixel art: come manzanas, crece, elige cartas y escapa
del peligro. Tiene diez niveles, cinco biomas, reliquias, amuletos, consumibles y
un campamento con mejoras.

## Plataformas
El mismo código se ejecuta en Windows con Electron y Android con Capacitor.
No hay cuenta ni servidor; el juego funciona sin conexión. El progreso se guarda
en el dispositivo y se transfiere con una copia JSON desde Ajustes → Datos.

## Mapa
- [[01-Arquitectura]] · estructura y flujo entre plataformas.
- [[02-Motor]] · reglas del juego.
- [[03-Contenido]] · cartas, biomas, mapas y reliquias.
- [[04-Estilo-pixel]] · paleta y reglas visuales.
- [[05-Roadmap]] · siguientes ideas.

## Versión 1.3.0
Arranque estático Vite, contenedor Electron, configuración Capacitor y copias JSON.
Se conserva el motor y el contenido de la versión anterior.
