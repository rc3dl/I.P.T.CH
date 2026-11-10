# Motor de juego

`src/game/engine.js` — reglas puras, sin DOM. Cada función recibe `run` (objeto
mutable) y devuelve el mismo `run` para encadenar.

## Ciclo de vida de una partida

```mermaid
stateDiagram-v2
  [*] --> play: createRun()
  play --> offer: 4 manzanas
  offer --> play: takeCard / skipOffer
  play --> clear: longitud objetivo + portal
  clear --> play: continueRun() (siguiente nivel)
  play --> dead: choque o peligro
  clear --> won: nivel 10 superado
  dead --> [*]
  won --> [*]
```

Fases reales: `play`, `offer`, `clear`, `dead`, `won`.

## El tick

`tick(run)` hace, en este orden:

1. Consume la cola de giros (`queue`), máximo 2 pendientes.
2. Comprueba el peligro: si cubre la nueva cabeza → muerte.
3. Detecta manzanas, aplica crecimiento y monedas.
4. Actualiza racha (combo) y avanza el reloj del peligro.
5. Recalcula velocidad (`runTps`).

`runTps(run)` = `baseSpeed(level) × mod.speed`, con límites en `CONFIG.speed`.

## Peligro

El peligro es una **fila/columna que avanza** desde un borde.

| Campo | Significado |
| --- | --- |
| `edge` | Borde por el que entra (`top`, `bottom`, `left`, `right`) |
| `rows` | Filas ya cubiertas |
| `clock` | Ticks desde el último avance |
| `interval` | Ticks entre avances (`hazardInterval`) |
| `freeze` | Ticks congelado por una carta |

- `hazardCovered(run, x, y)` dice si una celda está tomada.
- `hazardDistance(run, x, y)` devuelve la distancia al frente (bonus de monedas).
- La carta/efecto *retroceso* resta filas (`rows`), nunca puede bajar de 0.

## Economía de una manzana

```
monedas = CONFIG.apples.coins[kind]
        × cercanía (1 + proximity si dist ≤ 4)
        × combo (CONFIG.combo.tiers)
        × cartas (mod.coins)
        × árbol (mod.coins del perfil)
        × reliquias
```

En código: `appleReward(run, apple)`. El redondeo ocurre al aplicar el resultado,
no en cada manzana.

## Cartas

- `buildOffer(run)` genera 3 opciones (`CONFIG.cards.offerSize`).
- Solo entran cartas no poseídas o mejorables (`cardMax` = 3 niveles).
- Las **malditas** pueden sustituir la última opción (`curseChance`).
- `takeCard`, `skipOffer`, `rerollOffer` mutan `run` y llaman a `buildOffer`.

Las cartas activas se limitan a `CONFIG.cards.maxActive` (3).

## Habilidades

- `activateAbility(run, index)` aplica el efecto de la carta de tipo habilidad.
- Cooldown y usos viven en `run.abilities[i]`.
- Nunca se llama desde dentro de un render: la UI la invoca desde el manejador
  de teclado o el botón (ver [[12-Adr-decisiones]], ADR-002).

## Fin de partida

`runSummary(run)` produce el objeto que consume el guardado:
`{ level, coins, maxLevel, won, cards }`. Es la única frontera entre partida y
perfil → [[05-Guardado-y-perfil]].

## Probar sin jugar

En desarrollo, `RunScreen` expone `window.__run` para inspeccionar el estado
desde la consola. Solo existe con `import.meta.env.DEV`.
