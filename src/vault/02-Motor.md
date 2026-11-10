# 02 · Motor

Archivo: `src/game/engine.js`. Reglas puras, sin dibujo y sin guardado.

## El tick

Un **tick** = un paso de la serpiente. La velocidad se mide en ticks por segundo:

```
tps = baseSpeed(nivel) × mod.speed × (impulso ? 1,5 : 1) × (freno ? 0,5 : 1)
```

`RunScreen` acumula tiempo real y ejecuta `tick()` tantas veces como haga falta.
Si el jugador pulsa dos flechas muy rápido, se guardan en `run.queue` (máximo 2).

## Orden de un tick

1. Bajar recargas de habilidades y contadores (impulso, freno, combo).
2. Aplicar el giro pendiente (no se permite girar 180°).
3. Calcular la casilla destino.
4. Colisiones: borde, muro, cuerpo, peligro.
5. Mover: quitar la cola salvo que haya manzana.
6. Comer (monedas + segmentos) y generar otra manzana.
7. Avanzar el reloj del peligro.
8. Caducar manzanas viejas.
9. Comprobar el portal.

## Margen de gracia

Si el destino choca pero hay un giro en cola que lo salva, se aplica ese giro.
Es el equivalente a "coyote time" en plataformas: perdona el clic tardío.

## El peligro (derrumbe / lava)

- Elige un borde al azar al empezar el nivel.
- Cada `hazard.interval` ticks cubre una fila entera.
- `warn` = ticks de aviso: el renderizador pinta la siguiente fila pulsando.
- Si la cabeza queda cubierta: fin de partida.
- El escudo te salva una vez y empuja el frente 2 filas hacia atrás.

## Monedas

```
monedas = base(kind) × cercanía × combo × mod.coins × (1 + perApple·manzanas) × (1 + segBonus·longitud)
```

- `base`: normal 1, dorada 5, cristalina 3.
- `cercanía`: ×1,35 si la manzana cae a 4 casillas o menos del frente.
- `combo`: ×1,6 / ×2,2 / ×3 según la racha.
- Al superar el nivel se suma `12 × nivel + interés + botín de salida`.

## Cartas

- Una oferta cada 4 manzanas (`CONFIG.cards.every`).
- Máximo 3 cartas activas distintas; cada carta llega a nivel III.
- 12 % de probabilidad de que una carta sea **maldita** (mucho poder, un precio).
- Las ofertas se pueden relanzar si tienes relanzamientos.

## Fases

`play` → `offer` → `play` → `clear` → nivel siguiente → … → `won` / `dead`.

Ver también: [[03-Contenido]] · [[01-Arquitectura]].
