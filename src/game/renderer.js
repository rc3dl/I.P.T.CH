// Renderizador Canvas 2D del tablero — estilo rústico, sin texturas:
// solo colores planos, degradados simples y formas.

const PALETTE = {
  meadow: {
    bg: '#211a12',
    grid: 'rgba(107, 142, 78, 0.12)',
    wall: '#4a4a44',
    wallEdge: 'rgba(168, 164, 150, 0.55)',
  },
  cave: {
    bg: '#1e1814',
    grid: 'rgba(138, 126, 112, 0.12)',
    wall: '#4b443d',
    wallEdge: 'rgba(158, 146, 130, 0.5)',
  },
};

// Halo de la manzana según su multiplicador por distancia al derrumbe.
const HALO = { 0.5: 0.3, 1: 0.55, 2: 1, 3: 1.4 };

const FLOAT_STYLE = {
  coin: { color: '#e8d3a0', scale: 0.38 },
  gold: { color: '#d9a93a', scale: 0.42 },
  'coin-warm': { color: '#d9692b', scale: 0.48 },
  'coin-hot': { color: '#f2cf6b', scale: 0.58 },
  shield: { color: '#7fa8c9', scale: 0.38 },
};

function mixHex(a, b, t) {
  const k = Math.max(0, Math.min(1, t));
  const ca = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const cb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const out = ca.map((v, i) => Math.round(v + (cb[i] - v) * k));
  return `#${out.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawGrid(ctx, L, cell, size, colors) {
  ctx.fillStyle = colors.bg;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = colors.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i <= L.cols; i += 1) {
    const p = i * cell;
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
  }
  ctx.stroke();
}

function drawWalls(ctx, L, cell, colors) {
  for (let y = 0; y < L.rows; y += 1) {
    for (let x = 0; x < L.cols; x += 1) {
      if (!L.grid[y][x]) continue;
      const px = x * cell;
      const py = y * cell;
      roundRect(ctx, px + 1, py + 1, cell - 2, cell - 2, cell * 0.16);
      ctx.fillStyle = colors.wall;
      ctx.fill();
      ctx.strokeStyle = colors.wallEdge;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }
}

function hazardBand(L, h, cell, i) {
  if (h.dir === 'up') return { x: 0, y: (L.rows - 1 - i) * cell, w: L.cols * cell, h: cell };
  if (h.dir === 'down') return { x: 0, y: i * cell, w: L.cols * cell, h: cell };
  if (h.dir === 'left') return { x: (L.cols - 1 - i) * cell, y: 0, w: cell, h: L.rows * cell };
  return { x: i * cell, y: 0, w: cell, h: L.rows * cell };
}

function drawHazard(ctx, engine, cell) {
  const L = engine.levelState;
  const h = L.hazard;
  if (!h) return;
  const cave = L.zone === 'cave';
  const time = engine.time;

  // Bandas ya cubiertas: rojo y naranja brillantes.
  for (let i = 0; i < h.covered; i += 1) {
    const r = hazardBand(L, h, cell, i);
    const heat = Math.min(1, Math.max(0, 1 - (h.covered - 1 - i) / 8));
    const hue = cave ? 8 + 18 * heat : 14 + 22 * heat;
    const light = cave ? 26 + 20 * heat : 32 + 18 * heat;
    ctx.fillStyle = `hsl(${hue}, 88%, ${light}%)`;
    ctx.fillRect(r.x, r.y, r.w, r.h);

    const horizontal = r.w > r.h;
    const count = horizontal ? L.cols : L.rows;
    for (let j = 0; j < count; j += 1) {
      if ((i + j) % 2 === 0) continue;
      const seed = Math.abs(Math.sin((i * 31 + j * 17) * 0.7)) % 1;
      const pulse = 0.5 + 0.5 * Math.sin(time / 420 + seed * 6.28);
      const cx = r.x + (horizontal ? j * cell + cell / 2 : cell / 2);
      const cy = r.y + (horizontal ? cell / 2 : j * cell + cell / 2);
      const rad = cell * (0.08 + 0.1 * seed) * (0.7 + 0.5 * pulse);
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 205, 120, ${0.18 + 0.3 * pulse})`;
      ctx.fill();
    }
  }

  // Filo brillante del frente.
  if (h.covered > 0) {
    const edge = hazardBand(L, h, cell, h.covered - 1);
    ctx.save();
    ctx.shadowColor = 'rgba(220, 60, 40, 0.95)';
    ctx.shadowBlur = cell * 0.9;
    ctx.strokeStyle = 'rgba(255, 190, 90, 0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (h.dir === 'up' || h.dir === 'down') {
      const yEdge = h.dir === 'up' ? edge.y : edge.y + edge.h;
      ctx.moveTo(edge.x, yEdge);
      ctx.lineTo(edge.x + edge.w, yEdge);
    } else {
      const xEdge = h.dir === 'left' ? edge.x : edge.x + edge.w;
      ctx.moveTo(xEdge, edge.y);
      ctx.lineTo(xEdge, edge.y + edge.h);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Aviso de la siguiente fila.
  const warn = engine.hazardWarnRatio();
  if (warn > 0 && h.covered < (h.dir === 'up' || h.dir === 'down' ? L.rows : L.cols)) {
    const r = hazardBand(L, h, cell, h.covered);
    ctx.fillStyle = `rgba(181, 72, 58, ${0.08 + 0.22 * warn})`;
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.setLineDash([4, 4]);
    ctx.lineDashOffset = -time / 60;
    ctx.strokeStyle = `rgba(233, 96, 70, ${0.4 + 0.5 * warn})`;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(r.x + 0.75, r.y + 0.75, r.w - 1.5, r.h - 1.5);
    ctx.setLineDash([]);
    ctx.lineDashOffset = 0;

    // Piedras cayendo: anticipan la fila que va a cubrirse.
    const horizontal = r.w > r.h;
    const slots = Math.min(9, Math.max(4, Math.round((horizontal ? r.w : r.h) / cell)));
    for (let i = 0; i < slots; i += 1) {
      const seed = Math.abs(Math.sin((i + 1) * 12.9898 + h.covered * 78.233)) % 1;
      const fall = (warn + seed * 0.7) % 1;
      const cx = r.x + (horizontal ? (i + 0.5) * (r.w / slots) : r.w * 0.5);
      const cy = r.y + (horizontal ? r.h * (0.05 + 0.75 * fall) : (i + 0.5) * (r.h / slots));
      const rad = cell * (0.08 + 0.06 * seed);
      ctx.beginPath();
      ctx.moveTo(cx, cy - rad);
      ctx.lineTo(cx + rad * 0.9, cy + rad * 0.4);
      ctx.lineTo(cx - rad * 0.8, cy + rad * 0.7);
      ctx.closePath();
      ctx.fillStyle = 'rgba(92, 84, 74, 0.95)';
      ctx.fill();
      ctx.strokeStyle = `rgba(214, 180, 140, ${0.35 + 0.45 * warn})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy - rad * 2.6);
      ctx.lineTo(cx, cy - rad);
      ctx.strokeStyle = 'rgba(200, 130, 90, 0.35)';
      ctx.stroke();
    }
  }
}

function drawTemps(ctx, L, cell, time) {
  L.temps.forEach((t) => {
    t.cells.forEach((c) => {
      const px = c.x * cell;
      const py = c.y * cell;
      if (t.state === 'solid') {
        roundRect(ctx, px + 1, py + 1, cell - 2, cell - 2, cell * 0.18);
        ctx.fillStyle = '#54402c';
        ctx.fill();
        ctx.strokeStyle = 'rgba(122, 82, 48, 0.9)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      } else if (t.state === 'warn') {
        const pulse = 0.25 + 0.35 * Math.abs(Math.sin(time / 160));
        roundRect(ctx, px + 1.5, py + 1.5, cell - 3, cell - 3, cell * 0.18);
        ctx.fillStyle = `rgba(217, 105, 43, ${pulse * 0.3})`;
        ctx.fill();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = `rgba(217, 105, 43, ${pulse + 0.25})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.setLineDash([]);
      }
    });
  });
}

