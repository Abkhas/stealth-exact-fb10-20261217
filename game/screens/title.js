// The title: the mill's name in gold over a dark stage with one lantern, a
// line of what the game is, the three ways in (begin, rounds, how), and the
// footer's counts. Enter begins; ? opens the rounds list.

import { LAYOUT, STAGE } from '../config.js';
import { PALETTE, withAlpha } from '../palette.js';
import { FONTS, text } from '../hud/text.js';
import { drawLantern } from '../hud/icons.js';
import { drawGlowPool } from '../fx/glow.js';
import { drawTitleLamps } from './titleLamps.js';
import { COUNTS_LINE } from '../hud/footer.js';
import { ROUNDS, TOTAL_WARDENS } from '../levels/catalog.js';

export function drawTitle(ctx, app) {
  const W = STAGE.width;
  const H = STAGE.height;
  ctx.fillStyle = '#070503';
  ctx.fillRect(0, 0, W, H);

  drawTitleLamps(ctx, W, H);

  // The hush ring behind the name.
  ctx.save();
  const g = ctx.createRadialGradient(W / 2, 250, 10, W / 2, 250, 260);
  g.addColorStop(0, 'rgba(126,231,135,0.10)');
  g.addColorStop(0.5, 'rgba(255,190,90,0.04)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  drawGlowPool(ctx, W / 2, 250, 180, true);
  drawLantern(ctx, W / 2, 330, 7, PALETTE.amber);

  text(ctx, 'HUSHMILL', W / 2, 250, { font: FONTS.title, color: PALETTE.amber, align: 'center', spacing: 10 });
  text(ctx, 'A SILK MILL AFTER DARK · SEVEN ROUNDS · ONE WAY OUT', W / 2, 282, {
    font: FONTS.small,
    color: withAlpha(PALETTE.dimGold, 0.9),
    align: 'center',
    spacing: 3,
  });

  // The three ways in.
  const items = [
    ['ENTER', 'begin the night shift'],
    ['R', 'rounds'],
    ['H', 'how to move'],
  ];
  let y = 392;
  for (const [key, label] of items) {
    ctx.save();
    ctx.strokeStyle = withAlpha(PALETTE.dimGold, 0.6);
    ctx.strokeRect(W / 2 - 172, y - 11, 22, 16);
    text(ctx, key, W / 2 - 161, y, { font: FONTS.mono, color: PALETTE.amber, align: 'center' });
    text(ctx, label.toUpperCase(), W / 2 - 138, y, { font: FONTS.label, color: PALETTE.bright, spacing: 1.4 });
    ctx.restore();
    y += 27;
  }

  // How to move, as a quiet line.
  text(ctx, 'WASD MOVE · SHIFT TIPTOE · E TAKE · 1 2 3 TOOLS · CLICK THROW · P PAUSE', W / 2, 512, {
    font: FONTS.small,
    color: withAlpha(PALETTE.dimGold, 0.75),
    align: 'center',
    spacing: 1.4,
  });

  // The counts line, in the footer's own place.
  const f = LAYOUT.footer;
  text(ctx, COUNTS_LINE(ROUNDS.length, TOTAL_WARDENS, 6), W / 2, f.y + 14, {
    font: FONTS.small,
    color: withAlpha(PALETTE.dimGold, 0.8),
    align: 'center',
  });
  const index = app.staged ? 0 : app.campaign.index ?? 0;
  text(ctx, `ROUND ${index + 1} OF ${ROUNDS.length}`, 16, f.y + 14, {
    font: FONTS.small,
    color: PALETTE.dimGold,
    spacing: 1,
  });
  text(ctx, 'v1.0', W - 16, f.y + 14, { font: FONTS.small, color: PALETTE.dimGold, align: 'right' });
}
