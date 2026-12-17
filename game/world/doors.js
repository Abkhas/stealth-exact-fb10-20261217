// Doors are gaps in walls, not objects to open: this module knows where they
// are so the exit can find its room, the pathing can pass through them, and
// the renderer can draw a threshold mark on the floor of each gap.

/** Does a point lie in a door gap (so a walker may cross a wall line there)? */
export function inDoorway(maze, p, margin = 20) {
  for (const door of maze.doors) {
    if (door.side === 'right' || door.side === 'left') {
      const x = door.x;
      if (Math.abs(p.x - x) < 26 && Math.abs(p.y - door.y) < margin) return door;
    } else {
      const y = door.y;
      if (Math.abs(p.y - y) < 26 && Math.abs(p.x - door.x) < margin) return door;
    }
  }
  return null;
}

/** The door nearest a point, for the tutorial to point at. */
export function nearestDoor(maze, p) {
  let best = null;
  let bestD = Infinity;
  for (const door of maze.doors) {
    const d = Math.hypot(door.x - p.x, door.y - p.y);
    if (d < bestD) {
      bestD = d;
      best = door;
    }
  }
  return best;
}
