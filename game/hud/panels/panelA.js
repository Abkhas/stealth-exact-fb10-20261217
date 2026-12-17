// A. STATE: what the player is right now, lamp-light and footfall, as one
// word, one sentence, and two small meters.

import { FONTS, text } from '../text.js';
import { PALETTE, withAlpha } from '../../palette.js';
import { meterBar } from '../panel.js';
import { footfallWord } from '../../systems/footfall.js';

export function drawPanelA(ctx, rect, world) {
  const x = rect.x + 8;
  const y = rect.y + 12;
  text(ctx, 'A · STATE', x, y, { font: FONTS.labelBold, color: PALETTE.amber, spacing: 1 });
  text(ctx, world.stateWord ?? world.lamplightWord ?? 'IN THE HUSH', x, y + 13, { font: FONTS.name, color: PALETTE.bright, spacing: 0.6 });
  const line = world.stateLine ?? (world.inHush ? 'Soft lamps, cool shadows. Wardens squint.' : 'In full lamp-light. Keep still or move off.');
  text(ctx, line, x, y + 24, { font: FONTS.small, color: withAlpha(PALETTE.dimGold, 0.95) });

  const meterY = y + 30;
  text(ctx, 'LIGHT', x, meterY + 4, { font: FONTS.small, color: PALETTE.dimGold });
  meterBar(ctx, x + 38, meterY, rect.w - 54, 4, world.lamplightValue ?? (world.inHush ? 0.28 : 0.78), {
    color: world.inHush ? PALETTE.hush : PALETTE.amber,
  });
  text(ctx, footfallWord(world.footfall).toUpperCase(), x, meterY + 12, { font: FONTS.small, color: PALETTE.dimGold });
  meterBar(ctx, x + 38, meterY + 8, rect.w - 54, 4, world.footfall, { color: PALETTE.footfall, segments: 5 });
}
