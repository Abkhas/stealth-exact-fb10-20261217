// D. LEGEND: the marks a player has to learn, each glyph beside its word:
// the cone, the hush ring, the footfall, the bell, the bale, the canal door.

import { FONTS, text } from '../text.js';
import { PALETTE, withAlpha } from '../../palette.js';
import { drawLantern, drawBale, drawBell, drawFoot } from '../icons.js';

export function drawPanelD(ctx, rect) {
  const x = rect.x + 8;
  const y = rect.y + 12;
  text(ctx, 'D · LEGEND', x, y, { font: FONTS.labelBold, color: PALETTE.amber, spacing: 1 });
  const rows = [
    ['cone', 'AMBER CONE', 'a warden looks here'],
    ['hush', 'GREEN RING', 'you, in the hush'],
    ['foot', 'PINK DASH', 'your footfall'],
    ['bell', 'BELL', 'brings them running'],
    ['bale', 'BALE', 'cover, and a blind'],
    ['door', 'CANAL DOOR', 'the one way out'],
  ];
  let ry = y + 13;
  for (const [kind, name, hint] of rows) {
    const cy = ry + 3;
    if (kind === 'cone') {
      ctx.fillStyle = 'rgba(255,190,90,0.35)';
      ctx.beginPath();
      ctx.moveTo(x + 4, cy);
      ctx.lineTo(x - 2, cy - 5);
      ctx.lineTo(x - 2, cy + 5);
      ctx.closePath();
      ctx.fill();
    } else if (kind === 'hush') {
      ctx.strokeStyle = PALETTE.hush;
      ctx.beginPath();
      ctx.arc(x + 2, cy, 3.4, 0, Math.PI * 2);
      ctx.stroke();
    } else if (kind === 'foot') {
      ctx.strokeStyle = PALETTE.footfall;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.arc(x + 2, cy, 3.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (kind === 'bell') {
      drawBell(ctx, x + 2, cy, 3.6, PALETTE.dimGold);
    } else if (kind === 'bale') {
      drawBale(ctx, x + 2, cy, 3.6, PALETTE.dimGold);
    } else if (kind === 'door') {
      ctx.strokeStyle = PALETTE.canal;
      ctx.strokeRect(x - 1, cy - 3, 6, 6);
    }
    text(ctx, name, x + 12, cy + 3, { font: FONTS.small, color: PALETTE.bright });
    text(ctx, hint, rect.x + rect.w - 8, cy + 3, { font: FONTS.small, color: withAlpha(PALETTE.dimGold, 0.8), align: 'right' });
    ry += 11;
  }
  drawLantern(ctx, rect.x + rect.w - 14, rect.y + 12, 4, PALETTE.amber);
  drawFoot(ctx, rect.x + rect.w - 24, rect.y + 12, 3.4, PALETTE.footfall);
}
