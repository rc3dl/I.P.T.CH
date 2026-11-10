// ============================================================================
// CONFIG — todos los números del juego en un solo lugar.
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO (cerebro/Obsidian):
// Si quieres balancear el juego, este es el ÚNICO archivo que necesitas tocar.
// El motor (engine.js) nunca escribe números a mano: los lee de aquí.
//
// Cómo se calcula una manzana:
//   monedas = base(kind) × cercanía × combo × cartas × árbol × reliquias
//   segmentos = growth(kind) + bonificaciones de cartas
//
// Cómo se calcula el nivel:
//   objetivo de longitud = CONFIG.targets[nivel-1]
//   al alcanzarlo se abre el portal de salida (Portal).
// ============================================================================

export const SAVE_KEY = "serpiente_evolucion_v2";
export const SAVE_VERSION = 2;

export const CONFIG = {
  version: SAVE_VERSION,

  // Tablero lógico. El renderizador escala este valor a píxeles reales.
  cols: 20,
  rows: 20,
  tile: 16,

  levels: 10,

  // Longitud necesaria para abrir el portal en cada nivel.
  targets: [5, 6, 8, 9, 11, 12, 14, 15, 17, 18],

  // Velocidad en "ticks por segundo" (un tick = un paso de la serpiente).
  speed: { base: 6.2, perLevel: 0.22, min: 3.2, max: 15 },

  // Margen de gracia: si giras justo antes de chocar, el juego perdona el giro.
  graceMs: 130,

  apples: {
    goldChance: 0.09,
    crystalChance: 0.045,
    ttl: 95, // ticks antes de desaparecer
    max: 4, // manzanas simultáneas
    growth: { normal: 1, gold: 2, crystal: 1 },
    coins: { normal: 1, gold: 5, crystal: 3 },
  },

  combo: {
    window: 26, // ticks máximos entre manzanas para mantener la racha
    tiers: [
      { min: 9, mult: 3 },
      { min: 6, mult: 2.2 },
      { min: 3, mult: 1.6 },
      { min: 0, mult: 1 },
    ],
  },

  // El derrumbe/lava: una fila entera avanza cada `interval` ticks.
  hazard: {
    delay: 72, // ticks de tranquilidad al empezar el nivel
    interval: 26,
    intervalPerLevel: 1.7,
    minInterval: 13,
    warn: 10, // ticks de aviso antes de que la fila se cubra
    proximity: 0.35, // bonus de monedas por comer pegado al frente
    pushback: 1, // filas que retrocede al usar ciertas cartas
  },

  cards: {
    every: 4, // una oferta cada 4 manzanas
    offerSize: 3,
    maxActive: 3, // máximo de cartas diferentes activas por partida
    maxLevel: 3,
    curseChance: 0.12,
  },

  economy: {
    perLevel: 12, // monedas base al superar un nivel × número de nivel
    victory: 700, // bonus por terminar la campaña
    interest: 0.05, // % de las monedas de la partida por la carta Interés
  },

  relics: { maxEquipped: 3 },

  chests: [
    { level: 3, coins: 80 },
    { level: 6, coins: 250 },
    { level: 9, coins: 700 },
  ],

  // Duración de los avisos flotantes (ms).
  notices: { duration: 2200 },

  // Pausa de "3, 2, 1" al empezar cada nivel (ms por número, 0 = desactivada).
  countdown: 380,
};

// Rango de niveles de cada bioma. Los biomas cambian el color y el ritmo.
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

/** Longitud objetivo del nivel (1-indexado). */
export function targetFor(level, bonus = 0) {
  const list = CONFIG.targets;
  const base = list[Math.min(level - 1, list.length - 1)] ?? list[list.length - 1];
  return base + bonus;
}

/** Velocidad base de la serpiente en un nivel (ticks/segundo). */
export function baseSpeed(level) {
  const v = CONFIG.speed.base + CONFIG.speed.perLevel * (level - 1);
  return Math.max(CONFIG.speed.min, Math.min(CONFIG.speed.max, v));
}