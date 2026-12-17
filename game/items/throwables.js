// Thrown spools: aim with the mouse, click to toss, and where it lands it
// clatters. The nearest warden that hears it walks over to look.

import { NOISE } from '../config.js';
import { emitNoise, nearestHearingWarden } from '../systems/noise.js';
import { investigate } from '../world/patrol.js';

export function throwSpool(world, from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const range = Math.min(len, 260);
  const landing = { x: from.x + (dx / len) * range, y: from.y + (dy / len) * range };
  world.spools.push({ x: landing.x, y: landing.y, t: 0, life: 3.5 });
  emitNoise(world, landing.x, landing.y, NOISE.spoolRadius, 'spool');
  const warden = nearestHearingWarden(world, landing.x, landing.y);
  if (warden) investigate(warden, landing);
  world.events.push({ kind: 'spool', x: landing.x, y: landing.y });
  return { landing, warden };
}

export function stepSpools(world, dt) {
  for (const s of world.spools) s.t += dt;
  world.spools = world.spools.filter((s) => s.t < s.life);
}
