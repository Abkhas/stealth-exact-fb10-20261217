// The app's update: scene-level keys first (menus, pause, round end), then,
// while playing, the world's own step with the tool and loot keys folded in.

import { SCENE, setScene } from './state/scenes.js';
import { stepWorld } from './world/worldStep.js';
import { startRound } from './state/app.js';
import { advance } from './state/campaign.js';
import { saveCampaign } from './state/save.js';
import { nearestLoot, takeLoot } from './items/loot.js';
import { selectTool, useTool } from './items/tools.js';
import { throwSpool } from './items/throwables.js';
import { toWorld } from './engine/camera.js';
import { holdLock } from './items/locks.js';
import { liftSluice } from './systems/sluice.js';

export function updateApp(app, input, dt, timeScale = 1) {
  const ui = app.scene;
  if (ui.scene === SCENE.TITLE) {
    if (input.takePressed('Enter') || input.takePressed('KeyE')) startRound(app);
    else if (input.takePressed('KeyR') || input.takePressed('Slash')) setScene(ui, SCENE.ROUNDS);
    return;
  }
  if (ui.scene === SCENE.ROUNDS) {
    if (input.takePressed('ArrowUp') || input.takePressed('KeyW')) app.listCursor = Math.max(0, (app.listCursor ?? app.campaign.index) - 1);
    if (input.takePressed('ArrowDown') || input.takePressed('KeyS')) app.listCursor = Math.min(app.rounds.length - 1, (app.listCursor ?? app.campaign.index) + 1);
    if (input.takePressed('Enter')) {
      app.campaign.index = app.listCursor ?? app.campaign.index;
      startRound(app);
    } else if (input.takePressed('Escape')) setScene(ui, SCENE.TITLE);
    return;
  }
  if (ui.scene === SCENE.PAUSE) {
    if (input.takePressed('KeyP') || input.takePressed('Escape')) setScene(ui, SCENE.PLAY);
    else if (input.takePressed('KeyR')) startRound(app);
    else if (input.takePressed('KeyT')) setScene(ui, SCENE.TITLE);
    return;
  }
  if (ui.scene === SCENE.ROUND_END || ui.scene === SCENE.CAMPAIGN_END) {
    if (ui.scene === SCENE.ROUND_END) {
      if (input.takePressed('Enter')) {
        if (app.lastResult?.caught) startRound(app);
        else {
          const done = advance(app.campaign);
          saveCampaign(app.campaign);
          if (done) setScene(ui, SCENE.CAMPAIGN_END, app.lastResult);
          else startRound(app);
        }
      } else if (input.takePressed('KeyT')) setScene(ui, SCENE.TITLE);
    } else if (input.takePressed('Enter') || input.takePressed('KeyT')) setScene(ui, SCENE.TITLE);
    return;
  }
  if (ui.scene !== SCENE.PLAY || !app.world) return;

  if (input.takePressed('KeyP') || input.takePressed('Escape')) {
    setScene(ui, SCENE.PAUSE);
    return;
  }
  const world = app.world;
  if (world.demo) {
    // A staged frame holds still: numbers and actors stay exactly as set.
    return;
  }
  const move = input.move();
  for (let i = 1; i <= 3; i += 1) if (input.takePressed(`Digit${i}`)) selectTool(app.belt, i - 1);
  if (input.takePressed('KeyE')) takeNearby(app, world);
  if (input.takeClick()) {
    if (useTool(app.belt)) {
      const target = toWorld(app.camera ?? { x: 0, y: 0 }, input.mouse);
      throwSpool(world, world.player, target);
    }
  }
  const holding = input.held('KeyE');
  if (holding && app.belt.active === 'pick' && world.prizeLock && nearPoint(world.player, world.prizeLock, 34)) {
    const res = holdLock(world.prizeLock, dt, true);
    if (res === 'open') world.events.push({ kind: 'lockOpen' });
  } else {
    holdLock(world.prizeLock, dt, false);
  }
  if (world.sluice && !world.sluice.lifted && nearPoint(world.player, world.sluice, 34) && holding) liftSluice(world);
  stepWorld(world, move, dt);
  if (world.won) finish(app, { caught: false });
}

function takeNearby(app, world) {
  const dist = (o) => Math.hypot(o.x - world.player.x, o.y - world.player.y);
  const options = [];
  const item = nearestLoot(world, world.player);
  if (item) options.push({ d: dist(item), go: () => takeLoot(world, item) });
  if (world.prize && !world.prize.taken && dist(world.prize) < 30 && !world.prizeLock && (!world.sluice || world.sluice.lifted)) {
    options.push({ d: dist(world.prize), go: () => { world.prize.taken = true; world.events.push({ kind: 'loot', x: world.prize.x, y: world.prize.y, amount: 0 }); } });
  }
  options.sort((a, b) => a.d - b.d);
  if (options[0]) options[0].go();
}

function nearPoint(p, q, reach) {
  return Math.hypot(p.x - q.x, p.y - q.y) < reach;
}

function finish(app, result) {
  const world = app.world;
  app.lastResult = {
    ...result,
    elapsed: world.elapsed,
    silk: world.silkTaken,
    money: world.money,
    alarm: world.alarm.value,
  };
  setScene(app.scene, SCENE.ROUND_END, app.lastResult);
}
