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

import { CONFIG, baseSpeed, biomeForLevel, targetFor } from "./config";
import { BIOMES, CARDS, CARD_LIST, RELICS, cardData, cardMax, modsOf } from "./content";
import { buildMap } from "./maps";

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
  let tps = baseSpeed(run.level) * (run.mod.speed || 1);
  if (run.status.dash > 0) tps *= 1.5;
  if (run.status.brake > 0) tps *= 0.5;
  return clamp(tps, 1.5, 22);
}

function notice(run, text, kind = "info") {
  run.notices = [...(run.notices || []), { id: ++appleId, text, kind }].slice(-4);
}

// ------------------------------------------------------------------- modificadores
function collectMods(run) {
  const entries = [];
  if (run.treeMods) entries.push(run.treeMods);

  run.relics.forEach((id) => entries.push(RELICS[id]?.mods));

  if (run.amulet === "caparazon") entries.push({ shieldStart: 1 });
  if (run.amulet === "hierba" && run.level <= 3) entries.push({ speed: 0.85 });
  if (run.amulet === "brasa") entries.push({ reroll: 2 });

  if (run.consumibles.includes("pocima") && run.level <= 3) entries.push({ coins: 1.5 });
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

  if (run.challenge) entries.push({ coins: 1.4, hazardFast: 0.85 });

  const m = modsOf(entries);
  const d = {
    coins: 1, gold: 1, crystal: 1, hazardSlow: 1, hazardFast: 1, speed: 1, grace: 1, combo: 1,
    shieldStart: 0, freezeStart: 0, interest: 0, proximity: 0, exitBonus: 0, growth: 0,
    goldGrowth: 0, perApple: 0, segBonus: 0, target: 0, offer: 0, reroll: 0,
    pushback: 0, magnet: 0, wrap: 0, showExit: 0,
  };
  Object.entries(m).forEach(([k, v]) => {
    if (!(k in d)) return;
    d[k] = k === "magnet" || k === "wrap" || k === "showExit" ? (v ? 1 : 0) : v;
  });
  run.mod = d;
  return d;
}

function hazardInterval(run) {
  const raw = CONFIG.hazard.interval - CONFIG.hazard.intervalPerLevel * (run.level - 1);
  const base = Math.max(CONFIG.hazard.minInterval, raw);
  const biomeMult = BIOMES[run.biome]?.hazardSpeed || 1;
  return Math.max(6, Math.round((base / biomeMult) * run.mod.hazardSlow * run.mod.hazardFast));
}

// ------------------------------------------------------------------ generación
function isFreeForApple(run, x, y) {
  if (x < 0 || y < 0 || x >= run.cols || y >= run.rows) return false;
  if (run.wallSet.has(cellKey(x, y))) return false;
  if (run.snake.some((s) => s.x === x && s.y === y)) return false;
  if (run.apples.some((a) => a.x === x && a.y === y)) return false;
  if (run.portal.x === x && run.portal.y === y) return false;
  if (hazardDistance(run, x, y) < 3) return false;
  return true;
}

function randomFreeCell(run) {
  for (let i = 0; i < 600; i += 1) {
    const x = randInt(run.cols);
    const y = randInt(run.rows);
    if (run.wallSet.has(cellKey(x, y))) continue;
    if (run.snake.some((s) => s.x === x && s.y === y)) continue;
    if (run.portal.x === x && run.portal.y === y) continue;
    if (hazardDistance(run, x, y) < 3) continue;
    return { x, y };
  }
  return { x: 1, y: 1 };
}

function spawnApple(run, forceKind) {
  if (run.apples.length >= CONFIG.apples.max) return;
  let kind = forceKind || "normal";
  if (!forceKind) {
    const roll = Math.random();
    const goldP = CONFIG.apples.goldChance * run.mod.gold;
    const crystalP = CONFIG.apples.crystalChance * run.mod.crystal;
    if (roll < crystalP) kind = "crystal";
    else if (roll < crystalP + goldP) kind = "gold";
  }
  for (let i = 0; i < 300; i += 1) {
    const x = randInt(run.cols);
    const y = randInt(run.rows);
    if (!isFreeForApple(run, x, y)) continue;
    run.apples.push({ id: ++appleId, x, y, kind, ttl: CONFIG.apples.ttl });
    return;
  }
}

