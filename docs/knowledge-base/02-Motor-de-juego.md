# Motor de juego

src/game/engine.js mantiene un objeto run mutable. Los estados son play, offer,
clear, dead y won. Las elecciones de cartas y los resultados detienen los ticks.

## Movimiento
- Cuadrícula de 20×20; reto opcional 16×16.
- Dos giros anticipados, sin giro de 180 grados.
- La colisión con la cola es válida si esa cola abandona la celda en el mismo tick.
- Al chocar con un muro o borde, hay 70 ms de margen para corregir el giro; las mejoras de gracia multiplican esa ventana. El escudo, si absorbe el choque, busca una salida con mayor espacio libre.
- La adaptación de velocidad comienza en 5,5 tps y alcanza 7 tps en Pradera o
  8 tps en Cuevas durante los primeros 15 segundos de la partida.
- Espacio y E activan las dos habilidades activas; Escape/P pausa.

## Valor y salida
L es el número real de segmentos. w es el valor de cada segmento:
w = valor permanente × 2^(nivel-1) × multiplicadores de carta/consumible.
V = L × w. El objetivo T = 10 × 3^(nivel-1), ajustado si el tamaño de arena
exigiría más del 25 % de las casillas libres. La trampilla se abre cuando V ≥ T
y L ≥ 5 y permanece abierta hasta el final del nivel.

## Manzanas y economía
Hay una manzana normal garantizada. Las especiales son doradas (8 %, 60 ticks)
y cristalinas (3 %, 80 ticks). Se colocan en celdas libres, conectadas y con
espacio de maniobra. Los combos se miden en ticks y no avanzan mientras se
elige una carta. La recompensa combina tipo, combo, mejoras, zona y desafío.

## Mapas y peligros
Las plantillas se varían de forma reproducible con una semilla por partida:
los niveles 3–6 admiten rotaciones/reflejos y los niveles 7–10 varían la posición
de obstáculos o brechas dentro de límites seguros. El motor vuelve a calcular
inicio y salida alcanzable; si una plantilla futura falla, usa una arena abierta.
El reto usa 16×16; la campaña normal usa 20×20. Se conservan los cinco biomas.

## Resultados
El desglose separa monedas de manzanas, combos, niveles y victoria. El perfil
persiste con la clave y versión existentes; no se reinicia ni se cambia su formato.