function drawMovers(ctx, L, cell, time) {
  L.movers.forEach((m) => {
    const c = m.path[m.idx];
    const px = c.x * cell;
    const py = c.y * cell;
    const glow = 0.5 + 0.2 * Math.sin(time / 180);
    ctx.save();
    ctx.shadowColor = 'rgba(181, 72, 58, 0.7)';
    ctx.shadowBlur = cell * 0.5;
    roundRect(ctx, px + 1.5, py + 1.5, cell - 3, cell - 3, cell * 0.24);
    ctx.fillStyle = '#4a2a20';
    ctx.fill();
    ctx.restore();
    roundRect(ctx, px + 1.5, py + 1.5, cell - 3, cell - 3, cell * 0.24);
    ctx.strokeStyle = `rgba(214, 130, 96, ${glow})`;
    ctx.lineWidth = 1.4;
    ctx.stroke();
  });
}

function drawSweep(ctx, L, cell, time) {
  const s = L.sweep;
  if (!s) return;
  if (s.x < 0) {
    const a = 0.15 + 0.15 * Math.sin(time / 200);
    ctx.fillStyle = `rgba(181, 72, 58, ${a})`;
    ctx.fillRect(0, 0, 3, L.rows * cell);
    return;
  }
  for (let y = 0; y < L.rows; y += 1) {
    const inGap = y >= s.gapY && y < s.gapY + s.gapLen;
    if (inGap) continue;
    const px = s.x * cell;
    const py = y * cell;
    ctx.fillStyle = 'rgba(122, 41, 30, 0.92)';
    ctx.fillRect(px, py, cell, cell);
    ctx.strokeStyle = 'rgba(220, 120, 90, 0.55)';
    ctx.lineWidth = 1;
    ctx.strokeRect(px + 0.5, py + 0.5, cell - 1, cell - 1);
  }
}

