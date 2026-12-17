// Patrol routes: a warden walks a list of waypoints, pauses and turns at each,
// and can be diverted to a searched point. Routes are the dotted lines with
// numbered circles drawn on the floor, so a player can learn them.

import { WARDEN } from '../config.js';
import { distance } from './geometry.js';

/** Start a warden's patrol on its route. */
export function initPatrol(warden) {
  warden.waypoint = 1 % Math.max(1, warden.route.length);
  warden.pause = 0;
  warden.dir = 0;
  const target = warden.route[warden.waypoint];
  if (target) warden.dir = Math.atan2(target.y - warden.y, target.x - warden.x);
}

/**
 * Step a warden along its route. Returns true when it reached a waypoint this
 * step (so the bell can turn it, or a bubble can pop).
 */
export function stepPatrol(warden, dt, speed) {
  if (warden.pause > 0) {
    warden.pause -= dt;
    return false;
  }
  const route = warden.route;
  if (route.length === 0) return false;
  const target = route[warden.waypoint % route.length];
  const dx = target.x - warden.x;
  const dy = target.y - warden.y;
  const d = Math.hypot(dx, dy);
  if (d < 1.5) {
    warden.waypoint = (warden.waypoint + 1) % route.length;
    warden.pause = WARDEN.waypointPause;
    const next = route[warden.waypoint];
    warden.dir = Math.atan2(next.y - warden.y, next.x - warden.x);
    return true;
  }
  const step = Math.min(d, speed * dt);
  warden.x += (dx / d) * step;
  warden.y += (dy / d) * step;
  warden.dir = Math.atan2(dy, dx);
  return false;
}

/** Distance from a point to the nearest point of a route, for drawing hints. */
export function routeDistance(route, p) {
  let best = Infinity;
  for (let i = 0; i < route.length; i += 1) {
    const a = route[i];
    const b = route[(i + 1) % route.length];
    const abx = b.x - a.x;
    const aby = b.y - a.y;
    const len = abx * abx + aby * aby || 1;
    const t = Math.max(0, Math.min(1, ((p.x - a.x) * abx + (p.y - a.y) * aby) / len));
    const q = { x: a.x + abx * t, y: a.y + aby * t };
    const d = distance(q, p);
    if (d < best) best = d;
  }
  return best;
}

/** Turn a warden toward an angle at a capped rate (radians a second). */
export function turnToward(warden, angle, dt, rate = WARDEN.turnRate) {
  let d = angle - warden.facing;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  const max = rate * dt;
  warden.facing += Math.max(-max, Math.min(max, d));
  return Math.abs(d) <= max;
}

/** Send a warden to investigate a point (a thrown spool, a brass eye, a noise). */
export function investigate(warden, point) {
  warden.investigate = { x: point.x, y: point.y, t: 0 };
  warden.state = warden.state === 'on' ? 'searching' : warden.state;
  if (warden.suspicion < 1) warden.suspicion = 1;
}
