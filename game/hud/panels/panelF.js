// F. ROUNDS: the campaign's seven rounds as a ladder, the current one marked
// with a caret, cleared ones checked, and each one's par on the right.

import { FONTS, text } from '../text.js';
import { PALETTE, withAlpha } from '../../palette.js';
import { ROUNDS } from '../../levels/catalog.js';
import { roundStatus } from '../../state/campaign.js';
import { formatPar } from '../../engine/time.js';

export function drawPanelF(ctx, rect, campaign, opts = {}) {
  const x = rect.x + 8;
  const y = rect.y + 12;
  text(ctx, 'F · ROUNDS', x, y, { font: FONTS.labelBold, color: PALETTE.amber, spacing: 1 });
  let ry = y + 10;
  const current = campaign?.index ?? 0;
  for (let i = 0; i < ROUNDS.length; i += 1) {
    const round = ROUNDS[i];
    const status = campaign ? roundStatus(campaign, i) : i === current ? 'current' : 'later';
    const on = status === 'current';
    if (on) {
      ctx.fillStyle = 'rgba(255,190,90,0.12)';
      ctx.fillRect(rect.x + 3, ry - 1, rect.w - 6, 10);
    }
    text(ctx, `${i + 1}`, x, ry + 7, { font: FONTS.mono, color: on ? PALETTE.amber : withAlpha(PALETTE.dimGold, 0.8) });
    text(ctx, round.name.toUpperCase(), x + 12, ry + 7, {
      font: FONTS.small,
      color: on ? PALETTE.bright : withAlpha(PALETTE.dimGold, status === 'cleared' ? 0.7 : 0.9),
    });
    const mark = status === 'cleared' ? '✓' : formatPar(round.par);
    text(ctx, mark, rect.x + rect.w - 8, ry + 7, { font: FONTS.small, color: status === 'cleared' ? PALETTE.hush : PALETTE.dimGold, align: 'right' });
    ry += 9;
  }
}
