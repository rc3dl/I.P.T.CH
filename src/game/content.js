// ============================================================================
// CONTENT — todo el contenido "de diseño" del juego: cartas, reliquias,
// amuletos, consumibles y biomas.
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO (cerebro/Obsidian):
// El motor no conoce ninguna carta por su nombre: solo lee sus `mods`.
// Si añades una carta nueva con un mod que ya existe, funciona sin tocar código.
//
// Mods disponibles (los suma el motor en engine.js → collectMods):
//   coins        ×monedas            growth      +segmentos por manzana normal
//   goldGrowth   +segmentos doradas  gold        ×probabilidad de dorada
//   crystal      ×probabilidad cristal                 crystal:0 anula cristalinas
//   hazardSlow   ×intervalo del peligro (>1 = más lento)
//   hazardFast   ×intervalo del peligro (<1 = más rápido)
//   speed        ×velocidad          grace       ×margen de gracia
//   combo        ×ventana de combo   shieldStart +escudos al empezar nivel
//   freezeStart  ticks de peligro congelado al empezar
//   interest     +% monedas al superar el nivel
//   proximity    +bonus por comer cerca del peligro
//   exitBonus    +monedas al abrir el portal
//   magnet       1 = recoge manzanas adyacentes
//   wrap         1 = los bordes teletransportan
//   showExit     1 = marca el portal en el tablero
//   offer        +opciones en la oferta de cartas
//   reroll       +relanzamientos por partida
//   perApple     +% monedas por manzana comida en el nivel
//   segBonus     +% monedas por segmento de cola
//   target       +longitud exigida para abrir el portal
// ============================================================================

export const RARITY = {
  comun: { label: "Común", cls: "" },
  rara: { label: "Rara", cls: "card-rare" },
  epica: { label: "Épica", cls: "card-epic" },
  maldita: { label: "Maldita", cls: "card-curse" },
};

export const CARD_TYPES = {
  Valor: { icon: "◆", color: "var(--gold)" },
  Movilidad: { icon: "➤", color: "var(--cyan)" },
  Defensa: { icon: "⛨", color: "var(--emerald)" },
  Economía: { icon: "◈", color: "#ffb347" },
  Utilidad: { icon: "✧", color: "var(--violet)" },
  Maldita: { icon: "☠", color: "var(--crimson)" },
};

