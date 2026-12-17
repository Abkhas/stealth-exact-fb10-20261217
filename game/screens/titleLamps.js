// The title's backdrop: a row of hanging lanterns over the dark mill floor,
// each with its warm pool and a slow drift of dust, and the wall's brick
// shadow behind. Deterministic from the lamp index, never from time.

import { STAGE } from '../config.js';
import { PALETTE, withAlpha } from '../palette.js';
import { drawGlowPool, drawLanternFlame } from '../fx/glow.js';

export function drawTitleLamps(ctx, W = STAGE.width, H = STAGE.height) {
  ctx.save();
  // The floor.
  const floor = ctx.createLinearGradient(0, H * 0.55, 0, H);
  floor.addColorStop(0, '#0a0704');
  floor.addColorStop(1, '#050302');
  ctx.fillStyle = floor;
  ctx.fillRect(0, H * 0.55, W, H * 0.45);

  // Hanging cords and lanterns.
  const lamps = [90, 230, 794, 934];
  for (let i = 0; i < lamps.length; i += 1) {
    const x = lamps[i];
    const y = 90 + (i % 2) * 18;
    ctx.strokeStyle = withAlpha(PALETTE.dimGold, 0.35);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.strokeStyle = withAlpha(PALETTE.dimGold, 0.7);
    ctx.strokeRect(x - 5, y - 2, 10, 12);
    drawLanternFlame(ctx, x, y + 4, true);
    drawGlowPool(ctx, x, y + 4, 70, true);
  }

  // The wall's mortar lines.
  ctx.strokeStyle = 'rgba(255,214,150,0.03)';
  for (let y = 24; y < H * 0.55; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.restore();
}
