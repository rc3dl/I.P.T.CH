// ============================================================================
// SAVE — perfil del jugador en localStorage.
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO:
// Aquí se guarda TODO lo que sobrevive entre partidas: monedas, árbol,
// reliquias, amuletos, consumibles, récords y bitácora.
// `sanitize` es la aduana: cualquier cosa rara del disco se corrige al cargar,
// de forma que un guardado antiguo nunca rompa el juego.
// ============================================================================

import { CONFIG, SAVE_KEY, SAVE_VERSION } from "./config";
import { RELICS, AMULETS, CONSUMIBLES } from "./content";
import { NODE_BY_ID, nodeLevel, treeMods } from "./tree";

const RELIC_IDS = Object.keys(RELICS);
const AMULET_IDS = Object.keys(AMULETS);
const CONSUM_IDS = Object.keys(CONSUMIBLES);

export function defaultProfile() {
  return {
    version: SAVE_VERSION,
    coins: 0,
    tree: {},
    relicSlotsUsed: [],
    loadout: { amulets: ["semilla"], relics: [], consumibles: [null, null], challenge: false },
    relics: [],
    amulets: ["semilla"],
    amulet: "semilla",
    consumibles: { manzana: 0, pocima: 0, relanzar: 0, vela: 0 },
    maxLevel: 0,
    bestScore: 0,
    runs: 0,
    wins: 0,
    cardsSeen: [],
    log: [],
    chests: [],
    muted: false,
    createdAt: null,
  };
}

/** Cuántos consumibles puedes llevar (2 + nodo Mochila). */
export function consumSlots(profile) {
  return 2 + (treeMods(profile).consumSlot || 0);
}

/** Cuántos amuletos puedes equipar (1 + nodo Vínculo). */
export function amuletSlots(profile) {
  return 1 + (treeMods(profile).amuletSlot || 0);
}

/** Cuántas reliquias puedes equipar (3 + nodo Santuario). */
export function relicSlots(profile) {
  return CONFIG.relics.maxEquipped + (treeMods(profile).relicSlot || 0);
}

const isNum = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0;

export function sanitize(raw) {
  const base = defaultProfile();
  if (!raw || typeof raw !== "object") return base;

  const tree = {};
  Object.keys(NODE_BY_ID).forEach((id) => {
    const lvl = Math.floor(isNum(raw.tree?.[id]) ? raw.tree[id] : 0);
    if (lvl > 0) tree[id] = Math.min(NODE_BY_ID[id].max, lvl);
  });

  const num = (v, fb) => (isNum(v) ? Math.floor(v) : fb);
  const relicList = Array.isArray(raw.relics) ? Array.from(new Set(raw.relics.filter((r) => RELIC_IDS.includes(r)))) : [];
  const equip = Array.isArray(raw.loadout?.relics)
    ? Array.from(new Set(raw.loadout.relics.filter((r) => relicList.includes(r)))).slice(0, relicSlots({ tree }))
    : [];

  const consumibles = {};
  CONSUM_IDS.forEach((id) => {
    consumibles[id] = Math.max(0, num(raw.consumibles?.[id], 0));
  });

  const slots = consumSlots({ tree });
  const usedConsum = new Set();
  const loadConsum = Array.from({ length: slots }, (_, i) => {
    const id = raw.loadout?.consumibles?.[i];
    if (!id || !CONSUM_IDS.includes(id) || usedConsum.has(id)) return null;
    usedConsum.add(id);
    return id;
  });

  const amulets = Array.from(new Set(["semilla", ...(Array.isArray(raw.amulets) ? raw.amulets : []).filter((a) => AMULET_IDS.includes(a))]));
  const legacyEquipped = amulets.includes(raw.amulet) ? [raw.amulet] : ["semilla"];
  const equippedAmulets = Array.from(new Set(
    (Array.isArray(raw.loadout?.amulets) && raw.loadout.amulets.length ? raw.loadout.amulets : legacyEquipped)
      .filter((id) => AMULET_IDS.includes(id) && amulets.includes(id))
  )).slice(0, amuletSlots({ tree }));
  if (!equippedAmulets.length) equippedAmulets.push("semilla");
  const amulet = equippedAmulets[0];

  const log = Array.isArray(raw.log)
    ? raw.log
        .filter((e) => e && typeof e === "object")
        .slice(0, 12)
        .map((e) => ({
          level: num(e.level, 0),
          coins: num(e.coins, 0),
          won: !!e.won,
          date: typeof e.date === "string" ? e.date : "",
        }))
    : [];

  return {
    ...base,
    ...raw,
    version: SAVE_VERSION,
    coins: num(raw.coins, 0),
    tree,
    relics: relicList,
    loadout: { amulets: equippedAmulets, relics: equip, consumibles: loadConsum, challenge: !!raw.loadout?.challenge },
    amulets,
    amulet,
    consumibles,
    maxLevel: num(raw.maxLevel, 0),
    bestScore: num(raw.bestScore, 0),
    runs: num(raw.runs, 0),
    wins: num(raw.wins, 0),
    cardsSeen: Array.isArray(raw.cardsSeen) ? raw.cardsSeen.filter((c) => typeof c === "string") : [],
    chests: Array.isArray(raw.chests) ? raw.chests.filter((i) => Number.isInteger(i)) : [],
    log,
    muted: !!raw.muted,
  };
}

export function loadProfile() {
  if (typeof window === "undefined") return defaultProfile();
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultProfile();
    return sanitize(JSON.parse(raw));
  } catch {
    return defaultProfile();
  }
}

export function saveProfile(profile) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(profile));
  } catch {
    /* almacenamiento lleno o bloqueado: el juego sigue funcionando en memoria */
  }
}

export function wipeProfile() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch {
    /* ignorado */
  }
}

/**
 * Aplica el resultado de una partida al perfil (único punto de escritura de
 * monedas/récords/bitácora). Devuelve un perfil NUEVO, nunca muta el anterior.
 */
export function applyRunResult(profile, result) {
  const gain = Math.max(0, Math.round(result.coins || 0));
  const entry = {
    level: result.level || 1,
    coins: gain,
    won: !!result.won,
    date: new Date().toISOString().slice(0, 10),
  };
  const seen = new Set(profile.cardsSeen || []);
  (result.cards || []).forEach((c) => seen.add(c));

  return {
    ...profile,
    coins: profile.coins + gain,
    maxLevel: Math.max(profile.maxLevel, result.maxLevel || 0),
    bestScore: Math.max(profile.bestScore, gain),
    runs: (profile.runs || 0) + 1,
    wins: (profile.wins || 0) + (result.won ? 1 : 0),
    cardsSeen: Array.from(seen),
    log: [entry, ...(profile.log || [])].slice(0, 12),
  };
}

/** Cuántos niveles del árbol llevas en total (para la ficha del jugador). */
export function treeTotal(profile) {
  return Object.keys(NODE_BY_ID).reduce((sum, id) => sum + nodeLevel(profile, id), 0);
}