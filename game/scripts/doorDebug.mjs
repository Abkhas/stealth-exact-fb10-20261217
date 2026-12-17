// For each unreachable door of one round: the corridor rect, the solids that
// overlap it, and the nearest reached cell, to name exactly what blocks it.

import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const load = (p) => import(pathToFileURL(join(root, p)).href);
const id = Number(process.argv[2] ?? 2);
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
const spawn = { x: round.spawn.x - pf.x, y: round.spawn.y - pf.y };
const seen = new Uint8Array(grid.cols * grid.rows);
const start = cellOf(grid, spawn);
seen[start.r * grid.cols + start.c] = 1;
const queue = [start];
while (queue.length) {
  const { c, r } = queue.shift();
  for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nc = c + dc;
    const nr = r + dr;
    if (nc < 0 || nr < 0 || nc >= grid.cols || nr >= grid.rows) continue;
    const i = nr * grid.cols + nc;
    if (grid.grid[i] === 1 && !seen[i]) {
      seen[i] = 1;
      queue.push({ c: nc, r: nr });
    }
  }
}
for (const door of world.maze.doors) {
  const p = { x: door.x - pf.x, y: door.y - pf.y };
  const cell = cellOf(grid, p);
  const i = cell.r * grid.cols + cell.c;
  if (seen[i]) continue;
  console.log(`\n${door.a} <-> ${door.b} at ${p} (${door.side}) open=${grid.grid[i]}`);
  const corr = shift(door.corridor);
  console.log('  corridor', corr);
  for (const rect of rects) {
    if (rect.x < corr.x + corr.w && rect.x + rect.w > corr.x && rect.y < corr.y + corr.h && rect.y + rect.h > corr.y) {
      console.log('  overlapping solid', rect);
    }
  }
  // Nearest reached cell.
  let best = null;
  for (let r = 0; r < grid.rows; r += 1) {
    for (let c = 0; c < grid.cols; c += 1) {
      if (!seen[r * grid.cols + c]) continue;
      const d = Math.hypot(c * grid.cell - p.x, r * grid.cell - p.y);
      if (!best || d < best.d) best = { d, c, r };
    }
  }
  console.log('  nearest reached cell', best);
}
