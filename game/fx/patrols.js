// Patrol hints: each warden's route as a fine dotted loop with numbered
// waypoints, so the maze reads as a plan of movement, not only of walls.

import { PALETTE, withAlpha } from '../palette.js';

export function drawPatrols(ctx, wardens) {
  ctx.save();
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 4]);
  for (const w of wardens) {
    const route = w.route;
    if (!route || route.length < 2) continue;
    const seen = w.state === 'seen';
    ctx.strokeStyle = seen ? withAlpha(PALETTE.alarm, 0.55) : withAlpha(PALETTE.dimGold, 0.45);
    ctx.beginPath();
    route.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    if (w.loop) ctx.closePath();
    ctx.stroke();
  }
  ctx.setLineDash([]);
  for (const w of wardens) {
    const route = w.route;
    if (!route) continue;
    const seen = w.state === 'seen';
    route.forEach((p, i) => {
      ctx.fillStyle = seen ? withAlpha(PALETTE.alarm, 0.8) : withAlpha(PALETTE.dimGold, 0.7);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = withAlpha(PALETTE.cream, 0.55);
      ctx.font = '600 7px "Consolas", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(String(i + 1), p.x + 4, p.y - 3);
    });
  }
  ctx.restore();
}
