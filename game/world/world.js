// A round's world: the maze, its props, the player and wardens, and every
// system's state in one bag. The world is pure data plus the step in
// worldStep.js; nothing here touches the canvas.

import { createPlayer } from '../actors/player.js';
import { createWarden } from '../actors/warden.js';
import { buildMaze, buildBales } from './buildMaze.js';
import { createAlarm } from '../systems/alarm.js';
import { createToolbelt } from '../items/tools.js';
import { initBells } from '../systems/bells.js';
import { initLoomBeat } from '../systems/loomBeat.js';
import { initCart } from '../systems/cart.js';
import { initSluice } from '../systems/sluice.js';
import { initBrassEye } from '../systems/brassEye.js';
import { createLock } from '../items/locks.js';

/** Make a fresh world for a round definition, with each system's initial state. */
export function createWorld(round) {
  const maze = buildMaze(round);
  const wardens = round.wardens.map((def) => createWarden(def));
  const world = {
    round,
    rev: 1,
    time: 0,
    maze,
    bales: buildBales(round),
    looms: (round.looms ?? []).map((l) => ({ x: l.x, y: l.y, w: l.w, h: l.h })),
    rugs: round.rugs ?? [],
    lanterns: round.lanterns ?? [],
    lamps: (round.lamps ?? []).map((l) => ({ x: l.x, y: l.y, lit: l.lit, snuffedT: 0, relitT: 0 })),
    boards: round.boards ?? [],
    solidProps: [],
    player: createPlayer(round.spawn),
    wardens,
    alarm: createAlarm(0),
    footfall: 0,
    footfallState: 'soft',
    lamplight: 'hush',
    lamplightWord: 'IN THE HUSH',
    inHush: true,
    behindBale: false,
    playerShielded: true,
    nearMissT: 0,
    nearMissWarden: null,
    seenNow: null,
    money: 0,
    silkTaken: 0,
    silkTotal: round.silkTotal ?? 3,
    loot: (round.loot ?? []).map((l, i) => ({ ...l, id: i, taken: false })),
    prize: round.prize ? { ...round.prize, taken: false, at: { x: round.prize.x, y: round.prize.y } } : null,
    prizeLock: createLock(round.prizeLock),
    sluice: initSluice(round.sluice),
    brassEye: initBrassEye(round.brassEye),
    cart: initCart(round.cart),
    bells: initBells(round, wardens),
    loom: initLoomBeat(round.loomBeat ?? 1.6),
    loomMaskT: 0,
    loomThumps: 0,
    toolbelt: createToolbelt(),
    spools: [],
    noises: [],
    events: [],
    exitOpen: round.kind !== 'heist',
    exitSeen: false,
    escapeT: 0,
    elapsed: 0,
    won: false,
    tutorialT: round.tutorial ? 10 : 0,
    objectiveDone: false,
  };
  return world;
}

/** Put a warden at a fixed spot facing a given way (a staged state). */
export function placeWarden(world, name, { x, y, facing, state, suspicion, speech }) {
  const w = world.wardens.find((d) => d.name === name);
  if (!w) return null;
  if (x !== undefined) w.x = x;
  if (y !== undefined) w.y = y;
  if (facing !== undefined) {
    w.facing = facing;
    w.dir = facing;
  }
  if (state) w.state = state;
  if (state === 'edge') w.alert = 0.6;
  if (suspicion !== undefined) w.suspicion = suspicion;
  if (speech !== undefined) {
    w.speech = speech;
    w.speechT = 60;
  }
  w.pause = 600;
  return w;
}

/** Is a point on the clatter boards? */
export function onBoards(world, p) {
  return world.boards.some((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
}
