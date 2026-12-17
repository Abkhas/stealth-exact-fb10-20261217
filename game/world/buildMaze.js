// Turns a round's room list into the maze's walls, floors, door gaps and props.
// Each room is a rectangular ring of wall segments (12px thick) with a door gap
// wherever two rooms share one; a door also gets a corridor rect joining the two
// gaps, and the walkable floor is the rooms' floors plus those corridors. The
// dark space between rooms is not walkable, so every way between rooms is a door.

import { ROOM } from '../config.js';

const WALL = ROOM.wall;
const DOOR = 34;

/** Cut a door gap into a ring: the four sides with the gaps removed. */
function ringWithGap(room, gap) {
  const segments = [];
  const { x, y, w, h } = room;
  const sides = [
    { side: 'top', along: (from, to) => ({ x: from, y, w: to - from, h: WALL }) },
    { side: 'bottom', along: (from, to) => ({ x: from, y: y + h - WALL, w: to - from, h: WALL }) },
    { side: 'left', along: (from, to) => ({ x, y: from, w: WALL, h: to - from }) },
    { side: 'right', along: (from, to) => ({ x: x + w - WALL, y: from, w: WALL, h: to - from }) },
  ];
  for (const s of sides) {
    const horizontal = s.side === 'top' || s.side === 'bottom';
    const from = horizontal ? x : y;
    const to = horizontal ? x + w : y + h;
    const gaps = (gap ?? []).filter((g) => g.side === s.side).map((g) => g.at).sort((a, b) => a - b);
    let cursor = from;
    for (const at of gaps) {
      const g0 = Math.max(from, at - DOOR / 2);
      const g1 = Math.min(to, at + DOOR / 2);
      if (g1 <= g0) continue;
      if (g0 > cursor) segments.push(s.along(cursor, g0));
      cursor = g1;
    }
    if (cursor < to) segments.push(s.along(cursor, to));
  }
  return segments;
}

/** Clamp a door's position into the span both rooms share (inset so the gap fits). */
function clampAt(at, side, a, b) {
  const horizontal = side === 'top' || side === 'bottom';
  const a0 = horizontal ? a.x : a.y;
  const a1 = horizontal ? a.x + a.w : a.y + a.h;
  const b0 = horizontal ? b.x : b.y;
  const b1 = horizontal ? b.x + b.w : b.y + b.h;
  const lo = Math.max(a0, b0) + DOOR / 2 + 2;
  const hi = Math.min(a1, b1) - DOOR / 2 - 2;
  if (lo <= hi) return Math.max(lo, Math.min(hi, at));
  return (Math.max(a0, b0) + Math.min(a1, b1)) / 2;
}

/** The corridor rect that joins a door's two gaps. */
function corridorFor(side, at, a, b) {
  if (side === 'right' || side === 'left') {
    const ax = side === 'right' ? a.x + a.w : a.x;
    const bx = side === 'right' ? b.x : b.x + b.w;
    const lo = Math.min(ax, bx) - WALL;
    const hi = Math.max(ax, bx) + WALL;
    return { x: lo, y: at - DOOR / 2, w: hi - lo, h: DOOR };
  }
  const ay = side === 'bottom' ? a.y + a.h : a.y;
  const by = side === 'bottom' ? b.y : b.y + b.h;
  const lo = Math.min(ay, by) - WALL;
  const hi = Math.max(ay, by) + WALL;
  return { x: at - DOOR / 2, y: lo, w: DOOR, h: hi - lo };
}

/** Which wall of a faces the room b? From where they actually sit, not the label. */
function facing(a, b) {
  const dx = b.x + b.w / 2 - (a.x + a.w / 2);
  const dy = b.y + b.h / 2 - (a.y + a.h / 2);
  // Separation on each axis (0 when the rooms share a wall, negative when they overlap).
  const gapX = Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w));
  const gapY = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h));
  if (gapX >= gapY) return dx > 0 ? 'right' : 'left';
  return dy > 0 ? 'bottom' : 'top';
}

/** Build walls, interior floors, door holes and corridors for a round. */
export function buildMaze(level) {
  const rooms = [...level.rooms];
  if (level.centre) rooms.push(level.centre);
  const gapsByRoom = new Map(rooms.map((r) => [r.name, []]));
  const doors = [];
  const corridors = [];
  for (const door of level.doors) {
    const [a, b] = door.between.map((name) => rooms.find((r) => r.name === name));
    if (!a || !b) continue;
    const side = facing(a, b);
    const at = clampAt(door.at, side, a, b);
    const corridor = corridorFor(side, at, a, b);
    const entry = { a: a.name, b: b.name, side, at, roomA: a, roomB: b, corridor };
    if (side === 'right' || side === 'left') {
      entry.x = side === 'right' ? a.x + a.w - WALL : a.x;
      entry.y = at;
    } else {
      entry.x = at;
      entry.y = side === 'bottom' ? a.y + a.h - WALL : a.y;
    }
    doors.push(entry);
    corridors.push(corridor);
    gapsByRoom.get(a.name).push({ side, at });
    gapsByRoom.get(b.name).push({ side: { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }[side], at });
  }
  const walls = [];
  const floors = [];
  for (const room of rooms) {
    walls.push(...ringWithGap(room, gapsByRoom.get(room.name)));
    floors.push({ x: room.x + WALL, y: room.y + WALL, w: room.w - WALL * 2, h: room.h - WALL * 2, room: room.name });
  }
  return { rooms, walls, floors, doors, corridors, walkable: [...floors, ...corridors], centre: level.centre ?? null };
}

/** Bale stacks: each [x, y, height] becomes stacked 26x16 units, as cover rects. */
export function buildBales(level) {
  const unit = ROOM.baleUnit;
  return (level.bales ?? []).map(([x, y, height], i) => {
    const stack = Math.max(1, Math.min(4, height));
    return {
      id: `bale-${i}`,
      x,
      y,
      w: unit.w,
      h: unit.h * stack,
      stack,
      colour: i % 2 === 0 ? 'cream' : 'blue',
      rect: { x, y, w: unit.w, h: unit.h * stack },
    };
  });
}

/** The interior floor of the room a point lies in, or null. */
export function roomAt(maze, p) {
  for (const f of maze.floors) {
    if (p.x >= f.x && p.x <= f.x + f.w && p.y >= f.y && p.y <= f.y + f.h) return f.room;
  }
  return null;
}