function drawExit(ctx, L, cell, time) {
  const px = L.exit.x * cell;
  const py = L.exit.y * cell;
  roundRect(ctx, px + 2, py + 2, cell - 4, cell - 4, cell * 0.2);
  ctx.fillStyle = '#120d09';
  ctx.fill();
  if (L.exitUnlocked) {
    const pulse = 0.65 + 0.35 * Math.sin(time / 240);
    ctx.save();
    ctx.shadowColor = 'rgba(217, 169, 58, 0.9)';
    ctx.shadowBlur = cell * 0.8;
    ctx.strokeStyle = `rgba(217, 169, 58, ${pulse})`;
    ctx.lineWidth = 2;
    roundRect(ctx, px + 2.5, py + 2.5, cell - 5, cell - 5, cell * 0.2);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = `rgba(217, 169, 58, ${pulse * 0.22})`;
    roundRect(ctx, px + 5, py + 5, cell - 10, cell - 10, cell * 0.16);
    ctx.fill();
  } else {
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = 'rgba(168, 156, 136, 0.5)';
    ctx.lineWidth = 1.4;
    roundRect(ctx, px + 2.5, py + 2.5, cell - 5, cell - 5, cell * 0.2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

// Manzanas: círculo rojo, dorada con brillo, cristal azul con forma de rombo.
// El halo crece con el multiplicador por cercanía al derrumbe.
function drawApples(ctx, engine, cell, time) {
  const L = engine.levelState;
  L.apples.forEach((a) => {
    const cx = (a.x + 0.5) * cell;
    const cy = (a.y + 0.5) * cell;
    const mult = engine.appleDistanceMult(a.x, a.y);
    const halo = HALO[mult] || 0.55;
    const special = a.type !== 'normal';
    const pulse = special ? 1 + 0.07 * Math.sin(time / 130) : 1;
    const r = cell * 0.3 * pulse;

    let glow = 'rgba(181, 72, 58, 0.55)';
    if (a.type === 'gold') glow = 'rgba(217, 169, 58, 0.85)';
    else if (a.type === 'crystal') glow = 'rgba(120, 170, 210, 0.85)';

    ctx.save();
    ctx.shadowColor = glow;
    ctx.shadowBlur = cell * halo * 1.7;

    if (a.type === 'crystal') {
      // rombo de cristal
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 1.15);
      ctx.lineTo(cx + r * 0.85, cy);
      ctx.lineTo(cx, cy + r * 1.15);
      ctx.lineTo(cx - r * 0.85, cy);
      ctx.closePath();
      const grad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      grad.addColorStop(0, '#a8d4ea');
      grad.addColorStop(0.5, '#5c86a8');
      grad.addColorStop(1, '#2f4d63');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(206, 236, 250, 0.85)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      if (a.type === 'gold') {
        const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.15, cx, cy, r);
        grad.addColorStop(0, '#f6dd92');
        grad.addColorStop(1, '#d9a93a');
        ctx.fillStyle = grad;
      } else {
        const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.15, cx, cy, r);
        grad.addColorStop(0, '#d9634f');
        grad.addColorStop(1, '#b5483a');
        ctx.fillStyle = grad;
      }
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx - r * 0.28, cy - r * 0.3, r * 0.26, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 245, 220, 0.6)';
      ctx.fill();
    }
    ctx.restore();

    // Aro extra en las zonas de multiplicador alto.
    if (mult >= 2) {
      ctx.beginPath();
      ctx.arc(cx, cy, r + cell * 0.16, 0, Math.PI * 2);
      ctx.strokeStyle = mult >= 3 ? 'rgba(242, 207, 107, 0.85)' : 'rgba(217, 105, 43, 0.7)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    if (special && a.ttl !== Infinity && a.maxTtl) {
      const ratio = Math.max(0, a.ttl / a.maxTtl);
      ctx.beginPath();
      ctx.arc(cx, cy, r + 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
      ctx.strokeStyle = a.type === 'gold' ? 'rgba(217,169,58,0.9)' : 'rgba(160,205,230,0.9)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
  });
}

// Deslizamiento fluido (como el Snake de Google): cada segmento se interpola
// entre su casilla anterior y la actual. La lógica sigue avanzando por ticks
// enteros, así que las colisiones y el margen de gracia no cambian en nada.
function slideProgress(engine) {
  const dur = 1000 / Math.max(1, engine.tps());
  const elapsed = engine.time - (engine.lastTickAt || 0);
  if (!Number.isFinite(dur) || dur <= 0) return 1;
  return Math.max(0, Math.min(1, elapsed / dur));
}

function segmentPositions(L, t) {
  const prev = L.prevSnake && L.prevSnake.length ? L.prevSnake : L.snake;
  const out = [];
  for (let i = 0; i < L.snake.length; i += 1) {
    const cur = L.snake[i];
    const from = prev[i] || prev[prev.length - 1] || cur;
    out.push({
      x: from.x + (cur.x - from.x) * t,
      y: from.y + (cur.y - from.y) * t,
    });
  }
  return out;
}

function drawSnake(ctx, engine, cell) {
  const L = engine.levelState;
  const total = L.snake.length;
  const pos = segmentPositions(L, slideProgress(engine));
  const shield = engine.run.shieldUses > 0;
  const flashing = L.shieldFlash > 0;
  const boost = L.effects.impulso > 0;
  const dark = '#3f5a30';
  const moss = '#6b8e4e';

  for (let i = total - 1; i >= 0; i -= 1) {
    const seg = pos[i];
    const x = seg.x * cell;
    const y = seg.y * cell;

    const isHead = i === 0;
    const shrink = total > 1 ? (i / total) * cell * 0.16 : 0;
    const pad = 1.4 + shrink * 0.5;
    const size = cell - pad * 2 - shrink;

    const fill = isHead ? '#9dbb74' : mixHex(moss, dark, total > 1 ? i / total : 0);

    ctx.save();
    ctx.shadowColor = boost ? 'rgba(217, 169, 58, 0.75)' : 'rgba(107, 142, 78, 0.45)';
    ctx.shadowBlur = isHead ? cell * 0.7 : cell * 0.25;
    roundRect(ctx, x + pad, y + pad, size, size, cell * 0.28);
    ctx.fillStyle = flashing ? '#f7ecd0' : fill;
    ctx.fill();
    ctx.restore();

    if (isHead) {
      const d = L.dir;
      const eyeR = Math.max(1.2, cell * 0.07);
      const cx = x + cell / 2;
      const cy = y + cell / 2;
      const off = cell * 0.17;
      const perpX = d.y;
      const perpY = d.x;
      const e1x = cx + d.x * off - perpX * off;
      const e1y = cy + d.y * off - perpY * off;
      const e2x = cx + d.x * off + perpX * off;
      const e2y = cy + d.y * off + perpY * off;
      ctx.fillStyle = '#161009';
      ctx.beginPath();
      ctx.arc(e1x, e1y, eyeR, 0, Math.PI * 2);
      ctx.arc(e2x, e2y, eyeR, 0, Math.PI * 2);
      ctx.fill();
    }

    if (shield && isHead) {
      ctx.beginPath();
      ctx.arc(x + cell / 2, y + cell / 2, cell * 0.55, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(140, 180, 210, 0.7)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
  }

  // Destello de invulnerabilidad tras absorber un golpe.
  if (L.invuln > 0) {
    const head = pos[0];
    const hx = head.x * cell + cell / 2;
    const hy = head.y * cell + cell / 2;
    const pulse = 0.45 + 0.35 * Math.sin(engine.time / 90);
    ctx.beginPath();
    ctx.arc(hx, hy, cell * (0.72 + 0.14 * pulse), 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(170, 210, 235, ${pulse})`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function drawFloats(ctx, L, cell) {
  L.floats.forEach((f) => {
    const style = FLOAT_STYLE[f.kind] || FLOAT_STYLE.coin;
    const progress = 1 - f.ttl / f.max;
    const cx = (f.x + 0.5) * cell;
    const cy = (f.y + 0.2 - progress * 0.8) * cell;
    const alpha = Math.max(0, 1 - progress);
    ctx.save();
    ctx.globalAlpha = alpha * 0.95;
    ctx.font = `700 ${Math.max(9, cell * style.scale)}px Georgia, "Times New Roman", serif`;
    ctx.textAlign = 'center';
    ctx.fillStyle = style.color;
    ctx.shadowColor = 'rgba(0,0,0,0.9)';
    ctx.shadowBlur = 4;
    ctx.fillText(f.text, cx, cy);
    ctx.restore();
  });
}

// Radar: ruta más corta dibujada en el suelo (BFS recalculada cada tick).
function drawRadar(ctx, engine, cell) {
  const L = engine.levelState;
  const radar = L.radar;
  if (!radar) return;

  const paint = (path, color) => {
    if (!path || !path.length) return;
    path.forEach((c, i) => {
      const t = 1 - i / Math.max(1, path.length);
      ctx.globalAlpha = 0.1 + 0.34 * t;
      roundRect(
        ctx,
        c.x * cell + cell * 0.2,
        c.y * cell + cell * 0.2,
        cell * 0.6,
        cell * 0.6,
        cell * 0.16,
      );
      ctx.fillStyle = color;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  };

  paint(radar.apple, '#5c86a8');
  paint(radar.main, radar.toExit ? '#6b8e4e' : '#d9a93a');

  if (radar.glow) {
    const pulse = 0.45 + 0.35 * Math.sin(engine.time / 260);
    ctx.save();
    ctx.strokeStyle = `rgba(217, 169, 58, ${pulse})`;
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 3]);
    roundRect(ctx, L.exit.x * cell + 2, L.exit.y * cell + 2, cell - 4, cell - 4, cell * 0.2);
    ctx.stroke();
    ctx.restore();
  }
}

// Sala de descanso: objetos con su precio en el suelo.
function drawRestItems(ctx, engine, cell) {
  const L = engine.levelState;
  if (!L.rest) return;
  const coins = engine.run.coins;

  L.items.forEach((it) => {
    const px = it.x * cell;
    const py = it.y * cell;
    const affordable = !it.bought && coins >= it.price;

    ctx.globalAlpha = it.bought ? 0.25 : 1;
    roundRect(ctx, px + 2, py + 2, cell - 4, cell - 4, cell * 0.22);
    ctx.fillStyle = it.bought
      ? 'rgba(255,255,255,0.05)'
      : affordable
        ? 'rgba(107,142,78,0.28)'
        : 'rgba(217,169,58,0.16)';
    ctx.fill();
    ctx.strokeStyle = it.bought
      ? 'rgba(255,255,255,0.12)'
      : affordable
        ? 'rgba(140, 180, 110, 0.9)'
        : 'rgba(217, 169, 58, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    if (!it.bought) {
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(240,226,192,0.9)';
      ctx.font = `700 ${Math.max(7, cell * 0.27)}px Georgia, serif`;
      ctx.fillText(it.name.slice(0, 5), px + cell / 2, py + cell * 0.42);
      ctx.fillStyle = affordable ? '#a8c686' : '#d9a93a';
      ctx.font = `700 ${Math.max(8, cell * 0.32)}px "Courier New", monospace`;
      ctx.fillText(`${it.price}`, px + cell / 2, py + cell * 0.76);
    }
    ctx.globalAlpha = 1;
  });
}

function drawForecast(ctx, engine, cell) {
  const L = engine.levelState;
  const h = L.hazard;
  if (!engine.cartografo || !h || L.rest) return;
  const axisLen = h.dir === 'up' || h.dir === 'down' ? L.rows : L.cols;
  for (let k = 1; k <= 3; k += 1) {
    const idx = h.covered + k;
    if (idx >= axisLen) break;
    const r = hazardBand(L, h, cell, idx);
    ctx.fillStyle = `rgba(181, 72, 58, ${0.1 - k * 0.02})`;
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.setLineDash([2, 5]);
    ctx.strokeStyle = `rgba(233, 96, 70, ${0.28 - k * 0.06})`;
    ctx.lineWidth = 1;
    ctx.strokeRect(r.x + 0.5, r.y + 0.5, r.w - 1, r.h - 1);
    ctx.setLineDash([]);
  }
}

// Casilla del choque resaltada en rojo mientras dura la pausa de muerte.
function drawDeath(ctx, engine, cell) {
  const d = engine.deathCell;
  const L = engine.levelState;
  if (!d) return;
  const x = Math.min(L.cols - 1, Math.max(0, d.x));
  const y = Math.min(L.rows - 1, Math.max(0, d.y));
  const blink = 0.35 + 0.65 * Math.abs(Math.sin(engine.time / 60));
  ctx.save();
  roundRect(ctx, x * cell + 1, y * cell + 1, cell - 2, cell - 2, cell * 0.18);
  ctx.fillStyle = `rgba(200, 40, 30, ${0.35 + 0.4 * blink})`;
  ctx.fill();
  ctx.strokeStyle = `rgba(255, 120, 90, ${0.55 + 0.45 * blink})`;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

export function draw(engine) {
  const L = engine.levelState;
  const { size, dpr } = engine.view;
  const ctx = engine.ctx;
  if (!L || !ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cell = size / L.cols;
  const base = PALETTE[L.zone] || PALETTE.meadow;

  // El nivel se calienta a medida que avanza el derrumbe.
  const axis = L.hazard ? (L.hazard.dir === 'up' || L.hazard.dir === 'down' ? L.rows : L.cols) : 1;
  const heat = L.hazard ? Math.min(1, L.hazard.covered / Math.max(1, axis)) : 0;
  const warmBg = L.zone === 'cave' ? '#2d120b' : '#2a140c';
  const colors = { ...base, bg: mixHex(base.bg, warmBg, heat * 0.85) };

  // Sin desplazamientos: la cuadrícula dibujada coincide con la lógica.
  ctx.fillStyle = colors.bg;
  ctx.fillRect(0, 0, size, size);
  ctx.save();

  drawGrid(ctx, L, cell, size, colors);
  drawWalls(ctx, L, cell, colors);
  drawRestItems(ctx, engine, cell);
  drawExit(ctx, L, cell, engine.time);
  drawTemps(ctx, L, cell, engine.time);
  drawSweep(ctx, L, cell, engine.time);
  drawHazard(ctx, engine, cell);
  drawForecast(ctx, engine, cell);
  drawMovers(ctx, L, cell, engine.time);
  drawApples(ctx, engine, cell, engine.time);
  drawRadar(ctx, engine, cell);
  if (engine.state !== 'transition') drawSnake(ctx, engine, cell);
  drawFloats(ctx, L, cell);
  drawDeath(ctx, engine, cell);
  ctx.restore();
}