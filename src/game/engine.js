// ============================================================================
// ENGINE — el motor del juego. No sabe dibujar ni guardar: solo reglas.
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO (cerebro/Obsidian):
//
// El motor trabaja con UN objeto `run` que MUTA en el sitio (por rendimiento) y
// sube `run.rev` en cada cambio. La pantalla de partida guarda ese objeto en un
// ref y dibuja en cada frame: así no hay que copiar el tablero 10 veces por
// segundo.
//
// Ciclo de vida de una partida:
//   createRun()  → initLevel() → [ tick() ]* → clearLevel() → initLevel()
//                              ↘ die() → phase 'dead'
//
// Fases (run.phase):
//   'play'   jugando (los ticks avanzan)
//   'offer'  elección de carta (pausado)
//   'clear'  nivel superado (pausado)
//   'dead'   partida perdida
//   'won'    campaña terminada
//
// Todo lo que multiplica o suma viene de `run.mod`, que se recalcula cada vez
// que cambian las cartas, las reliquias o el nivel (collectMods).
// ============================================================================

import { CONFIG, baseSpeed, biomeForLevel, targetFor, zoneForLevel } from "./config";
import { buildLevel } from "./maps";
import { AMULETS, CARDS, CARD_LIST, RELICS, cardData, cardMax, modsOf } from "./content";
// buildLevel aporta el mapa manual, los obstáculos temporales y la geometría segura.

export const DIRS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const cellKey = (x, y) => `${x},${y}`;
const randInt = (n) => Math.floor(Math.random() * n);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

let appleId = 0;
const portalPathCache = new WeakMap();

// ---------------------------------------------------------------- utilidades
export function hazardCovered(run, x, y) {
  const h = run.hazard;
  if (h.edge === "top") return y < h.rows;
  if (h.edge === "bottom") return y >= run.rows - h.rows;
  if (h.edge === "left") return x < h.rows;
  return x >= run.cols - h.rows;
}

/** Distancia en casillas hasta el frente del peligro (negativa = cubierto). */
export function hazardDistance(run, x, y) {
  const h = run.hazard;
  if (h.edge === "top") return y - h.rows;
  if (h.edge === "bottom") return run.rows - 1 - h.rows - y;
  if (h.edge === "left") return x - h.rows;
  return run.cols - 1 - h.rows - x;
}

export function runTps(run) {
  const ramp = clamp((run.startupElapsedMs || 0) / CONFIG.speed.rampMs, 0, 1);
  const target = baseSpeed(run.level);
  let tps = CONFIG.speed.start + (target - CONFIG.speed.start) * ramp;
  tps *= run.mod.speed || 1;
  if (run.status.dash > 0) tps *= 1.5;
  if (run.status.brake > 0) tps *= 0.5;
  if (run.status.invuln > 0) tps *= CONFIG.shield.slowMultiplier;
  return clamp(tps, CONFIG.speed.min, CONFIG.speed.max);
}

function notice(run, text, kind = "info") {
  run.notices = [...(run.notices || []), { id: ++appleId, text, kind }].slice(-4);
}

// ------------------------------------------------------------------- modificadores
function collectMods(run) {
  const entries = [];
  if (run.treeMods) entries.push(run.treeMods);

  run.relics.forEach((id) => entries.push(RELICS[id]?.mods));

  const amulets = run.amulets || [run.amulet];
  if (amulets.includes("caparazon")) entries.push({ shieldStart: 1 });
  if (amulets.includes("hierba") && run.level <= 3) entries.push({ speed: 0.85 });
  if (amulets.includes("brasa")) entries.push({ reroll: 2 });

  if (run.consumibles.includes("pocima") && run.level <= 3) entries.push({ weight: 1.5 });
  if (run.consumibles.includes("relanzar")) entries.push({ reroll: 1 });
  if (run.consumibles.includes("vela")) entries.push({ hazardSlow: 1.15 });

  const len = run.snake.length;
  run.cards.forEach((c) => {
    const data = cardData(c.id, c.level);
    if (!data) return;
    if (data.cond === "small" && len > 8) return;
    if (data.cond === "big" && len < 16) return;
    entries.push(data);
  });

  const m = modsOf(entries);
  const d = {
    coins: 1, gold: 1, crystal: 1, weight: 1, valueBase: 1,
    hazardSlow: 1, hazardFast: 1, speed: 1, grace: 1, combo: 1,
    appetite: 0, shieldStart: 0, freezeStart: 0, interest: 0, proximity: 0,
    exitBonus: 0, growth: 0, goldGrowth: 0, perApple: 0, segBonus: 0,
    target: 0, offer: 0, reroll: 0, pushback: 0, magnet: 0, wrap: 0, showExit: 0, dist: 0, glow: 0,
  };
  Object.entries(m).forEach(([k, v]) => {
    if (!(k in d)) return;
    d[k] = k === "magnet" || k === "wrap" || k === "showExit" || k === "dist" || k === "glow" ? (v ? 1 : 0) : v;
  });
  run.mod = d;
  return d;
}

function hazardInterval(run) {
  const raw = CONFIG.hazard.interval - CONFIG.hazard.intervalPerLevel * (run.level - 1);
  const base = Math.max(CONFIG.hazard.minInterval, raw);
  const zoneFactor = zoneForLevel(run.level) === "cave" ? CONFIG.hazard.caveIntervalMultiplier : 1;
  return Math.max(6, Math.round(base * zoneFactor * run.mod.hazardSlow * run.mod.hazardFast));
}

