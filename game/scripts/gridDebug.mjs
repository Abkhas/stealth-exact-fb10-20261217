// A quick look at one round's walkability grid: prints it as ASCII around the
// spawn, with doors (D), bales (B), walls (#) and open floor (.), to find why
// a door reads unreachable.

import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const load = (p) => import(pathToFileURL(join(root, p)).href);
const id = Number(process.argv[2] ?? 4);
const { ROUNDS } = await load('levels/catalog.js');
const { createWorld } = await load('world/world.js');
const { buildGrid, reachable, cellOf } = await load('world/pathfinding.js');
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
console.log('spawn', spawn, 'cell', cellOf(grid, spawn), 'open', grid.grid[cellOf(grid, spawn).r * grid.cols + cellOf(grid, spawn).c]);
for (const door of world.maze.doors) {
  const p = { x: door.x - pf.x, y: door.y - pf.y };
  const cell = cellOf(grid, p);
  console.log(door.a, '<->', door.b, 'at', p, 'cell', cell, 'open', grid.grid[cell.r * grid.cols + cell.c], 'reach', reachable(grid, spawn, p));
}
const exit = { x: round.exit.x - pf.x, y: round.exit.y - pf.y };
console.log('exit', exit, 'cell', cellOf(grid, exit), 'open', grid.grid[cellOf(grid, exit).r * grid.cols + cellOf(grid, exit).c]);

// ASCII around the first unreachable door.
const bad = world.maze.doors.find((d) => !reachable(grid, spawn, { x: d.x - pf.x, y: d.y - pf.y }));
if (bad) {
  const p = { x: bad.x - pf.x, y: bad.y - pf.y };
  const c0 = cellOf(grid, p);
  const seen = new Uint8Array(grid.cols * grid.rows);
  const queue = [cellOf(grid, spawn)];
  seen[queue[0].r * grid.cols + queue[0].c] = 1;
  while (queue.length) {
    const { c, r } = queue.shift();
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nc = c + dc;
      const nr = r + dr;
      if (nc >= 0 && nr >= 0 && nc < grid.cols && nr < grid.rows && grid.grid[nr * grid.cols + nc] === 1 && !seen[nr * grid.cols + nc]) {
        seen[nr * grid.cols + nc] = 1;
        queue.push({ c: nc, r: nr });
      }
    }
  }
  // The whole field, coarse: R reachable, . open but not reached, # solid.
  console.log('\nwhole field (2x2 cells per char, R = reachable from spawn)');
  for (let r = 0; r < grid.rows; r += 2) {
    let line = '';
    for (let c = 0; c < grid.cols; c += 2) {
      const i = r * grid.cols + c;
      const open = grid.grid[i] === 1;
      line += !open ? '#' : seen[i] ? 'R' : '.';
    }
    console.log(line);
  }
  console.log(`\naround ${bad.a} <-> ${bad.b} (R = reachable from spawn)`);
  for (let r = c0.r - 8; r <= c0.r + 8; r += 1) {
    let line = '';
    for (let c = c0.c - 18; c <= c0.c + 18; c += 1) {
      const wall = rects.some((rect) => {
        const x = c * grid.cell + 5;
        const y = r * grid.cell + 5;
        return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
      });
      const isSpawn = c === cellOf(grid, spawn).c && r === cellOf(grid, spawn).r;
      const open = c >= 0 && r >= 0 && c < grid.cols && r < grid.rows && grid.grid[r * grid.cols + c] === 1;
      line += isSpawn ? 'S' : wall ? '#' : open ? (seen[r * grid.cols + c] ? 'R' : '.') : ' ';
    }
    console.log(line);
  }
}
