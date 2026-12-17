// The header band: the round's big number and name, its kind, par and bell
// count, the mill's name at the centre, and the clock, alarm word and bell
// countdown on the right.

import { LAYOUT } from '../config.js';
import { PALETTE, withAlpha } from '../palette.js';
import { FONTS, text } from './text.js';
import { drawBell } from './icons.js';
import { formatClock, formatPar, formatCountdown } from '../engine/time.js';
import { alarmWord } from '../systems/alarm.js';

export function drawHeader(ctx, world, index, opts = {}) {
  const r = LAYOUT.header.band;
  const round = world.round;
  const clock = formatClock(opts.clock ?? world.clock ?? world.elapsed);
  const alarmOn = (world.alarm?.value ?? 0) > 0.5;
  const bellWord = opts.bellWord ?? (alarmOn ? 'THE BELL IS AWAKE' : 'THE BELL IS QUIET');
  const bellCount = formatCountdown(opts.bellCountdown ?? world.bells?.[0]?.left ?? 0);

  // Left: the round number and name.
  text(ctx, String(index + 1).padStart(2, '0'), r.x + 6, r.y + 22, { font: FONTS.numberBig, color: PALETTE.amber });
  text(ctx, round.name.toUpperCase(), r.x + 46, r.y + 16, { font: FONTS.name, color: PALETTE.bright, spacing: 1.2 });
  text(ctx, `${round.kind === 'heist' ? 'HEIST' : 'STEALTH'} · PAR ${formatPar(round.par)}`, r.x + 46, r.y + 27, {
    font: FONTS.small,
    color: PALETTE.dimGold,
    spacing: 0.8,
  });

  // Centre: the mill's name, in its own bay between the alarm and the clock.
  const bc = LAYOUT.header.brand.cx;
  text(ctx, 'HUSHMILL', bc, r.y + 15, { font: FONTS.name, color: PALETTE.bright, align: 'center', spacing: 4 });
  text(ctx, 'SILK MILL · NIGHT SHIFT', bc, r.y + 26, {
    font: FONTS.small,
    color: withAlpha(PALETTE.dimGold, 0.8),
    align: 'center',
    spacing: 2,
  });

  // Right: the clock, the alarm word, the bell countdown (inside the timer bay,
  // left of the rail).
  const right = LAYOUT.header.timer.x + LAYOUT.header.timer.w - 6;
  text(ctx, clock, right, r.y + 18, { font: FONTS.number, color: PALETTE.bright, align: 'right' });
  text(ctx, bellWord, right, r.y + 29, {
    font: FONTS.small,
    color: alarmOn ? PALETTE.alarm : PALETTE.dimGold,
    align: 'right',
    spacing: 0.8,
  });
  drawBell(ctx, right - 96, r.y + 18, 4, alarmOn ? PALETTE.alarm : PALETTE.dimGold);
  text(ctx, bellCount, right - 108, r.y + 21, { font: FONTS.mono, color: PALETTE.dimGold, align: 'right' });
}
