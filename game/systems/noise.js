// Noise: rings that carry a sound outward (a step, a tossed spool) and the
// warden ear that hears them. A thrown spool lands with a clatter ring and
// draws the nearest warden to it.

import { NOISE, WARDEN } from '../config.js';
import { distance } from '../world/geometry.js';

/** Add a noise ring to the world (drawn as an expanding faint circle). */
export function emitNoise(world, x, y, radius = NOISE.spoolRadius, kind = 'step') {
  world.noises.push({ x, y, radius, kind, t: 0, life: kind === 'spool' ? NOISE.spoolLife : NOISE.ringLife });
  if (world.noises.length > 24) world.noises.shift();
}

/** Age the rings; returns the rings still alive. */
export function stepNoise(world, dt) {
  for (const n of world.noises) n.t += dt;
  world.noises = world.noises.filter((n) => n.t < n.life);
  return world.noises;
}

/** The nearest warden that can hear a noise at (x, y), or null. */
export function nearestHearingWarden(world, x, y, radius = WARDEN.hearingRadius) {
  let best = null;
  let bestD = radius;
  for (const w of world.wardens) {
    const d = distance(w, { x, y });
    if (d < bestD) {
      bestD = d;
      best = w;
    }
  }
  return best;
}

/** Is the player's own step heard (clatter within a warden's ear)? */
export function stepHeard(world, player) {
  if (world.footfall < 0.55) return null;
  return nearestHearingWarden(world, player.x, player.y, WARDEN.hearingRadius * world.footfall);
}