// ------------------------------------------------------------------ generación
function isFreeForApple(run, x, y, ignoreAppleId = null) {
  if (x < 0 || y < 0 || x >= run.cols || y >= run.rows) return false;
  if (run.wallSet.has(cellKey(x, y))) return false;
  if (run.snake.some((s) => s.x === x && s.y === y)) return false;
  if (run.apples.some((a) => a.id !== ignoreAppleId && a.x === x && a.y === y)) return false;
  if (run.portal.x === x && run.portal.y === y) return false;
  if (hazardDistance(run, x, y) < CONFIG.apples.hazardSafeDistance) return false;
  return true;
}

function refreshObstacleWalls(run) {
  const wallMap = new Map();
  run.staticWalls.forEach((p) => wallMap.set(cellKey(p.x, p.y), p));
  run.movers.forEach((m) => {
    const p = m.path[m.index];
    if (p) wallMap.set(cellKey(p.x, p.y), p);
  });
  run.temps.forEach((t) => {
    if (t.state === "solid") t.cells.forEach((p) => wallMap.set(cellKey(p.x, p.y), p));
  });
  if (run.sweep && run.sweep.x >= 0) {
    for (let y = 0; y < run.rows; y += 1) {
      const inGap = y >= run.sweep.gapY && y < run.sweep.gapY + run.sweep.gapLen;
      if (!inGap) wallMap.set(cellKey(run.sweep.x, y), { x: run.sweep.x, y });
    }
  }
  run.wallSet = new Set(wallMap.keys());
  run.walls = [...wallMap.values()];
  run.warningCells = run.temps
    .filter((t) => t.state === "warn")
    .flatMap((t) => t.cells.map((p) => ({ ...p })));
}

function snakeOccupies(run, x, y) {
  return run.snake.some((p) => p.x === x && p.y === y);
}

function obstacleCellIsOccupied(run, x, y) {
  return snakeOccupies(run, x, y) ||
    run.apples.some((a) => a.x === x && a.y === y) ||
    (run.portal && run.portal.x === x && run.portal.y === y);
}

function stepObstacles(run) {
  let changed = false;

  run.movers.forEach((m) => {
    if (m.path.length < 2) return;
    m.timer += 1;
    if (m.timer < m.interval) return;
    m.timer = 0;
    let next = m.index + m.direction;
    if (next >= m.path.length) {
      next = Math.max(0, m.path.length - 2);
      m.direction = -1;
    } else if (next < 0) {
      next = Math.min(1, m.path.length - 1);
      m.direction = 1;
    }
    const p = m.path[next];
    if (!p || obstacleCellIsOccupied(run, p.x, p.y)) return;
    m.index = next;
    changed = true;
  });

  run.temps.forEach((t) => {
    t.timer += 1;
    if (t.state === "hidden" && t.timer >= CONFIG.obstacles.tempHidden) {
      t.state = "warn";
      t.timer = 0;
      changed = true;
      notice(run, "El muro temporal avisa antes de aparecer", "warning");
      return;
    }
    if (t.state === "warn" && t.timer >= CONFIG.obstacles.tempWarn) {
      const blocked = t.cells.some((p) => obstacleCellIsOccupied(run, p.x, p.y));
      if (!blocked) {
        t.state = "solid";
        t.timer = 0;
        changed = true;
      } else {
        // La cuenta se queda en el último tick de aviso; nunca aparece encima
        // de la serpiente, el portal o una manzana.
        t.timer = CONFIG.obstacles.tempWarn - 1;
      }
      return;
    }
    if (t.state === "solid" && t.timer >= CONFIG.obstacles.tempSolid) {
      t.state = "hidden";
      t.timer = 0;
      changed = true;
    }
  });

  if (run.sweep) {
    const s = run.sweep;
    const columnIsOccupied = (x, gapY = s.gapY) => {
      for (let y = 0; y < run.rows; y += 1) {
        const inGap = y >= gapY && y < gapY + s.gapLen;
        if (!inGap && obstacleCellIsOccupied(run, x, y)) return true;
      }
      return false;
    };

    if (s.x < 0) {
      s.rest += 1;
      if (s.rest >= CONFIG.obstacles.sweepRest && !columnIsOccupied(0)) {
        s.x = 0;
        s.rest = 0;
        changed = true;
      }
    } else {
      s.timer += 1;
      if (s.timer >= CONFIG.obstacles.sweepInterval) {
        s.timer = 0;
        const nextX = s.x + 1;
        if (nextX >= run.cols) {
          s.x = -1;
          s.gapIndex = (s.gapIndex + 1) % s.gaps.length;
          s.gapY = s.gaps[s.gapIndex];
          changed = true;
        } else if (!columnIsOccupied(nextX)) {
          // El barredor espera ante serpiente, manzanas o portal: nunca los
          // convierte en obstáculos ni deja objetos atrapados dentro del muro.
          s.x = nextX;
          changed = true;
        }
      }
    }
  }

  if (changed) refreshObstacleWalls(run);
}

