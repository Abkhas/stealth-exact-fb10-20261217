// The screenshot query: ?shot=reeling|counting|warping|title puts the app in
// exactly the state the brief describes, with fixed numbers, fixed wardens and
// a fixed player spot, so a screenshot is always reproducible. The staging
// itself lives beside the screens it shows (screens/staged.js).

import { stageApp } from '../screens/staged.js';

export const SHOTS = {
  reeling: { round: 3, name: 'reeling' },
  counting: { round: 2, name: 'counting' },
  warping: { round: 5, name: 'warping' },
  title: { round: null, name: 'title' },
};

/** Parse ?shot=...&seed=... into {shot, seed}. */
export function parseQuery(search) {
  const params = new URLSearchParams(search);
  return { shot: params.get('shot'), seed: Number(params.get('seed') ?? 1) };
}

/** Apply a staged state; unknown shots fall back to the title. */
export function applyStaged(app, query) {
  const entry = SHOTS[query.shot];
  if (!entry) {
    app.scene.scene = 'title';
    return app;
  }
  app.staged = { ...entry, seed: query.seed };
  return stageApp(app, entry.name);
}

export function isStaged(app) {
  return app.staged !== null;
}
