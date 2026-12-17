// The maze as seen from above: dark floors per room, thick near-black walls
// with a worn edge, door gaps marked by brass posts, and the room's name
// stencilled on its floor.

import { PALETTE, withAlpha } from '../palette.js';
import { brickTexture } from './draw.js';
import { FONTS, text } from '../hud/text.js';

export function drawMaze(ctx, maze, time = 0) {
  const { walls, rooms, doors, floors, corridors } = maze;
  ctx.save();

  // Floors: the room interiors and the door corridors, each a dark plank.
  for (const f of floors ?? []) {
    ctx.fillStyle = PALETTE.floor;
    ctx.fillRect(f.x, f.y, f.w, f.h);
    // A faint warm wash, stronger toward the room's centre.
    const g = ctx.createRadialGradient(f.x + f.w / 2, f.y + f.h / 2, 4, f.x + f.w / 2, f.y + f.h / 2, Math.max(f.w, f.h) / 2);
    g.addColorStop(0, 'rgba(255,214,150,0.035)');
    g.addColorStop(1, 'rgba(255,214,150,0)');
    ctx.fillStyle = g;
    ctx.fillRect(f.x, f.y, f.w, f.h);
  }
  for (const c of corridors ?? []) {
    ctx.fillStyle = PALETTE.floor;
    ctx.fillRect(c.x, c.y, c.w, c.h);
  }

  // Walls: each ring segment, drawn as a thick dark band with texture.
  for (const wall of walls) {
    ctx.fillStyle = PALETTE.wall;
    ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
    brickTexture(ctx, wall, { color: 'rgba(0,0,0,0.35)', rows: 3 });
    ctx.fillStyle = withAlpha(PALETTE.wallEdge, 0.5);
    ctx.fillRect(wall.x, wall.y, wall.w, 1);
    ctx.fillRect(wall.x, wall.y, 1, wall.h);
    ctx.fillStyle = withAlpha(PALETTE.wallEdge, 0.3);
    ctx.fillRect(wall.x, wall.y + wall.h - 1, wall.w, 1);
    ctx.fillRect(wall.x + wall.w - 1, wall.y, 1, wall.h);
  }

  // Door posts: brass nubs on either side of each gap.
  ctx.fillStyle = PALETTE.dimGold;
  for (const door of doors ?? []) {
    const c = door.corridor;
    const posts = door.side === 'right' || door.side === 'left'
      ? [{ x: c.x + c.w / 2, y: door.at - 17 }, { x: c.x + c.w / 2, y: door.at + 17 }]
      : [{ x: door.at - 17, y: c.y + c.h / 2 }, { x: door.at + 17, y: c.y + c.h / 2 }];
    for (const p of posts) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Room names stencilled low on each floor.
  for (const room of rooms) {
    if (!room.name) continue;
    text(ctx, room.name, room.x + 10, room.y + room.h - 8, {
      font: FONTS.room,
      color: withAlpha(PALETTE.dimGold, 0.55),
      spacing: 2,
    });
  }
  ctx.restore();
}
