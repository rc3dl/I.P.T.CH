# 02 · Motor

Archivo: src/game/engine.js. Reglas de cuadrícula, valor, economía y peligros.

## Movimiento
- Tablero normal 20×20; desafío 16×16.
- Dos giros anticipados, sin inversión de 180 grados.
- La cola libera su casilla dentro del mismo tick.
- Velocidad inicial 5,5 tps; sube suavemente hasta 7 (Pradera) o 8 (Cuevas)
  durante 15 segundos al comenzar la partida.
- Espacio/E activan habilidades; Escape/P pausa.

## Valor
L = segmentos físicos. w = valor por segmento. V = L × w.
T = 10 × 3^(nivel−1). La trampilla abre con V ≥ T y L ≥ 5, permanece abierta
y limita T si el requisito supera el 25 % de casillas libres.

## Manzanas, combos y monedas
Una manzana normal siempre está disponible; las doradas tienen 8 % de aparición
y caducan a 60 ticks; las cristalinas 3 % y caducan a 80. El combo dura 25 ticks,
con multiplicadores ×1/×2/×3/×5/×10. La selección de cartas pausa ese reloj.

## Mapas
Diez mapas manuales, obstáculos móviles (7 y 9), temporales con aviso (8) y un
barredor con brecha (10). El modo reto usa 16×16; la campaña normal usa 20×20.
