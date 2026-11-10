# Arquitectura

## Principio rector

**La lógica no sabe que existe la pantalla.** `src/game/*` son módulos puros
(sin React, sin DOM); `src/components/*` los consume. Así el motor se puede
probar, balancear y reutilizar sin tocar la interfaz.

## Capas

```mermaid
flowchart TB
  subgraph Datos["Datos puros (src/game)"]
    CFG[config.js]
    CNT[content.js]
    TR[tree.js]
    MAP[maps.js]
    SAVE[save.js]
  end
  subgraph Reglas
    ENG[engine.js]
  end
  subgraph Presentacion
    REN[renderer.js]
    UI[components/game]
    CAMP[components/camp]
    SET[components/settings]
  end
  subgraph Estado["React"]
    GS[lib/game-store.jsx]
    SS[lib/settings-store.jsx]
  end

  CFG --> ENG
  CNT --> ENG
  TR --> ENG
  MAP --> ENG
  CFG --> REN
  ENG --> REN
  ENG --> UI
  SAVE --> GS
  GS --> CAMP
  GS --> UI
  SS --> UI
  SS --> SET
```

## Carpetas

| Ruta | Responsabilidad |
| --- | --- |
| `src/game/config.js` | Todos los números de balance |
| `src/game/content.js` | Cartas, reliquias, amuletos, consumibles, biomas |
| `src/game/engine.js` | Reglas y ciclo de la partida |
| `src/game/renderer.js` | Dibujo del tablero en canvas |
| `src/game/maps.js` | Laberintos por nivel |
| `src/game/save.js` | Perfil, saneado y resultado de partida |
| `src/game/settings.js` | Preferencias del jugador |
| `src/game/sfx.js` | Sonido sintetizado (Web Audio) |
| `src/lib/game-store.jsx` | Contexto de perfil y partida |
| `src/lib/settings-store.jsx` | Contexto de ajustes |
| `src/components/camp/*` | Campamento (preparación) |
| `src/components/game/*` | Partida, HUD, cartas, overlays |
| `src/components/settings/*` | Pantalla de ajustes |
| `src/routes/*` | Una URL por pantalla |

## Flujo de datos de una partida

```mermaid
sequenceDiagram
  participant U as Jugador
  participant R as RunScreen
  participant E as engine
  participant C as canvas
  participant S as game-store

  U->>R: pulsa Jugar (campamento)
  R->>E: createRun(opciones)
  loop cada frame (60 fps)
    R->>E: tick(run) según runTps
    R->>C: draw(ctx, run, fx)
    R->>R: setSnap(cada 80 ms)
  end
  R->>S: finishRun(runSummary(run))
  S->>S: applyRunResult + saveProfile
```

### Por qué dos ritmos

El motor avanza a *ticks por segundo* (velocidad de la serpiente) y el dibujo a
60 fps. React recibe un **snapshot ligero** cada ~80 ms para que el HUD no
re-renderice el árbol completo en cada frame. Ver [[02-Motor-de-juego]].

## Reglas de dependencia

- `game/*` nunca importa de `components/*` ni de `lib/*`.
- Un componente puede importar de `game/*` y de `lib/*`.
- `lib/game-store.jsx` es el **único** lugar que escribe el perfil guardado.
- `save.js` es el **único** lugar que serializa a localStorage.

Se refuerza en [[12-Adr-decisiones]].
