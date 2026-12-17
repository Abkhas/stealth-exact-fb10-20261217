// Locks: the pattern loft's prize sits behind tumblers. Hold E with the pick
// selected and each tumbler clicks in turn; let go and the ones set stay set.

export function createLock(def) {
  if (!def) return null;
  return { x: def.x, y: def.y, tumblers: def.tumblers, set: 0, progress: 0, done: false };
}

/** Hold the lock for dt seconds. Returns 'click' on each tumbler, 'open' at the end. */
export function holdLock(lock, dt, holding) {
  if (!lock || lock.done) return null;
  if (!holding) {
    lock.progress = Math.floor(lock.progress);
    return null;
  }
  lock.progress += dt * 1.4;
  if (lock.progress >= lock.set + 1) {
    lock.set += 1;
    if (lock.set >= lock.tumblers) {
      lock.done = true;
      return 'open';
    }
    return 'click';
  }
  return null;
}

/** The lock's percentage, for the badge. */
export function lockPercent(lock) {
  if (!lock) return 0;
  return Math.min(100, Math.round((lock.progress / lock.tumblers) * 100));
}
