// ============================================================================
// MAPS — plantillas manuales 20×20 y 16×16, variadas con una semilla por partida.
// Las transformaciones conservan dimensiones y conectividad; el inicio y la
// salida vuelven a calcularse sobre cada variante para mantener rutas seguras.
// ============================================================================
import { CONFIG } from "./config";

const openRows = (size) => Array.from({ length: size }, () => ".".repeat(size));

const MAP20 = {
  1: openRows(20),
  2: openRows(20),
  3: [
    "....................","....................","....................","....................","....................",
    "......######........","....................","....................","....................","....................",
    "....................","....................","....................","........######......","....................",
    "....................","....................","....................","....................","....................",
  ],
  4: [
    "....................","....................","....................","....##....##....##..","....................",
    "....................","....................","..##....####....##..","....................","....................",
    "....................","....................","....##....##....##..","....................","....................",
    "....................","..##....####....##..","....................","....................","....................",
  ],
  5: [
    "....................","....................","...##....##....##...","....................","....................",
    ".##....##....##.....","....................","....................","....................","...####....####.....",
    "....................","....................","....................",".##....##....##.....","....................",
    "....................","....................","...##....##....##...","....................","....................",
  ],
  6: [
    "....................",".####.####.####.###.","....................","....................",".####.####.####.###.",
    "....................","....................",".####.####.####.###.","....................","....................",
    ".####.####.####.###.","....................","....................",".####.####.####.###.","....................",
    "....................",".####.####.####.###.","....................","....................","....................",
  ],
  7: openRows(20),
  8: openRows(20),
  9: [
    "....................","....................","...##....##....##...","....................","....................",
    "....................","....................","....................","......####..........","....................",
    "....................","....................","....##....##....##..","....................","....................",
    "....................","....................","....................","....................","....................",
  ],
  10: [
    "....................","....................","..##....##....##....","..##....##....##....","....................",
    "....................","....................","....................","....................","....................",
    "....................","....................","....................","....................","..##....##....##....",
    "..##....##....##....","....................","....................","....................","....................",
  ],
};

const WALLS_A16 = [
  "................","................","...##.....###...","................",
  "................","................","....###..###....","................",
  "................","................","...###..###.....","................",
  "................","................","...##.....###...","................",
];
const WALLS_B16 = [
  "................","..##....##......","................","................",
  "....##....##....","................","................","..##....##......",
  "................","................","....##....##....","................",
  "................","..##....##......","................","................",
];
const CORRIDORS16 = [
  "................",".####.####.####.","................","................",
  ".##.####.###.##.","................","................",".####.####.####.",
  "................","................",".##.####.###.##.","................",
  "................",".####.####.####.","................","................",
];
const MAP16 = {
  1: openRows(16), 2: openRows(16), 3: WALLS_A16, 4: WALLS_B16, 5: WALLS_B16,
  6: CORRIDORS16, 7: openRows(16), 8: openRows(16), 9: WALLS_A16, 10: WALLS_A16,
};

// El lado indica el borde que ocupa primero el peligro.
const HAZARD_EDGE = {
  1: "bottom", 2: "bottom", 3: "bottom", 4: "right", 5: "bottom",
  6: "left", 7: "bottom", 8: "top", 9: "right", 10: "bottom",
};

const key = (x, y) => x + "," + y;
const DIRS = [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 }];

