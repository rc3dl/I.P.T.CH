# Ajustes y preferencias

Los ajustes **no son progreso**: se pueden borrar sin perder monedas y no
cambian reglas del juego, solo comodidad y presentación.

## Dónde vive cada cosa

```mermaid
flowchart LR
  S[game/settings.js<br/>defaults + sanitize] --> P[lib/settings-store.jsx]
  P --> R[RunScreen]
  P --> PA[PauseOverlay]
  P --> AJ[/ajustes]
  P --> L[_game layout<br/>data-motion]
```

`SettingsProvider` se monta **dentro** de `GameProvider` en `src/routes/_game.jsx`,
por encima de cualquier pantalla.

## Ajustes disponibles

| Ajuste | Valores | Efecto real |
| --- | --- | --- |
| `showHints` | sí/no | Avisos bajo el HUD |
| `countdown` | sí/no | 3·2·1 inicial antes de moverse |
| `confirmRestart` | sí/no | Confirmación al reiniciar en pausa |
| `confirmAbandon` | sí/no | Confirmación al abandonar |
| `motion` | normal/reducido | `data-motion` apaga animaciones CSS |
| `particles` | altas/bajas/off | `particlesScale()` en `burst()` |
| `screenShake` | sí/no | `fx.shake` al morir |
| `volume` | 0–1 | `setVolume()` del sintetizador |
| `keys` | teclas | Direcciones; **WASD siempre activo** |

## Cómo se aplican sin reiniciar la partida

`RunScreen` guarda los ajustes en `prefsRef`. El bucle de juego lee `prefsRef`
en lugar de `settings`: si se leyera `settings` directamente, cada cambio
reiniciaría los efectos del bucle.

```js
useEffect(() => { prefsRef.current = settings; }, [settings]);
```

## Teclas

- `normalizeKey(event)` convierte el evento a la forma guardada (`arrowup`,
  `space`, `w`…).
- Asignar una tecla ya usada devuelve la otra dirección a su valor por defecto:
  nunca hay dos acciones con la misma tecla.
- `Esc` cancela la captura.

## Dónde se editan los ajustes

- **Pantalla completa:** `/ajustes` (cabecera del campamento → ⚙ o pestaña
  *Ajustes*).
- **Versión embebida:** la pausa de la partida (`PauseOverlay` → ⚙ Ajustes),
  sin salir de la partida.
- **Atajos rápidos en la pausa:** sonido, partículas y sacudida.

## Reglas

1. Todo ajuste nuevo debe pasar por `sanitizeSettings` (un valor imposible no
   debe romper el juego).
2. Nunca escribir la clave de localStorage desde un componente.
3. Si un ajuste cambia el rendimiento, debe poder desactivarse.