/** Busca un hueco de 3 casillas libres para que la serpiente nazca sin choques. */
function findSpawn(run) {
  const candidates = [];
  for (let y = 1; y < run.rows - 1; y += 1) {
    for (let x = 3; x < run.cols - 1; x += 1) {
      const ok = [0, 1, 2].every((i) => !run.wallSet.has(cellKey(x - i, y)));
      if (ok && hazardDistance(run, x, y) > 4) candidates.push({ x, y });
    }
  }
  if (!candidates.length) return { x: 10, y: 10 };
  return candidates[randInt(candidates.length)];
}

// -------------------------------------------------------------------- niveles
export function initLevel(run, level) {
  run.level = level;
  run.biome = biomeForLevel(level);
  run.walls = buildMap(level);
  run.wallSet = new Set(run.walls.map((w) => cellKey(w.x, w.y)));
  run.apples = [];
  run.snake = [];
  run.queue = [];
  run.dir = DIRS.right;
  run.portal = { x: 0, y: 0, open: false };
  run.hazard = {
    edge: ["top", "bottom", "left", "right"][randInt(4)],
    rows: 0,
    clock: 0,
    interval: Math.max(6, CONFIG.hazard.interval - CONFIG.hazard.intervalPerLevel * (level - 1)),
    freeze: 0,
  };
  run.levelCoins = 0;
  run.applesEaten = 0;
  run.combo = 0;
  run.comboTimer = 0;
  run.notices = [];
  run.phase = "play";
  run.reason = null;
  run.deathAt = null;
  run.levelSummary = null;

  const spawn = findSpawn(run);
  run.snake = [
    { x: spawn.x, y: spawn.y },
    { x: spawn.x - 1, y: spawn.y },
    { x: spawn.x - 2, y: spawn.y },
  ];
  collectMods(run);
  run.status = {
    shield: run.challenge ? 0 : run.mod.shieldStart,
    dash: 0,
    brake: 0,
    invuln: 0,
  };

  // Portal lejos del jugador.
  const far = randomFreeCell(run);
  run.portal = { x: far.x, y: far.y, open: false };

  run.hazard.interval = hazardInterval(run);
  run.hazard.clock = 0;
  run.hazard.freeze = run.mod.freezeStart + (run.consumibles.includes("vela") ? 20 : 0);

  run.target = targetFor(level, run.mod.target);
  run.portal.open = run.snake.length >= run.target;

  const startApples = run.level === 1 ? 2 : 3;
  for (let i = 0; i < startApples; i += 1) spawnApple(run);
  if (run.level === 1 && run.consumibles.includes("manzana")) spawnApple(run, "gold");

  run.abilities.forEach((a) => {
    a.cd = 0;
    a.usesLeft = a.usesMax;
  });
  return run;
}

function rebuildAbilities(run) {
  run.abilities = run.cards
    .map((c) => {
      const def = CARDS[c.id];
      if (!def || def.kind !== "active") return null;
      const data = cardData(c.id, c.level);
      return {
        cardId: c.id,
        name: def.name,
        icon: def.icon,
        ability: def.ability,
        dur: data.dur || 0,
        cdMax: data.cd || 0,
        cd: 0,
        usesMax: data.uses ?? null,
        usesLeft: data.uses ?? null,
      };
    })
    .filter(Boolean);
}

