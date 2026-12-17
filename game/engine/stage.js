// The stage: a 1024x640 canvas that fills the window at any size (CSS scales
// it), crisp at the device's pixel ratio. The game always draws in stage
// coordinates; nothing else knows the window's size.

import { STAGE } from '../config.js';

export function createStage(canvas, width = STAGE.width, height = STAGE.height) {
  const ctx = canvas.getContext('2d');
  const stage = {
    canvas,
    ctx,
    width,
    height,
    dpr: 1,
    resize() {
      const dpr = Math.min(2, globalThis.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      stage.dpr = dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
    clear(fill = '#060403') {
      ctx.setTransform(stage.dpr, 0, 0, stage.dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.fillStyle = fill;
      ctx.fillRect(0, 0, width, height);
    },
  };
  stage.resize();
  return stage;
}
