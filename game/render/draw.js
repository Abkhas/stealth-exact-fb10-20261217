// Small drawing helpers: polygons, dashed circles, dithered fills and the
// faint brick texture that sits under the whole stage.

import { PALETTE } from '../palette.js';

/** Fill and stroke an arbitrary polygon from a flat [x, y, x, y, ...] list. */
export function polygon(ctx, points, { fill = null, stroke = null, width = 1, alpha = 1 } = {}) {
  if (points.length < 6) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.beginPath();
  ctx.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  ctx.restore();
}

/** A dashed circle, for hearing ranges. */
export function dashedCircle(ctx, x, y, radius, { color = PALETTE.dimGold, dash = [4, 5], width = 1, alpha = 0.55 } = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/** A dotted polyline through points, for patrol routes. */
export function dottedPath(ctx, points, { color = PALETTE.gold, dash = [2, 5], width = 1, alpha = 0.6, closed = false } = {}) {
  if (points.length < 2) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i].x, points[i].y);
  if (closed) ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

/** The barely-visible brick texture of the void outside the rooms. */
export function brickTexture(ctx, x, y, w, h, { cell = 34, alpha = 0.05 } = {}) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = `rgba(122,98,56,${alpha})`;
  for (let row = 0; row * cell < h + cell; row += 1) {
    const yy = y + row * cell;
    const offset = row % 2 === 0 ? 0 : cell / 2;
    for (let col = -1; col * cell < w + cell; col += 1) {
      ctx.fillRect(x + col * cell + offset + 1, yy + 1, cell - 2, cell - 2);
    }
  }
  ctx.restore();
}

/** A radial darkening at the stage's corners. */
export function vignette(ctx, w, h, strength = 0.55) {
  const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(0,0,0,${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}
