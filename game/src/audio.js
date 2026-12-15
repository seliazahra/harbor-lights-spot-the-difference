// Tiny generated sound effects with WebAudio: no audio files needed.
let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function setMuted(value) {
  muted = value;
  return muted;
}

export function isMuted() {
  return muted;
}

export const sfx = {
  click() {
    tone(660, 0, 0.07, 'triangle', 0.08);
  },
  found(streak = 1) {
    const base = 523 * Math.pow(1.059, Math.min(streak - 1, 6));
    tone(base, 0, 0.16, 'sine', 0.18);
    tone(base * 1.335, 0.07, 0.2, 'sine', 0.18);
    tone(base * 2, 0.14, 0.28, 'triangle', 0.14);
  },
  wrong() {
    tone(150, 0, 0.2, 'sawtooth', 0.07);
    tone(118, 0.05, 0.24, 'sawtooth', 0.06);
  },
  hint() {
    tone(1175, 0, 0.14, 'sine', 0.12);
    tone(1568, 0.1, 0.2, 'sine', 0.1);
  },
  tick() {
    tone(980, 0, 0.05, 'square', 0.035);
  },
  complete() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.16));
    tone(1319, 0.46, 0.5, 'sine', 0.14);
  },
  gameOver() {
    [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.32, 'triangle', 0.13));
  },
};
