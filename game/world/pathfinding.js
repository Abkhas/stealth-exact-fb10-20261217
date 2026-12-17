// A coarse grid over the playfield for "is there a way through?" checks: a
// cell is open when it lies on the maze's walkable floor (rooms and door
// corridors) and outside every solid prop. The same rule the player's collision
// uses, so the check and the game agree. Used to keep the levels honest (every
// exit reachable from the spawn) and by tests.

const CELL = 10;

function inside(rect, x, y) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

export function buildGrid(maze, solidsRects, w, h) {
  const cols = Math.ceil(w / CELL);
  const rows = Math.ceil(h / CELL);
  const grid = new Uint8Array(cols * rows);
  const walkable = maze.walkable ?? maze.floors ?? [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = c * CELL + CELL / 2;
      const y = r * CELL + CELL / 2;
      const onFloor = walkable.some((rect) => inside(rect, x, y));
      const solid = solidsRects.some((rect) => inside(rect, x, y));
      grid[r * cols + c] = onFloor && !solid ? 1 : 0;
    }
  }
  return { grid, cols, rows, cell: CELL };
}

export function inBounds(g, c, r) {
  return c >= 0 && r >= 0 && c < g.cols && r < g.rows;
}

export function isOpen(g, c, r) {
  return inBounds(g, c, r) && g.grid[r * g.cols + c] === 1;
}

export function cellOf(g, p) {
  return { c: Math.floor(p.x / g.cell), r: Math.floor(p.y / g.cell) };
}

export function pointOf(g, c, r) {
  return { x: c * g.cell + g.cell / 2, y: r * g.cell + g.cell / 2 };
}

/** Breadth-first reachability from one point to another, 4-neighbour. */
export function reachable(g, from, to) {
  const start = cellOf(g, from);
  const goal = cellOf(g, to);
  if (!isOpen(g, start.c, start.r) || !isOpen(g, goal.c, goal.r)) return false;
  const seen = new Uint8Array(g.cols * g.rows);
  const queue = [start];
  seen[start.r * g.cols + start.c] = 1;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (queue.length > 0) {
    const { c, r } = queue.shift();
    if (c === goal.c && r === goal.r) return true;
    for (const [dc, dr] of dirs) {
      const nc = c + dc;
      const nr = r + dr;
      if (isOpen(g, nc, nr) && !seen[nr * g.cols + nc]) {
        seen[nr * g.cols + nc] = 1;
        queue.push({ c: nc, r: nr });
      }
    }
  }
  return false;
}