/** Ruta más corta y segura conocida desde la cabeza hasta el portal. */
export function portalPath(run) {
  if (!run || !run.snake?.length || !run.portal) return [];
  const cached = portalPathCache.get(run);
  if (cached && cached.rev === run.rev) return cached.path;

  const head = run.snake[0];
  const startKey = cellKey(head.x, head.y);
  const goalKey = cellKey(run.portal.x, run.portal.y);
  const points = new Map([[startKey, { x: head.x, y: head.y }]]);
  const previous = new Map([[startKey, null]]);
  const body = new Set(run.snake.slice(1).map((p) => cellKey(p.x, p.y)));
  if (run.snake.length) {
    const tail = run.snake[run.snake.length - 1];
    body.delete(cellKey(tail.x, tail.y));
  }
  const queue = [head];
  let cursor = 0;
  while (cursor < queue.length && !previous.has(goalKey)) {
    const point = queue[cursor++];
    for (const dir of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      let x = point.x + dir[0];
      let y = point.y + dir[1];
      if (run.mod?.wrap) {
        x = (x + run.cols) % run.cols;
        y = (y + run.rows) % run.rows;
      }
      if (x < 0 || y < 0 || x >= run.cols || y >= run.rows) continue;
      const k = cellKey(x, y);
      if (previous.has(k) || run.wallSet?.has(k) || body.has(k) || hazardCovered(run, x, y)) continue;
      previous.set(k, cellKey(point.x, point.y));
      points.set(k, { x, y });
      queue.push({ x, y });
    }
  }

  const path = [];
  if (previous.has(goalKey)) {
    let cursorKey = goalKey;
    while (cursorKey !== null) {
      path.push(points.get(cursorKey));
      cursorKey = previous.get(cursorKey);
    }
    path.reverse();
  }
  portalPathCache.set(run, { rev: run.rev, path });
  return path;
}
function reachableCells(run) {
  const head = run.snake[0];
  if (!head) return new Set();
  const seen = new Set([cellKey(head.x, head.y)]);
  const queue = [head];
  let cursor = 0;
  const snakeCells = new Set(run.snake.slice(1).map((p) => cellKey(p.x, p.y)));
  // La cola se deja como paso potencial: sale de su celda en el siguiente tick.
  if (run.snake.length) snakeCells.delete(cellKey(run.snake[run.snake.length - 1].x, run.snake[run.snake.length - 1].y));
  while (cursor < queue.length) {
    const p = queue[cursor++];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      let x = p.x + dx;
      let y = p.y + dy;
      if (run.mod.wrap) {
        x = (x + run.cols) % run.cols;
        y = (y + run.rows) % run.rows;
      }
      const k = cellKey(x, y);
      if (x < 0 || y < 0 || x >= run.cols || y >= run.rows || seen.has(k)) continue;
      if (run.wallSet.has(k) || snakeCells.has(k) || hazardCovered(run, x, y)) continue;
      seen.add(k);
      queue.push({ x, y });
    }
  }
  return seen;
}

function pickAppleCell(run) {
  const reachable = reachableCells(run);
  const candidates = [];
  const fallback = [];
  for (let y = 0; y < run.rows; y += 1) {
    for (let x = 0; x < run.cols; x += 1) {
      const k = cellKey(x, y);
      if (!reachable.has(k) || !isFreeForApple(run, x, y)) continue;
      let neighbours = 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (isFreeForApple(run, x + dx, y + dy)) neighbours += 1;
      }
      if (neighbours >= CONFIG.apples.minFreeNeighbours) candidates.push({ x, y });
      else fallback.push({ x, y });
    }
  }
  const pool = candidates.length ? candidates : fallback;
  return pool.length ? pool[randInt(pool.length)] : null;
}

function spawnApple(run, kind = "normal") {
  if (run.apples.length >= CONFIG.apples.max) return null;
  if (kind === "normal" && run.apples.some((a) => a.kind === "normal")) return null;
  if (kind !== "normal") {
    const specialCount = run.apples.filter((a) => a.kind !== "normal").length;
    if (specialCount >= CONFIG.apples.maxSpecials) return null;
  }
  const cell = pickAppleCell(run);
  if (!cell) return null;
  const ttl = kind === "gold" ? CONFIG.apples.goldTtl : kind === "crystal" ? CONFIG.apples.crystalTtl : Infinity;
  const apple = { id: ++appleId, x: cell.x, y: cell.y, kind, ttl };
  run.apples.push(apple);
  return apple;
}

function rollSpecialApple(run) {
  const specials = run.apples.filter((a) => a.kind !== "normal").length;
  if (specials >= CONFIG.apples.maxSpecials) return null;
  const goldChance = clamp(CONFIG.apples.goldChance * (run.mod.gold || 1), 0, 1);
  const crystalChance = clamp(CONFIG.apples.crystalChance * (run.mod.crystal || 1), 0, 1 - goldChance);
  const roll = Math.random();
  if (roll < goldChance) return spawnApple(run, "gold");
  if (roll < goldChance + crystalChance) return spawnApple(run, "crystal");
  return null;
}

function ensureNormalApple(run) {
  if (!run.apples.some((a) => a.kind === "normal")) spawnApple(run, "normal");
}

