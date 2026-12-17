// Warm pools under every hanging lantern, drawn additively so overlapping
// light reads brighter: the mill's only bright accent besides the cones.

import { withAlpha } from '../palette.js';
import { ROOM } from '../config.js';

export function drawGlowPool(ctx, x, y, radius = ROOM.lanternGlow, lit = true, warm = '#ffbe5a') {
  if (!lit) return;
  const g = ctx.createRadialGradient(x, y, 2, x, y, radius);
  g.addColorStop(0, withAlpha(warm, 0.26));
  g.addColorStop(0.45, withAlpha(warm, 0.12));
  g.addColorStop(1, withAlpha(warm, 0));
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** The small flame itself: a warm dot with a halo. */
export function drawLanternFlame(ctx, x, y, lit = true) {
  ctx.save();
  if (lit) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, 10);
    g.addColorStop(0, 'rgba(255,224,160,0.9)');
    g.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd98e';
  } else {
    ctx.fillStyle = '#4a3a26';
  }
  ctx.beginPath();
  ctx.arc(x, y, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
