// The levels' honesty check, run with node: from the spawn, every exit and
// every prize must be reachable through the maze's floors and door gaps, and
// no bale may sit over a doorway. Prints one line per round and exits non-zero
// on a failure.

import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const load = (p) => import(pathToFileURL(join(root, p)).href);
const { ROUNDS } = await load('levels/catalog.js');
const { createWorld } = await load('world/world.js');
const { buildGrid, reachable } = await load('world/pathfinding.js');
const { LAYOUT } = await load('config.js');
const { solids } = await load('world/collision.js');

const pf = LAYOUT.playfield;
let failed = 0;
for (const round of ROUNDS) {
  const world = createWorld(round);
  // The grid is in field space; the maze is in stage space, so shift it.
  const maze = {
    ...world.maze,
    walkable: world.maze.walkable.map((r) => ({ x: r.x - pf.x, y: r.y - pf.y, w: r.w, h: r.h })),
  };
  const rects = solids(world).map((r) => ({ x: r.x - pf.x, y: r.y - pf.y, w: r.w, h: r.h }));
  const grid = buildGrid(maze, rects, pf.w, pf.h);
  const spawn = { x: round.spawn.x - pf.x, y: round.spawn.y - pf.y };
  // The exit marker sits in the wall ring, so check the spot just inside.
  const nudge = { right: [-30, 0], left: [30, 0], top: [0, 30], bottom: [0, -30] }[round.exit.side ?? 'right'];
  const exit = { x: round.exit.x - pf.x + nudge[0], y: round.exit.y - pf.y + nudge[1] };
  const problems = [];
  if (!reachable(grid, spawn, exit)) problems.push('exit unreachable');
  if (round.prize && !reachable(grid, spawn, { x: round.prize.x - pf.x, y: round.prize.y - pf.y })) problems.push('prize unreachable');
  for (const door of world.maze.doors) {
    const r = door.corridor;
    const spot = { x: (r.x + r.w / 2) - pf.x, y: (r.y + r.h / 2) - pf.y };
    if (!reachable(grid, spawn, spot)) problems.push(`door ${door.a}/${door.b} unreachable`);
    // A prop may narrow a doorway but must leave a gap wide enough for a body.
    if (world.bales.some((b) => b.rect.x < r.x + r.w && b.rect.x + b.rect.w > r.x && b.rect.y < r.y + r.h && b.rect.y + b.rect.h > r.y)) {
      let free = 0;
      for (let y = r.y; y < r.y + r.h; y += 2) {
        if (!world.bales.some((b) => b.rect.y <= y && b.rect.y + b.rect.h >= y && b.rect.x < r.x + r.w && b.rect.x + b.rect.w > r.x)) free += 2;
      }
      if (free < 20) problems.push(`bale blocks door ${door.a}/${door.b}`);
    }
  }
  if (!round.spawn || !exit) problems.push('missing spawn or exit');
  if (problems.length) {
    failed += 1;
    console.log(`round ${round.id} ${round.name}: FAIL ${[...new Set(problems)].join(', ')}`);
  } else {
    console.log(`round ${round.id} ${round.name}: ok (${world.wardens.length} wardens, ${world.maze.doors.length} doors)`);
  }
}
process.exit(failed ? 1 : 0);
