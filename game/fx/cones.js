// Vision cones: a fan of rays clipped by walls, filled as a translucent amber
// wedge with a brighter core near the lantern; red when the warden has seen
// you. The fan is rebuilt from the maze's wall segments each frame, so a cone
// bends around corners exactly as the warden's sight does.

import { castFan } from '../world/raycast.js';
import { WARDEN } from '../config.js';

const RAYS = 30;

export function conePolygon(walls, x, y, facing, halfAngle, length) {
  const fan = castFan(walls, x, y, facing, halfAngle, RAYS, length);
  const points = [x, y];
  for (const r of fan) points.push(x + Math.cos(r.angle) * r.dist, y + Math.sin(r.angle) * r.dist);
  return { points, fan };
}

export function drawCone(ctx, walls, warden, { seen = false, alpha = 1 } = {}) {
  const facing = warden.facing;
  const { points, fan } = conePolygon(walls, warden.x, warden.y, facing, WARDEN.coneHalfAngle, WARDEN.coneLength);
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.beginPath();
  ctx.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.closePath();
  const g = ctx.createRadialGradient(warden.x, warden.y, 4, warden.x, warden.y, WARDEN.coneLength);
  if (seen) {
    g.addColorStop(0, 'rgba(255,60,70,0.34)');
    g.addColorStop(0.6, 'rgba(255,60,70,0.20)');
    g.addColorStop(1, 'rgba(255,60,70,0.04)');
  } else {
    g.addColorStop(0, 'rgba(255,214,140,0.30)');
    g.addColorStop(0.55, 'rgba(255,190,90,0.18)');
    g.addColorStop(1, 'rgba(255,190,90,0.03)');
  }
  ctx.fillStyle = g;
  ctx.fill();
  // A soft edge along the fan.
  ctx.beginPath();
  fan.forEach((r, i) => {
    const px = warden.x + Math.cos(r.angle) * r.dist;
    const py = warden.y + Math.sin(r.angle) * r.dist;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.strokeStyle = seen ? 'rgba(255,90,106,0.35)' : 'rgba(255,190,90,0.22)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}
