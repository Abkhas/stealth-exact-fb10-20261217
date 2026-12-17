// The loom beat: every few seconds the looms thump and mask your step. The
// rail shows the beat's length; the mask window is short, so the skill is
// moving on the beat.

import { NOISE } from '../config.js';

export function initLoomBeat(seconds) {
  return { period: seconds, phase: seconds * 0.4, mask: 0 };
}

/** Advance the beat; each thump opens a masking window. */
export function stepLoomBeat(world, dt) {
  const beat = world.loom;
  beat.phase -= dt;
  if (beat.phase <= 0) {
    beat.phase = beat.period;
    beat.mask = Math.min(NOISE.loomMaskSeconds, beat.period * 0.6);
    world.loomThumps = (world.loomThumps ?? 0) + 1;
  }
  if (beat.mask > 0) beat.mask -= dt;
  world.loomMaskT = Math.max(0, beat.mask);
}

/** The rail line: "Loom beat MASKS 1.5s". */
export function loomLine(world) {
  const masked = world.loomMaskT > 0;
  return `Loom beat ${masked ? 'MASKS' : 'beats'} ${world.loom.period.toFixed(1)}s`;
}
