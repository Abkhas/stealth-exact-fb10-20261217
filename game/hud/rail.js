// The right rail: six panels stacked, A to F, each one module. The rail draws
// them in order so a screenshot's states always line up with the brief.

import { LAYOUT } from '../config.js';
import { PALETTE, withAlpha } from '../palette.js';
import { panel } from './panel.js';
import { drawPanelA } from './panels/panelA.js';
import { drawPanelB } from './panels/panelB.js';
import { drawPanelC } from './panels/panelC.js';
import { drawPanelD } from './panels/panelD.js';
import { drawPanelE } from './panels/panelE.js';
import { drawPanelF } from './panels/panelF.js';

const DRAWERS = [drawPanelA, drawPanelB, drawPanelC, drawPanelD, drawPanelE, drawPanelF];

export function drawRail(ctx, world, opts = {}) {
  const rail = LAYOUT.rail;
  const rects = [rail.state, rail.meters, rail.wardens, rail.legend, rail.onSite, rail.rounds];
  for (let i = 0; i < DRAWERS.length; i += 1) {
    const rect = rects[i];
    panel(ctx, rect.x, rect.y, rect.w, rect.h, {
      fill: i === 2 ? 'rgba(28,19,9,0.88)' : 'rgba(22,16,8,0.82)',
      stroke: withAlpha(PALETTE.dimGold, i === 2 ? 0.75 : 0.5),
    });
    // Panel F is the campaign's ladder, not the world's: give it the campaign.
    const arg = i === 5 ? (opts.campaign ?? { index: (world.round?.id ?? 1) - 1, cleared: new Set() }) : world;
    DRAWERS[i](ctx, rect, arg, opts);
  }
}
