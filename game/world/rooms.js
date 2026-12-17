// Room queries: names, plates and the floor checker inside a room.

import { roomAt } from './buildMaze.js';

/** Every named room of a round, centre room included, in the order plates draw. */
export function roomList(maze) {
  return maze.rooms.map((r) => ({ name: r.name, x: r.x, y: r.y, w: r.w, h: r.h }));
}

/** Where a room's plate sits: centred near the room's top inside its walls. */
export function plateRect(room, plateH = 18) {
  const width = Math.min(room.w - 24, Math.max(60, room.name.length * 7.2 + 14));
  return { x: room.x + (room.w - width) / 2, y: room.y + 14, w: width, h: plateH };
}

/** The room a point stands in, or null for a corridor. */
export function roomNameAt(maze, p) {
  return roomAt(maze, p);
}

/** Does a rect overlap a room's interior? */
export function overlapsRoom(room, rect) {
  return rect.x < room.x + room.w && rect.x + rect.w > room.x && rect.y < room.y + room.h && rect.y + rect.h > room.y;
}
