# 03 · Contenido

## Añadir una carta

En `src/game/content.js`, dentro de `CARDS`:

```js
miCarta: {
  id: "miCarta", name: "Mi carta", type: "Valor", rarity: "rara", icon: "◆",
  levels: [
    { coins: 1.4, desc: "Monedas ×1,4" },
    { coins: 1.8, desc: "Monedas ×1,8" },
    { coins: 2.2, desc: "Monedas ×2,2" },
  ],
},
```

Aparece sola en las ofertas. Si usas un `mod` que ya existe, no hay que tocar el
motor. Lista completa de mods al principio del archivo.

Para una habilidad activa añade `kind: "active"` y `ability: "dash" | "brake" |
"freeze" | "trim"`, y en cada nivel `{ dur, cd }` o `{ uses }`.

## Añadir un bioma

En `BIOMES`:

```js
miBioma: {
  id: "miBioma", name: "Nombre", hazardName: "Nombre del peligro", blurb: "…",
  hazardSpeed: 1.1,               // >1 = peligro más rápido
  palette: { bg, bg2, grid, wall, wallTop, hazard, hazardTop, accent, glow },
},
```

Y asígnalo a un rango de niveles en `BIOME_PLAN` (`config.js`).

## Añadir un mapa

En `src/game/maps.js`, dentro de `MAPS`, usando `fromRows`:

```js
fromRows([
  [4, "..####..........##.."],
  [10, "##..........####...."],
]),
```

Reglas: 20 caracteres por fila, nada de bordes cerrados, nada de bolsas de una
casilla. El juego rota los mapas según el nivel.

## Añadir una reliquia

```js
miReliquia: { id, name, icon, color, desc, mods: { coins: 1.15 } },
```

Se consigue automáticamente en los cofres (elige entre las que aún no tienes).

## Añadir una mejora permanente

En `tree.js`:

```js
{ id, name, icon, max, base, tone, desc: (l) => `…`, mods: (l) => ({ coins: 1 + l * 0.05 }) },
```

El motor las suma junto a las cartas. No hace falta registrar nada más.

## Ajustar dificultad

Todo el balance numérico está en `config.js`: velocidad, objetivo de longitud,
frecuencia del peligro, economía y cofres.

Ver también: [[02-Motor]] · [[04-Estilo-pixel]].
