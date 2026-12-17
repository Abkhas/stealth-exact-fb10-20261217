// Sound, made with the Web Audio API's oscillators: no files, no network. A
// bell is two struck partials, a step is a short filtered thump, a distant
// warden's boots are a low knock you hear before you see the lantern.

let ctx = null;

/** The shared audio context, made on the first gesture (browsers require one). */
function audio() {
  if (ctx) return ctx;
  const Ctor = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!Ctor) return null;
  ctx = new Ctor();
  return ctx;
}

export function unlockAudio() {
  const a = audio();
  if (a && a.state === 'suspended') a.resume();
}

function tone({ freq = 440, type = 'sine', duration = 0.2, gain = 0.05, slide = 0, delay = 0 }) {
  const a = audio();
  if (!a) return;
  const now = a.currentTime + delay;
  const osc = a.createOscillator();
  const amp = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), now + duration);
  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.exponentialRampToValueAtTime(gain, now + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(amp).connect(a.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function bell() {
  tone({ freq: 660, type: 'triangle', duration: 0.9, gain: 0.05 });
  tone({ freq: 990, type: 'sine', duration: 0.7, gain: 0.03, delay: 0.02 });
  tone({ freq: 330, type: 'sine', duration: 1.1, gain: 0.03, delay: 0.05 });
}

export function step(clatter = false) {
  tone({ freq: clatter ? 140 : 90, type: 'square', duration: 0.06, gain: clatter ? 0.02 : 0.012, slide: -40 });
}

export function wardenBoot() {
  tone({ freq: 70, type: 'sine', duration: 0.12, gain: 0.02 });
}

export function pickup() {
  tone({ freq: 520, type: 'triangle', duration: 0.12, gain: 0.04 });
  tone({ freq: 780, type: 'triangle', duration: 0.18, gain: 0.03, delay: 0.09 });
}

export function nearMiss() {
  tone({ freq: 220, type: 'sawtooth', duration: 0.18, gain: 0.025, slide: 120 });
}

export function seen() {
  tone({ freq: 300, type: 'square', duration: 0.25, gain: 0.03, slide: -120 });
}

export function spoolClatter() {
  tone({ freq: 240, type: 'square', duration: 0.08, gain: 0.02, slide: -80 });
  tone({ freq: 180, type: 'square', duration: 0.1, gain: 0.015, delay: 0.07 });
}

export function lampPinch() {
  tone({ freq: 420, type: 'sine', duration: 0.1, gain: 0.02, slide: -160 });
}

export function lockClick() {
  tone({ freq: 880, type: 'square', duration: 0.03, gain: 0.02 });
}

export function roundClear() {
  [523, 659, 784].forEach((f, i) => tone({ freq: f, type: 'triangle', duration: 0.25, gain: 0.035, delay: i * 0.12 }));
}
