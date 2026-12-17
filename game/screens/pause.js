// Pause: the mill holds still. A dimmed stage, the word, and the ways out
// (resume, restart the round, back to the title). Numbers of the round so far
// stay readable underneath.

import { LAYOUT } from '../config.js';
import { PALETTE, withAlpha } from '../palette.js';
import { FONTS, text } from '../hud/text.js';
import { panel } from '../hud/panel.js';
import { formatClock } from '../engine/time.js';

export function drawPause(ctx, app) {
  const W = LAYOUT.width;
  const H = LAYOUT.height;
  ctx.fillStyle = 'rgba(4,2,1,0.72)';
  ctx.fillRect(0, 0, W, H);
  const w = 320;
  const h = 190;
  const x = (W - w) / 2;
  const y = (H - h) / 2;
  panel(ctx, x, y, w, h);
  text(ctx, 'PAUSED', W / 2, y + 36, { font: FONTS.name, color: PALETTE.amber, align: 'center', spacing: 6 });
  text(ctx, 'THE MILL HOLDS ITS BREATH', W / 2, y + 54, { font: FONTS.small, color: withAlpha(PALETTE.dimGold, 0.9), align: 'center', spacing: 2 });
  const rows = [
    ['CLOCK', formatClock(app.world?.elapsed ?? 0)],
    ['ALARM', `${Math.round((app.world?.alarm?.value ?? 0) * 100)}%`],
    ['SILK', `${app.world?.silkTaken ?? 0}/${app.world?.silkTotal ?? 0}`],
  ];
  let ry = y + 78;
  for (const [k, v] of rows) {
    text(ctx, k, x + 34, ry, { font: FONTS.small, color: PALETTE.dimGold });
    text(ctx, v, x + w - 34, ry, { font: FONTS.mono, color: PALETTE.bright, align: 'right' });
    ry += 14;
  }
  text(ctx, 'P RESUME · R RESTART ROUND · T TITLE', W / 2, y + h - 24, {
    font: FONTS.small,
    color: withAlpha(PALETTE.dimGold, 0.85),
    align: 'center',
    spacing: 1.4,
  });
}
