// The router: one scene at a time, drawn to the stage. Play draws the world
// and the HUD; an overlay (pause, round end) draws over the last play frame;
// every other screen draws its own full-stage scene.

import { SCENE, isOverlay } from '../state/scenes.js';
import { drawScene } from '../render/scene.js';
import { drawFrame } from '../hud/frame.js';
import { drawTitle } from './title.js';
import { drawRoundsList } from './roundsList.js';
import { drawPause } from './pause.js';
import { drawRoundEnd } from './roundEnd.js';

export function renderApp(ctx, app, camera) {
  ctx.clearRect(0, 0, camera.w, camera.h);
  const scene = app.scene.scene;
  if (scene === SCENE.TITLE) {
    drawTitle(ctx, app);
    return;
  }
  if (scene === SCENE.ROUNDS) {
    drawRoundsList(ctx, app);
    return;
  }
  if (app.world) {
    drawScene(ctx, app.world, { time: app.world.time, demo: app.world.demo });
    drawFrame(ctx, app, app.world, {
      index: app.campaign.index,
      belt: app.belt,
      clock: app.world.clock,
      bellCountdown: app.world.bells?.[0]?.left,
      bellWord: app.world.bellWord,
      countsLine: app.world.countsLine,
      campaign: app.campaign,
    });
  }
  if (!isOverlay(app.scene)) return;
  if (scene === SCENE.PAUSE) drawPause(ctx, app);
  if (scene === SCENE.ROUND_END) drawRoundEnd(ctx, app);
  if (scene === SCENE.CAMPAIGN_END) drawRoundEnd(ctx, app, true);
}
