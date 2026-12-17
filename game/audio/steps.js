// Step sound: throttled to the player's stride, louder on the clatter boards,
// near silent when tiptoeing. Wardens' boots are a separate, lower knock.

import { step } from './sound.js';

export function createStepVoice() {
  return { accum: 0, wardenAccum: 0 };
}

export function stepVoiceTick(voice, player, dt, clatter, muted) {
  if (muted || !player.moving) {
    voice.accum = 0;
    return;
  }
  voice.accum += dt * (player.sneaking ? 2.2 : 4.6);
  if (voice.accum >= 1) {
    voice.accum = 0;
    step(clatter && !player.sneaking);
  }
}

/** The nearest warden's boots, so footsteps tell you where a guard is. */
export function wardenVoiceTick(voice, world, dt, nearest) {
  if (!nearest) {
    voice.wardenAccum = 0;
    return;
  }
  voice.wardenAccum += dt;
  if (voice.wardenAccum >= 0.55) {
    voice.wardenAccum = 0;
    if (nearest.state !== 'on') step(true);
  }
}
