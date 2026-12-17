// The bell's voice: rung when a bell round turns, when you are SEEN, and when
// the sluice lifts. Kept apart from sound.js so the event wiring reads cleanly.

import { bell as bellTone } from './sound.js';

export function ringBell(world) {
  world.events.push({ kind: 'bellRung' });
  bellTone();
}

export function ringAlarmBell(world) {
  world.events.push({ kind: 'alarmBell' });
  bellTone();
}
