// Raycasting against the maze's wall segments. Vision cones are cast as fans
// of rays and clipped by walls, so a cone never shows through a room's wall or
// reads a warden as seeing you through one.

import { rectEdges, segmentHit } from './geometry.js';

/** Cast one ray from (x, y) toward angle, at most maxDist, against wall rects. Returns the hit distance. */
export function castRay(walls, x, y, angle, maxDist) {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const ex = x + dx * maxDist;
  const ey = y + dy * maxDist;
  let nearest = maxDist;
  for (const wall of walls) {
    for (const [ax, ay, bx, by] of rectEdges(wall)) {
      const t = segmentHit(x, y, ex, ey, ax, ay, bx, by);
      if (t !== null) {
        const dist = t * maxDist;
        if (dist < nearest) nearest = dist;
      }
    }
  }
  return nearest;
}

/** A fan of ray lengths, for drawing a cone. */
export function castFan(walls, x, y, angle, halfAngle, rays, maxDist) {
  const out = [];
  for (let i = 0; i <= rays; i += 1) {
    const a = angle - halfAngle + (2 * halfAngle * i) / rays;
    out.push({ angle: a, dist: castRay(walls, x, y, a, maxDist) });
  }
  return out;
}

/** Is there a clear line from a to b through the walls? */
export function lineOfSight(walls, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return true;
  const ex = a.x + dx;
  const ey = a.y + dy;
  for (const wall of walls) {
    for (const [ax, ay, bx, by] of rectEdges(wall)) {
      const t = segmentHit(a.x, a.y, ex, ey, ax, ay, bx, by);
      if (t !== null && t * len < len - 1) return false;
    }
  }
  return true;
}
