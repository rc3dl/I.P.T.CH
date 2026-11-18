// ============================================================================
// CONFIG — balance centralizado del juego. Los valores temporales se miden en ticks.
// Se conservan la clave y versión de guardado para proteger los perfiles actuales.
// ============================================================================
export const SAVE_KEY = "serpiente_evolucion_v2";
export const SAVE_VERSION = 2;

export const CONFIG = {
  version: SAVE_VERSION,
  cols: 20,
  rows: 20,
  challengeCols: 16,
  challengeRows: 16,
  tile: 16,
  levels: 10,

  // Una sola adaptación al comienzo. Después: Pradera 7 tps, Cuevas 8.
  speed: { start: 5.5, rampMs: 15000, meadow: 7, cave: 8, min: 2, max: 18 },

  value: {
    baseTarget: 10,
    targetMultiplier: 3,
    permanentBase: 1,
    permanentStep: 0.1,
    maxLengthRatio: 0.25,
    minLength: 5,
    cap: 1e12,
  },
  graceMs: 70,
  shield: { invulnTicks: 10, slowMultiplier: 0.5 },

  apples: {
    goldChance: 0.08,
    crystalChance: 0.03,
    goldTtl: 60,
    crystalTtl: 80,
    max: 4,
    maxSpecials: 2,
    growth: { normal: 1, gold: 1, crystal: 1 },
    coins: { normal: 1, gold: 5, crystal: 1 },
    minFreeNeighbours: 2,
    hazardSafeDistance: 3,
  },

  combo: {
    window: 25,
    tiers: [
      { min: 35, mult: 10 },
      { min: 20, mult: 5 },
      { min: 10, mult: 3 },
      { min: 5, mult: 2 },
      { min: 1, mult: 1 },
    ],
  },

  hazard: {
    delay: 80,
    interval: 28,
    intervalPerLevel: 2,
    minInterval: 18,
    caveIntervalMultiplier: 0.85,
    warn: 12,
    proximity: 0.35,
    pushback: 1,
  },

  obstacles: {
    moverInterval: 4,
    tempHidden: 45,
    tempWarn: 10,
    tempSolid: 35,
    sweepInterval: 4,
    sweepRest: 25,
  },

  cards: {
    every: 4,
    offerSize: 3,
    maxActive: 2,
    maxLevel: 3,
    curseChance: 0.12,
  },

  economy: {
    perLevel: 10,
    victory: 500,
    zone: { meadow: 1, cave: 3 },
    challengeMultiplier: 1.5,
    interest: 0.05,
  },

  relics: { maxEquipped: 3 },
  chests: [
    { level: 3, coins: 80 },
    { level: 6, coins: 250 },
    { level: 10, coins: 600 },
  ],
  notices: { duration: 2200 },
  countdown: 380,
};

// Se conservan los cinco biomas visuales originales. La velocidad y economía
// se agrupan en las dos zonas descritas en el diseño.
export const BIOME_PLAN = [
  { id: "pradera", levels: [1, 2] },
  { id: "cueva", levels: [3, 4] },
  { id: "cripta", levels: [5, 6] },
  { id: "fragua", levels: [7, 8] },
  { id: "abismo", levels: [9, 10] },
];

export function biomeForLevel(level) {
  const found = BIOME_PLAN.find((b) => level >= b.levels[0] && level <= b.levels[1]);
  return found ? found.id : "abismo";
}

export function zoneForLevel(level) {
  return level <= 5 ? "meadow" : "cave";
}

export function targetValueFor(level) {
  const n = Math.max(1, Math.min(CONFIG.levels, Math.floor(Number(level) || 1)));
  return Math.min(CONFIG.value.cap, CONFIG.value.baseTarget * CONFIG.value.targetMultiplier ** (n - 1));
}

// Compatibilidad para consumidores antiguos: el bonus se expresa en unidades
// de objetivo, no en longitud física.
export function targetFor(level, bonus = 0) {
  return targetValueFor(level) + Math.max(0, Number(bonus) || 0);
}

export function baseSpeed(level) {
  return zoneForLevel(level) === "meadow" ? CONFIG.speed.meadow : CONFIG.speed.cave;
}
