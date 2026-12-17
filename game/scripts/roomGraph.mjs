// The rooms as a graph: which room connects to which through doors, and
// whether every room is reachable from the spawn's room. Fast and exact; the
// pixel grid check (paths.mjs) then only has to confirm the door corridors and
// props are clear.

import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const load = (p) => import(pathToFileURL(join(root, p)).href);
const { ROUNDS } = await load('levels/catalog.js');
const { buildMaze } = await load('world/buildMaze.js');

let failed = 0;
for (const round of ROUNDS) {
  const maze = buildMaze(round);
  const spawnRoom = maze.floors.find((f) => round.spawn.x >= f.x && round.spawn.x <= f.x + f.w && round.spawn.y >= f.y && round.spawn.y <= f.y + f.h)?.room;
  const exitRoom = maze.floors.find((f) => round.exit.x >= f.x - 20 && round.exit.x <= f.x + f.w + 20 && round.exit.y >= f.y - 20 && round.exit.y <= f.y + f.h + 20)?.room;
  const prizeRoom = round.prize ? maze.floors.find((f) => round.prize.x >= f.x && round.prize.x <= f.x + f.w && round.prize.y >= f.y && round.prize.y <= f.y + f.h)?.room : null;
  const problems = [];
  const adj = new Map(maze.rooms.map((r) => [r.name, []]));
  for (const door of maze.doors) {
    adj.get(door.a)?.push(door.b);
    adj.get(door.b)?.push(door.a);
  }
  // A door only makes sense between rooms that face each other: their spans
  // must overlap along the wall they share.
  const span = (r, horizontal) => (horizontal ? [r.x, r.x + r.w] : [r.y, r.y + r.h]);
  for (const door of maze.doors) {
    const horizontal = door.side === 'top' || door.side === 'bottom';
    const [a0, a1] = span(door.roomA, horizontal);
    const [b0, b1] = span(door.roomB, horizontal);
    if (Math.min(a1, b1) - Math.max(a0, b0) < 34) problems.push(`door ${door.a}/${door.b} rooms do not face each other`);
  }
  const seen = new Set(spawnRoom ? [spawnRoom] : []);
  const queue = [...seen];
  while (queue.length) {
    for (const next of adj.get(queue.shift()) ?? []) {
      if (!seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  if (!spawnRoom) problems.push('spawn not in a room');
  if (!exitRoom) problems.push('exit not in a room');
  if (exitRoom && !seen.has(exitRoom)) problems.push(`exit room ${exitRoom} unreachable`);
  if (round.prize && (!prizeRoom || !seen.has(prizeRoom))) problems.push(`prize room ${prizeRoom} unreachable`);
  for (const room of maze.rooms) if (!seen.has(room.name)) problems.push(`room ${room.name} unreachable`);
  if (problems.length) {
    failed += 1;
    console.log(`round ${round.id} ${round.name}: FAIL ${problems.join(', ')}`);
  } else {
    console.log(`round ${round.id} ${round.name}: ok (${maze.rooms.length} rooms, ${maze.doors.length} doors)`);
  }
}
process.exit(failed ? 1 : 0);
