// Lamplight: the player's state in the light, and pinching a lamp. E snuffs
// the nearest lit lamp; the lamp-lighter's round relights it.

import { lamplightOf } from '../world/lightMap.js';
import { distance } from '../world/geometry.js';

export function stepLamplight(world, player) {
  world.lamplight = lamplightOf(world, player);
  world.lamplightWord = world.lamplight === 'half' ? 'HALF-LIT' : 'IN THE HUSH';
  return world.lamplight;
}

/** The nearest lit lamp within reach, or null. */
export function nearestLamp(world, player, reach = 46) {
  let best = null;
  let bestD = reach;
  for (const lamp of world.lamps) {
    if (!lamp.lit) continue;
    const d = distance(lamp, player);
    if (d < bestD) {
      bestD = d;
      best = lamp;
    }
  }
  return best;
}

/** Snuff a lamp: the light goes out until the lamp-lighter's round comes back. */
export function snuffLamp(world, lamp) {
  lamp.lit = false;
  lamp.snuffedT = 0;
  world.events.push({ kind: 'lamp', x: lamp.x, y: lamp.y });
  return lamp;
}
