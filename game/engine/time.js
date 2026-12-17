// Clock formatting: the HUD's big m:ss.d timer, the par's m:ss.0, and the
// short countdowns the rail shows beside the bell and the loom.

/** 42.8 -> "0:42.8"; negative time clamps to zero. */
export function formatClock(seconds) {
  const t = Math.max(0, seconds);
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  const d = Math.floor((t * 10) % 10);
  return `${m}:${String(s).padStart(2, '0')}.${d}`;
}

/** 70 -> "1:10.0" (the par time, always one decimal). */
export function formatPar(seconds) {
  const t = Math.max(0, seconds);
  const m = Math.floor(t / 60);
  const s = t % 60;
  return `${m}:${s.toFixed(1).padStart(4, '0')}`;
}

/** 56 -> "0:56"; whole seconds, for the rail timers. */
export function formatCountdown(seconds) {
  const t = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(t / 60);
  const s = t % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/** 1.5 -> "1.5s"; one decimal, for the loom beat. */
export function formatBeat(seconds) {
  return `${Math.max(0, seconds).toFixed(1)}s`;
}

/** 275 -> "$275". */
export function formatMoney(amount) {
  return `$${Math.round(amount)}`;
}
