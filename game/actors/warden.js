// A warden: a dark figure with a lantern, walking a numbered route, turning
// its amber cone as it goes. Its suspicion rises while the player stands in
// the cone and falls away out of it; at 100 it has SEEN you.

import { WARDEN } from '../config.js';
import { initPatrol, stepPatrol, turnToward, investigate } from '../world/patrol.js';
import { angleTo } from '../world/geometry.js';

export function createWarden(def) {
  const first = def.route[0];
  const w = {
    name: def.name,
    x: first.x,
    y: first.y,
    radius: WARDEN.radius,
    route: def.route.map((p) => ({ ...p })),
    loop: def.loop ?? true,
    facing: def.coneAngle ?? 0,
    coneAngle: def.coneAngle ?? 0,
    suspicion: def.suspicion ?? 0,
    state: def.state ?? 'on',
    speech: def.speech ?? null,
    speechT: def.speech ? 6 : 0,
    investigate: null,
    pause: 0,
    waypoint: 0,
    dir: 0,
    lampLighter: def.lampLighter ?? false,
    heading: def.title ?? null,
    seenT: 0,
    nearMiss: false,
  };
  initPatrol(w);
  return w;
}

/** One warden's step: patrol or investigate, then face its way. */
export function stepWarden(world, w, dt) {
  const speed = w.state === 'hunting' ? WARDEN.searchSpeed * 1.2 : w.state === 'searching' ? WARDEN.searchSpeed : WARDEN.patrolSpeed;
  if (w.investigate) {
    const inv = w.investigate;
    inv.t += dt;
    const dx = inv.x - w.x;
    const dy = inv.y - w.y;
    const d = Math.hypot(dx, dy);
    if (d > 4) {
      w.x += (dx / d) * speed * dt;
      w.y += (dy / d) * speed * dt;
      w.facing = turnToward(w, Math.atan2(dy, dx), dt, WARDEN.turnRate * 1.4) ? w.facing : w.facing;
      w.dir = Math.atan2(dy, dx);
    } else {
      w.investigate = null;
    }
    if (inv.t > 7) w.investigate = null;
    return;
  }
  const reached = stepPatrol(w, dt, speed);
  if (reached && w.speech && w.speechT <= 0) w.speechT = 4;
  // While searching, sweep the cone slowly side to side.
  if (w.state === 'searching' || w.state === 'hunting') {
    const sway = Math.sin(world.time * 1.6 + w.x * 0.05) * 0.5;
    w.facing = turnToward(w, w.dir + sway, dt, WARDEN.turnRate);
  } else {
    w.facing = turnToward(w, w.dir, dt, WARDEN.turnRate);
  }
  if (w.speechT > 0) w.speechT -= dt;
}

/** Does the player stand inside this warden's cone (walls clipping it)? */
export function coneHolds(w, playerPoint, walls) {
  const dx = playerPoint.x - w.x;
  const dy = playerPoint.y - w.y;
  const dist = Math.hypot(dx, dy);
  if (dist > WARDEN.coneLength) return { inside: false, edge: false, dist };
  const delta = Math.abs(normalize(angleTo(w, playerPoint) - w.facing));
  if (delta > WARDEN.coneHalfAngle + 0.18) return { inside: false, edge: false, dist };
  // A ray to the player must not hit a wall first.
  const hit = castDistance(walls, w, playerPoint, dist);
  if (hit < dist - 1) return { inside: false, edge: false, dist, blocked: true };
  const edge = delta > WARDEN.coneHalfAngle - 0.12;
  return { inside: true, edge, dist };
}

function normalize(a) {
  let d = a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function castDistance(walls, from, to, dist) {
  // Cheap line walk rather than a full raycast: step and check wall rects.
  const steps = Math.max(4, Math.ceil(dist / 8));
  for (let i = 1; i < steps; i += 1) {
    const t = i / steps;
    const x = from.x + (to.x - from.x) * t;
    const y = from.y + (to.y - from.y) * t;
    for (const wall of walls) {
      if (x >= wall.x && x <= wall.x + wall.w && y >= wall.y && y <= wall.y + wall.h) return t * dist;
    }
  }
  return dist;
}

export { investigate };
