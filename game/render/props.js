// Props on the floor: bales (cover, soft gold-brown blocks with ties), looms
// (dark machines with a hairline warp), rugs (the patterned runner), the
// clatter boards, lamps and their posts, and the canal door.

import { PALETTE, withAlpha } from '../palette.js';
import { drawLanternFlame } from '../fx/glow.js';
import { drawEye } from '../hud/icons.js';

export function drawBales(ctx, bales) {
  for (const b of bales) {
    ctx.save();
    ctx.fillStyle = '#3a2c17';
    roundSoft(ctx, b.x, b.y, b.w, b.h, 4);
    ctx.fill();
    ctx.strokeStyle = withAlpha(PALETTE.amber, 0.35);
    ctx.lineWidth = 1;
    roundSoft(ctx, b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1, 4);
    ctx.stroke();
    ctx.strokeStyle = withAlpha(PALETTE.dimGold, 0.25);
    ctx.beginPath();
    if (b.w >= b.h) {
      const mx = b.x + b.w / 2;
      ctx.moveTo(mx, b.y + 3);
      ctx.lineTo(mx, b.y + b.h - 3);
    } else {
      const my = b.y + b.h / 2;
      ctx.moveTo(b.x + 3, my);
      ctx.lineTo(b.x + b.w - 3, my);
    }
    ctx.stroke();
    ctx.restore();
  }
}

export function drawLooms(ctx, looms, time = 0) {
  for (const l of looms) {
    ctx.save();
    ctx.fillStyle = '#241a10';
    roundSoft(ctx, l.x, l.y, l.w, l.h, 3);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,214,150,0.12)';
    ctx.lineWidth = 1;
    for (let i = 4; i < l.w - 3; i += 5) {
      const shimmer = 0.5 + 0.5 * Math.sin(i * 0.7 + time * 2);
      ctx.globalAlpha = 0.25 + shimmer * 0.3;
      ctx.beginPath();
      ctx.moveTo(l.x + i, l.y + 3);
      ctx.lineTo(l.x + i, l.y + l.h - 3);
      ctx.stroke();
    }
    ctx.restore();
  }
}

export function drawRugs(ctx, rugs) {
  for (const r of rugs) {
    ctx.save();
    ctx.fillStyle = 'rgba(120,46,60,0.30)';
    roundSoft(ctx, r.x, r.y, r.w, r.h, 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,190,90,0.20)';
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(r.x + 3, r.y + 3, r.w - 6, r.h - 6);
    ctx.restore();
  }
}

export function drawBoards(ctx, boards) {
  for (const b of boards) {
    ctx.save();
    ctx.fillStyle = 'rgba(90,60,30,0.30)';
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.strokeStyle = 'rgba(255,214,150,0.14)';
    for (let x = b.x + 3; x < b.x + b.w; x += 6) {
      ctx.beginPath();
      ctx.moveTo(x, b.y);
      ctx.lineTo(x, b.y + b.h);
      ctx.stroke();
    }
    ctx.restore();
  }
}

export function drawLamps(ctx, lamps, posts = []) {
  for (const p of posts) {
    ctx.save();
    ctx.fillStyle = '#2a2014';
    ctx.fillRect(p.x - 1.5, p.y, 3, 8);
    ctx.restore();
  }
  for (const l of lamps) {
    drawLanternFlame(ctx, l.x, l.y, l.lit);
    ctx.save();
    ctx.strokeStyle = withAlpha(PALETTE.dimGold, 0.5);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(l.x, l.y, 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

export function drawExit(ctx, exit, open, seen) {
  if (!exit) return;
  ctx.save();
  const w = 46;
  const h = 12;
  ctx.fillStyle = open ? 'rgba(90,210,230,0.16)' : 'rgba(0,0,0,0.5)';
  ctx.fillRect(exit.x - w / 2, exit.y - h / 2, w, h);
  ctx.strokeStyle = open ? PALETTE.canal : withAlpha(PALETTE.dimGold, 0.45);
  ctx.lineWidth = open ? 2 : 1;
  ctx.strokeRect(exit.x - w / 2, exit.y - h / 2, w, h);
  if (open) {
    ctx.shadowColor = PALETTE.canal;
    ctx.shadowBlur = 14;
    ctx.fillStyle = PALETTE.canal;
    ctx.fillRect(exit.x - w / 2 + 3, exit.y - h / 2 + 3, w - 6, h - 6);
    ctx.shadowBlur = 0;
  } else {
    ctx.strokeStyle = withAlpha(PALETTE.dimGold, 0.6);
    for (let i = -w / 2 + 6; i < w / 2; i += 8) {
      ctx.beginPath();
      ctx.moveTo(exit.x + i, exit.y - h / 2);
      ctx.lineTo(exit.x + i, exit.y + h / 2);
      ctx.stroke();
    }
  }
  if (seen && open) {
    ctx.strokeStyle = withAlpha(PALETTE.canal, 0.8);
    ctx.beginPath();
    ctx.arc(exit.x, exit.y, 16 + Math.sin(Date.now() * 0.006) * 3, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawPrize(ctx, prize, lock) {
  if (!prize) return;
  ctx.save();
  const open = lock?.done;
  ctx.fillStyle = open ? 'rgba(255,190,90,0.18)' : 'rgba(255,190,90,0.08)';
  ctx.beginPath();
  ctx.arc(prize.x, prize.y, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = withAlpha(PALETTE.amber, open ? 0.9 : 0.5);
  ctx.lineWidth = open ? 2 : 1;
  ctx.stroke();
  ctx.fillStyle = PALETTE.amber;
  ctx.beginPath();
  ctx.arc(prize.x, prize.y, 4, 0, Math.PI * 2);
  ctx.fill();
  if (lock && !lock.done) {
    ctx.strokeStyle = withAlpha(PALETTE.dimGold, 0.7);
    for (let i = 0; i < lock.tumblers; i += 1) {
      const a = (i / lock.tumblers) * Math.PI * 2 - Math.PI / 2;
      const px = prize.x + Math.cos(a) * 17;
      const py = prize.y + Math.sin(a) * 17;
      ctx.fillStyle = i < lock.set ? PALETTE.amber : withAlpha(PALETTE.dimGold, 0.5);
      ctx.beginPath();
      ctx.arc(px, py, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawBrassEye(ctx, eye, has) {
  if (!eye) return;
  drawEye(ctx, eye.x, eye.y, 6, has ? PALETTE.amber : withAlpha(PALETTE.dimGold, 0.55));
}

function roundSoft(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
