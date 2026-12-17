// Particles: the dust that drifts in the lantern light, and the puff a spool
// leaves where it lands. All deterministic from the world time and an index,
// so a staged frame is always the same frame.

export function drawDust(ctx, lanterns, time, { alpha = 0.35 } = {}) {
  ctx.save();
  for (let i = 0; i < lanterns.length; i += 1) {
    const lamp = lanterns[i];
    for (let k = 0; k < 5; k += 1) {
      const seed = i * 17 + k * 31;
      const drift = (time * 4 + seed) % 40;
      const x = lamp.x + Math.sin(seed + time * 0.4) * 18 + ((seed % 13) - 6);
      const y = lamp.y + 6 + ((drift + seed) % 30) - 10;
      const a = Math.max(0, 1 - Math.abs(x - lamp.x) / 30) * alpha * (0.4 + 0.3 * Math.sin(seed + time));
      ctx.fillStyle = `rgba(255,214,150,${a})`;
      ctx.fillRect(x, y, 1.4, 1.4);
    }
  }
  ctx.restore();
}

export function drawPuffs(ctx, spools) {
  for (const s of spools) {
    const t = s.t / s.life;
    ctx.save();
    ctx.globalAlpha = (1 - t) * 0.5;
    for (let k = 0; k < 5; k += 1) {
      const a = k * 1.25;
      const d = 4 + t * 16;
      ctx.fillStyle = '#e8d9ae';
      ctx.beginPath();
      ctx.arc(s.x + Math.cos(a) * d, s.y + Math.sin(a) * d * 0.6, 1.8 * (1 - t), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
