// Detection, the mill's one rule: being seen is not the end. A cone that
// holds you fills a warden's suspicion, a cone's edge brushing by is a NEAR
// MISS (a small alarm rise, always recoverable), and breaking the line of
// sight drains it all back down. The badges above the player say which.

import { DETECTION } from '../config.js';
import { updateSuspicion } from './suspicion.js';
import { nudgeAlarm } from './alarm.js';

export function stepDetection(world, player, dt) {
  world.playerShielded = world.inHush || world.behindBale;
  let near = null;
  let seen = null;
  for (const w of world.wardens) {
    const result = updateSuspicion(world, w, player, dt);
    if (result === 'edge' && w.suspicion < DETECTION.huntingAt) near = w;
    if (w.state === 'seen') seen = w;
  }
  if (near && world.nearMissT <= 0) {
    world.nearMissT = 2.6;
    world.nearMissWarden = near;
    nudgeAlarm(world.alarm, DETECTION.nearMissAlarm);
    world.events.push({ kind: 'nearmiss', x: player.x, y: player.y });
  }
  world.nearMissT = Math.max(0, world.nearMissT - dt);
  world.seenNow = seen;
  if (seen) nudgeAlarm(world.alarm, DETECTION.seenAlarm * dt * 2);
  return { near, seen };
}

/** The player's badges, top to bottom, as the HUD draws them. */
export function playerBadges(world) {
  const badges = [];
  if (world.footfall > 0.55) badges.push({ text: 'CLATTER', tone: 'dark' });
  if (world.nearMissT > 0) badges.push({ text: 'NEAR MISS', tone: 'amber' });
  if (world.inHush) badges.push({ text: 'IN THE HUSH', tone: 'green' });
  return badges;
}
