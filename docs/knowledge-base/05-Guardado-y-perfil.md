# Guardado y perfil

El progreso vive **solo en el navegador** (`localStorage`). No hay cuentas ni
servidor: por eso Ajustes incluye borrado explícito con confirmación.

## Claves

| Clave | Contenido | Módulo |
| --- | --- | --- |
| `serpiente_evolucion_v2` | Perfil: monedas, árbol, reliquias, récords, bitácora | `game/save.js` |
| `serpiente_evolucion_settings_v1` | Preferencias del jugador | `game/settings.js` |

`SAVE_VERSION = 2`. Si cambia la forma del perfil, se sube la versión y se
escribe una migración en `sanitize`.

## Por qué `sanitize`

Un guardado antiguo o manipulado **nunca debe romper el juego**. `sanitize(raw)`
reconstruye el perfil campo a campo:

- números → enteros ≥ 0 (`coins`, `runs`, `bestScore`…),
- `tree` → solo nodos conocidos y ≤ su máximo,
- `relics` → solo ids existentes,
- `loadout` → ajustado a los slots permitidos,
- `log` → máximo 12 entradas saneadas.

Cualquier campo desconocido se conserva pero no se usa como verdad.

## Escritura

```mermaid
flowchart LR
  RUN[runSummary] --> APPLY[applyRunResult]
  APPLY --> NEW[perfil nuevo]
  NEW --> COMMIT[game-store.commit]
  COMMIT --> SAVE[saveProfile]
```

- `applyRunResult(profile, result)` devuelve un **perfil nuevo** (nunca muta).
- `game-store.commit` guarda y actualiza el estado de React.
- `wipeProfile()` borra la clave; el siguiente arranque crea un perfil por
  defecto (`defaultProfile`).

## Qué entra en un resultado de partida

```js
{ level, coins, maxLevel, won, cards }
```

- `coins` = monedas de la partida (incluye bonus de nivel y victoria).
- `cards` = ids vistos, para el Códice.

## Recompensas por nivel

`CONFIG.economy`:

- `perLevel` × número de nivel al superar cada nivel,
- `victory` por terminar la campaña,
- `interest` aplicado por la carta Interés.

## Riesgos conocidos

- Modo privado o borrado de datos del sitio ⇒ progreso perdido (avisado en
  Ajustes → Datos).
- Cambiar de dispositivo no migra nada: no hay nube.
