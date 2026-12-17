// Suspicion: each warden's own percentage. It climbs while the player is in
// its cone (faster close, faster lit, faster when clattering), falls away out
// of sight, and only a full 100 is SEEN. A cone edge passing close is a near
// miss: a small alarm rise you can always recover from.

import { DETECTION } from '../config.js';
import { coneHolds } from '../actors/warden.js';

/** Update one warden's suspicion against the player. Returns 'near' when the cone's edge brushed her. */
export function updateSuspicion(world, w, player, dt) {
  const sight = coneHolds(w, player, world.maze.walls);
  let near = null;
  if (sight.inside) {
    const closeness = 1 - Math.min(1, sight.dist / 230);
    let rise = DETECTION.riseFar + (DETECTION.riseNear - DETECTION.riseFar) * closeness;
    if (world.lamplight === 'half') rise *= DETECTION.riseInLight;
    if (world.footfall > 0.55) rise *= DETECTION.riseClatter;
    if (world.playerShielded) rise *= 0.5;
    w.suspicion = Math.min(100, w.suspicion + rise * dt);
    if (sight.edge) near = 'edge';
    w.seenT += dt;
  } else {
    w.suspicion = Math.max(0, w.suspicion - DETECTION.decay * dt);
    w.seenT = 0;
  }
  if (w.suspicion >= DETECTION.huntingAt) w.state = 'searching';
  if (w.suspicion >= DETECTION.seenAt) w.state = 'seen';
  else if (w.state === 'seen') w.state = 'searching';
  if (w.suspicion < 8 && w.state === 'hunting') w.state = 'on';
  return near;
}

/** Average suspicion over every warden, the alarm's biggest input. */
export function averageSuspicion(world) {
  if (world.wardens.length === 0) return 0;
  return world.wardens.reduce((sum, w) => sum + w.suspicion, 0) / world.wardens.length;
}

/** The round's roster rows: name and state, highest suspicion first, stable otherwise. */
export function rosterRows(world) {
  return world.wardens.map((w) => ({
    name: w.name,
    state: w.state === 'on' ? 'ON ROUNDS' : w.state === 'seen' ? 'SEEN' : w.state === 'hunting' ? 'HUNTING' : 'SEARCHING',
    suspicion: Math.round(w.suspicion),
  }));
}
