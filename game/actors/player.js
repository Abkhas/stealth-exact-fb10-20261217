// The player: a small figure in a green ring, walking or tiptoeing.
// Tiptoe is slower and quieter; walking is faster and clatters on boards.

import { PLAYER } from '../config.js';
import { moveCircle } from '../world/collision.js';

export function createPlayer(spawn) {
  return {
    x: spawn.x,
    y: spawn.y,
    radius: PLAYER.radius,
    ring: PLAYER.ringRadius,
    facing: -Math.PI / 2,
    moving: false,
    sneaking: false,
    speed: 0,
    stepPhase: 0,
    noise: 0,
  };
}

/** Step the player by held input. Returns {dx, dy} moved. */
export function stepPlayer(world, player, input, dt) {
  const up = input.up;
  const down = input.down;
  const left = input.left;
  const right = input.right;
  let mx = (right ? 1 : 0) - (left ? 1 : 0);
  let my = (down ? 1 : 0) - (up ? 1 : 0);
  const len = Math.hypot(mx, my);
  player.moving = len > 0;
  player.sneaking = input.sneak;
  const speed = input.sneak ? PLAYER.sneakSpeed : PLAYER.walkSpeed;
  player.speed = player.moving ? speed : 0;
  if (len > 0) {
    mx /= len;
    my /= len;
    player.facing = Math.atan2(my, mx);
    const moved = moveCircle(world, player, mx * speed * dt, my * speed * dt, player.radius);
    player.x = moved.x;
    player.y = moved.y;
    player.stepPhase += dt * (player.sneaking ? 4 : 9);
  }
  return player;
}
