// Footfall: how loud a step is. Walking over the mill's boards clatters;
// tiptoe is soft; standing still fades to nothing. The loom beat masks it for
// a second and a half, so timing a dash to the loom is the mill's oldest trick.

import { FOOTFALL } from '../config.js';

export function stepFootfall(world, player, dt, onBoards) {
  const f = world.footfall;
  if (player.moving) {
    const base = player.sneaking ? FOOTFALL.sneakRise : FOOTFALL.walkRise;
    const surface = onBoards ? 1.35 : 1;
    const masked = world.loomMaskT > 0 ? 0.25 : 1;
    world.footfall = Math.min(1, f + base * surface * masked * dt);
  } else {
    world.footfall = Math.max(0, f - FOOTFALL.softDecay * dt);
  }
  world.footfallState = world.footfall > FOOTFALL.clatterThreshold ? 'clatter' : 'soft';
  return world.footfall;
}

/** The word beside the meter: CLATTER or SOFT. */
export function footfallWord(world) {
  return world.footfallState === 'clatter' ? 'CLATTER' : 'SOFT';
}