function updateValueProgress(run) {
  const weight = Math.min(CONFIG.value.cap, Math.max(0.01,
    CONFIG.value.permanentBase *
    (2 ** Math.max(0, run.level - 1)) *
    (run.mod.valueBase || 1) *
    (run.mod.weight || 1)
  ));
  const maxLength = Math.max(CONFIG.value.minLength, Math.floor(run.freeCells * CONFIG.value.maxLengthRatio));
  const rawTarget = targetFor(run.level, Math.max(0, run.mod.target || 0) * weight);
  const safeTarget = Math.min(rawTarget, weight * maxLength);
  run.weight = weight;
  run.target = safeTarget;
  run.requiredLength = Math.max(CONFIG.value.minLength, Math.ceil(safeTarget / weight));
  run.value = Math.min(CONFIG.value.cap, run.snake.length * weight);
  if (!run.portal.open && run.snake.length >= CONFIG.value.minLength && run.value >= run.target - 1e-9) {
    run.portal.open = true;
    notice(run, "¡La trampilla se ha abierto!", "portal");
  }
}

function appleCoinGain(run, apple) {
  const base = Number(CONFIG.apples.coins[apple.kind]) || 1;
  const distance = hazardDistance(run, apple.x, apple.y);
  const proximity = distance <= 4 ? 1 + CONFIG.hazard.proximity + (run.mod.proximity || 0) : 1;
  const appetite = 1 + Math.max(0, run.mod.appetite || 0) * 0.1;
  const zone = CONFIG.economy.zone[zoneForLevel(run.level)] || 1;
  const challenge = run.challenge ? CONFIG.economy.challengeMultiplier : 1;
  const dash = run.status.dash > 0 ? 2 : 1;
  const subtotal = base * proximity * (run.mod.coins || 1) * appetite * zone * challenge *
    (1 + (run.mod.perApple || 0) * run.applesEaten) *
    (1 + (run.mod.segBonus || 0) * run.snake.length) * dash;
  const plain = Math.max(1, Math.round(subtotal));
  const total = Math.max(plain, Math.round(subtotal * comboMult(run.combo)));
  return { plain, total };
}

// -------------------------------------------------------------------- niveles
export function initLevel(run, level) {
  run.level = level;
  run.biome = biomeForLevel(level);
  run.zone = zoneForLevel(level);
  const map = buildLevel(level, run.challenge, run.seed);
  run.cols = map.cols;
  run.rows = map.rows;
  run.freeCells = map.freeCells;
  run.staticWalls = map.staticWalls;
  run.movers = map.movers;
  run.temps = map.temps;
  run.sweep = map.sweep;
  run.walls = map.walls;
  run.wallSet = new Set(run.walls.map((w) => cellKey(w.x, w.y)));
  run.apples = [];
  run.snake = [
    { x: map.start.x, y: map.start.y },
    { x: map.start.x - map.dir.x, y: map.start.y - map.dir.y },
    { x: map.start.x - map.dir.x * 2, y: map.start.y - map.dir.y * 2 },
  ];
  run.queue = [];
  run.dir = map.dir;
  run.portal = { x: map.exit.x, y: map.exit.y, open: false };
  run.hazard = {
    edge: map.edge,
    rows: 0,
    clock: 0,
    interval: CONFIG.hazard.interval,
    freeze: 0,
  };
  run.levelCoins = 0;
  run.applesEaten = 0;
  // El combo y el contador total de manzanas persisten mientras el reloj está
  // detenido entre niveles/ofertas; no se borran por reiniciar el tablero.
  run.notices = [];
  run.phase = "play";
  run.grace = null;
  run.reason = null;
  run.deathAt = null;
  run.levelSummary = null;

  collectMods(run);
  run.status = {
    shield: run.challenge ? 0 : run.mod.shieldStart,
    dash: 0,
    brake: 0,
    invuln: 0,
  };

  refreshObstacleWalls(run);
  run.hazard.interval = hazardInterval(run);
  run.hazard.clock = 0;
  run.hazard.freeze = run.mod.freezeStart + (run.consumibles.includes("vela") ? 20 : 0);

  updateValueProgress(run);
  spawnApple(run, "normal");
  if (run.level === 1 && run.consumibles.includes("manzana")) spawnApple(run, "gold");

  run.abilities.forEach((a) => {
    a.cd = 0;
    a.usesLeft = a.usesMax;
  });
  return run;
}
function rebuildAbilities(run) {
  const previous = new Map((run.abilities || []).map((ability) => [ability.cardId, ability]));
  run.abilities = run.cards
    .map((c) => {
      const def = CARDS[c.id];
      if (!def || def.kind !== "active") return null;
      const data = cardData(c.id, c.level);
      const old = previous.get(c.id);
      const usesMax = data.uses ?? null;
      const usesLeft = usesMax === null
        ? null
        : old && old.usesLeft !== null
          ? Math.min(usesMax, old.usesLeft + Math.max(0, usesMax - (old.usesMax ?? usesMax)))
          : usesMax;
      const cdMax = data.cd || 0;
      return {
        cardId: c.id,
        name: def.name,
        icon: def.icon,
        ability: def.ability,
        dur: data.dur || 0,
        cdMax,
        cd: old ? Math.min(Math.max(0, old.cd || 0), cdMax) : 0,
        usesMax,
        usesLeft,
      };
    })
    .filter(Boolean);
}

