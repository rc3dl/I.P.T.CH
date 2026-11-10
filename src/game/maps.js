// ============================================================================
// MAPS — laberintos escritos a mano, una letra por casilla.
// ----------------------------------------------------------------------------
// '#' = muro fijo   '.' = libre
//
// NOTA DE CONTEXTO:
// Cada mapa se describe con sus filas con muro: [número de fila, patrón].
// `fromRows` rellena el resto con suelo libre y asegura 20×20, así nunca se
// rompe un nivel por un patrón mal cortado.
//
// Regla de diseño: nunca cerrar los bordes ni crear bolsas de una casilla
// (la serpiente entraría y no podría salir).
// ============================================================================

const COLS = 20;
const ROWS = 20;
const EMPTY = ".".repeat(COLS);

function fromRows(entries) {
  const rows = Array.from({ length: ROWS }, () => EMPTY);
  entries.forEach(([y, pattern]) => {
    rows[y] = pattern.padEnd(COLS, ".").slice(0, COLS);
  });
  return rows;
}

const MAPS = [
  // 0 · Pradera abierta (nivel 1: solo manzanas)
  fromRows([]),

  // 1 · Dos barreras
  fromRows([
    [4, "..################.."],
    [12, "..################.."],
  ]),

  // 2 · Pilares
  fromRows([
    [2, "....##..........##.."],
    [3, "....##..........##.."],
    [8, "....##..........##.."],
    [9, "....##..........##.."],
    [10, "....##..........##.."],
    [11, "....##..........##.."],
    [16, "....##..........##.."],
    [17, "....##..........##.."],
  ]),

  // 3 · Anillo
  fromRows([
    [4, "....##########......"],
    [5, "....#........#......"],
    [6, "....#........#......"],
    [7, "....#........#......"],
    [8, "....#........#......"],
    [9, "....#........#......"],
    [10, "....#........#......"],
    [11, "....##########......"],
  ]),

  // 4 · Cruz
  fromRows([
    [2, "........##.........."],
    [3, "........##.........."],
    [6, "..#..............#.."],
    [8, "..#..............#.."],
    [11, "........##.........."],
    [12, "........##.........."],
  ]),

  // 5 · Escalinata
  fromRows([
    [3, "......####.........."],
    [4, "......####.........."],
    [7, "..........####......"],
    [8, "..........####......"],
    [11, "......####.........."],
    [12, "......####.........."],
  ]),

  // 6 · Cámara central
  fromRows([
    [2, "...####......####..."],
    [3, "...####......####..."],
    [5, "......########......"],
    [6, "......#......#......"],
    [7, "......#......#......"],
    [8, "......#......#......"],
    [9, "......########......"],
    [11, "...####......####..."],
    [12, "...####......####..."],
  ]),

  // 7 · Serpenteo
  fromRows([
    [1, "..####.............."],
    [2, "..####.............."],
    [4, "..............####.."],
    [5, "..............####.."],
    [7, "..####.............."],
    [8, "..####.............."],
    [10, "..............####.."],
    [11, "..............####.."],
  ]),
];

/** Muros del nivel como lista de {x, y}. */
export function buildMap(level) {
  const rows = MAPS[(level - 1) % MAPS.length];
  const walls = [];
  rows.forEach((row, y) => {
    row.split("").forEach((ch, x) => {
      if (ch === "#") walls.push({ x, y });
    });
  });
  return walls;
}

export const MAP_COUNT = MAPS.length;