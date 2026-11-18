// ============================================================================
// RENDERER — pinta el tablero en un canvas de 320×320 "píxeles gordos".
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO (cerebro/Obsidian):
// Todo el arte está escrito como texto (ver SPRITES). Cada letra es un píxel y
// cada sprite se convierte UNA vez en una imagen pequeña (caché), así dibujar
// la serpiente en cada frame cuesta unas pocas llamadas a drawImage en lugar de
// miles de rectángulos.
//
// El canvas siempre mide 320×320 internamente. El CSS lo agranda con
// `image-rendering: pixelated`, que es exactamente lo que hace un juego indie
// para verse nítido en cualquier pantalla.
// ============================================================================

import { BIOMES } from "./content";
import { CONFIG } from "./config";
import { hazardCovered, hazardDistance, portalPath } from "./engine";

export const TILE = 16;
export const BOARD_PX = 320;

// ---------------------------------------------------------------- sprites
const SPRITES = {
  head: [
    "........",
    "..SSSSS.",
    ".SssssSS",
    ".SsWWWsS",
    ".SsWbWsS",
    ".SssssSS",
    "..SSSSS.",
    "........",
  ],
  body: [
    "........",
    "..SSSS..",
    ".SSssSS.",
    ".SshhsS.",
    ".SshhsS.",
    ".SSssSS.",
    "..SSSS..",
    "........",
  ],
  tail: [
    "........",
    "........",
    "...SS...",
    "..SssS..",
    "..SssS..",
    "...SS...",
    "........",
    "........",
  ],
  apple: [
    "...gg...",
    "..gg....",
    ".rrrrr..",
    "rrhhrrr.",
    "rhHhrrrR",
    "rrrrrrrR",
    ".rrrrrR.",
    "..rrrr..",
  ],
  crystal: [
    "........",
    "...cc...",
    "..cCCc..",
    ".cCCCCc.",
    "cCCwwCc.",
    ".cCCCCc.",
    "..cCCc..",
    "...cc...",
  ],
  portal: [
    "..pppp..",
    ".pPPPPp.",
    "pPP..PPp",
    "pP.ww.Pp",
    "pP.ww.Pp",
    "pPP..PPp",
    ".pPPPPp.",
    "..pppp..",
  ],
  wall: [
    "WWWWWWWW",
    "wwwwwwww",
    "wwdwwwdw",
    "wwwwwwww",
    "wdwwwdww",
    "wwwwwwww",
    "dddddddd",
    "........",
  ],
};

const SPRITE_PALETTES = {
  head: { S: "#1b5c33", s: "#4ad66d", W: "#ffffff", b: "#0b0819" },
  body: { S: "#1b5c33", s: "#3ec162", h: "#8ef0a6" },
  tail: { S: "#1b5c33", s: "#39b25b" },
  apple: { g: "#2a7f45", r: "#e4572e", h: "#ff8f6a", H: "#ffd6c2", R: "#8f2b12" },
  crystal: { c: "#2a8f9e", C: "#5ad1e6", w: "#eafcff" },
  portal: { p: "#7b4bd8", P: "#c9a4ff", w: "#f6e7c1" },
  wall: { W: "#7a7195", w: "#5a5372", d: "#3a3450" },
};

const spriteCache = new Map();

function makeSprite(art, palette, px = 2) {
  const key = `${art.join("")}|${Object.values(palette).join("")}|${px}`;
  if (spriteCache.has(key)) return spriteCache.get(key);
  const canvas = document.createElement("canvas");
  canvas.width = art[0].length * px;
  canvas.height = art.length * px;
  const cx = canvas.getContext("2d");
  art.forEach((row, y) => {
    row.split("").forEach((ch, x) => {
      const color = palette[ch];
      if (!color) return;
      cx.fillStyle = color;
      cx.fillRect(x * px, y * px, px, px);
    });
  });
  spriteCache.set(key, canvas);
  return canvas;
}

const patternCache = new Map();

function ditherPattern(ctx, a, b) {
  const key = `${a}${b}`;
  if (patternCache.has(key)) return patternCache.get(key);
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 4;
  const cx = c.getContext("2d");
  cx.fillStyle = a;
  cx.fillRect(0, 0, 4, 4);
  cx.fillStyle = b;
  cx.fillRect(0, 0, 2, 2);
  cx.fillRect(2, 2, 2, 2);
  const p = ctx.createPattern(c, "repeat");
  patternCache.set(key, p);
  return p;
}

