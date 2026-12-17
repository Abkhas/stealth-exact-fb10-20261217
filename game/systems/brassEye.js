// The brass eye: a lens on a stand in the counting house and the pattern loft.
// Cross its beam and every warden is called to your spot for a while.

export function initBrassEye(def) {
  if (!def) return null;
  return { x: def.x, y: def.y, beamAngle: 0, calledT: 0 };
}

export function stepBrassEye(world, player, dt) {
  const eye = world.brassEye;
  if (!eye) return;
  if (eye.calledT > 0) eye.calledT -= dt;
  // The beam sweeps slowly; standing in it calls the wardens.
  eye.beamAngle += dt * 0.5;
  const dx = player.x - eye.x;
  const dy = player.y - eye.y;
  const dist = Math.hypot(dx, dy);
  const inBeam = dist < 150 && Math.abs(((Math.atan2(dy, dx) - eye.beamAngle + Math.PI * 3) % (Math.PI * 2)) - Math.PI) < 0.22;
  if (inBeam && eye.calledT <= 0) {
    eye.calledT = 6;
    for (const w of world.wardens) {
      w.investigate = { x: player.x, y: player.y, t: 0 };
      if (w.state === 'on') w.state = 'searching';
    }
    world.events.push({ kind: 'eye', x: eye.x, y: eye.y });
  }
}

/** The rail line for the eye's legend row, when the round has one. */
export function hasBrassEye(world) {
  return world.brassEye !== null;
}
