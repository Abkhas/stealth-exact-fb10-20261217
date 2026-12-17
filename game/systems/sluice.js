// The sluice: a lift in the counting house and the boiler house. The prize
// sits on it, and the canal door stays barred until it is lifted.

export function initSluice(def) {
  if (!def) return null;
  return { x: def.x, y: def.y, lifted: def.lifted ?? false, liftT: 0 };
}

export function stepSluice(world, dt) {
  const s = world.sluice;
  if (!s) return;
  if (s.lifted) s.liftT = Math.min(1, s.liftT + dt * 2);
  // The prize rides on the lift: it can only be taken once the sluice is up.
  if (world.prize && !world.prize.taken) {
    world.prize.x = s.x;
    world.prize.y = s.y - (s.lifted ? 18 : 0) - 10;
    world.prize.onLift = true;
  }
}

/** Lift the sluice: the prize rises and the canal door unbar. */
export function liftSluice(world) {
  if (!world.sluice || world.sluice.lifted) return false;
  world.sluice.lifted = true;
  world.events.push({ kind: 'sluice', x: world.sluice.x, y: world.sluice.y });
  return true;
}

/** The rail line: "Sluice lift prize" (or that it is lifted). */
export function sluiceLine(world) {
  if (!world.sluice) return null;
  return world.sluice.lifted ? 'Sluice lift raised' : 'Sluice lift prize';
}
