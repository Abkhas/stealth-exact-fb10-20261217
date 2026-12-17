// Shot 1: THE REELING LOFT (round 4). The player is in the central hush, a
// warden turns nearby with an amber cone, the alarm is low and the clock is
// fixed so the frame is always the same.

import { placeWarden } from '../world/world.js';

export function stageReeling(world) {
  world.player.x = 430;
  world.player.y = 200;
  world.player.facing = -Math.PI / 2;
  world.player.sneaking = true;
  placeWarden(world, 'Warden Crale', { x: 456, y: 132, facing: Math.PI / 2, state: 'edge', suspicion: 0.42, speech: 'HMM' });
  placeWarden(world, 'Warden Pike', { x: 300, y: 420, facing: -Math.PI / 4, state: 'patrol' });
  world.alarm.value = 0.24;
  world.footfall = 0.18;
  world.lamplight = 'hush';
  world.lamplightWord = 'IN THE HUSH';
  world.inHush = true;
  world.clock = 47.3;
  if (world.bells[0]) world.bells[0].left = 18.0;
  world.money = 0;
  world.silkTaken = 0;
  world.toolbelt.counts = { spool: 2, lint: 0, pick: 0 };
  return world;
}
