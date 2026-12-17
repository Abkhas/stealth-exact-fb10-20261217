// Shot 2: THE COUNTING HOUSE (round 3, heist). The player is by the strong
// room's prize, one warden seen at the door, the alarm mid-way, silk half
// taken and the pocket money up.

import { placeWarden } from '../world/world.js';

export function stageCounting(world) {
  world.player.x = 700;
  world.player.y = 290;
  world.player.facing = 0;
  placeWarden(world, 'Warden Odell', { x: 640, y: 300, facing: 0, state: 'seen', suspicion: 0.86, speech: '!' });
  placeWarden(world, 'Warden Churl', { x: 300, y: 180, facing: Math.PI / 2, state: 'patrol' });
  world.alarm.value = 0.61;
  world.footfall = 0.62;
  world.lamplight = 'lit';
  world.lamplightWord = 'IN THE LAMP-LIGHT';
  world.inHush = false;
  world.clock = 72.8;
  if (world.bells[0]) world.bells[0].left = 6.4;
  world.money = 350;
  world.silkTaken = 2;
  world.toolbelt.counts = { spool: 1, lint: 1, pick: 1 };
  if (world.prizeLock) world.prizeLock.set = 1;
  return world;
}
