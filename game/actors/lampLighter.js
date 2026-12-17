// The lamp-lighter: a warden whose round also tends the lamps. Snuff a lamp
// with E and the next time the lamp-lighter passes it, it relights, so the
// hush you made lasts only until the round comes back.

import { distance } from '../world/geometry.js';

/** Light any snuffed lamp the lamp-lighter comes near. Returns the lamp relit, if any. */
export function stepLampLighter(world, warden) {
  if (!warden.lampLighter) return null;
  for (const lamp of world.lamps) {
    if (lamp.lit) continue;
    if (distance(warden, lamp) < 34) {
      lamp.lit = true;
      lamp.relitT = 60;
      return lamp;
    }
  }
  return null;
}

/** The lamp-lighter of a round, for the rail's "Lamp-lighter X · E snuff" line. */
export function lampLighterName(round) {
  const def = round.wardens.find((w) => w.lampLighter);
  return def ? def.name : null;
}
