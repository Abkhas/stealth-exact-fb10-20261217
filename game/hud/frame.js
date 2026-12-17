// The whole HUD around the playfield: header on top, rail on the right,
// footer below, all inside the stage's gold hairline. The playfield itself
// is left empty for the scene.

import { LAYOUT } from '../config.js';
import { PALETTE, withAlpha } from '../palette.js';
import { drawHeader } from './header.js';
import { drawRail } from './rail.js';
import { drawFooter } from './footer.js';

export function drawFrame(ctx, app, world, opts = {}) {
  // The outer frame.
  ctx.save();
  ctx.strokeStyle = withAlpha(PALETTE.dimGold, 0.45);
  ctx.lineWidth = 1;
  ctx.strokeRect(0.5, 0.5, LAYOUT.width - 1, LAYOUT.height - 1);
  // The bands' rules.
  ctx.strokeStyle = withAlpha(PALETTE.dimGold, 0.25);
  const h = LAYOUT.header;
  ctx.beginPath();
  ctx.moveTo(0, h.y + h.h);
  ctx.lineTo(LAYOUT.width, h.y + h.h);
  const f = LAYOUT.footer;
  ctx.moveTo(0, f.y);
  ctx.lineTo(LAYOUT.width, f.y);
  const r = LAYOUT.rail;
  ctx.moveTo(r.x - 8, h.y + h.h);
  ctx.lineTo(r.x - 8, f.y);
  ctx.stroke();
  ctx.restore();

  if (world) {
    drawHeader(ctx, world, opts.index ?? 0, opts);
    drawRail(ctx, world, opts);
  }
  drawFooter(ctx, world, opts.belt ?? world?.toolbelt, opts);
}
