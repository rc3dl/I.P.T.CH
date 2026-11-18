// ============================================================================
// SETTINGS — preferencias del jugador (no son progreso, son comodidad).
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO:
// El progreso vive en game/save.js; esto vive aparte y se puede borrar sin
// perder monedas. Se guarda en su propia clave de localStorage y `sanitize`
// corrige valores imposibles (un volumen de 3 o una tecla vacía).
//
// Lo usa src/lib/settings-store.jsx (estado de React) y lo consumen RunScreen
// (efectos, cuenta atrás, teclas), PauseOverlay y la pantalla de Ajustes.
// ============================================================================

export const SETTINGS_KEY = "serpiente_evolucion_settings_v1";

export const DIRECTIONS = ["up", "down", "left", "right"];

export const DIRECTION_LABEL = {
  up: "Girar arriba",
  down: "Girar abajo",
  left: "Girar izquierda",
  right: "Girar derecha",
};

export const DEFAULT_KEYS = {
  up: "arrowup",
  down: "arrowdown",
  left: "arrowleft",
  right: "arrowright",
};

export const DEFAULT_SETTINGS = {
  version: 1,
  motion: "normal", // normal | reduced
  particles: "full", // full | low | off
  screenShake: true,
  showHints: true,
  countdown: true,
  confirmRestart: true,
  confirmAbandon: true,
  volume: 0.7, // 0..1
  keys: { ...DEFAULT_KEYS },
};

const ENUMS = {
  motion: ["normal", "reduced"],
  particles: ["full", "low", "off"],
};

/** Escala de partículas por ajuste (0 = ninguna). */
export function particlesScale(level) {
  if (level === "off") return 0;
  if (level === "low") return 0.4;
  return 1;
}

/** Texto corto para una tecla guardada ("arrowup" → "↑"). */
export function keyLabel(key) {
  const map = {
    arrowup: "↑",
    arrowdown: "↓",
    arrowleft: "←",
    arrowright: "→",
    " ": "ESPACIO",
    space: "ESPACIO",
    escape: "ESC",
    enter: "ENTER",
    shift: "SHIFT",
  };
  if (!key) return "—";
  return map[key] || key.toUpperCase();
}

/** Normaliza un evento de teclado a la forma que guardamos. */
export function normalizeKey(event) {
  const raw = String(event.key || "").toLowerCase();
  if (raw === " ") return "space";
  if (raw === "arrowup" || raw === "arrowdown" || raw === "arrowleft" || raw === "arrowright") return raw;
  if (raw.length > 12) return null; // teclas raras (Dead, Unidentified…)
  return raw;
}

export function sanitizeSettings(raw) {
  const base = {};
  base.version = 1;
  const src = raw && typeof raw === "object" ? raw : {};

  Object.keys(ENUMS).forEach((field) => {
    base[field] = ENUMS[field].includes(src[field]) ? src[field] : DEFAULT_SETTINGS[field];
  });

  ["screenShake", "showHints", "countdown", "confirmRestart", "confirmAbandon"].forEach((field) => {
    base[field] = typeof src[field] === "boolean" ? src[field] : DEFAULT_SETTINGS[field];
  });

  const vol = typeof src.volume === "number" && Number.isFinite(src.volume) ? src.volume : DEFAULT_SETTINGS.volume;
  base.volume = Math.max(0, Math.min(1, vol));

  const keys = {};
  const reserved = new Set(["w", "a", "s", "d", "space", "e", "escape", "p", "1", "2", "3", "4"]);
  const used = new Set();
  const accepted = new Map();
  DIRECTIONS.forEach((dir) => {
    const value = typeof src.keys?.[dir] === "string" ? src.keys[dir].trim().toLowerCase() : "";
    // Primero conserva solo asignaciones explícitas válidas y únicas.
    if (!value || value.length > 12 || reserved.has(value) || used.has(value)) return;
    accepted.set(dir, value);
    used.add(value);
  });
  DIRECTIONS.forEach((dir) => {
    if (accepted.has(dir)) {
      keys[dir] = accepted.get(dir);
      return;
    }
    // Si el valor predeterminado ya fue tomado por otra dirección, busca
    // otro predeterminado libre para evitar duplicados tras la recuperación.
    const fallback = [DEFAULT_KEYS[dir], ...Object.values(DEFAULT_KEYS)].find((value) => !used.has(value));
    keys[dir] = fallback || DEFAULT_KEYS[dir];
    used.add(keys[dir]);
  });
  base.keys = keys;

  return base;
}

export function loadSettings() {
  if (typeof window === "undefined") return { ...DEFAULT_SETTINGS, keys: { ...DEFAULT_KEYS } };
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS, keys: { ...DEFAULT_KEYS } };
    return sanitizeSettings(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_SETTINGS, keys: { ...DEFAULT_KEYS } };
  }
}

export function saveSettings(settings) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    /* almacenamiento lleno o bloqueado: el juego sigue con los valores en memoria */
  }
}

/** Resumen legible para Ajustes > Datos: cuánto ocupa el progreso guardado. */
export function storageFootprint() {
  if (typeof window === "undefined") return { profile: 0, settings: 0 };
  const size = (key) => {
    try {
      return window.localStorage.getItem(key)?.length || 0;
    } catch {
      return 0;
    }
  };
  return {
    profile: size("serpiente_evolucion_v2"),
    settings: size(SETTINGS_KEY),
  };
}