// The camera: the playfield is a fixed 1024x640 stage drawn one to one, so the
// camera is only the playfield's own origin, with the shake the alarm adds.

import { LAYOUT } from '../config.js';

export function createCamera() {
  return { x: LAYOUT.playfield.x, y: LAYOUT.playfield.y, w: LAYOUT.playfield.w, h: LAYOUT.playfield.h, shake: 0 };
}

/** Convert a stage point into playfield-local coordinates (the world's space). */
export function toWorld(camera, stagePoint) {
  return { x: stagePoint.x - camera.x, y: stagePoint.y - camera.y };
}

/** Convert a world point into stage coordinates. */
export function toStage(camera, worldPoint) {
  return { x: worldPoint.x + camera.x, y: worldPoint.y + camera.y };
}

export function stepCamera(camera, dt, alarm) {
  camera.shake = Math.max(0, alarm > 70 ? (alarm - 70) / 40 : 0);
  camera.offset = camera.shake > 0 ? { x: Math.sin(performance.now() * 0.05) * camera.shake * 1.5, y: Math.cos(performance.now() * 0.06) * camera.shake * 1.5 } : { x: 0, y: 0 };
  return camera;
}