// ---------------------------------------------------------------- partida
export function createRun(options = {}) {
  const seed = Number.isFinite(options.seed)
    ? options.seed >>> 0
    : (Date.now() + Math.floor(Math.random() * 0x100000000)) >>> 0;
  const requestedAmulets = Array.isArray(options.amulets) ? options.amulets : [options.amulet];
  const validAmulets = Array.from(new Set(requestedAmulets.filter((id) => typeof id === "string" && AMULETS[id])));
  const equippedAmulets = validAmulets.length ? validAmulets : ["semilla"];
  const run = {
    rev: 0,
    seed,
    level: 1,
    phase: "play",
    grace: null,
    biome: "pradera",
    cols: CONFIG.cols,
    rows: CONFIG.rows,
    walls: [],
    staticWalls: [],
    wallSet: new Set(),
    movers: [],
    temps: [],
    sweep: null,
    warningCells: [],
    freeCells: CONFIG.cols * CONFIG.rows,
    snake: [],
    dir: DIRS.right,
    queue: [],
    apples: [],
    portal: { x: 0, y: 0, open: false },
    hazard: { edge: "top", rows: 0, clock: 0, interval: CONFIG.hazard.interval, freeze: 0 },
    coins: 0,
    levelCoins: 0,
    applesEaten: 0,
    totalApples: 0,
    startupElapsedMs: 0,
    weight: CONFIG.value.permanentBase,
    value: 0,
    requiredLength: CONFIG.value.minLength,
    breakdown: { apples: 0, combo: 0, levels: 0, victory: 0 },
    combo: 0,
    comboTimer: 0,
    cards: [],
    offer: [],
    abilities: [],
    status: { shield: 0, dash: 0, brake: 0, invuln: 0 },
    relics: options.relics || [],
    amulet: equippedAmulets[0],
    amulets: equippedAmulets,
    consumibles: (options.consumibles || []).filter(Boolean),
    challenge: !!options.challenge,
    firstOffer: true,
    treeMods: options.mods || {},
    rerolls: 0,
    notices: [],
    reason: null,
    deathAt: null,
    ticks: 0,
    target: CONFIG.value.baseTarget,
    mod: { weight: 1, valueBase: 1, appetite: 0 },
    levelSummary: null,
    won: false,
  };

  collectMods(run);
  run.rerolls = run.mod.reroll || 0;

  // Amuleto Semilla: empiezas con una carta común al azar.
  if (run.amulets.includes("semilla")) {
    const pool = CARD_LIST.filter((c) => c.kind !== "curse" && c.rarity === "comun");
    const pick = pool[randInt(pool.length)];
    if (pick) run.cards.push({ id: pick.id, level: 1 });
    rebuildAbilities(run);
  }

  initLevel(run, 1);
  return run;
}

function die(run, reason, at) {
  if (run.status.invuln > 0) return run;
  if (run.status.shield > 0) {
    run.status.shield -= 1;
    run.status.invuln = CONFIG.shield.invulnTicks;
    if (reason === "hazard") run.hazard.rows = Math.max(0, run.hazard.rows - 2);
    if (reason === "wall" || reason === "self") {
      const escape = bestEscapeDirection(run);
      if (escape) {
        run.dir = escape;
        run.queue = [];
      }
    }
    notice(run, "¡Escudo roto!", "shield");
    return run;
  }
  run.phase = "dead";
  run.reason = reason;
  run.deathAt = at;
  return run;
}

function bodyBlocks(run, x, y, willGrow) {
  const body = willGrow ? run.snake : run.snake.slice(0, Math.max(0, run.snake.length - 1));
  return body.some((s) => s.x === x && s.y === y);
}

function freeSpaceFrom(run, startX, startY, body) {
  const startKey = cellKey(startX, startY);
  const seen = new Set([startKey]);
  const queue = [{ x: startX, y: startY }];
  let cursor = 0;
  while (cursor < queue.length) {
    const point = queue[cursor++];
    for (const dir of Object.values(DIRS)) {
      let x = point.x + dir.x;
      let y = point.y + dir.y;
      if (run.mod.wrap) {
        x = (x + run.cols) % run.cols;
        y = (y + run.rows) % run.rows;
      }
      if (x < 0 || y < 0 || x >= run.cols || y >= run.rows) continue;
      const k = cellKey(x, y);
      if (seen.has(k) || run.wallSet.has(k) || body.has(k) || hazardCovered(run, x, y)) continue;
      seen.add(k);
      queue.push({ x, y });
    }
  }
  return seen.size;
}

/** El escudo elige una salida con el mayor espacio accesible, sin invertir 180°. */
function bestEscapeDirection(run) {
  const head = run.snake[0];
  const body = new Set(run.snake.slice(1).map((p) => cellKey(p.x, p.y)));
  if (run.snake.length) {
    const tail = run.snake[run.snake.length - 1];
    body.delete(cellKey(tail.x, tail.y));
  }
  let best = null;
  let bestSpace = -1;
  for (const dir of Object.values(DIRS)) {
    if (dir.x === -run.dir.x && dir.y === -run.dir.y) continue;
    let x = head.x + dir.x;
    let y = head.y + dir.y;
    if (run.mod.wrap) {
      x = (x + run.cols) % run.cols;
      y = (y + run.rows) % run.rows;
    }
    if (x < 0 || y < 0 || x >= run.cols || y >= run.rows) continue;
    const apple = run.apples.find((item) => item.x === x && item.y === y);
    const blockedBody = apple ? new Set(run.snake.slice(1).map((p) => cellKey(p.x, p.y))) : body;
    const k = cellKey(x, y);
    if (run.wallSet.has(k) || blockedBody.has(k) || hazardCovered(run, x, y)) continue;
    const space = freeSpaceFrom(run, x, y, blockedBody);
    if (space > bestSpace) {
      bestSpace = space;
      best = dir;
    }
  }
  return best;
}

