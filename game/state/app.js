// The app: the campaign, the current world (if a round is being played), the
// campaign-level toolbelt and money, and which screen is up. One object the
// update and the screens share.

import { createCampaign } from './campaign.js';
import { createSceneState, SCENE } from './scenes.js';
import { ROUNDS } from '../levels/catalog.js';
import { loadCampaign } from './save.js';
import { createToolbelt } from '../items/tools.js';
import { createWorld } from '../world/world.js';

export function createApp() {
  const saved = loadCampaign();
  const campaign = createCampaign(saved?.index ?? 0);
  if (saved) for (const i of saved.cleared) campaign.cleared.add(i);
  return {
    campaign,
    world: null,
    scene: createSceneState(SCENE.TITLE),
    belt: createToolbelt(),
    money: 0,
    staged: null,
    lastResult: null,
    rounds: ROUNDS,
    toast: null,
    toastT: 0,
  };
}

/** Start (or restart) the current round into a fresh world. */
export function startRound(app) {
  const round = app.rounds[app.campaign.index];
  app.world = createWorld(round);
  app.belt = createToolbelt();
  app.world.toolbelt = app.belt;
  app.scene.scene = SCENE.PLAY;
  app.scene.since = 0;
  app.scene.result = null;
  return app.world;
}
