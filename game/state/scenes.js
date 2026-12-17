// The mill's screens as a small state machine: title, the rounds list, play,
// pause, the round's end, and the campaign's end. One scene runs at a time.

export const SCENE = {
  TITLE: 'title',
  ROUNDS: 'rounds',
  PLAY: 'play',
  PAUSE: 'pause',
  ROUND_END: 'roundEnd',
  CAMPAIGN_END: 'campaignEnd',
};

export function createSceneState(scene = SCENE.TITLE) {
  return { scene, since: 0, result: null };
}

export function setScene(ui, scene, result = null) {
  ui.scene = scene;
  ui.since = 0;
  ui.result = result;
}

export function isPlaying(ui) {
  return ui.scene === SCENE.PLAY;
}

export function isOverlay(ui) {
  return ui.scene === SCENE.PAUSE || ui.scene === SCENE.ROUND_END || ui.scene === SCENE.CAMPAIGN_END;
}