function beginWallGrace(run, x, y) {
  run.grace = { x, y, left: Math.max(0, CONFIG.graceMs * (run.mod.grace || 1)) };
  run.queue = [];
  notice(run, "¡Giro de rescate! Corrige la dirección", "warning");
  return run;
}

/** Avanza el margen de reacción en tiempo real, sin mover la serpiente. */
export function stepGrace(run, dt) {
  if (!run || !run.grace || run.phase !== "play") return run;
  run.grace.left -= Math.max(0, Number(dt) || 0);
  if (run.grace.left <= 0) {
    const collision = run.grace;
    run.grace = null;
    return die(run, "wall", { x: collision.x, y: collision.y });
  }
  return run;
}

function comboMult(combo) {
  const tier = CONFIG.combo.tiers.find((t) => combo >= t.min);
  return tier ? tier.mult : 1;
}

function eatApple(run, apple) {
  run.combo += 1;
  run.comboTimer = Math.round(CONFIG.combo.window * (run.mod.combo || 1));
  const { plain, total } = appleCoinGain(run, apple);
  run.coins += total;
  run.levelCoins += total;
  run.breakdown.apples += plain;
  run.breakdown.combo += total - plain;
  run.applesEaten += 1;
  run.totalApples += 1;
  notice(run, "+" + total + " ◈" + (run.combo > 1 ? " · racha ×" + comboMult(run.combo) : ""), "coin");

  let growth = CONFIG.apples.growth[apple.kind] || 1;
  growth += run.mod.growth || 0;
  if (apple.kind === "gold") growth += run.mod.goldGrowth || 0;
  growth = clamp(Math.floor(growth), 1, Math.max(1, run.freeCells - run.snake.length));
  for (let i = 0; i < growth; i += 1) {
    const tail = run.snake[run.snake.length - 1];
    if (tail) run.snake.push({ ...tail });
  }
  // Compacto/Gigante dependen de la longitud actual: recalcular sus
  // condiciones después del crecimiento para la siguiente manzana.
  collectMods(run);
  run.hazard.interval = hazardInterval(run);

  const pushback = Math.max(0, Math.floor(run.mod.pushback || 0));
  if (pushback > 0 && run.totalApples % pushback === 0) {
    run.hazard.rows = Math.max(0, run.hazard.rows - 1);
    notice(run, "El peligro retrocede", "push");
  }

  updateValueProgress(run);

  // Las ofertas usan el contador de toda la partida, no se reinicia al descender.
  const regularOffer = run.totalApples > 0 && run.totalApples % CONFIG.cards.every === 0;
  if (apple.kind === "crystal" || regularOffer) {
    run.phase = "offer";
    run.offer = buildOffer(run);
  }
}
export function tick(run) {
  if (!run || run.phase !== "play" || !run.snake.length || run.grace) return run;
  run.rev += 1;
  run.ticks += 1;
  // La rampa se mide en tiempo real equivalente de ticks, solo avanza jugando.
  run.startupElapsedMs = Math.min(CONFIG.speed.rampMs, run.startupElapsedMs + 1000 / runTps(run));

  run.abilities.forEach((a) => { if (a.cd > 0) a.cd -= 1; });
  if (run.status.dash > 0) run.status.dash -= 1;
  if (run.status.brake > 0) run.status.brake -= 1;
  if (run.status.invuln > 0) run.status.invuln -= 1;
  if (run.comboTimer > 0) {
    run.comboTimer -= 1;
    if (run.comboTimer === 0) run.combo = 0;
  }

  // Giros anticipados, máximo dos. Se ejecuta como máximo un giro por tick.
  if (run.queue.length) {
    const next = run.queue.shift();
    if (!(next.x === -run.dir.x && next.y === -run.dir.y)) run.dir = next;
  }

  const head = run.snake[0];
  let nx = head.x + run.dir.x;
  let ny = head.y + run.dir.y;
  if (run.mod.wrap) {
    nx = (nx + run.cols) % run.cols;
    ny = (ny + run.rows) % run.rows;
  }

  let apple = run.apples.find((a) => a.x === nx && a.y === ny);
  let willGrow = !!apple;
  const outside = nx < 0 || ny < 0 || nx >= run.cols || ny >= run.rows;

  if (outside || run.wallSet.has(cellKey(nx, ny))) {
    // Un segundo giro en cola puede rescatar el movimiento previsto.
    const alt = run.queue[0];
    if (alt) {
      let ax = head.x + alt.x;
      let ay = head.y + alt.y;
      if (run.mod.wrap) {
        ax = (ax + run.cols) % run.cols;
        ay = (ay + run.rows) % run.rows;
      }
      const safe = ax >= 0 && ay >= 0 && ax < run.cols && ay < run.rows &&
        !run.wallSet.has(cellKey(ax, ay)) && !bodyBlocks(run, ax, ay, false) &&
        !hazardCovered(run, ax, ay);
      if (safe) {
        run.queue.shift();
        run.dir = alt;
        nx = ax;
        ny = ay;
        // El giro alternativo cambia la casilla destino: recalcular la manzana
        // evita ignorar una recogida o aplicar un crecimiento incorrecto.
        apple = run.apples.find((a) => a.x === nx && a.y === ny);
        willGrow = !!apple;
      } else {
        return beginWallGrace(run, nx, ny);
      }
    } else {
      return beginWallGrace(run, nx, ny);
    }
  }

  // bodyBlocks excluye la cola si no hay crecimiento: entrar en esa casilla
  // que la cola abandona durante este mismo tick es una maniobra legal.
  if (bodyBlocks(run, nx, ny, willGrow)) return die(run, "self", { x: nx, y: ny });
  if (hazardCovered(run, nx, ny)) return die(run, "hazard", { x: nx, y: ny });

  run.snake.unshift({ x: nx, y: ny });
  if (apple) {
    run.apples = run.apples.filter((a) => a.id !== apple.id);
    eatApple(run, apple);
    if (apple.kind === "normal") {
      spawnApple(run, "normal");
      rollSpecialApple(run);
    } else {
      ensureNormalApple(run);
    }
  } else {
    run.snake.pop();
  }

  // El imán existente recoge como máximo una manzana segura por tick.
  if (run.phase === "play" && run.mod.magnet) {
    const near = run.apples.find((a) => Math.abs(a.x - nx) + Math.abs(a.y - ny) === 1);
    if (near) {
      run.apples = run.apples.filter((a) => a.id !== near.id);
      eatApple(run, near);
      ensureNormalApple(run);
    }
  }

  stepObstacles(run);

  if (run.hazard.freeze > 0) {
    run.hazard.freeze -= 1;
  } else {
    run.hazard.clock += 1;
    if (run.hazard.clock >= run.hazard.interval) {
      run.hazard.clock = 0;
      run.hazard.rows += 1;
      run.apples = run.apples.filter((a) => !hazardCovered(run, a.x, a.y));
      if (hazardCovered(run, run.snake[0].x, run.snake[0].y)) {
        return die(run, "hazard", { ...run.snake[0] });
      }
    }
  }

  run.apples = run.apples.filter((a) => {
    if (a.kind === "normal") return true;
    a.ttl -= 1;
    return a.ttl > 0;
  });
  ensureNormalApple(run);

  // El desbloqueo ya es persistente: updateValueProgress solo abre, nunca cierra.
  updateValueProgress(run);
  if (run.portal.open && nx === run.portal.x && ny === run.portal.y) clearLevel(run);
  return run;
}
export function clearLevel(run) {
  const base = CONFIG.economy.perLevel * run.level;
  const interest = Math.round(run.levelCoins * (run.mod.interest || 0));
  const exitBonus = Math.round(run.mod.exitBonus || 0);
  const total = base + interest + exitBonus;
  run.coins += total;
  run.breakdown.levels += total;
  run.levelSummary = { levelCoins: run.levelCoins, base, interest, exitBonus, total };
  run.phase = "clear";
  run.rev += 1;
  return run;
}

