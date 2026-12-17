// The HUD's frame: rounded panels with a gold hairline, meter bars with segment
// ticks, and the small brass corner studs that make the rail read as one frame.

import { PALETTE, withAlpha } from '../palette.js';

export function roundRect(ctx, x, y, w, h, r = 4) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h, { fill = 'rgba(22,16,8,0.82)', stroke = withAlpha(PALETTE.dimGold, 0.55), r = 4, studs = true } = {}) {
  ctx.save();
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1;
  ctx.stroke();
  if (studs) {
    ctx.fillStyle = withAlpha(PALETTE.dimGold, 0.8);
    for (const [sx, sy] of [[x + 3, y + 3], [x + w - 3, y + 3], [x + 3, y + h - 3], [x + w - 3, y + h - 3]]) {
      ctx.fillRect(sx - 0.5, sy - 0.5, 1.5, 1.5);
    }
  }
  ctx.restore();
}

export function meterBar(ctx, x, y, w, h, value, { color = PALETTE.amber, track = 'rgba(255,255,255,0.06)', segments = 0 } = {}) {
  ctx.save();
  ctx.fillStyle = track;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = color;
  ctx.fillRect(x, y, Math.max(0, Math.min(1, value)) * w, h);
  if (segments > 1) {
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    for (let i = 1; i < segments; i += 1) ctx.fillRect(x + (w / segments) * i, y, 1, h);
  }
  ctx.strokeStyle = withAlpha(PALETTE.dimGold, 0.35);
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  ctx.restore();
}

export function segmentBar(ctx, x, y, w, h, filled, total, { on = PALETTE.amber, off = 'rgba(255,255,255,0.07)', gap = 2 } = {}) {
  const seg = (w - gap * (total - 1)) / total;
  for (let i = 0; i < total; i += 1) {
    ctx.fillStyle = i < filled ? on : off;
    ctx.fillRect(x + i * (seg + gap), y, seg, h);
  }
}
