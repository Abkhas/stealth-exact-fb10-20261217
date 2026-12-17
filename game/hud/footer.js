// The footer: tool counts on the left, the counts line in the middle, the
// bell and the round's system marks on the right. The line is the mill's
// whole boast: 7 rounds, 29 wardens, 6 mill systems, one way out.

import { LAYOUT, TOOL_ORDER } from '../config.js';
import { PALETTE, withAlpha } from '../palette.js';
import { FONTS, text } from './text.js';
import { drawSpool, drawKey, drawBell, drawFoot } from './icons.js';
import { toolName } from '../items/tools.js';
import { TOTAL_WARDENS, ROUNDS } from '../levels/catalog.js';

export const COUNTS_LINE = (rounds, wardens, systems) => `${rounds} rounds · ${wardens} wardens · ${systems} mill systems · one way out, by the canal door`;

export function drawFooter(ctx, world, belt, opts = {}) {
  const f = LAYOUT.footer;
  const y = f.y + 12;
  // Tools.
  let x = f.x + 8;
  if (belt) {
    TOOL_ORDER.forEach((key, i) => {
      const active = belt.active === key;
      ctx.strokeStyle = active ? PALETTE.amber : withAlpha(PALETTE.dimGold, 0.4);
      ctx.strokeRect(x - 2, f.y + 3, 58, 15);
      if (key === 'spool') drawSpool(ctx, x + 5, y - 1, 4, active ? PALETTE.amber : PALETTE.dimGold);
      else drawKey(ctx, x + 5, y - 1, 4, active ? PALETTE.amber : PALETTE.dimGold);
      text(ctx, `${i + 1} ${toolName(key)}`, x + 12, y, { font: FONTS.small, color: active ? PALETTE.bright : PALETTE.dimGold });
      text(ctx, String(belt.counts[key] ?? 0), x + 52, y, { font: FONTS.mono, color: active ? PALETTE.amber : PALETTE.dimGold, align: 'right' });
      x += 62;
    });
  }
  // Counts line.
  const line = opts.countsLine ?? COUNTS_LINE(ROUNDS.length, TOTAL_WARDENS, 6);
  text(ctx, line, LAYOUT.width / 2, y, { font: FONTS.small, color: withAlpha(PALETTE.dimGold, 0.9), align: 'center' });

  // Right: the bell and the round's system marks.
  const right = f.x + f.w - 8;
  drawBell(ctx, right - 4, y - 1, 4, PALETTE.dimGold);
  text(ctx, 'B', right - 10, y, { font: FONTS.mono, color: PALETTE.dimGold, align: 'right' });
  drawFoot(ctx, right - 28, y - 1, 4, PALETTE.footfall);
  text(ctx, 'F', right - 34, y, { font: FONTS.mono, color: PALETTE.dimGold, align: 'right' });
  const marks = (world?.round?.systems ?? ['bells']).map((s) => s[0].toUpperCase()).join(' ');
  text(ctx, marks, right - 48, y, { font: FONTS.small, color: withAlpha(PALETTE.dimGold, 0.8), align: 'right' });
}
