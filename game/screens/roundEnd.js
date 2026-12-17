// The end of a round (or of the mill): the word, the numbers, how many tries,
// and the way on (next round, retry, title). A quiet stamp, no confetti.

import { LAYOUT } from '../config.js';
import { PALETTE, withAlpha } from '../palette.js';
import { FONTS, text } from '../hud/text.js';
import { panel } from '../hud/panel.js';
import { formatClock, formatMoney } from '../engine/time.js';
import { ROUNDS } from '../levels/catalog.js';

export function drawRoundEnd(ctx, app, campaignEnd = false) {
  const W = LAYOUT.width;
  const H = LAYOUT.height;
  const result = app.scene.result ?? {};
  ctx.fillStyle = 'rgba(4,2,1,0.74)';
  ctx.fillRect(0, 0, W, H);
  const w = 380;
  const h = 210;
  const x = (W - w) / 2;
  const y = (H - h) / 2;
  panel(ctx, x, y, w, h);

  const caught = result.caught;
  text(ctx, campaignEnd ? 'THE MILL IS QUIET' : caught ? 'CAUGHT' : 'ROUND CLEAR', W / 2, y + 38, {
    font: FONTS.name,
    color: caught ? PALETTE.alarm : PALETTE.amber,
    align: 'center',
    spacing: 6,
  });
  const round = ROUNDS[app.campaign.index];
  text(ctx, campaignEnd ? 'ALL SEVEN ROUNDS, ONE WAY OUT' : round.name.toUpperCase(), W / 2, y + 56, {
    font: FONTS.small,
    color: withAlpha(PALETTE.dimGold, 0.9),
    align: 'center',
    spacing: 1.8,
  });

  const rows = [
    ['CLOCK', formatClock(result.elapsed ?? app.world?.elapsed ?? 0)],
    ['PAR', formatClock(round.par)],
    ['SILK', `${result.silk ?? app.world?.silkTaken ?? 0}/${app.world?.silkTotal ?? 3}`],
    ['POCKET', formatMoney(result.money ?? app.world?.money ?? 0)],
    ['ALARM', `${Math.round((result.alarm ?? app.world?.alarm?.value ?? 0) * 100)}%`],
  ];
  let ry = y + 82;
  for (const [k, v] of rows) {
    text(ctx, k, x + 40, ry, { font: FONTS.small, color: PALETTE.dimGold });
    text(ctx, v, x + w - 40, ry, { font: FONTS.mono, color: PALETTE.bright, align: 'right' });
    ry += 15;
  }
  text(ctx, caught ? 'ENTER RETRY · T TITLE' : campaignEnd ? 'ENTER TITLE' : 'ENTER NEXT ROUND · T TITLE', W / 2, y + h - 24, {
    font: FONTS.small,
    color: withAlpha(PALETTE.dimGold, 0.85),
    align: 'center',
    spacing: 1.4,
  });
}
