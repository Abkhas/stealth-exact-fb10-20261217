// The world's step: input to the player, then every system in a fixed order,
// then the round's own outcome (the canal door, the heist's prize).

import { stepPlayer } from '../actors/player.js';
import { stepWarden } from '../actors/warden.js';
import { stepLampLighter } from '../actors/lampLighter.js';
import { stepFootfall } from '../systems/footfall.js';
import { stepNoise } from '../systems/noise.js';
import { stepLamplight } from '../systems/lamplight.js';
import { stepBells } from '../systems/bells.js';
import { stepLoomBeat } from '../systems/loomBeat.js';
import { stepCart, inCartLee } from '../systems/cart.js';
import { stepSluice } from '../systems/sluice.js';
import { stepBrassEye } from '../systems/brassEye.js';
import { stepDetection } from '../systems/detection.js';
import { stepAlarm } from '../systems/alarm.js';
import { stepSpools } from '../items/throwables.js';
import { onBoards } from './world.js';
import { shieldedByBale } from './lightMap.js';
import { distance } from './geometry.js';

/** One fixed step of the world. input: {up,down,left,right,sneak}. */
export function stepWorld(world, input, dt) {
  world.time += dt;
  world.elapsed += dt;
  world.rev += 1;
  stepPlayer(world, world.player, input, dt);
  const player = world.player;
  stepFootfall(world, player, dt, onBoards(world, player));
  for (const w of world.wardens) {
    stepWarden(world, w, dt);
    stepLampLighter(world, w);
  }
  stepBells(world, dt);
  stepLoomBeat(world, dt);
  stepCart(world, dt);
  stepSluice(world, dt);
  stepBrassEye(world, player, dt);
  stepNoise(world, dt);
  stepSpools(world, dt);
  stepLamplight(world, player);
  world.behindBale = world.wardens.some((w) => shieldedByBale(world, w, player));
  world.inHush = world.lamplight === 'hush';
  world.inCartLee = inCartLee(world, player);
  stepDetection(world, player, dt);
  stepAlarm(world, dt);
  stepOutcome(world, dt);
  if (world.tutorialT > 0) world.tutorialT -= dt;
  if (world.events.length > 40) world.events.splice(0, world.events.length - 40);
  return world;
}

/** The canal door: open in a stealth round, barred in a heist until the prize. */
function stepOutcome(world, dt) {
  if (world.round.kind === 'heist') world.exitOpen = world.prizeLock ? world.prizeLock.done : Boolean(world.prize?.taken || world.sluice?.lifted);
  const exit = world.round.exit;
  if (!exit) return;
  const near = distance(world.player, exit) < 22;
  world.exitSeen = near;
  if (near && world.exitOpen) {
    world.escapeT += dt;
    if (world.escapeT >= 0.6) world.won = true;
  } else if (!near) world.escapeT = Math.max(0, world.escapeT - dt);
}