// ---------------------------------------------------------------- dibujo
function drawBackground(ctx, pal, cols = 20, rows = 20) {
  const width = cols * TILE;
  const height = rows * TILE;
  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = ditherPattern(ctx, pal.bg, pal.bg2);
  ctx.globalAlpha = 0.85;
  ctx.fillRect(0, 0, width, height);
  ctx.globalAlpha = 1;

  ctx.strokeStyle = pal.grid;
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 1; i < cols; i += 1) {
    ctx.moveTo(i * TILE + 0.5, 0);
    ctx.lineTo(i * TILE + 0.5, rows * TILE);
  }
  for (let i = 1; i < rows; i += 1) {
    ctx.moveTo(0, i * TILE + 0.5);
    ctx.lineTo(cols * TILE, i * TILE + 0.5);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;

  drawFloorDecor(ctx, pal, cols, rows);
}

/** Hash determinista: la decoración del suelo nunca "parpadea" entre frames. */
function cellHash(x, y) {
  return (x * 73856093) ^ (y * 19349663);
}

/**
 * Briznas de hierba, piedras y grietas. Es lo que separa un tablero de un juego:
 * el suelo tiene vida propia aunque el jugador no la mire.
 */
function drawFloorDecor(ctx, pal, cols = 20, rows = 20) {
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const h = cellHash(x, y);
      const pick = Math.abs(h) % 11;
      if (pick > 2) continue;
      const px = x * TILE;
      const py = y * TILE;
      const jx = Math.abs(h >> 3) % 9;
      const jy = Math.abs(h >> 7) % 9;

      if (pick === 0) {
        // brizna
        ctx.fillStyle = pal.wallTop;
        ctx.globalAlpha = 0.28;
        ctx.fillRect(px + 3 + jx, py + 5 + jy, 2, 4);
        ctx.fillRect(px + 6 + jx, py + 4 + jy, 2, 3);
        ctx.fillRect(px + 9 + jx, py + 6 + jy, 2, 3);
      } else if (pick === 1) {
        // piedra
        ctx.fillStyle = pal.grid;
        ctx.globalAlpha = 0.55;
        ctx.fillRect(px + 4 + jx, py + 8 + jy, 5, 3);
        ctx.fillRect(px + 5 + jx, py + 7 + jy, 3, 1);
      } else {
        // grieta
        ctx.fillStyle = "#000";
        ctx.globalAlpha = 0.22;
        ctx.fillRect(px + 2 + jx, py + 11, 6, 1);
        ctx.fillRect(px + 8 + jx, py + 12, 3, 1);
      }
      ctx.globalAlpha = 1;
    }
  }
}

/** Oscurece los bordes: el tablero gana profundidad sin recargar. */
function drawVignette(ctx, cols = 20, rows = 20) {
  const width = cols * TILE;
  const height = rows * TILE;
  const radius = Math.max(width, height);
  const grad = ctx.createRadialGradient(width / 2, height / 2, radius * 0.25, width / 2, height / 2, radius * 0.78);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
}

