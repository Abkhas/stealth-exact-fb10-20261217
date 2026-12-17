// Shot 3: THE WARPING SHED (round 6). Near miss: a warden's cone edge just
// fails to hold the player, the NEAR MISS badge is up, the alarm is high but
// not full, and the cart is crossing the floor.

import { placeWarden } from '../world/world.js';

export function stageWarping(world) {
  world.player.x = 320;
  world.player.y = 452;
  world.player.facing = -Math.PI / 2;
  world.player.sneaking = true;
  placeWarden(world, 'Warden Tibb', { x: 370, y: 480, facing: Math.PI * 0.75, state: 'edge', suspicion: 0.74, speech: '?' });
  placeWarden(world, 'Warden Nock', { x: 700, y: 140, facing: Math.PI, state: 'search', speech: 'HMM' });
  world.alarm.value = 0.78;
  world.footfall = 0.34;
  world.lamplight = 'hush';
  world.lamplightWord = 'IN THE HUSH';
  world.inHush = true;
  world.clock = 96.2;
  if (world.bells[0]) world.bells[0].left = 2.2;
  world.money = 150;
  world.silkTaken = 1;
  world.toolbelt.counts = { spool: 0, lint: 1, pick: 1 };
  return world;
}
