// Splits one round's walkable grid into connected components and reports which
// rooms and doors land in each, so a break shows up as two named islands.

import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const load = (p) => import(pathToFileURL(join(root, p)).href);
const id = Number(process.argv[2] ?? 4);
const { ROUNDS } = await load('levels/catalog.js');
const { createWorld } = await load('world/world.js');
const { buildGrid, cellOf } = await load('world/pathfinding.js');
const { LAYOUT } = await load('config.js');
const { solids } = await load('world/collision.js');

const round = ROUNDS.find((r) => r.id === id);
const world = createWorld(round);
const pf = LAYOUT.playfield;
const shift = (r) => ({ x: r.x - pf.x, y: r.y - pf.y, w: r.w, h: r.h });
const maze = { ...world.maze, walkable: world.maze.walkable.map(shift) };
const rects = solids(world).map(shift);
const grid = buildGrid(maze, rects, pf.w, pf.h);

const label = new Int32Array(grid.cols * grid.rows).fill(-1);
let next = 0;
for (let r = 0; r < grid.rows; r += 1) {
  for (let c = 0; c < grid.cols; c += 1) {
    const i = r * grid.cols + c;
    if (grid.grid[i] !== 1 || label[i] >= 0) continue;
    const queue = [[c, r]];
    label[i] = next;
    while (queue.length) {
      const [qc, qr] = queue.shift();
      for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nc = qc + dc;
        const nr = qr + dr;
        if (nc < 0 || nr < 0 || nc >= grid.cols || nr >= grid.rows) continue;
        const ni = nr * grid.cols + nc;
        if (grid.grid[ni] === 1 && label[ni] < 0) {
          label[ni] = next;
          queue.push([nc, nr]);
        }
      }
    }
    next += 1;
  }
}
const compAt = (p) => {
  const { c, r } = cellOf(grid, { x: p.x - pf.x, y: p.y - pf.y });
  return c >= 0 && r >= 0 && c < grid.cols && r < grid.rows ? label[r * grid.cols + c] : -2;
};
console.log(`round ${round.id}: ${next} components`);
const spawnComp = compAt(round.spawn);
console.log('spawn', compAt(round.spawn), 'exit', compAt({ x: round.exit.x + (round.exit.side === 'right' ? -30 : 30), y: round.exit.y + (round.exit.side === 'bottom' ? -30 : round.exit.side === 'top' ? 30 : 0) }), 'prize', round.prize ? compAt(round.prize) : '-');
for (const room of maze.rooms) {
  const at = { x: room.x + room.w / 2, y: room.y + room.h / 2 };
  console.log(`  room ${room.name}: comp ${compAt(at)}`);
}
for (const door of world.maze.doors) {
  console.log(`  door ${door.a}/${door.b}: comp ${compAt({ x: door.x, y: door.y })} (spawn comp ${spawnComp})`);
}
