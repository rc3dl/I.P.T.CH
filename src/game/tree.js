// ============================================================================
// TREE — árbol de mejoras permanente del campamento (metaprogresión).
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO:
// Los nodos se pagan con las monedas que ganas en las partidas y NUNCA se
// pierden al morir. Cada nodo devuelve `mods`, que el motor suma a los de las
// cartas. Aquí no hay lógica de juego: solo datos + compra.
// ============================================================================

export const TREE = [
  { id: "valor", name: "Valor ancestral", icon: "◆", max: 5, base: 80, tone: "gold", desc: (l) => `+${(l * 8).toFixed(0)} % monedas`, mods: (l) => ({ coins: 1 + l * 0.08 }) },
  { id: "instinto", name: "Instinto", icon: "➤", max: 4, base: 90, tone: "cyan", desc: (l) => `−${(l * 4).toFixed(0)} % velocidad`, mods: (l) => ({ speed: 1 - l * 0.04 }) },
  { id: "reflejos", name: "Reflejos", icon: "◉", max: 4, base: 70, tone: "emerald", desc: (l) => `+${(l * 15).toFixed(0)} % margen de gracia`, mods: (l) => ({ grace: 1 + l * 0.15 }) },
  { id: "racha", name: "Racha", icon: "✹", max: 5, base: 75, tone: "crimson", desc: (l) => `+${(l * 10).toFixed(0)} % ventana de combo`, mods: (l) => ({ combo: 1 + l * 0.1 }) },
  { id: "coraza", name: "Coraza", icon: "⛨", max: 4, base: 120, tone: "emerald", desc: (l) => `+${Math.floor(l / 2)} escudo inicial`, mods: (l) => ({ shieldStart: Math.floor(l / 2) }) },
  { id: "fortuna", name: "Fortuna", icon: "✧", max: 4, base: 100, tone: "gold", desc: (l) => `+${(l * 12).toFixed(0)} % manzanas doradas`, mods: (l) => ({ gold: 1 + l * 0.12 }) },
  { id: "interes", name: "Interés", icon: "▦", max: 5, base: 110, tone: "gold", desc: (l) => `+${(l * 2).toFixed(0)} % interés por nivel`, mods: (l) => ({ interest: l * 0.02 }) },
  { id: "cofre", name: "Codicia de cofres", icon: "◇", max: 3, base: 130, tone: "violet", desc: (l) => `+${(l * 15).toFixed(0)} % monedas de cofre`, mods: (l) => ({ chestCoins: l * 0.15 }) },
  { id: "oraculo", name: "Oráculo", icon: "☾", max: 1, base: 450, tone: "violet", desc: () => "+1 carta en cada oferta", mods: () => ({ offer: 1 }) },
  { id: "mochila", name: "Mochila", icon: "⊔", max: 1, base: 300, tone: "cyan", desc: () => "+1 ranura de consumible", mods: () => ({ consumSlot: 1 }) },
  { id: "vinculo", name: "Vínculo", icon: "✚", max: 1, base: 380, tone: "emerald", desc: () => "+1 ranura de amuleto", mods: () => ({ amuletSlot: 1 }) },
  { id: "santuario", name: "Santuario", icon: "◫", max: 1, base: 420, tone: "violet", desc: () => "+1 reliquia equipable", mods: () => ({ relicSlot: 1 }) },
  { id: "valorBase", name: "Valor base", icon: "◆", max: 10, base: 50, costScale: 1.6, tone: "gold", desc: (l) => `+${(l * 10).toFixed(0)} % valor por segmento`, mods: (l) => ({ valueBase: 1 + l * 0.1 }) },
  { id: "apetito", name: "Apetito", icon: "◈", max: 10, base: 40, costScale: 1.6, tone: "gold", desc: (l) => `+${(l * 10).toFixed(0)} % monedas por manzana`, mods: (l) => ({ appetite: l }) },
];

export const NODE_BY_ID = Object.fromEntries(TREE.map((n) => [n.id, n]));

export function nodeLevel(profile, id) {
  return Math.min(NODE_BY_ID[id]?.max || 0, Math.floor(profile?.tree?.[id] || 0));
}

/** Coste del siguiente nivel (sube de forma suave, sin explotar). */
export function nodeCost(node, level) {
  return node.costScale ? Math.round(node.base * node.costScale ** level) : Math.round(node.base * (1 + level * 0.75));
}

export function canBuy(profile, id) {
  const node = NODE_BY_ID[id];
  if (!node) return false;
  const lvl = nodeLevel(profile, id);
  if (lvl >= node.max) return false;
  return (profile.coins || 0) >= nodeCost(node, lvl);
}

export function buyNode(profile, id) {
  if (!canBuy(profile, id)) return profile;
  const node = NODE_BY_ID[id];
  const lvl = nodeLevel(profile, id);
  return {
    ...profile,
    coins: profile.coins - nodeCost(node, lvl),
    tree: { ...profile.tree, [id]: lvl + 1 },
  };
}

/** Todos los modificadores permanentes, ya sumados/multiplicados. */
export function treeMods(profile) {
  const out = {
    coins: 1, speed: 1, grace: 1, combo: 1, shieldStart: 0, gold: 1, crystal: 1,
    valueBase: 1, appetite: 0,
    interest: 0, offer: 0, chestCoins: 0, consumSlot: 0, amuletSlot: 0, relicSlot: 0,
  };
  TREE.forEach((node) => {
    const lvl = nodeLevel(profile, node.id);
    if (lvl <= 0) return;
    const m = node.mods(lvl);
    Object.entries(m).forEach(([k, v]) => {
      if (k === "coins" || k === "speed" || k === "grace" || k === "combo" || k === "gold" || k === "crystal" || k === "valueBase") {
        out[k] = (out[k] ?? 1) * v;
      } else {
        out[k] = (out[k] || 0) + v;
      }
    });
  });
  return out;
}

export function totalSpent(profile) {
  return TREE.reduce((sum, node) => {
    const lvl = nodeLevel(profile, node.id);
    let s = 0;
    for (let i = 0; i < lvl; i += 1) s += nodeCost(node, i);
    return sum + s;
  }, 0);
}