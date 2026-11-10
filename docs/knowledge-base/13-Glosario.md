# Glosario

## Juego

| Término | Significado |
| --- | --- |
| Manzana | Recompensa del tablero: monedas + crecimiento |
| Portal | Salida del nivel; se abre al alcanzar la longitud objetivo |
| Peligro | Fila/columna que avanza y mata al tocarla |
| Racha (combo) | Cadena de manzanas rápidas; multiplica monedas |
| Carta | Mejora de la partida, con niveles I–III |
| Maldita | Carta potente con un coste |
| Reliquia | Objeto equipado antes de la partida |
| Amuleto | Modificador de arranque |
| Consumible | Objeto de un solo uso que se gasta al empezar |
| Árbol | Mejoras permanentes compradas con monedas |
| Reto | Modo más difícil: sin escudos y peligro más rápido |
| Bitácora | Historial de las últimas partidas |

## Código

| Término | Significado |
| --- | --- |
| `run` | Estado mutable de una partida |
| Tick | Paso lógico del motor |
| Snapshot | Copia ligera del `run` para la interfaz |
| `mod` | Modificadores acumulados (cartas, árbol, reliquias) |
| `fx` | Efectos visuales: partículas y sacudida |
| Fase | `play`, `offer`, `clear`, `dead`, `won` |
| Perfil | Datos que sobreviven entre partidas |
| Ajustes | Preferencias que no son progreso |
| Bóveda | Esta carpeta de notas para Obsidian |

## Convenciones de código

- Funciones del motor: verbo + objeto (`takeCard`, `buildOffer`).
- Componentes: PascalCase, un componente por archivo.
- Rutas: un archivo por URL en `src/routes/_game/`.
- Comentarios: explican el **por qué**; los nombres ya explican el qué.

## Enlaces útiles

[[01-Arquitectura]] · [[02-Motor-de-juego]] · [[06-Ajustes-y-preferencias]] ·
[[07-Estilo-pixel]] · [[12-Adr-decisiones]]
