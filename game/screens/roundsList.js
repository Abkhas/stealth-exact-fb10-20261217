// The rounds list: the seven rounds as cards, each with its name, kind, par
// and the mill systems it uses, cleared ones marked, the current one lit.
// Up/down choose, Enter plays, Esc returns.

import { LAYOUT } from '../config.js';
import { PALETTE, withAlpha } from '../palette.js';
import { FONTS, text } from '../hud/text.js';
import { roundStatus } from '../state/campaign.js';
import { formatPar } from '../engine/time.js';
import { panel } from '../hud/panel.js';

export function drawRoundsList(ctx, app) {
  const W = LAYOUT.width;
  const H = LAYOUT.height;
  ctx.fillStyle = '#070503';
  ctx.fillRect(0, 0, W, H);
  text(ctx, 'THE ROUNDS', 60, 70, { font: FONTS.name, color: PALETTE.amber, spacing: 4 });
  text(ctx, 'SEVEN ROUNDS THROUGH THE MILL · CHOOSE ONE, THEN ENTER', 60, 88, {
    font: FONTS.small,
    color: withAlpha(PALETTE.dimGold, 0.85),
    spacing: 1.6,
  });

  const selected = app.listCursor ?? app.campaign.index;
  const cardW = 214;
  const cardH = 96;
  app.rounds.forEach((round, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 60 + col * (cardW + 14);
    const y = 116 + row * (cardH + 14);
    const status = roundStatus(app.campaign, i);
    const on = i === selected;
    panel(ctx, x, y, cardW, cardH, {
      fill: on ? 'rgba(40,28,12,0.92)' : 'rgba(20,14,7,0.85)',
      stroke: on ? PALETTE.amber : withAlpha(PALETTE.dimGold, status === 'cleared' ? 0.35 : 0.5),
    });
    text(ctx, String(i + 1).padStart(2, '0'), x + 12, y + 24, { font: FONTS.numberBig, color: on ? PALETTE.amber : withAlpha(PALETTE.dimGold, 0.8) });
    text(ctx, round.name.toUpperCase(), x + 50, y + 20, { font: FONTS.name, color: PALETTE.bright, spacing: 0.8 });
    text(ctx, `${round.kind === 'heist' ? 'HEIST' : 'STEALTH'} · PAR ${formatPar(round.par)}`, x + 50, y + 33, {
      font: FONTS.small,
      color: PALETTE.dimGold,
    });
    text(ctx, (round.systems ?? []).join(' · ').toUpperCase(), x + 12, y + 52, { font: FONTS.small, color: withAlpha(PALETTE.dimGold, 0.8) });
    text(ctx, `${round.wardens.length} WARDENS`, x + 12, y + 66, { font: FONTS.small, color: withAlpha(PALETTE.dimGold, 0.8) });
    const mark = status === 'cleared' ? 'CLEARED' : status === 'current' ? 'TONIGHT' : 'LATER';
    text(ctx, mark, x + cardW - 12, y + 66, {
      font: FONTS.small,
      color: status === 'cleared' ? PALETTE.hush : status === 'current' ? PALETTE.amber : PALETTE.dimGold,
      align: 'right',
    });
    if (on) {
      ctx.fillStyle = PALETTE.amber;
      ctx.beginPath();
      ctx.moveTo(x + 6, y + 78);
      ctx.lineTo(x + 12, y + 84);
      ctx.lineTo(x + 6, y + 90);
      ctx.closePath();
      ctx.fill();
    }
  });

  text(ctx, 'UP DOWN CHOOSE · ENTER PLAY · ESC BACK', W / 2, H - 40, {
    font: FONTS.small,
    color: withAlpha(PALETTE.dimGold, 0.8),
    align: 'center',
    spacing: 1.6,
  });
}
