// The mill's front door: make the stage, the app state, the screens and the
// loop, then run. A screenshot query (?shot=...) opens a staged frame instead
// of the title, so the reference states can be rendered on demand.

import { createStage } from './engine/stage.js';
import { createLoop } from './engine/loop.js';
import { createInput } from './engine/input.js';
import { createCamera } from './engine/camera.js';
import { createApp } from './state/app.js';
import { parseQuery, applyStaged } from './state/staged.js';
import { renderApp } from './screens/router.js';
import { updateApp } from './update.js';
import { unlockAudio } from './audio/sound.js';

const canvas = document.getElementById('game');
const stage = createStage(canvas);
const input = createInput(canvas, stage);
const camera = createCamera();
const app = createApp();
const query = parseQuery(globalThis.location?.search ?? '');
if (query.shot) applyStaged(app, query);
else app.scene.scene = 'title';

window.addEventListener('keydown', () => unlockAudio(), { once: true });
canvas.addEventListener('mousedown', () => unlockAudio(), { once: true });

const loop = createLoop({
  update(dt) {
    updateApp(app, input, dt, 1);
    input.endStep();
  },
  render() {
    renderApp(stage.ctx, app, camera);
  },
});
loop.start();
