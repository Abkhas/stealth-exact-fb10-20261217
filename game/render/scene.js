// One frame of a round, back to front: haze, maze, props, light pools, vision
// cones, rings and noise, actors, then the badges and speech bubbles above
// them. The playfield only; the HUD is drawn around it by hudFrame.

import { drawMaze } from './maze.js';
import { drawBales, drawLooms, drawRugs, drawBoards, drawLamps, drawExit, drawPrize, drawBrassEye } from './props.js';
import { drawPlayer, drawWarden, drawLampLighter } from './actors.js';
import { drawCone } from '../fx/cones.js';
import { drawPatrols } from '../fx/patrols.js';
import { drawGlowPool } from '../fx/glow.js';
import { drawNoiseRings, drawHearingCircle } from '../fx/rings.js';
import { drawDust, drawPuffs } from '../fx/particles.js';
import { drawHaze, drawPlayfieldVignette } from '../fx/fog.js';
import { drawBadges, drawSpeech } from '../hud/badges.js';
import { playerBadges } from '../systems/detection.js';
import { LAYOUT } from '../config.js';

export function drawScene(ctx, world, { time = 0, demo = false } = {}) {
  const pf = LAYOUT.playfield;
  ctx.save();
  ctx.translate(pf.x, pf.y);
  ctx.beginPath();
  ctx.rect(0, 0, pf.w, pf.h);
  ctx.clip();

  drawHaze(ctx, pf.w, pf.h, demo ? 0 : time);
  drawMaze(ctx, world.maze, demo ? 0 : time);
  drawRugs(ctx, world.rugs);
  drawBoards(ctx, world.boards);
  drawBales(ctx, world.bales);
  drawLooms(ctx, world.looms, demo ? 0 : time);
  drawLamps(ctx, world.lamps, world.round.lampPosts);
  drawPrize(ctx, world.prize, world.prizeLock);
  drawBrassEye(ctx, world.brassEye, Boolean(world.brassEye?.has));
  drawExit(ctx, world.round.exit, world.exitOpen, world.exitSeen);

  for (const l of world.lanterns) drawGlowPool(ctx, l.x, l.y, undefined, true);
  drawDust(ctx, world.lanterns, demo ? 0 : time);

  drawPatrols(ctx, world.wardens);
  for (const w of world.wardens) {
    const seen = w.state === 'seen';
    drawCone(ctx, world.maze.walls, w, { seen, alpha: w.alert > 0 ? 0.75 : 1 });
  }

  if (world.footfall > 0.2) drawHearingCircle(ctx, world.player.x, world.player.y, 30 + world.footfall * 70);
  drawNoiseRings(ctx, world.noises);
  drawPuffs(ctx, world.spools);

  drawPlayer(ctx, world.player, { sneaking: world.player.sneaking, hush: world.inHush });
  for (const w of world.wardens) drawWarden(ctx, w, { seen: w.state === 'seen' });
  if (world.round.lampLighter) drawLampLighter(ctx, world.wardens.find((w) => w.role === 'lampLighter') ?? world.round.lampLighter);

  for (const w of world.wardens) {
    drawBadges(ctx, w);
    drawSpeech(ctx, w, demo ? 0 : time);
  }
  drawBadges(ctx, world.player, playerBadges(world));

  drawPlayfieldVignette(ctx, pf.w, pf.h);
  ctx.restore();
}