export const CARDS = {
  // ---------------------------------------------------------------- VALOR
  escamas: {
    id: "escamas", name: "Escamas valiosas", type: "Valor", rarity: "comun", icon: "◆",
    levels: [
      { coins: 1.3, weight: 1.5, desc: "Valor por segmento ×1,5 · monedas ×1,3" },
      { coins: 1.6, weight: 2, desc: "Valor por segmento ×2 · monedas ×1,6" },
      { coins: 2, weight: 3, desc: "Valor por segmento ×3 · monedas ×2" },
    ],
  },
  banquete: {
    id: "banquete", name: "Banquete", type: "Valor", rarity: "comun", icon: "✦",
    levels: [
      { growth: 1, desc: "Manzanas normales dan +1 segmento" },
      { growth: 2, desc: "Manzanas normales dan +2 segmentos" },
      { growth: 3, desc: "Manzanas normales dan +3 segmentos" },
    ],
  },
  cosecha: {
    id: "cosecha", name: "Cosecha dorada", type: "Valor", rarity: "rara", icon: "☀",
    levels: [
      { gold: 2, desc: "Probabilidad de manzana dorada ×2" },
      { gold: 3, desc: "Probabilidad de manzana dorada ×3" },
      { gold: 4, desc: "Probabilidad de manzana dorada ×4" },
    ],
  },
  cristal: {
    id: "cristal", name: "Cristal tallado", type: "Valor", rarity: "rara", icon: "◈",
    levels: [
      { crystal: 2, desc: "Probabilidad de cristalina ×2" },
      { crystal: 3, desc: "Probabilidad de cristalina ×3" },
      { crystal: 4, desc: "Probabilidad de cristalina ×4" },
    ],
  },
  metabolismo: {
    id: "metabolismo", name: "Metabolismo", type: "Valor", rarity: "comun", icon: "✹",
    levels: [
      { perApple: 0.03, desc: "+3 % monedas por cada manzana comida en el nivel" },
      { perApple: 0.05, desc: "+5 % monedas por cada manzana comida en el nivel" },
      { perApple: 0.07, desc: "+7 % monedas por cada manzana comida en el nivel" },
    ],
  },
  colaDorada: {
    id: "colaDorada", name: "Cola dorada", type: "Valor", rarity: "rara", icon: "✧",
    levels: [
      { goldGrowth: 1, desc: "Las doradas dan +1 segmento extra" },
      { goldGrowth: 2, desc: "Las doradas dan +2 segmentos extra" },
      { goldGrowth: 3, desc: "Las doradas dan +3 segmentos extra" },
    ],
  },
  compacto: {
    id: "compacto", name: "Compacto", type: "Valor", rarity: "comun", icon: "▪",
    levels: [
      { coins: 1.35, cond: "small", desc: "Con 8 segmentos o menos: monedas ×1,35" },
      { coins: 1.6, cond: "small", desc: "Con 8 segmentos o menos: monedas ×1,6" },
      { coins: 2, cond: "small", desc: "Con 8 segmentos o menos: monedas ×2" },
    ],
  },
  gigante: {
    id: "gigante", name: "Gigante", type: "Valor", rarity: "rara", icon: "▲",
    levels: [
      { coins: 1.5, cond: "big", desc: "Con 16 segmentos o más: monedas ×1,5" },
      { coins: 2, cond: "big", desc: "Con 16 segmentos o más: monedas ×2" },
      { coins: 3, cond: "big", desc: "Con 16 segmentos o más: monedas ×3" },
    ],
  },
  eslabones: {
    id: "eslabones", name: "Eslabones de oro", type: "Valor", rarity: "epica", icon: "❖",
    maxLevel: 1,
    levels: [{ segBonus: 0.03, desc: "+3 % monedas por cada segmento de tu cola" }],
  },

  // ------------------------------------------------------------ MOVILIDAD
  freno: {
    id: "freno", name: "Freno táctico", type: "Movilidad", rarity: "rara", icon: "❄",
    kind: "active", ability: "brake",
    levels: [
      { dur: 15, cd: 80, desc: "Velocidad ×0,5 durante 15 ticks · recarga 80" },
      { dur: 20, cd: 80, desc: "Velocidad ×0,5 durante 20 ticks · recarga 80" },
      { dur: 25, cd: 80, desc: "Velocidad ×0,5 durante 25 ticks · recarga 80" },
    ],
  },
  impulso: {
    id: "impulso", name: "Impulso", type: "Movilidad", rarity: "rara", icon: "⚡",
    kind: "active", ability: "dash",
    levels: [
      { dur: 12, cd: 80, desc: "Velocidad ×1,5 y monedas ×2 durante 12 ticks" },
      { dur: 12, cd: 70, desc: "Velocidad ×1,5 y monedas ×2 durante 12 ticks" },
      { dur: 12, cd: 60, desc: "Velocidad ×1,5 y monedas ×2 durante 12 ticks" },
    ],
  },
  viento: {
    id: "viento", name: "Viento a favor", type: "Movilidad", rarity: "comun", icon: "➤",
    levels: [
      { speed: 0.92, grace: 1.2, desc: "Velocidad −8 % · margen de gracia ×1,2" },
      { speed: 0.86, grace: 1.4, desc: "Velocidad −14 % · margen de gracia ×1,4" },
      { speed: 0.8, grace: 1.6, desc: "Velocidad −20 % · margen de gracia ×1,6" },
    ],
  },
  tunel: {
    id: "tunel", name: "Túnel", type: "Movilidad", rarity: "epica", icon: "⊙",
    maxLevel: 1,
    levels: [{ wrap: 1, desc: "Cruzar un borde te hace salir por el opuesto" }],
  },
  radar: {
    id: "radar", name: "Radar", type: "Movilidad", rarity: "comun", icon: "✜",
    levels: [
      { showExit: 1, desc: "El portal brilla en el tablero" },
      { showExit: 1, dist: 1, desc: "El portal brilla y muestra la distancia" },
      { showExit: 1, dist: 1, glow: 1, desc: "Portal brillante, distancia y rastro de luz" },
    ],
  },

  // -------------------------------------------------------------- DEFENSA
  escudo: {
    id: "escudo", name: "Escudo", type: "Defensa", rarity: "comun", icon: "⛨",
    levels: [
      { shieldStart: 1, desc: "Empiezas cada nivel con 1 escudo" },
      { shieldStart: 2, desc: "Empiezas cada nivel con 2 escudos" },
      { shieldStart: 3, desc: "Empiezas cada nivel con 3 escudos" },
    ],
  },
  reflejos: {
    id: "reflejos", name: "Reflejos felinos", type: "Defensa", rarity: "comun", icon: "◉",
    levels: [
      { grace: 1.6, desc: "Margen de gracia ×1,6" },
      { grace: 2.2, desc: "Margen de gracia ×2,2" },
      { grace: 3, desc: "Margen de gracia ×3" },
    ],
  },
  armadura: {
    id: "armadura", name: "Armadura de piedra", type: "Defensa", rarity: "rara", icon: "▣",
    levels: [
      { shieldStart: 1, freezeStart: 25, desc: "1 escudo y el peligro tarda 25 ticks más" },
      { shieldStart: 1, freezeStart: 40, desc: "1 escudo y el peligro tarda 40 ticks más" },
      { shieldStart: 2, freezeStart: 55, desc: "2 escudos y el peligro tarda 55 ticks más" },
    ],
  },
  ceniza: {
    id: "ceniza", name: "Piel de ceniza", type: "Defensa", rarity: "epica", icon: "▤",
    levels: [
      { hazardSlow: 1.2, desc: "El peligro avanza un 20 % más lento" },
      { hazardSlow: 1.35, desc: "El peligro avanza un 35 % más lento" },
      { hazardSlow: 1.5, desc: "El peligro avanza un 50 % más lento" },
    ],
  },
  muda: {
    id: "muda", name: "Muda de emergencia", type: "Defensa", rarity: "rara", icon: "✂",
    kind: "active", ability: "trim",
    levels: [
      { uses: 1, cd: 0, desc: "Corta tu cola a la mitad · 1 uso por nivel" },
      { uses: 2, cd: 0, desc: "Corta tu cola a la mitad · 2 usos por nivel" },
      { uses: 3, cd: 0, desc: "Corta tu cola a la mitad · 3 usos por nivel" },
    ],
  },
  puntal: {
    id: "puntal", name: "Puntal", type: "Defensa", rarity: "rara", icon: "⌷",
    kind: "active", ability: "freeze",
    levels: [
      { dur: 30, cd: 150, desc: "Detiene el peligro 30 ticks · recarga 150" },
      { dur: 45, cd: 130, desc: "Detiene el peligro 45 ticks · recarga 130" },
      { dur: 60, cd: 110, desc: "Detiene el peligro 60 ticks · recarga 110" },
    ],
  },
  reciclaje: {
    id: "reciclaje", name: "Reciclaje", type: "Defensa", rarity: "rara", icon: "♺",
    levels: [
      { pushback: 6, desc: "Cada 6 manzanas el peligro retrocede 1 fila" },
      { pushback: 5, desc: "Cada 5 manzanas el peligro retrocede 1 fila" },
      { pushback: 4, desc: "Cada 4 manzanas el peligro retrocede 1 fila" },
    ],
  },

  // ------------------------------------------------------------ ECONOMÍA
  codicia: {
    id: "codicia", name: "Codicia", type: "Economía", rarity: "comun", icon: "◈",
    levels: [
      { coins: 1.25, desc: "Monedas ×1,25" },
      { coins: 1.5, desc: "Monedas ×1,5" },
      { coins: 2, desc: "Monedas ×2" },
    ],
  },
  pacto: {
    id: "pacto", name: "Pacto", type: "Economía", rarity: "rara", icon: "✒",
    levels: [
      { coins: 1.6, hazardFast: 0.92, desc: "Monedas ×1,6 · peligro 8 % más rápido" },
      { coins: 2, hazardFast: 0.88, desc: "Monedas ×2 · peligro 12 % más rápido" },
      { coins: 3, hazardFast: 0.82, desc: "Monedas ×3 · peligro 18 % más rápido" },
    ],
  },
  interes: {
    id: "interes", name: "Interés", type: "Economía", rarity: "comun", icon: "▦",
    levels: [
      { interest: 0.06, desc: "Al superar un nivel: +6 % de las monedas de la partida" },
      { interest: 0.1, desc: "Al superar un nivel: +10 % de las monedas de la partida" },
      { interest: 0.15, desc: "Al superar un nivel: +15 % de las monedas de la partida" },
    ],
  },
  cazador: {
    id: "cazador", name: "Cazador de peligro", type: "Economía", rarity: "rara", icon: "◎",
    levels: [
      { proximity: 0.2, desc: "Comer junto al peligro da +20 % monedas" },
      { proximity: 0.4, desc: "Comer junto al peligro da +40 % monedas" },
      { proximity: 0.7, desc: "Comer junto al peligro da +70 % monedas" },
    ],
  },
  racha: {
    id: "racha", name: "Racha", type: "Economía", rarity: "comun", icon: "✹",
    levels: [
      { combo: 1.25, desc: "Ventana de combo +25 %" },
      { combo: 1.5, desc: "Ventana de combo +50 %" },
      { combo: 2, desc: "Ventana de combo +100 %" },
    ],
  },
  botin: {
    id: "botin", name: "Botín", type: "Economía", rarity: "rara", icon: "◇",
    levels: [
      { exitBonus: 10, desc: "+10 monedas al abrir el portal" },
      { exitBonus: 22, desc: "+22 monedas al abrir el portal" },
      { exitBonus: 40, desc: "+40 monedas al abrir el portal" },
    ],
  },

  // ------------------------------------------------------------- UTILIDAD
  iman: {
    id: "iman", name: "Imán", type: "Utilidad", rarity: "epica", icon: "⊃",
    maxLevel: 1,
    levels: [{ magnet: 1, desc: "Recoges las manzanas que caen a tu lado" }],
  },
  oraculo: {
    id: "oraculo", name: "Oráculo", type: "Utilidad", rarity: "rara", icon: "☾",
    levels: [
      { offer: 1, desc: "Cada oferta muestra una carta extra" },
      { offer: 1, reroll: 1, desc: "Una carta extra y +1 relanzamiento" },
      { offer: 2, reroll: 1, desc: "Dos cartas extra y +1 relanzamiento" },
    ],
  },
  fortuna: {
    id: "fortuna", name: "Fortuna", type: "Utilidad", rarity: "rara", icon: "✧",
    levels: [
      { gold: 1.4, crystal: 1.4, desc: "Doradas y cristalinas ×1,4" },
      { gold: 1.8, crystal: 1.8, desc: "Doradas y cristalinas ×1,8" },
      { gold: 2.4, crystal: 2.4, desc: "Doradas y cristalinas ×2,4" },
    ],
  },
  relanzar: {
    id: "relanzar", name: "Dados del destino", type: "Utilidad", rarity: "comun", icon: "⬢",
    levels: [
      { reroll: 1, desc: "+1 relanzamiento de oferta por partida" },
      { reroll: 2, desc: "+2 relanzamientos de oferta por partida" },
      { reroll: 3, desc: "+3 relanzamientos de oferta por partida" },
    ],
  },

  fiebre: {
    id: "fiebre", name: "Fiebre del oro", type: "Valor", rarity: "rara", icon: "◈",
    levels: [
      { gold: 1.6, goldGrowth: 1, desc: "Doradas ×1,6 y +1 segmento extra" },
      { gold: 2, goldGrowth: 2, desc: "Doradas ×2 y +2 segmentos extra" },
      { gold: 3, goldGrowth: 3, desc: "Doradas ×3 y +3 segmentos extra" },
    ],
  },
  sexto: {
    id: "sexto", name: "Sexto sentido", type: "Defensa", rarity: "comun", icon: "◉",
    levels: [
      { grace: 1.3, shieldStart: 1, desc: "Gracia ×1,3 y 1 escudo por nivel" },
      { grace: 1.5, shieldStart: 1, desc: "Gracia ×1,5 y 1 escudo por nivel" },
      { grace: 1.7, shieldStart: 2, desc: "Gracia ×1,7 y 2 escudos por nivel" },
    ],
  },
  cascabel: {
    id: "cascabel", name: "Cascabel", type: "Movilidad", rarity: "comun", icon: "➤",
    levels: [
      { speed: 0.94, coins: 1.15, desc: "Velocidad −6 % · monedas ×1,15" },
      { speed: 0.9, coins: 1.25, desc: "Velocidad −10 % · monedas ×1,25" },
      { speed: 0.85, coins: 1.4, desc: "Velocidad −15 % · monedas ×1,4" },
    ],
  },
  ritmo: {
    id: "ritmo", name: "Ritmo", type: "Economía", rarity: "comun", icon: "♪",
    levels: [
      { combo: 1.3, perApple: 0.02, desc: "Combo +30 % y +2 % por manzana del nivel" },
      { combo: 1.5, perApple: 0.03, desc: "Combo +50 % y +3 % por manzana del nivel" },
      { combo: 1.8, perApple: 0.04, desc: "Combo +80 % y +4 % por manzana del nivel" },
    ],
  },
  diamante: {
    id: "diamante", name: "Piel de diamante", type: "Defensa", rarity: "epica", icon: "◇",
    levels: [
      { hazardSlow: 1.25, desc: "El peligro avanza un 25 % más lento" },
      { hazardSlow: 1.4, desc: "El peligro avanza un 40 % más lento" },
      { hazardSlow: 1.55, desc: "El peligro avanza un 55 % más lento" },
    ],
  },

  // --------------------------------------------------------------- MALDITAS
  hambre: {
    id: "hambre", name: "Hambre voraz", type: "Maldita", rarity: "maldita", icon: "☠",
    kind: "curse", maxLevel: 1,
    levels: [{ coins: 2.2, growth: 2, speed: 1.12, desc: "Monedas ×2,2 y +2 segmentos por manzana · velocidad +12 %" }],
  },
  gloton: {
    id: "gloton", name: "Glotón", type: "Maldita", rarity: "maldita", icon: "☠",
    kind: "curse", maxLevel: 1,
    levels: [{ coins: 2.5, speed: 1.15, desc: "Monedas ×2,5 · velocidad +15 %" }],
  },
  avaricia: {
    id: "avaricia", name: "Avaricia", type: "Maldita", rarity: "maldita", icon: "☠",
    kind: "curse", maxLevel: 1,
    levels: [{ coins: 3, crystal: 0, desc: "Monedas ×3 · ya no aparecen cristalinas" }],
  },
  colaLarga: {
    id: "colaLarga", name: "Cola larga", type: "Maldita", rarity: "maldita", icon: "☠",
    kind: "curse", maxLevel: 1,
    levels: [{ growth: 3, target: 4, desc: "Manzanas dan +3 segmentos · el portal exige 4 más" }],
  },
};

