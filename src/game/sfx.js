// ============================================================================
// SFX — sonidos generados con la Web Audio API (sin archivos de audio).
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO:
// Son "beeps" de 8 bits construidos con osciladores. Suenan mejor de lo que
// parece y no añaden peso al proyecto. El audio sólo se inicializa tras el
// primer gesto del jugador (los navegadores lo exigen).
// ============================================================================

let audio = null;
let muted = false;
let volume = 0.7;

export function setMuted(value) {
  muted = !!value;
}

/** Volumen general 0..1 (lo controla Ajustes > Audio). */
export function setVolume(value) {
  const v = typeof value === "number" && Number.isFinite(value) ? value : 0.7;
  volume = Math.max(0, Math.min(1, v));
}

function context() {
  if (typeof window === "undefined") return null;
  if (!audio) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audio = new Ctor();
  }
  if (audio.state === "suspended") audio.resume().catch(() => {});
  return audio;
}

function blip({ freq = 440, to = freq, dur = 0.09, type = "square", gain = 0.05, delay = 0 }) {
  if (muted) return;
  const ctx = context();
  if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const level = gain * volume;
  if (level <= 0) return;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, to), t0 + dur);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(level, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export const sfx = {
  eat: () => blip({ freq: 520, to: 760, dur: 0.07, gain: 0.04 }),
  gold: () => {
    blip({ freq: 660, to: 880, dur: 0.08, gain: 0.05 });
    blip({ freq: 990, to: 1320, dur: 0.1, gain: 0.04, delay: 0.06 });
  },
  card: () => blip({ freq: 300, to: 520, dur: 0.14, type: "triangle", gain: 0.05 }),
  ability: () => blip({ freq: 240, to: 120, dur: 0.12, type: "sawtooth", gain: 0.04 }),
  shield: () => blip({ freq: 180, to: 90, dur: 0.18, type: "triangle", gain: 0.06 }),
  death: () => {
    blip({ freq: 320, to: 70, dur: 0.5, type: "sawtooth", gain: 0.07 });
    blip({ freq: 180, to: 50, dur: 0.6, type: "square", gain: 0.05, delay: 0.05 });
  },
  level: () => {
    [523, 659, 784, 1046].forEach((f, i) =>
      blip({ freq: f, to: f, dur: 0.12, type: "square", gain: 0.045, delay: i * 0.09 })
    );
  },
  click: () => blip({ freq: 700, to: 620, dur: 0.045, gain: 0.03 }),
};