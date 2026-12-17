// Light: each hanging lamp is a warm pool clipped by walls; the player is IN
// THE HUSH when no lit lamp or warden lantern covers her, HALF-LIT when one
// does. Hiding behind a bale or in the hush lowers detection; standing in the
// light raises it.

import { castRay } from './raycast.js';
import { distance } from './geometry.js';

/** Is a point within `radius` of a source with a clear line between them? */
export function litBy(walls, source, p, radius) {
  const d = distance(source, p);
  if (d > radius) return false;
  const angle = Math.atan2(p.y - source.y, p.x - source.x);
  const hit = castRay(walls, source.x, source.y, angle, radius);
  return hit >= d;
}

/** The player's lamplight: 'hush' or 'half'. */
export function lamplightOf(world, p) {
  for (const lamp of world.lamps) {
    if (!lamp.lit) continue;
    if (litBy(world.maze.walls, lamp, p, 70)) return 'half';
  }
  for (const w of world.wardens) {
    if (litBy(world.maze.walls, w, p, 95)) return 'half';
  }
  return 'hush';
}

/** Is the player behind a bale from the given point? */
export function shieldedByBale(world, from, p) {
  for (const bale of world.bales) {
    const r = bale.rect;
    // Segment from `from` to p crosses the bale's rect.
    const steps = 12;
    for (let i = 1; i < steps; i += 1) {
      const t = i / steps;
      const x = from.x + (p.x - from.x) * t;
      const y = from.y + (p.y - from.y) * t;
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return true;
    }
  }
  return false;
}
