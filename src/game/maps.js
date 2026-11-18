// ============================================================================
// MAPS — diez mapas manuales para 20×20 y sus versiones para el reto 16×16.
// Se mantienen en coordenadas de cuadrícula; el renderer actual los escala.
// Los peligros móviles y temporales se describen aquí, no en la interfaz.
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

function buildObstacles(level, size) {
  const movers = [];
  const temps = [];
  let sweep = null;

  if (level === 7) {
    if (size === 20) {
      movers.push({ path: linePath(2, 5, 17, 5), interval: CONFIG.obstacles.moverInterval });
      movers.push({ path: linePath(17, 14, 2, 14), interval: CONFIG.obstacles.moverInterval });
    } else {
      movers.push({ path: linePath(2, 4, 13, 4), interval: CONFIG.obstacles.moverInterval });
      movers.push({ path: linePath(13, 11, 2, 11), interval: CONFIG.obstacles.moverInterval });
    }
  }

  if (level === 8) {
    const groups = size === 20
      ? [rect(4, 4, 3, 2), rect(13, 4, 3, 2), rect(8, 13, 3, 2)]
      : [rect(3, 3, 3, 2), rect(10, 3, 3, 2), rect(6, 11, 3, 2)];
    groups.forEach((cells, i) => temps.push({ cells, state: "hidden", timer: i * 18 }));
  }

  if (level === 9) {
    movers.push(size === 20
      ? { path: linePath(2, 16, 17, 16), interval: CONFIG.obstacles.moverInterval }
      : { path: linePath(2, 8, 13, 8), interval: CONFIG.obstacles.moverInterval });
  }

  if (level === 10) {
    const gaps = size === 20 ? [3, 10, 15] : [2, 7, 11];
    sweep = { x: -1, timer: 0, rest: 0, gapLen: size === 20 ? 5 : 4, gaps, gapIndex: 0, gapY: gaps[0] };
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

export function buildLevel(level, challenge = false) {
  const safeLevel = Math.max(1, Math.min(CONFIG.levels, Math.floor(Number(level) || 1)));
  const size = challenge ? CONFIG.challengeCols : CONFIG.cols;
  const source = challenge ? MAP16[safeLevel] : MAP20[safeLevel];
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
  const obstacles = buildObstacles(safeLevel, size);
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
