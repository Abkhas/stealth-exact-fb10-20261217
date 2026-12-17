// E. ON SITE: the mill's working systems in this round, each with its state
// word: the bells, the lamp-lighter, the cart, the sluice, the brass eye and
// the loom.

import { FONTS, text } from '../text.js';
import { PALETTE, withAlpha } from '../../palette.js';
import { bellLine } from '../../systems/bells.js';
import { cartLine } from '../../systems/cart.js';
import { sluiceLine } from '../../systems/sluice.js';
import { hasBrassEye } from '../../systems/brassEye.js';
import { loomLine } from '../../systems/loomBeat.js';
import { lampLighterName } from '../../actors/lampLighter.js';

export function drawPanelE(ctx, rect, world) {
  const x = rect.x + 8;
  const y = rect.y + 12;
  text(ctx, 'E · ON SITE', x, y, { font: FONTS.labelBold, color: PALETTE.amber, spacing: 1 });
  const rows = [];
  if (world.bells) rows.push(['BELLS', bellLine(world)]);
  if (world.round.lampLighter || world.wardens.some((w) => w.role === 'lampLighter')) rows.push(['LAMP-LIGHTER', lampLighterName(world)]);
  if (world.cart) rows.push(['CART', cartLine(world)]);
  if (world.sluice) rows.push(['SLUICE', sluiceLine(world)]);
  if (world.brassEye) rows.push(['BRASS EYE', hasBrassEye(world) ? 'OPEN' : 'CLOSED']);
  rows.push(['LOOM', loomLine(world)]);
  let ry = y + 12;
  for (const [name, value] of rows) {
    text(ctx, name, x, ry + 4, { font: FONTS.small, color: withAlpha(PALETTE.dimGold, 0.95) });
    text(ctx, String(value).toUpperCase(), rect.x + rect.w - 8, ry + 4, { font: FONTS.small, color: PALETTE.bright, align: 'right' });
    ry += 11;
  }
}
