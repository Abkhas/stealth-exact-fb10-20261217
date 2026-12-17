// The rail's small marks, drawn as paths so they stay crisp at any scale: a
// lantern, a silk bale, an eye, a spool, a key, a bell, a cart and a foot.

import { PALETTE } from '../palette.js';

export function drawLantern(ctx, x, y, s = 5, color = PALETTE.amber) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x, y - s, s * 0.4, Math.PI, 0);
  ctx.stroke();
  ctx.fillRect(x - s * 0.6, y - s * 0.8, s * 1.2, s * 1.6);
  ctx.beginPath();
  ctx.arc(x, y, s * 0.35, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,240,200,0.9)';
  ctx.fill();
  ctx.restore();
}

export function drawBale(ctx, x, y, s = 5, color = PALETTE.amber) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.strokeRect(x - s, y - s * 0.7, s * 2, s * 1.4);
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.7);
  ctx.lineTo(x, y + s * 0.7);
  ctx.stroke();
  ctx.restore();
}

export function drawEye(ctx, x, y, s = 5, color = PALETTE.amber) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x - s, y);
  ctx.quadraticCurveTo(x, y - s, x + s, y);
  ctx.quadraticCurveTo(x, y + s, x - s, y);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, s * 0.32, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawSpool(ctx, x, y, s = 5, color = PALETTE.amber) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.strokeRect(x - s * 0.6, y - s, s * 1.2, s * 2);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.6, y - s * 0.5);
  ctx.lineTo(x + s * 0.6, y - s * 0.5);
  ctx.moveTo(x - s * 0.6, y + s * 0.5);
  ctx.lineTo(x + s * 0.6, y + s * 0.5);
  ctx.stroke();
  ctx.restore();
}

export function drawKey(ctx, x, y, s = 5, color = PALETTE.amber) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(x - s * 0.5, y, s * 0.4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - s * 0.1, y);
  ctx.lineTo(x + s, y);
  ctx.moveTo(x + s * 0.6, y);
  ctx.lineTo(x + s * 0.6, y + s * 0.5);
  ctx.stroke();
  ctx.restore();
}

export function drawBell(ctx, x, y, s = 5, color = PALETTE.amber) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - s * 0.7, y + s * 0.3);
  ctx.quadraticCurveTo(x - s * 0.7, y - s, x, y - s);
  ctx.quadraticCurveTo(x + s * 0.7, y - s, x + s * 0.7, y + s * 0.3);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y + s * 0.45, s * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawCart(ctx, x, y, s = 5, color = PALETTE.amber) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.strokeRect(x - s, y - s * 0.6, s * 1.6, s * 1.1);
  ctx.beginPath();
  ctx.arc(x - s * 0.5, y + s * 0.7, s * 0.25, 0, Math.PI * 2);
  ctx.arc(x + s * 0.4, y + s * 0.7, s * 0.25, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawFoot(ctx, x, y, s = 5, color = PALETTE.amber) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y - s * 0.2, s * 0.4, s * 0.6, -0.2, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(x - s * 0.3 + i * s * 0.3, y + s * 0.55, s * 0.13, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