function drawHazard(ctx, run, pal, time) {
  const h = run.hazard;
  const width = run.cols * TILE;
  const height = run.rows * TILE;
  const horizontal = h.edge === "top" || h.edge === "bottom";
  const alongSize = horizontal ? width : height;
  const depthSize = h.rows * TILE;

  if (!h || h.rows <= 0) {
    if (h && h.clock > Math.max(2, h.interval - CONFIG.hazard.warn)) drawWarningBand(ctx, run, pal, time);
    return;
  }

  const wobble = Math.sin(time / 220) * 1.5;
  ctx.fillStyle = pal.hazard;
  ctx.globalAlpha = 0.92;
  if (h.edge === "top") ctx.fillRect(0, 0, width, depthSize + wobble);
  if (h.edge === "bottom") ctx.fillRect(0, height - depthSize + wobble, width, depthSize);
  if (h.edge === "left") ctx.fillRect(0, 0, depthSize + wobble, height);
  if (h.edge === "right") ctx.fillRect(width - depthSize + wobble, 0, depthSize, height);
  ctx.globalAlpha = 1;

  // Textura de roca/magma, calculada con las dimensiones del tablero activo.
  ctx.fillStyle = pal.hazardTop;
  ctx.globalAlpha = 0.14;
  for (let i = 0; i < h.rows * 6; i += 1) {
    const along = (i * 977) % Math.max(1, alongSize);
    const depth = (i * 613) % Math.max(1, depthSize);
    if (h.edge === "top") ctx.fillRect(along, depth, 6, 2);
    if (h.edge === "bottom") ctx.fillRect(along, height - depth, 6, 2);
    if (h.edge === "left") ctx.fillRect(depth, along, 2, 6);
    if (h.edge === "right") ctx.fillRect(width - depth, along, 2, 6);
  }
  ctx.globalAlpha = 1;

  // Chispas sobre el frente del peligro.
  for (let i = 0; i < 14; i += 1) {
    const along = (i * 977 + Math.floor(time / 12)) % Math.max(1, alongSize);
    const depth = (i * 613 + Math.floor(time / 20)) % Math.max(1, depthSize);
    ctx.fillStyle = i % 3 === 0 ? "#fff2c2" : pal.hazardTop;
    ctx.globalAlpha = 0.5 + (i % 2) * 0.35;
    if (h.edge === "top") ctx.fillRect(along, depth, 2, 2);
    if (h.edge === "bottom") ctx.fillRect(along, height - depth, 2, 2);
    if (h.edge === "left") ctx.fillRect(depth, along, 2, 2);
    if (h.edge === "right") ctx.fillRect(width - depth, along, 2, 2);
  }
  ctx.globalAlpha = 1;

  // Borde brillante del frente.
  ctx.fillStyle = pal.hazardTop;
  ctx.globalAlpha = 0.9;
  if (h.edge === "top") ctx.fillRect(0, depthSize - 3 + wobble, width, 3);
  if (h.edge === "bottom") ctx.fillRect(0, height - depthSize + wobble, width, 3);
  if (h.edge === "left") ctx.fillRect(depthSize - 3 + wobble, 0, 3, height);
  if (h.edge === "right") ctx.fillRect(width - depthSize + wobble, 0, 3, height);
  ctx.globalAlpha = 1;

  drawWarningBand(ctx, run, pal, time);
}

function drawWarningBand(ctx, run, pal, time) {
  const h = run.hazard;
  const urgent = h.clock > Math.max(1, h.interval - CONFIG.hazard.warn);
  if (!urgent) return;
  const width = run.cols * TILE;
  const height = run.rows * TILE;
  const pulse = 0.18 + Math.abs(Math.sin(time / 130)) * 0.35;
  ctx.fillStyle = pal.hazardTop;
  ctx.globalAlpha = pulse;
  const next = h.rows;
  if (h.edge === "top") ctx.fillRect(0, next * TILE, width, TILE);
  if (h.edge === "bottom") ctx.fillRect(0, height - (next + 1) * TILE, width, TILE);
  if (h.edge === "left") ctx.fillRect(next * TILE, 0, TILE, height);
  if (h.edge === "right") ctx.fillRect(width - (next + 1) * TILE, 0, TILE, height);
  ctx.globalAlpha = 1;
}

function drawWalls(ctx, run) {
  const wall = makeSprite(SPRITES.wall, SPRITE_PALETTES.wall, 2);
  run.walls.forEach((w) => {
    ctx.drawImage(wall, w.x * TILE, w.y * TILE);
  });
}

function drawObstacleWarnings(ctx, run, pal, time) {
  if (!run.warningCells?.length) return;
  const pulse = 0.2 + Math.abs(Math.sin(time / 120)) * 0.35;
  ctx.fillStyle = pal.accent;
  ctx.strokeStyle = pal.glow || "#fff";
  ctx.lineWidth = 1;
  ctx.globalAlpha = pulse;
  run.warningCells.forEach((p) => {
    ctx.fillRect(p.x * TILE + 1, p.y * TILE + 1, TILE - 2, TILE - 2);
    ctx.strokeRect(p.x * TILE + 1.5, p.y * TILE + 1.5, TILE - 3, TILE - 3);
  });
  ctx.globalAlpha = 1;
}

