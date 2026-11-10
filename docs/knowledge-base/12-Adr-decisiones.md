# ADR — decisiones de arquitectura

Registro corto de decisiones que no deben revertirse sin motivo.

## ADR-001 · Lógica separada de la interfaz

**Decisión:** `src/game/*` no importa React ni toca el DOM.
**Motivo:** el motor se puede balancear y probar sin navegador; el rediseño
visual no toca reglas.
**Consecuencia:** la UI recibe snapshots y llama funciones imperativas.

## ADR-002 · Funciones del motor con nombre de acción

**Decisión:** `activateAbility(run, index)` en lugar de `useAbility(...)`.
**Motivo:** el prefijo `use` activa las reglas de hooks de React y provoca errores
de lint al llamarla desde callbacks o desde el bucle.
**Consecuencia:** ninguna función de `game/` empieza por `use`.

## ADR-003 · Un solo ritmo de simulación

**Decisión:** el motor avanza por *ticks* y el canvas por frames; React recibe un
snapshot cada ~80 ms.
**Motivo:** evita re-renderizar el árbol 60 veces por segundo y hace que la
velocidad sea independiente de los FPS.

## ADR-004 · Guardado local y saneado

**Decisión:** perfil en `localStorage` con `sanitize` al cargar y versión de
guardado.
**Motivo:** cero fricción de registro; un guardado antiguo no debe romper nada.
**Consecuencia:** sin sincronización entre dispositivos (ver [[11-Roadmap]]).

## ADR-005 · Estilo en CSS, no en JSX

**Decisión:** paneles, botones y medidores son clases en `src/index.css`.
**Motivo:** un solo sitio para cambiar el look; los componentes quedan legibles.
**Consecuencia:** añadir una variante visual es añadir CSS, no condicionales.

## ADR-006 · Ajustes separados del progreso

**Decisión:** clave de localStorage propia y `SettingsProvider` distinto de
`GameProvider`.
**Motivo:** borrar ajustes no debe tocar monedas; y se pueden leer antes de
iniciar una partida.

## ADR-007 · Los ajustes se leen desde una ref en la partida

**Decisión:** `prefsRef.current` dentro de `RunScreen`.
**Motivo:** si los efectos dependieran del objeto `settings`, cambiar el volumen
reiniciaría el bucle de juego y las partículas.

## ADR-008 · Versión centralizada

**Decisión:** `src/config/version.js` es la única fuente de versión e historial.
**Motivo:** la versión aparece en tres sitios; escribirla tres veces garantiza
que se desincronice.