// ---------------------------------------------------------------- partida
export function createRun(options = {}) {
  const run = {
    rev: 0,
    level: 1,
    phase: "play",
    biome: "pradera",
    cols: CONFIG.cols,
    rows: CONFIG.rows,
    walls: [],
    wallSet: new Set(),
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
    combo: 0,
    comboTimer: 0,
    cards: [],
    abilities: [],
    status: { shield: 0, dash: 0, brake: 0, invuln: 0 },
    relics: options.relics || [],
    amulet: options.amulet || "semilla",
    consumibles: (options.consumibles || []).filter(Boolean),
    challenge: !!options.challenge,
    treeMods: options.mods || {},
    rerolls: 0,
    offer: [],
    notices: [],
    reason: null,
    deathAt: null,
    ticks: 0,
    target: 5,
    mod: {},
    firstOffer: true,
    levelSummary: null,
    won: false,
  };

  collectMods(run);
  run.rerolls = run.mod.reroll || 0;

  // Amuleto Semilla: empiezas con una carta común al azar.
  if (run.amulet === "semilla") {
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
    run.status.invuln = 4;
    if (reason === "hazard") run.hazard.rows = Math.max(0, run.hazard.rows - 2);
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

function comboMult(combo) {
  const tier = CONFIG.combo.tiers.find((t) => combo >= t.min);
  return tier ? tier.mult : 1;
}

function eatApple(run, apple) {
  const base = CONFIG.apples.coins[apple.kind] || 0;
  const growth =
    (CONFIG.apples.growth[apple.kind] || 0) +
    (run.mod.growth || 0) +
    (apple.kind === "gold" ? run.mod.goldGrowth || 0 : 0);

  run.combo += 1;
  run.comboTimer = Math.round(CONFIG.combo.window * (run.mod.combo || 1));

  const dist = hazardDistance(run, apple.x, apple.y);
  const near = dist <= 4 ? 1 + CONFIG.hazard.proximity + (run.mod.proximity || 0) : 1;
  const dash = run.status.dash > 0 ? 2 : 1;
  const raw =
    base *
    near *
    comboMult(run.combo) *
    (run.mod.coins || 1) *
    (1 + (run.mod.perApple || 0) * run.applesEaten) *
    (1 + (run.mod.segBonus || 0) * run.snake.length) *
    dash;

  const gain = Math.max(1, Math.round(raw));
  run.coins += gain;
  run.levelCoins += gain;
  run.applesEaten += 1;
  run.totalApples += 1;
  notice(run, `+${gain} ◈${run.combo > 2 ? `  racha ×${run.combo}` : ""}`, "coin");

  for (let i = 0; i < growth; i += 1) {
    const tail = run.snake[run.snake.length - 1];
    run.snake.push({ ...tail });
  }

  // Reciclaje: cada N manzanas el peligro retrocede una fila.
  const pushback = run.mod.pushback;
  if (pushback && run.applesEaten % pushback === 0) {
    run.hazard.rows = Math.max(0, run.hazard.rows - 1);
    notice(run, "El peligro retrocede", "push");
  }

  const wasOpen = run.portal.open;
  run.portal.open = run.snake.length >= run.target;
  if (run.portal.open && !wasOpen) notice(run, "¡Portal abierto!", "portal");

  if (run.applesEaten > 0 && run.applesEaten % CONFIG.cards.every === 0) {
    run.phase = "offer";
    run.offer = buildOffer(run);
  }
}

export function tick(run) {
  if (run.phase !== "play") return run;
  run.rev += 1;
  run.ticks += 1;

  run.abilities.forEach((a) => {
    if (a.cd > 0) a.cd -= 1;
  });
  if (run.status.dash > 0) run.status.dash -= 1;
  if (run.status.brake > 0) run.status.brake -= 1;
  if (run.status.invuln > 0) run.status.invuln -= 1;
  if (run.comboTimer > 0) {
    run.comboTimer -= 1;
    if (run.comboTimer === 0) run.combo = 0;
  }

  // 1. Aplicar el giro pendiente.
  if (run.queue.length) {
    const next = run.queue.shift();
    if (!(next.x === -run.dir.x && next.y === -run.dir.y)) run.dir = next;
  }

  // 2. Calcular destino.
  const head = run.snake[0];
  let nx = head.x + run.dir.x;
  let ny = head.y + run.dir.y;

  if (run.mod.wrap) {
    nx = (nx + run.cols) % run.cols;
    ny = (ny + run.rows) % run.rows;
  }

  const apple = run.apples.find((a) => a.x === nx && a.y === ny);
  const willGrow = !!apple;

  // 3. Colisiones.
  const outside = nx < 0 || ny < 0 || nx >= run.cols || ny >= run.rows;
  if (outside || run.wallSet.has(cellKey(nx, ny))) {
    // Margen de gracia: si hay un giro en cola que salva la vida, se aplica.
    const alt = run.queue[0];
    if (alt) {
      const ax = head.x + alt.x;
      const ay = head.y + alt.y;
      const safe = ax >= 0 && ay >= 0 && ax < run.cols && ay < run.rows &&
        !run.wallSet.has(cellKey(ax, ay)) && !bodyBlocks(run, ax, ay, false) &&
        !hazardCovered(run, ax, ay);
      if (safe) {
        run.queue.shift();
        run.dir = alt;
        nx = ax;
        ny = ay;
      } else {
        return die(run, "wall", { x: nx, y: ny });
      }
    } else {
      return die(run, "wall", { x: nx, y: ny });
    }
  }

  if (bodyBlocks(run, nx, ny, willGrow)) return die(run, "self", { x: nx, y: ny });
  if (hazardCovered(run, nx, ny)) return die(run, "hazard", { x: nx, y: ny });

  // 4. Mover.
  run.snake.unshift({ x: nx, y: ny });
  if (apple) {
    run.apples = run.apples.filter((a) => a.id !== apple.id);
    eatApple(run, apple);
    spawnApple(run);
  } else {
    run.snake.pop();
  }

  // 5. Imán: recoge manzanas adyacentes.
  if (run.mod.magnet) {
    const near = run.apples.find((a) => Math.abs(a.x - nx) + Math.abs(a.y - ny) === 1);
    if (near) {
      run.apples = run.apples.filter((a) => a.id !== near.id);
      eatApple(run, near);
      spawnApple(run);
    }
  }

  // 6. Reloj del peligro.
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

  // 7. Manzanas caducadas.
  run.apples.forEach((a) => {
    a.ttl -= 1;
  });
  const expired = run.apples.filter((a) => a.ttl <= 0);
  if (expired.length) {
    run.apples = run.apples.filter((a) => a.ttl > 0);
    spawnApple(run);
  }

  // 8. Portal.
  if (run.portal.open && nx === run.portal.x && ny === run.portal.y) {
    clearLevel(run);
  }

  return run;
}

export function clearLevel(run) {
  const base = CONFIG.economy.perLevel * run.level;
  const interest = Math.round(run.levelCoins * (run.mod.interest || 0));
  const exitBonus = Math.round(run.mod.exitBonus || 0);
  const total = base + interest + exitBonus;
  run.coins += total;
  run.levelSummary = { levelCoins: run.levelCoins, base, interest, exitBonus, total };
  run.phase = "clear";
  run.rev += 1;
  return run;
}

export function continueRun(run) {
  if (run.phase !== "clear") return run;
  if (run.level >= CONFIG.levels) {
    run.coins += CONFIG.economy.victory;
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
  const last = run.queue.length ? run.queue[run.queue.length - 1] : run.dir;
  if ((d.x === -last.x && d.y === -last.y) || (d.x === last.x && d.y === last.y)) return run;
  if (run.queue.length >= 2) return run;
  run.queue.push(d);
  return run;
}

// -------------------------------------------------------------------- cartas
export function buildOffer(run) {
  const owned = new Map(run.cards.map((c) => [c.id, c.level]));
  const size = CONFIG.cards.offerSize + (run.mod.offer || 0) +
    (run.firstOffer && run.amulet === "suerte" ? 1 : 0);

  let pool = CARD_LIST.filter(
    (c) => c.kind !== "curse" && (owned.get(c.id) || 0) < cardMax(c.id)
  );
  if (owned.size >= CONFIG.cards.maxActive) {
    pool = pool.filter((c) => owned.has(c.id));
  }
  const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, size);

  const out = shuffled.map((def) => {
    const nextLevel = (owned.get(def.id) || 0) + 1;
    return {
      id: def.id,
      def,
      level: nextLevel,
      data: cardData(def.id, nextLevel),
      upgrade: owned.has(def.id),
    };
  });

  // Maldita: una carta con ventaja y coste (solo si quedan huecos activos).
  if (owned.size < CONFIG.cards.maxActive && Math.random() < CONFIG.cards.curseChance) {
    const curses = CARD_LIST.filter((c) => c.kind === "curse" && !owned.has(c.id));
    if (curses.length) {
      const curse = curses[randInt(curses.length)];
      out[out.length - 1] = {
        id: curse.id,
        def: curse,
        level: 1,
        data: curse.levels[0],
        upgrade: false,
      };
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
  if (run.phase !== "offer") return run;
  const existing = run.cards.find((c) => c.id === cardId);
  if (existing) existing.level = Math.min(cardMax(cardId), existing.level + 1);
  else run.cards.push({ id: cardId, level: 1 });

  rebuildAbilities(run);
  collectMods(run);
  run.target = targetFor(run.level, run.mod.target);
  run.portal.open = run.snake.length >= run.target;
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
    const keep = Math.max(3, Math.ceil(run.snake.length / 2));
    run.snake = run.snake.slice(0, keep);
    ab.usesLeft -= 1;
    run.portal.open = run.snake.length >= run.target;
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
    reason: run.reason,
    challenge: run.challenge,
    ...extra,
  };
}