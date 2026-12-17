// The alarm: one percentage for the whole mill. A near miss nudges it, being
// seen raises it, suspicion feeds it, and it decays when nothing is wrong.
// Zero is "hushed"; low is "murmurs"; high is "rings".

import { DETECTION } from '../config.js';
import { averageSuspicion } from './suspicion.js';

export function createAlarm(value = 0) {
  return { value, peak: value };
}

export function stepAlarm(world, dt) {
  const alarm = world.alarm;
  const avg = averageSuspicion(world);
  const anySeen = world.wardens.some((w) => w.state === 'seen');
  if (anySeen) alarm.value = Math.min(DETECTION.maxAlarm, alarm.value + DETECTION.seenAlarm * dt);
  else alarm.value = Math.max(0, alarm.value - DETECTION.alarmDecay * dt);
  alarm.value = Math.min(DETECTION.maxAlarm, Math.max(alarm.value, avg * 0.35));
  alarm.peak = Math.max(alarm.peak, alarm.value);
}

export function nudgeAlarm(alarm, amount) {
  alarm.value = Math.min(100, alarm.value + amount);
  alarm.peak = Math.max(alarm.peak, alarm.value);
}

/** The state word under the percentage. */
export function alarmWord(value) {
  if (value < 12) return 'hushed';
  if (value < 55) return 'murmurs';
  if (value < 90) return 'rings';
  return 'raising';
}

/** The RAIL's big state: HUNTING, SEEN, UNHEARD (or a near-miss override). */
export function stateOf(world) {
  const anySeen = world.wardens.find((w) => w.state === 'seen');
  if (anySeen) return { kind: 'seen', word: 'SEEN', warden: anySeen };
  if (world.nearMissT > 0) return { kind: 'hunting', word: 'HUNTING', warden: world.nearMissWarden };
  const hunting = world.wardens.find((w) => w.state === 'searching' || w.state === 'hunting');
  if (hunting) return { kind: 'hunting', word: 'HUNTING', warden: hunting };
  return { kind: 'unheard', word: 'UNHEARD', warden: null };
}
