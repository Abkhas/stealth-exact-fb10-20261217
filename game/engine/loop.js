// The frame loop: a fixed simulation step (60 a second) with render once a
// frame, so the game's rules never depend on the display's rate.

import { STEP } from '../config.js';

export function createLoop({ update, render }) {
  let last = 0;
  let accum = 0;
  let raf = 0;

  function frame(now) {
    if (!last) last = now;
    const elapsed = Math.min(0.1, (now - last) / 1000);
    last = now;
    accum += elapsed;
    while (accum >= STEP) {
      update(STEP);
      accum -= STEP;
    }
    render(elapsed);
    raf = requestAnimationFrame(frame);
  }

  return {
    start() {
      raf = requestAnimationFrame(frame);
    },
    stop() {
      cancelAnimationFrame(raf);
    },
  };
}

/** Advance a scene under a test's control: run n fixed steps with no display. */
export function stepN(stepFn, n, dt = STEP) {
  for (let i = 0; i < n; i += 1) stepFn(dt);
}
