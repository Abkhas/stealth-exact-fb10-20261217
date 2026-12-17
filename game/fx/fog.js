// The floor's haze: a very faint warm fog that sits low over the maze so the
// dark rooms never read as flat black, and the vignette that closes the field.

import { PALETTE, withAlpha } from '../palette.js';
import { vignette } from '../render/draw.js';

export function drawHaze(ctx, w, h, time = 0) {
  ctx.save();
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, withAlpha(PALETTE.amber, 0.025));
  g.addColorStop(0.5, withAlpha(PALETTE.amber, 0.012));
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 0.02;
  ctx.fillStyle = PALETTE.amber;
  for (let i = 0; i < 3; i += 1) {
    const y = ((time * 6 + i * h / 3) % h);
    ctx.fillRect(0, y, w, 30);
  }
  ctx.restore();
}

export function drawPlayfieldVignette(ctx, w, h) {
  vignette(ctx, w, h, 0.42);
}
