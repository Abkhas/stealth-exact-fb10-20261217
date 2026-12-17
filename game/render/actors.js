// People from above: the player (a small hooded figure in a green ring), the
// wardens (wider shoulders, a lantern at their front, a badge overhead), and
// the lamp-lighter (a thin figure with a long pole).

import { PALETTE, withAlpha } from '../palette.js';
import { drawLantern } from '../hud/icons.js';
import { drawPlayerRing } from '../fx/rings.js';

export function drawPlayer(ctx, p, { sneaking = true, hush = true } = {}) {
  drawPlayerRing(ctx, p.x, p.y, p.ringRadius ?? 13, sneaking && hush);
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.facing + Math.PI / 2);
  // Cloak.
  ctx.fillStyle = '#2b4a2d';
  ctx.beginPath();
  ctx.ellipse(0, 0, 6.2, 7.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = withAlpha(PALETTE.hush, 0.8);
  ctx.lineWidth = 1;
  ctx.stroke();
  // Hood.
  ctx.fillStyle = '#16301a';
  ctx.beginPath();
  ctx.arc(0, -2.4, 3.1, 0, Math.PI * 2);
  ctx.fill();
  // Face glint toward the facing.
  ctx.fillStyle = withAlpha(PALETTE.hush, 0.9);
  ctx.beginPath();
  ctx.arc(0, -4.6, 1.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawWarden(ctx, w, { seen = false } = {}) {
  ctx.save();
  ctx.translate(w.x, w.y);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 7, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.rotate(w.facing + Math.PI / 2);
  ctx.fillStyle = w.state === 'seen' ? '#5a2026' : '#3d2b23';
  ctx.beginPath();
  ctx.ellipse(0, 0, 6.6, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = seen ? PALETTE.alarm : withAlpha(PALETTE.dimGold, 0.7);
  ctx.lineWidth = 1;
  ctx.stroke();
  // Cap.
  ctx.fillStyle = '#1e1512';
  ctx.beginPath();
  ctx.arc(0, -2.5, 3.4, 0, Math.PI * 2);
  ctx.fill();
  // The lantern held out front.
  drawLantern(ctx, 0, -8.5, 3, seen ? PALETTE.alarm : PALETTE.amber);
  ctx.restore();
}

export function drawLampLighter(ctx, l) {
  ctx.save();
  ctx.translate(l.x, l.y);
  ctx.rotate(l.facing + Math.PI / 2);
  ctx.fillStyle = '#332620';
  ctx.beginPath();
  ctx.ellipse(0, 0, 4.4, 5.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = withAlpha(PALETTE.dimGold, 0.7);
  ctx.stroke();
  // The pole.
  ctx.strokeStyle = '#5a4630';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, 2);
  ctx.lineTo(0, -16);
  ctx.stroke();
  ctx.fillStyle = PALETTE.amber;
  ctx.beginPath();
  ctx.arc(0, -16, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