export function continueRun(run) {
  if (run.phase !== "clear") return run;
  if (run.level >= CONFIG.levels) {
    run.coins += CONFIG.economy.victory;
    run.breakdown.victory += CONFIG.economy.victory;
    run.phase = "won";
    run.won = true;
    run.rev += 1;
    return run;
  }
  initLevel(run, run.level + 1);
  run.rev += 1;
  return run;
}

export function turn(run, dirName) {
  const d = typeof dirName === "string" ? DIRS[dirName] : dirName;
  if (!run || !d || run.phase !== "play") return run;
  if (run.grace) {
    if ((d.x === -run.dir.x && d.y === -run.dir.y) || (d.x === run.dir.x && d.y === run.dir.y)) return run;
    const head = run.snake[0];
    let x = head.x + d.x;
    let y = head.y + d.y;
    if (run.mod.wrap) {
      x = (x + run.cols) % run.cols;
      y = (y + run.rows) % run.rows;
    }
    const apple = run.apples.find((item) => item.x === x && item.y === y);
    const outside = x < 0 || y < 0 || x >= run.cols || y >= run.rows;
    if (outside || run.wallSet.has(cellKey(x, y)) || bodyBlocks(run, x, y, !!apple) || hazardCovered(run, x, y)) return run;
    run.dir = d;
    run.grace = null;
    run.queue = [];
    run.deathAt = null;
    notice(run, "¡Giro a tiempo!", "shield");
    run.rev += 1;
    return run;
  }
  const last = run.queue.length ? run.queue[run.queue.length - 1] : run.dir;
  if ((d.x === -last.x && d.y === -last.y) || (d.x === last.x && d.y === last.y)) return run;
  if (run.queue.length >= 2) return run;
  run.queue.push(d);
  return run;
}

