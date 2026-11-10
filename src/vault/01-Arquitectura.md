# 01 · Arquitectura

## Mapa de archivos

```
src/
  game/            ← el juego puro (sin React, sin DOM)
    config.js      números y balance
    content.js     cartas, reliquias, amuletos, consumibles, biomas
    maps.js        laberintos escritos a mano
    tree.js        árbol de mejoras permanente
    save.js        perfil + localStorage
    engine.js      reglas: tick, colisiones, peligro, cartas
    renderer.js    dibujo del tablero en canvas (pixel art)
    sfx.js         sonidos generados con Web Audio
    format.js      números formateados en español
  components/
    game/          tablero, HUD, cartas, overlays, pantalla de partida
    camp/          campamento, tienda, árbol, equipo
    screens/       bitácora, códice, ayuda, cerebro
  routes/          una ruta por pantalla (TanStack Router)
  lib/game-store  estado compartido (perfil + partida en curso)
  vault/           estas notas
```

## Flujo de datos

```
jugador pulsa JUGAR
      │
      ▼
CampScreen  ──descarta consumibles──▶  GameProvider.beginRun(options)
      │                                        │
      │                                        ▼
      │                                   /jugar (RunScreen)
      │                                        │
      │                        createRun(options) ──▶ run (objeto mutable)
      │                                        │
      │                         bucle rAF: tick() + draw()
      │                                        │
      └──── finishRun(resumen) ◀── fase 'dead' o 'won'
                     │
                     ▼
             save.js applyRunResult → localStorage
```

## Regla de oro

- `src/game/*` **nunca** importa React.
- Los componentes **nunca** modifican el perfil directamente: usan `commit()`
  del `GameProvider`, que guarda en disco.
- `run` es mutable a propósito (rendimiento). React solo recibe `snapshotOf(run)`.

Ver también: [[02-Motor]] · [[04-Estilo-pixel]].