function seededRandom(seed) {
  let state = (Number(seed) >>> 0) || 0x6d2b79f5;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** Refleja y rota una plantilla sin alterar el número de casillas. */
function transformRows(rows, size, random) {
  const rotations = Math.floor(random() * 4);
  const mirror = random() < 0.5;
  const grid = Array.from({ length: size }, () => Array(size).fill("."));
  rows.forEach((line, y) => {
    line.split("").forEach((cell, x) => {
      if (cell !== "#") return;
      let tx = mirror ? size - 1 - x : x;
      let ty = y;
      for (let i = 0; i < rotations; i += 1) [tx, ty] = [size - 1 - ty, tx];
      grid[ty][tx] = "#";
    });
  });
  return grid.map((row) => row.join(""));
}

function linePath(x1, y1, x2, y2) {
  const path = [];
  let x = x1;
  let y = y1;
  path.push({ x, y });
  while (x !== x2 || y !== y2) {
    if (x !== x2) x += Math.sign(x2 - x);
    else y += Math.sign(y2 - y);
    path.push({ x, y });
  }
  return path;
}

function rect(x, y, w, h) {
  return Array.from({ length: w * h }, (_, i) => ({ x: x + (i % w), y: y + Math.floor(i / w) }));
}

function buildObstacles(level, size, random) {
  const movers = [];
  const temps = [];
  let sweep = null;

  if (level === 7) {
    const upperY = (size === 20 ? 4 : 3) + Math.floor(random() * 3);
    const lowerY = size - 7 + Math.floor(random() * 3);
    movers.push({ path: linePath(2, upperY, size - 3, upperY), interval: CONFIG.obstacles.moverInterval });
    movers.push({ path: linePath(size - 3, lowerY, 2, lowerY), interval: CONFIG.obstacles.moverInterval });
  }

  if (level === 8) {
    const layouts = size === 20
      ? [
          [[4, 4], [13, 4], [8, 13]],
          [[2, 6], [14, 6], [8, 13]],
          [[4, 12], [13, 12], [8, 4]],
          [[2, 3], [15, 10], [8, 15]],
        ]
      : [
          [[3, 3], [10, 3], [6, 11]],
          [[2, 5], [11, 7], [6, 12]],
          [[3, 10], [10, 10], [6, 3]],
          [[2, 3], [11, 9], [6, 12]],
        ];
    const selected = layouts[Math.floor(random() * layouts.length)];
    selected.map(([x, y]) => rect(x, y, 3, 2))
      .forEach((cells, i) => temps.push({ cells, state: "hidden", timer: i * 18 }));
  }

  if (level === 9) {
    const y = size === 20 ? 14 + Math.floor(random() * 4) : 7 + Math.floor(random() * 3);
    movers.push({ path: linePath(2, y, size - 3, y), interval: CONFIG.obstacles.moverInterval });
  }

  if (level === 10) {
    const gapLen = size === 20 ? 5 : 4;
    const candidates = Array.from({ length: size - gapLen }, (_, i) => i + 1);
    for (let i = candidates.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }
    const gaps = [];
    candidates.forEach((y) => {
      if (gaps.length < 3 && gaps.every((other) => Math.abs(other - y) >= gapLen)) gaps.push(y);
    });
    sweep = { x: -1, timer: 0, rest: 0, gapLen, gaps, gapIndex: 0, gapY: gaps[0] };
  }

  movers.forEach((m) => { m.index = 0; m.direction = 1; m.timer = 0; });
  return { movers, temps, sweep };
}

function inBounds(x, y, size) {
  return x >= 0 && y >= 0 && x < size && y < size;
}

function buildGrid(rows, size) {
  if (!Array.isArray(rows) || rows.length !== size || rows.some((r) => typeof r !== "string" || r.length !== size)) {
    throw new Error("El mapa no cumple las dimensiones " + size + "×" + size + ".");
  }
  return rows.map((line) => Uint8Array.from(line, (ch) => ch === "#" ? 1 : 0));
}

function findStart(grid, blocked, size) {
  const mid = Math.floor(size / 2);
  const candidates = [];
  for (let y = 1; y < size - 1; y += 1) {
    for (let x = 2; x < size - 2; x += 1) {
      const distance = Math.abs(x - mid) + Math.abs(y - mid);
      for (const dir of DIRS) {
        const body = Array.from({ length: 3 }, (_, i) => ({ x: x - dir.x * i, y: y - dir.y * i }));
        if (body.every((p) => inBounds(p.x, p.y, size) && !blocked.has(key(p.x, p.y)))) {
          candidates.push({ x, y, dir, distance });
        }
      }
    }
  }
  candidates.sort((a, b) => a.distance - b.distance);
  const selected = candidates[0];
  if (!selected) throw new Error("El mapa no tiene una posición inicial segura para la serpiente.");
  return selected;
}

function bfs(grid, blocked, start, size) {
  const distances = new Map([[key(start.x, start.y), 0]]);
  const queue = [start];
  let cursor = 0;
  while (cursor < queue.length) {
    const p = queue[cursor++];
    const distance = distances.get(key(p.x, p.y));
    for (const dir of DIRS) {
      const x = p.x + dir.x;
      const y = p.y + dir.y;
      const k = key(x, y);
      if (!inBounds(x, y, size) || blocked.has(k) || distances.has(k) || grid[y][x]) continue;
      distances.set(k, distance + 1);
      queue.push({ x, y });
    }
  }
  return distances;
}

function originDistance(x, y, size, edge) {
  // El portal se coloca en el lado opuesto al borde por el que entra el peligro.
  if (edge === "bottom") return size - 1 - y;
  if (edge === "top") return y;
  if (edge === "right") return size - 1 - x;
  return x;
}

export function buildLevel(level, challenge = false, seed = 0) {
  const safeLevel = Math.max(1, Math.min(CONFIG.levels, Math.floor(Number(level) || 1)));
  const size = challenge ? CONFIG.challengeCols : CONFIG.cols;
  const random = seededRandom((Number(seed) || 0) + safeLevel * 0x9e3779b9 + (challenge ? 0x85ebca6b : 0));
  const baseSource = challenge ? MAP16[safeLevel] : MAP20[safeLevel];
  const source = baseSource && safeLevel >= 3 && safeLevel <= 6
    ? transformRows(baseSource, size, random)
    : baseSource;
  let grid;
  try {
    grid = buildGrid(source || openRows(size), size);
  } catch (error) {
    // No cargar un mapa inválido a medias: el respaldo es una arena abierta.
    grid = buildGrid(openRows(size), size);
  }

  const walls = [];
  const staticBlocked = new Set();
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (grid[y][x]) {
        walls.push({ x, y });
        staticBlocked.add(key(x, y));
      }
    }
  }

  const edge = HAZARD_EDGE[safeLevel] || "bottom";
  const obstacles = buildObstacles(safeLevel, size, random);
  let initialBlocked = new Set(staticBlocked);
  obstacles.movers.forEach((m) => {
    const p = m.path[m.index];
    if (p) initialBlocked.add(key(p.x, p.y));
  });
  obstacles.temps.forEach((t) => t.cells.forEach((p) => initialBlocked.add(key(p.x, p.y))));

  let start;
  try {
    start = findStart(grid, initialBlocked, size);
  } catch {
    // Si una actualización futura vuelve inválido el trazado, fallback seguro.
    grid = buildGrid(openRows(size), size);
    walls.length = 0;
    staticBlocked.clear();
    obstacles.movers = [];
    obstacles.temps = [];
    obstacles.sweep = null;
    initialBlocked = new Set();
    start = findStart(grid, initialBlocked, size);
  }

  const distances = bfs(grid, initialBlocked, start, size);
  let exit = { x: start.x, y: start.y };
  let bestScore = -Infinity;
  const entries = [...distances.entries()];
  const maxDistance = entries.reduce((max, [, d]) => Math.max(max, d), 0);
  for (const [cell, distance] of entries) {
    if (distance < maxDistance * 0.6) continue;
    const [x, y] = cell.split(",").map(Number);
    const score = originDistance(x, y, size, edge) * 100 + distance;
    if (score > bestScore && (x !== start.x || y !== start.y)) {
      bestScore = score;
      exit = { x, y };
    }
  }

  // Cuenta también las casillas ocupadas por obstáculos dinámicos al iniciar.
  // Así el límite de crecimiento no promete espacio que el tablero no tiene.
  const freeCells = size * size - initialBlocked.size;
  return {
    cols: size, rows: size, grid, walls, staticWalls: walls.map((p) => ({ ...p })),
    start: { x: start.x, y: start.y }, dir: { x: start.dir.x, y: start.dir.y },
    exit, edge, freeCells, ...obstacles,
  };
}

// Compatibilidad con consumidores que aún necesiten solo el listado de muros.
export function buildMap(level) {
  return buildLevel(level, false).walls;
}
