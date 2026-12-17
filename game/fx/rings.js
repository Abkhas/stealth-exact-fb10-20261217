// Rings: the player's green hush ring, the dashed hearing circle, and the
// expanding noise rings a step or a thrown spool leaves behind.

import { PALETTE } from '../palette.js';
import { dashedCircle } from '../render/draw.js';

export function drawPlayerRing(ctx, x, y, radius, sneaking) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, radius * 0.4, x, y, radius);
  g.addColorStop(0, 'rgba(126,231,135,0.10)');
  g.addColorStop(1, 'rgba(126,231,135,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = sneaking ? 'rgba(126,231,135,0.95)' : 'rgba(126,231,135,0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawHearingCircle(ctx, x, y, radius, color = PALETTE.dimGold) {
  dashedCircle(ctx, x, y, radius, { color, dash: [5, 6], alpha: 0.5 });
}

export function drawNoiseRings(ctx, noises) {
  for (const n of noises) {
    const t = n.t / n.life;
    const radius = n.radius * (0.25 + t * 0.85);
    ctx.save();
    ctx.globalAlpha = (1 - t) * (n.kind === 'spool' ? 0.6 : 0.35);
    ctx.strokeStyle = n.kind === 'spool' ? PALETTE.pink ?? PALETTE.footfall : PALETTE.dimGold;
    ctx.setLineDash([3, 6]);
    ctx.beginPath();
    ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}