export const CARD_LIST = Object.values(CARDS);

export function cardMax(id) {
  const def = CARDS[id];
  if (!def) return 0;
  return def.maxLevel || 3;
}

export function cardData(id, level) {
  const def = CARDS[id];
  if (!def) return null;
  return def.levels[Math.min(Math.max(level, 1), cardMax(id)) - 1] || def.levels[0];
}

// ---------------------------------------------------------------- RELIQUIAS
export const RELICS = {
  colmillo: { id: "colmillo", name: "Colmillo de oro", icon: "☠", color: "#ffc857", desc: "Doradas +25 % más frecuentes", mods: { gold: 1.25 } },
  escama: { id: "escama", name: "Escama dura", icon: "⛨", color: "#4ad66d", desc: "Empiezas cada nivel con 1 escudo", mods: { shieldStart: 1 } },
  ojo: { id: "ojo", name: "Ojo de águila", icon: "◉", color: "#5ad1e6", desc: "El portal brilla siempre", mods: { showExit: 1 } },
  reloj: { id: "reloj", name: "Reloj de arena", icon: "⌛", color: "#b9aec9", desc: "El peligro tarda más en arrancar", mods: { hazardSlow: 1.15 } },
  talisman: { id: "talisman", name: "Talismán de racha", icon: "✹", color: "#e4572e", desc: "Combo +25 % de ventana", mods: { combo: 1.25 } },
  moneda: { id: "moneda", name: "Moneda del abismo", icon: "◈", color: "#ffb347", desc: "+10 % monedas", mods: { coins: 1.1 } },
  cuenco: { id: "cuenco", name: "Cuenco sin fondo", icon: "⊔", color: "#9a6bff", desc: "Todas las manzanas dan +1 segmento", mods: { growth: 1 } },
  brujula: { id: "brujula", name: "Brújula rota", icon: "✜", color: "#5ad1e6", desc: "Una opción extra en cada oferta", mods: { offer: 1 } },
  ancla: { id: "ancla", name: "Ancla de piedra", icon: "⚓", color: "#6b6480", desc: "Peligro 20 % más lento", mods: { hazardSlow: 1.2 } },
  brasa: { id: "brasa", name: "Brasa eterna", icon: "▲", color: "#e4572e", desc: "Monedas ×1,08 y +1 escudo", mods: { coins: 1.08, shieldStart: 1 } },
  espejo: { id: "espejo", name: "Espejo del destino", icon: "◫", color: "#9a6bff", desc: "+1 relanzamiento de oferta", mods: { reroll: 1 } },
  corona: { id: "corona", name: "Corona hueca", icon: "♛", color: "#ffc857", desc: "+5 % de interés al superar niveles", mods: { interest: 0.05 } },
};