// -------------------------------------------------------------------- cartas
export function buildOffer(run) {
  const owned = new Map(run.cards.map((c) => [c.id, c.level]));
  const size = Math.min(CONFIG.cards.offerSize + (run.mod.offer || 0) +
    (run.firstOffer && run.amulets.includes("suerte") ? 1 : 0), 4);

  let pool = CARD_LIST.filter((c) => c.kind !== "curse" && (owned.get(c.id) || 0) < cardMax(c.id));
  if (owned.size >= CONFIG.cards.maxActive) pool = pool.filter((c) => owned.has(c.id));

  // Fisher–Yates: opciones sin duplicados dentro de una misma oferta.
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = randInt(i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const out = shuffled.slice(0, size).map((def) => ({
    id: def.id,
    def,
    level: (owned.get(def.id) || 0) + 1,
    data: cardData(def.id, (owned.get(def.id) || 0) + 1),
    upgrade: owned.has(def.id),
  }));

  if (owned.size < CONFIG.cards.maxActive && Math.random() < CONFIG.cards.curseChance) {
    const curses = CARD_LIST.filter((c) => c.kind === "curse" && !owned.has(c.id));
    if (curses.length && out.length) {
      const curse = curses[randInt(curses.length)];
      out[out.length - 1] = { id: curse.id, def: curse, level: 1, data: curse.levels[0], upgrade: false };
    }
  }

  const needsProgress = run.requiredLength > run.snake.length + 3 && (run.mod.weight || 1) <= 1.001;
  if (needsProgress && !out.some((option) => option.id === "escamas" || option.id === "banquete")) {
    const preferred = ["escamas", "banquete"]
      .map((id) => CARD_LIST.find((c) => c.id === id))
      .filter((def) => def && (owned.get(def.id) || 0) < cardMax(def.id) &&
        (owned.has(def.id) || owned.size < CONFIG.cards.maxActive));
    const choice = preferred.find((def) => !out.some((option) => option.id === def.id));
    if (choice) {
      const replacement = { id: choice.id, def: choice, level: (owned.get(choice.id) || 0) + 1,
        data: cardData(choice.id, (owned.get(choice.id) || 0) + 1), upgrade: owned.has(choice.id) };
      if (out.length < size) out.push(replacement);
      else out[out.length - 1] = replacement;
    }
  }
  return out;
}
export function rerollOffer(run) {
  if (run.rerolls <= 0 || run.phase !== "offer") return run;
  run.rerolls -= 1;
  run.offer = buildOffer(run);
  run.rev += 1;
  return run;
}

export function takeCard(run, cardId) {
  if (run.phase !== "offer" || !run.offer.some((option) => option.id === cardId)) return run;
  const existing = run.cards.find((c) => c.id === cardId);
  if (existing) {
    if (existing.level >= cardMax(cardId)) return run;
    existing.level += 1;
  } else {
    if (run.cards.length >= CONFIG.cards.maxActive) return run;
    run.cards.push({ id: cardId, level: 1 });
  }

  const previousRerolls = run.mod.reroll || 0;
  rebuildAbilities(run);
  collectMods(run);
  // Conserva los relanzamientos gastados y añade solo los que aporta
  // la nueva carta o mejora (no vuelve a conceder los ya contabilizados).
  const gainedRerolls = Math.max(0, (run.mod.reroll || 0) - previousRerolls);
  run.rerolls += Math.floor(gainedRerolls);
  // Las cartas que alteran hazardSlow/hazardFast deben surtir efecto
  // durante el nivel actual, no esperar al siguiente.
  run.hazard.interval = hazardInterval(run);
  updateValueProgress(run);
  run.offer = [];
  run.firstOffer = false;
  run.phase = "play";
  run.rev += 1;
  return run;
}

export function skipOffer(run) {
  if (run.phase !== "offer") return run;
  const bonus = 8 + run.level * 3;
  run.coins += bonus;
  run.levelCoins += bonus;
  notice(run, `+${bonus} ◈ por renunciar`, "coin");
  run.offer = [];
  run.firstOffer = false;
  run.phase = "play";
  run.rev += 1;
  return run;
}

// ---------------------------------------------------------------- habilidades
export function activateAbility(run, index) {
  const ab = run.abilities[index];
  if (!ab || run.phase !== "play") return run;
  if (ab.cd > 0) return run;
  if (ab.usesLeft !== null && ab.usesLeft <= 0) return run;

  if (ab.ability === "dash") run.status.dash = ab.dur;
  if (ab.ability === "brake") run.status.brake = ab.dur;
  if (ab.ability === "freeze") {
    run.hazard.freeze += ab.dur;
    notice(run, "El peligro se detiene", "shield");
  }
  if (ab.ability === "trim") {
    if (run.snake.length <= 3 || (ab.usesLeft !== null && ab.usesLeft <= 0)) return run;
    const keep = Math.max(3, Math.ceil(run.snake.length / 2));
    run.snake = run.snake.slice(0, keep);
    if (ab.usesLeft !== null) ab.usesLeft -= 1;
    // Una muda puede activar Compacto o desactivar Gigante.
    collectMods(run);
    run.hazard.interval = hazardInterval(run);
    updateValueProgress(run);
    notice(run, "Muda de piel", "push");
  }
  ab.cd = ab.cdMax;
  run.rev += 1;
  return run;
}

/** Resumen para la pantalla de resultados. */
export function runSummary(run, extra = {}) {
  return {
    coins: run.coins + (extra.coins || 0),
    level: run.level,
    maxLevel: run.level,
    won: run.phase === "won",
    apples: run.totalApples,
    cards: run.cards.map((c) => c.id),
    breakdown: { ...run.breakdown },
    reason: run.reason,
    challenge: run.challenge,
    ...extra,
  };
}