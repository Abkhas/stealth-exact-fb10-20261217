// Bells: the mill's rounds change on a bell. When the countdown runs out, the
// two named wardens swap their routes, so a route you learned is a route the
// bell can turn on you.

export function initBells(round, wardens) {
  return (round.bells ?? []).map((b, i) => ({
    id: i,
    a: b.a,
    b: b.b,
    seconds: b.seconds,
    left: b.seconds,
  }));
}

/** Count down; on zero, swap the two wardens' routes and reset the timer. */
export function stepBells(world, dt) {
  for (const bell of world.bells) {
    bell.left -= dt;
    if (bell.left > 0) continue;
    bell.left = bell.seconds;
    bell.rang = 1.2;
    const a = world.wardens.find((w) => w.name === bell.a);
    const b = world.wardens.find((w) => w.name === bell.b);
    if (a && b) {
      const routeA = a.route;
      a.route = b.route;
      b.route = routeA;
      a.waypoint = 0;
      b.waypoint = 0;
      a.pause = 0.4;
      b.pause = 0.4;
    }
    world.events.push({ kind: 'bell', x: 0, y: 0 });
  }
  for (const bell of world.bells) if (bell.rang > 0) bell.rang -= dt;
}

/** The rail line: "Bell Fenn<->Odo 0:56". */
export function bellLine(world) {
  if (world.bells.length === 0) return null;
  const bell = world.bells[0];
  const secs = Math.max(0, Math.ceil(bell.left));
  return `Bell ${bell.a} <-> ${bell.b} ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
}