export const RELIC_LIST = Object.values(RELICS);

// ----------------------------------------------------------------- AMULETOS
export const AMULETS = {
  semilla: { id: "semilla", name: "Semilla", icon: "✧", desc: "Empiezas con una carta aleatoria de nivel I" },
  caparazon: { id: "caparazon", name: "Caparazón", icon: "⛨", desc: "Empiezas con un escudo" },
  suerte: { id: "suerte", name: "Moneda de la suerte", icon: "◈", desc: "La primera oferta muestra 4 cartas" },
  hierba: { id: "hierba", name: "Hierba lenta", icon: "❦", desc: "Velocidad −15 % en los niveles 1 a 3" },
  brasa: { id: "brasa", name: "Brasa", icon: "▲", desc: "Empiezas con 2 relanzamientos" },
};

export const AMULET_LIST = Object.values(AMULETS);

// -------------------------------------------------------------- CONSUMIBLES
export const CONSUMIBLES = {
  manzana: { id: "manzana", name: "Manzana de oro", icon: "◆", desc: "Garantiza una dorada al empezar", price: 120 },
  pocima: { id: "pocima", name: "Pócima de valor", icon: "◈", desc: "Valor por segmento ×1,5 en los niveles 1 a 3", price: 150 },
  relanzar: { id: "relanzar", name: "Relanzar", icon: "⬢", desc: "+1 relanzamiento en la partida", price: 100 },
  vela: { id: "vela", name: "Vela de tiempo", icon: "⌛", desc: "El peligro arranca 20 ticks más tarde", price: 140 },
};

