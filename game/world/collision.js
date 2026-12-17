// Collision for round things against the maze's rects: walls, bales, looms and
// the rail posts, and against the walkable floor itself (rooms plus door
// corridors), so nobody wanders into the dark between rooms. Movement is
// resolved one axis at a time so a walker slides along a wall instead of
// sticking to it.

import { circleHitsRect } from './geometry.js';

/** Every solid rect of a world: walls, bale stacks, loom frames and props. */
export function solids(world) {
  if (world._solids && world._solidsRev === world.rev) return world._solids;
  const rects = [...world.maze.walls];
  for (const bale of world.bales) rects.push(bale.rect);
  for (const loom of world.looms) rects.push(loom);
  for (const prop of world.solidProps ?? []) rects.push(prop);
  world._solids = rects;
  world._solidsRev = world.rev;
  return rects;
}

/** Is a point on a room floor or in a door corridor? */
export function onFloor(world, p, radius = 0) {
  for (const rect of world.maze.walkable) {
    if (p.x - radius >= rect.x && p.x + radius <= rect.x + rect.w && p.y - radius >= rect.y && p.y + radius <= rect.y + rect.h) return true;
  }
  return false;
}

/** Does a circle at p of radius r hit anything solid (or leave the floor)? */
export function blocked(world, p, radius) {
  if (!onFloor(world, p, radius)) return { x: p.x, y: p.y, w: 1, h: 1, offFloor: true };
  for (const rect of solids(world)) {
    if (circleHitsRect(p, radius, rect)) return rect;
  }
  return null;
}

/** Move p by (dx, dy), stopping each axis at the first solid. Returns the new point. */
export function moveCircle(world, p, dx, dy, radius) {
  let x = p.x;
  let y = p.y;
  if (dx !== 0) {
    const nx = x + dx;
    if (!blocked(world, { x: nx, y }, radius)) x = nx;
    else {
      // Slide up to the wall's face, a hair away.
      for (let step = 0.5; Math.abs(step) < Math.abs(dx); step += 0.5) {
        if (blocked(world, { x: x + Math.sign(dx) * step, y }, radius)) break;
        x += Math.sign(dx) * step;
      }
    }
  }
  if (dy !== 0) {
    const ny = y + dy;
    if (!blocked(world, { x, y: ny }, radius)) y = ny;
    else {
      for (let step = 0.5; Math.abs(step) < Math.abs(dy); step += 0.5) {
        if (blocked(world, { x, y: y + Math.sign(dy) * step }, radius)) break;
        y += Math.sign(dy) * step;
      }
    }
  }
  return { x, y };
}

/** Is a point inside any wall segment (not a floor)? Used for spawn and path checks. */
export function inWall(world, p) {
  for (const wall of world.maze.walls) {
    if (p.x >= wall.x && p.x <= wall.x + wall.w && p.y >= wall.y && p.y <= wall.y + wall.h) return true;
  }
  return false;
}
