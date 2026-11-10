# Rutas y navegación

TanStack Router con rutas por archivo. `src/routes/_game.jsx` es un layout **sin
segmento** (`/`) que aporta perfil, ajustes y cabecera.

## Mapa de pantallas

| URL | Archivo | Contenido |
| --- | --- | --- |
| `/` | `routes/_game/index.jsx` | Campamento |
| `/jugar` | `routes/_game/jugar.jsx` | Partida (sin cabecera) |
| `/arbol` | `routes/_game/arbol.jsx` | Árbol de mejoras |
| `/reliquias` | `routes/_game/reliquias.jsx` | Reliquias y amuletos |
| `/tienda` | `routes/_game/tienda.jsx` | Consumibles |
| `/bitacora` | `routes/_game/bitacora.jsx` | Historial de partidas |
| `/codice` | `routes/_game/codice.jsx` | Todas las cartas |
| `/ayuda` | `routes/_game/ayuda.jsx` | Cómo se juega |
| `/ajustes` | `routes/_game/ajustes.jsx` | Configuración |
| `/cerebro` | `routes/_game/cerebro.jsx` | Lector de notas |

## Estructura del layout

```mermaid
flowchart TB
  L[_game.jsx<br/>ssr:false] --> G[GameProvider]
  G --> S[SettingsProvider]
  S --> F[GameFrame]
  F -->|si no es /jugar| H[CampHeader]
  F --> O[Outlet]
```

`ssr: false` porque todo depende de canvas, teclado y localStorage.

## Reglas

1. **Una URL por pantalla.** No hay pestañas internas con `?tab=`.
2. La navegación usa `<Link to="...">`, nunca `<a href>`.
3. Las pantallas internas usan `PageShell` para cabecera coherente.
4. Un componente nuevo no crea ruta si ya existe una pantalla que lo aloja.
5. Nada de números de versión ni enlaces sueltos en el layout: la cabecera
   contiene navegación, sonido y acceso a ajustes.

## Añadir una pantalla

1. Crea `src/routes/_game/<nombre>.jsx` con `createFileRoute("/_game/<nombre>")`.
2. Envuelve el contenido en `PageShell` con título y subtítulo.
3. Añade el enlace en `CampHeader` (`NAV` o `EXTRAS`) o en `MenuGrid`.
4. Documenta la ruta en esta nota y en el CHANGELOG.