export const CONSUMIBLE_LIST = Object.values(CONSUMIBLES);

export const AMULET_PRICES = { semilla: 0, caparazon: 320, suerte: 420, hierba: 360, brasa: 280 };

// ------------------------------------------------------------------- BIOMAS
export const BIOMES = {
  pradera: {
    id: "pradera", name: "Pradera Hueca", hazardName: "El Derrumbe", blurb: "Hierba alta, ruinas y un cielo que se cae a pedazos.",
    hazardSpeed: 1,
    palette: { bg: "#0e1f15", bg2: "#08140d", grid: "#183524", wall: "#3a5a3f", wallTop: "#7fa86a", hazard: "#8a6a3a", hazardTop: "#c9a86a", accent: "#4ad66d", glow: "#8ef0a6" },
  },
  cueva: {
    id: "cueva", name: "Cuevas de Musgo", hazardName: "Río de Lava", blurb: "Goteo, musgo azul y un río incandescente que sube.",
    hazardSpeed: 1.06,
    palette: { bg: "#0f0c22", bg2: "#080614", grid: "#1d1840", wall: "#41376b", wallTop: "#6f5fa8", hazard: "#a8461f", hazardTop: "#ff8a4a", accent: "#9a6bff", glow: "#bda6ff" },
  },
  cripta: {
    id: "cripta", name: "Cripta de Huesos", hazardName: "Marea de Huesos", blurb: "Criptas inundadas de polvo y una marea que nunca duerme.",
    hazardSpeed: 1.1,
    palette: { bg: "#14111f", bg2: "#0a0812", grid: "#241f38", wall: "#544c68", wallTop: "#9c92b0", hazard: "#8a7f5e", hazardTop: "#e7dcc0", accent: "#5ad1e6", glow: "#a8f0ff" },
  },
  fragua: {
    id: "fragua", name: "La Fragua", hazardName: "Río de Magma", blurb: "Yunques, chispas y un magma que devora el suelo.",
    hazardSpeed: 1.16,
    palette: { bg: "#1d0d0b", bg2: "#120706", grid: "#33150f", wall: "#6b3524", wallTop: "#b0673f", hazard: "#ff5a1f", hazardTop: "#ffd166", accent: "#ffc857", glow: "#ffb347" },
  },
  abismo: {
    id: "abismo", name: "El Abismo", hazardName: "El Vacío", blurb: "Nada. Solo tu cola, la luz del portal y el borde del mundo.",
    hazardSpeed: 1.22,
    palette: { bg: "#08071a", bg2: "#04030c", grid: "#141034", wall: "#2b2559", wallTop: "#4f468f", hazard: "#7a2ecf", hazardTop: "#c99bff", accent: "#e4572e", glow: "#ff9a76" },
  },
};

export const BIOME_LIST = Object.values(BIOMES);

export function modsOf(entries) {
  // Suma los mods de cartas + reliquias + amuletos en un solo objeto.
  const out = {};
  entries.forEach((mods) => {
    if (!mods) return;
    Object.entries(mods).forEach(([k, v]) => {
      if (typeof v !== "number") return;
      if (k === "growth" || k === "goldGrowth" || k === "interest" || k === "proximity" ||
          k === "exitBonus" || k === "shieldStart" || k === "freezeStart" || k === "perApple" ||
          k === "segBonus" || k === "target" || k === "offer" || k === "reroll" ||
          k === "dist" || k === "glow" ||
          k === "appetite" || k === "magnet" || k === "wrap" || k === "showExit") {
        out[k] = (out[k] || 0) + v;
      } else {
        // multiplicadores: se acumulan de forma multiplicativa
        out[k] = (out[k] === undefined ? v : out[k] * v);
      }
    });
  });
  return out;
}