function drawGlowTrail(ctx, run, pal) {
  if (!run.mod.glow) return;
  const path = portalPath(run);
  if (path.length < 2) return;
  ctx.save();
  ctx.fillStyle = pal.glow || pal.accent;
  ctx.shadowColor = pal.glow || pal.accent;
  ctx.shadowBlur = 7;
  ctx.globalAlpha = 0.52;
  path.slice(1).forEach((point, index) => {
    // Puntos luminosos discretos: también funcionan cuando la ruta cruza un borde.
    if (index % 2 === 1 && index !== path.length - 2) return;
    ctx.beginPath();
    ctx.arc(point.x * TILE + TILE / 2, point.y * TILE + TILE / 2, 2.2, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}
function drawPortal(ctx, run, pal, time) {
  const { x, y, open } = run.portal;
  const cx = x * TILE + TILE / 2;
  const cy = y * TILE + TILE / 2;

  if (!open && !run.mod.showExit) {
    ctx.globalAlpha = 0.2;
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 1;
    ctx.strokeRect(x * TILE + 3.5, y * TILE + 3.5, TILE - 7, TILE - 7);
    ctx.globalAlpha = 1;
    return;
  }

  const pulse = 0.45 + Math.abs(Math.sin(time / 320)) * 0.45;
  const radius = (open ? 13 : 9) + Math.sin(time / 240) * 1.5;
  const grad = ctx.createRadialGradient(cx, cy, 1, cx, cy, radius * 2.2);
  grad.addColorStop(0, pal.glow);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.globalAlpha = open ? pulse : pulse * 0.45;
  ctx.fillStyle = grad;
  ctx.fillRect(cx - radius * 2.2, cy - radius * 2.2, radius * 4.4, radius * 4.4);
  ctx.globalAlpha = 1;

  const px = open ? 2 : 2;
  const sprite = makeSprite(SPRITES.portal, SPRITE_PALETTES.portal, px);
  const bob = open ? Math.round(Math.sin(time / 300)) : 0;
  ctx.globalAlpha = open ? 1 : 0.35;
  ctx.drawImage(sprite, x * TILE, y * TILE + bob);
  ctx.globalAlpha = 1;
}

function drawApples(ctx, run, time) {
  run.apples.forEach((a, i) => {
    const bob = Math.round(Math.sin(time / 260 + i) * 1.5);
    const px = 2;
    if (a.kind === "gold") {
      drawGoldApple(ctx, a, bob, time);
      return;
    }
    if (a.kind === "crystal") {
      const sprite = makeSprite(SPRITES.crystal, SPRITE_PALETTES.crystal, px);
      ctx.drawImage(sprite, a.x * TILE, a.y * TILE + bob);
      return;
    }
    const sprite = makeSprite(SPRITES.apple, SPRITE_PALETTES.apple, px);
    ctx.drawImage(sprite, a.x * TILE, a.y * TILE + bob);
  });
}

function drawGoldApple(ctx, apple, bob, time) {
  const cx = apple.x * TILE + 8;
  const cy = apple.y * TILE + 8 + bob;
  const grad = ctx.createRadialGradient(cx, cy, 1, cx, cy, 14);
  grad.addColorStop(0, "rgba(255,200,87,0.55)");
  grad.addColorStop(1, "rgba(255,200,87,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(cx - 14, cy - 14, 28, 28);

  const sprite = makeSprite(SPRITES.apple, { ...SPRITE_PALETTES.apple, r: "#ffc857", h: "#fff0bf", H: "#ffffff", R: "#b8791b" }, 2);
  ctx.drawImage(sprite, apple.x * TILE, apple.y * TILE + bob);

  // Destello
  const spark = (time / 120) % 6;
  if (spark < 1) {
    ctx.fillStyle = "#fff6d0";
    ctx.fillRect(cx + 4, cy - 6, 2, 2);
  }
}

function drawSnake(ctx, run, time) {
  const body = makeSprite(SPRITES.body, SPRITE_PALETTES.body, 2);
  const tail = makeSprite(SPRITES.tail, SPRITE_PALETTES.tail, 2);

  // Sombra
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = "#000";
  run.snake.forEach((s) => {
    ctx.fillRect(s.x * TILE + 3, s.y * TILE + 12, TILE - 6, 4);
  });
  ctx.globalAlpha = 1;

  // Espina dorsal: une los segmentos para que la serpiente se lea como UNA
  // criatura y no como una fila de puntos.
  ctx.fillStyle = "#1b5c33";
  for (let i = 1; i < run.snake.length; i += 1) {
    const a = run.snake[i - 1];
    const b = run.snake[i];
    const ax = a.x * TILE + 8;
    const ay = a.y * TILE + 8;
    const bx = b.x * TILE + 8;
    const by = b.y * TILE + 8;
    const w = 9;
    ctx.fillRect(Math.min(ax, bx) - w / 2, Math.min(ay, by) - w / 2, Math.abs(ax - bx) + w, Math.abs(ay - by) + w);
  }
  ctx.fillStyle = "#3ec162";
  for (let i = 1; i < run.snake.length; i += 1) {
    const a = run.snake[i - 1];
    const b = run.snake[i];
    const ax = a.x * TILE + 8;
    const ay = a.y * TILE + 8;
    const bx = b.x * TILE + 8;
    const by = b.y * TILE + 8;
    const w = 5;
    ctx.fillRect(Math.min(ax, bx) - w / 2, Math.min(ay, by) - w / 2, Math.abs(ax - bx) + w, Math.abs(ay - by) + w);
  }

  for (let i = run.snake.length - 1; i >= 1; i -= 1) {
    const s = run.snake[i];
    const isTail = i === run.snake.length - 1;
    ctx.drawImage(isTail ? tail : body, s.x * TILE, s.y * TILE);
  }

  // Cabeza (rotada según la dirección)
  const head = makeSprite(SPRITES.head, SPRITE_PALETTES.head, 2);
  const h = run.snake[0];
  if (!h) return;
  const angle =
    run.dir.x === 1 ? 0 : run.dir.x === -1 ? Math.PI : run.dir.y === 1 ? Math.PI / 2 : -Math.PI / 2;

  ctx.save();
  ctx.translate(h.x * TILE + 8, h.y * TILE + 8);
  ctx.rotate(angle);
  ctx.drawImage(head, -8, -8);
  ctx.restore();

  // Aura de escudo
  if (run.status.shield > 0) {
    ctx.globalAlpha = 0.35 + Math.abs(Math.sin(time / 260)) * 0.3;
    ctx.strokeStyle = "#5ad1e6";
    ctx.lineWidth = 2;
    ctx.strokeRect(h.x * TILE + 1, h.y * TILE + 1, TILE - 2, TILE - 2);
    ctx.globalAlpha = 1;
  }

  // Tinte de impulso
  if (run.status.dash > 0) {
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = "#5ad1e6";
    ctx.fillRect(0, 0, run.cols * TILE, run.rows * TILE);
    ctx.globalAlpha = 1;
  }
}

function drawParticles(ctx, particles) {
  particles.forEach((p) => {
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
  });
  ctx.globalAlpha = 1;
}

/** Dibuja un frame completo. `fx` = { particles, shake }. */
export function draw(ctx, run, fx, time) {
  const pal = BIOMES[run.biome]?.palette || BIOMES.pradera.palette;
  if (!ctx || !run) return;

  ctx.save();
  if (fx?.shake > 0) {
    const s = fx.shake;
    ctx.translate(Math.round((Math.random() - 0.5) * s), Math.round((Math.random() - 0.5) * s));
  }

  // El tablero lógico de desafío (16×16) ocupa el mismo Canvas sin cambiar
  // el tamaño ni el estilo visual de la versión de escritorio.
  ctx.scale(20 / run.cols, 20 / run.rows);
  drawBackground(ctx, pal, run.cols, run.rows);
  drawHazard(ctx, run, pal, time);
  drawWalls(ctx, run);
  drawObstacleWarnings(ctx, run, pal, time);
  drawGlowTrail(ctx, run, pal);
  drawPortal(ctx, run, pal, time);
  drawApples(ctx, run, time);
  drawSnake(ctx, run, time);
  drawVignette(ctx, run.cols, run.rows);
  drawParticles(ctx, fx?.particles || []);

  // Muerte: marca la casilla del golpe
  if (run.phase === "dead" && run.deathAt) {
    const pulse = 0.35 + Math.abs(Math.sin(time / 160)) * 0.5;
    ctx.globalAlpha = pulse;
    ctx.strokeStyle = "#ff5a1f";
    ctx.lineWidth = 3;
    ctx.strokeRect(run.deathAt.x * TILE + 1.5, run.deathAt.y * TILE + 1.5, TILE - 3, TILE - 3);
    ctx.globalAlpha = 1;
  }

  ctx.restore();
}

/** Convierte coordenadas de ratón/dedo en una celda del tablero. */
export function pointerToCell(rect, clientX, clientY, cols = 20, rows = 20) {
  const x = Math.floor(((clientX - rect.left) / rect.width) * cols);
  const y = Math.floor(((clientY - rect.top) / rect.height) * rows);
  return { x: Math.max(0, Math.min(cols - 1, x)), y: Math.max(0, Math.min(rows - 1, y)) };
}

export { hazardCovered, hazardDistance };