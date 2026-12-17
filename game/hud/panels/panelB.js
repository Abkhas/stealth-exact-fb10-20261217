// B. METERS: the alarm word and its bar, and what carries through the mill
// (noise, the bell, the loom) as compact rows.

import { FONTS, text } from '../text.js';
import { PALETTE, withAlpha } from '../../palette.js';
import { meterBar } from '../panel.js';
import { alarmWord } from '../../systems/alarm.js';

export function drawPanelB(ctx, rect, world) {
  const x = rect.x + 8;
  const y = rect.y + 12;
  const alarm = world.alarm?.value ?? 0;
  text(ctx, 'B · METERS', x, y, { font: FONTS.labelBold, color: PALETTE.amber, spacing: 1 });
  text(ctx, alarmWord(alarm), x, y + 13, { font: FONTS.labelBold, color: alarm > 0.65 ? PALETTE.alarm : PALETTE.bright, spacing: 0.8 });
  text(ctx, `${Math.round(alarm * 100)}%`, rect.x + rect.w - 8, y + 13, { font: FONTS.mono, color: PALETTE.dimGold, align: 'right' });
  meterBar(ctx, x, y + 17, rect.w - 16, 6, alarm, { color: alarm > 0.65 ? PALETTE.alarm : PALETTE.amber, segments: 10 });

  const rows = world.meterRows ?? [
    ['NOISE', world.noiseLevel ?? 0],
    ['THE BELL', world.bells?.[0] ? 1 - world.bells[0].left / world.bells[0].seconds : 0],
    ['THE LOOM', world.loom?.phase ?? 0],
  ];
  let ry = y + 31;
  for (const [label, value] of rows) {
    text(ctx, label, x, ry + 3, { font: FONTS.small, color: withAlpha(PALETTE.dimGold, 0.95) });
    meterBar(ctx, x + 52, ry, rect.w - 68, 4, value, { color: PALETTE.dimGold });
    ry += 9;
  }
}
