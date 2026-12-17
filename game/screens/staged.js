// The four staged frames, exactly as the brief lists them: Reeling Loft,
// Counting House, Warping Shed and the Title. Each builds its world, places
// its wardens and player, fixes its numbers and sets the HUD's words. This is
// the only place the reference states live, so a screenshot is reproducible.

import { createWorld } from '../world/world.js';
import { ROUNDS } from '../levels/catalog.js';
import { SCENE } from '../state/scenes.js';
import { createCampaign } from '../state/campaign.js';
import { createToolbelt } from '../items/tools.js';
import { stageReeling } from './stageReeling.js';
import { stageCounting } from './stageCounting.js';
import { stageWarping } from './stageWarping.js';

export function stageApp(app, name) {
  if (name === 'title') {
    app.world = null;
    app.campaign = createCampaign(2);
    app.scene.scene = SCENE.TITLE;
    return app;
  }
  const index = { reeling: 3, counting: 2, warping: 5 }[name];
  app.campaign = createCampaign(index);
  const world = createWorld(ROUNDS[index]);
  app.world = world;
  app.belt = createToolbelt();
  world.toolbelt = app.belt;
  world.demo = true;
  app.scene.scene = SCENE.PLAY;
  ({ reeling: stageReeling, counting: stageCounting, warping: stageWarping })[name](world);
  return app;
}
