// C. WARDENS: each one on a row with their state dot and word, the one
// nearest the player highlighted, and the round's count at the top.

import { FONTS, text } from '../text.js';
import { PALETTE, withAlpha } from '../../palette.js';
import { rosterRows } from '../../systems/suspicion.js';
import { averageSuspicion } from '../../systems/suspicion.js';
import { meterBar } from '../panel.js';

const DOT = {
  on: PALETTE.hush,
  edge: PALETTE.amber,
  hmm: PALETTE.footfall,
  seen: PALETTE.alarm,
  off: 'rgba(255,255,255,0.2)',
};

export function drawPanelC(ctx, rect, world) {
  const x = rect.x + 8;
  const y = rect.y + 12;
  text(ctx, 'C · WARDENS', x, y, { font: FONTS.labelBold, color: PALETTE.amber, spacing: 1 });
  text(ctx, `${world.wardens.length} ON DUTY`, rect.x + rect.w - 8, y, { font: FONTS.small, color: PALETTE.dimGold, align: 'right', spacing: 0.6 });
  const rows = rosterRows(world);
  let ry = y + 12;
  const lineH = world.rosterLineHeight ?? 13;
  const maxRows = Math.floor((rect.h - 30) / lineH);
  for (const row of rows.slice(0, maxRows)) {
    ctx.fillStyle = DOT[row.state] ?? DOT.off;
    ctx.beginPath();
    ctx.arc(x + 3, ry + 3, 2.6, 0, Math.PI * 2);
    ctx.fill();
    text(ctx, row.name, x + 11, ry + 5.5, { font: FONTS.small, color: row.near ? PALETTE.bright : withAlpha(PALETTE.dimGold, 0.95) });
    text(ctx, row.state, rect.x + rect.w - 8, ry + 5.5, { font: FONTS.small, color: row.state === 'SEEN' ? PALETTE.alarm : PALETTE.dimGold, align: 'right' });
    ry += lineH;
  }
  if (rows.length > maxRows) {
    text(ctx, `+${rows.length - maxRows} MORE`, x, ry + 4, { font: FONTS.small, color: withAlpha(PALETTE.dimGold, 0.7) });
  }
  const avg = averageSuspicion(world);
  meterBar(ctx, x, rect.y + rect.h - 10, rect.w - 16, 4, avg, { color: PALETTE.footfall });
}
