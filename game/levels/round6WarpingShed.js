// Round 6, The Warping Shed: the bobbin cart rolls across the warping floor
// and its lee is the only cover that moves. TAMSIN, PELL, WICK and GARNET are
// on rounds; the canal door waits at the right wall.

export const round6WarpingShed = {
  id: 6,
  name: 'The Warping Shed',
  kind: 'stealth',
  par: 100,
  objective: 'Slip out by the canal door unseen',
  spawn: { x: 420, y: 330 },
  exit: { x: 822, y: 279, side: 'right', room: 'BEAM LIFT' },
  rooms: [
    { name: 'CREEL ROOM', x: 26, y: 72, w: 170, h: 130 },
    { name: 'WARP OFFICE', x: 290, y: 64, w: 200, h: 120 },
    { name: 'BEAM STORE', x: 590, y: 70, w: 160, h: 130 },
    { name: 'WARPING FLOOR', x: 250, y: 240, w: 320, h: 220 },
    { name: 'SIZING ROOM', x: 30, y: 300, w: 170, h: 140 },
    { name: 'DRAWING-IN', x: 300, y: 490, w: 210, h: 70 },
    { name: 'BEAM LIFT', x: 590, y: 250, w: 232, h: 160 },
  ],
  centre: null,
  doors: [
    { between: ['CREEL ROOM', 'WARP OFFICE'], side: 'right', at: 120 },
    { between: ['WARP OFFICE', 'WARPING FLOOR'], side: 'bottom', at: 380 },
    { between: ['BEAM STORE', 'BEAM LIFT'], side: 'bottom', at: 650 },
    { between: ['BEAM STORE', 'BEAM LIFT'], side: 'bottom', at: 650 },
    { between: ['SIZING ROOM', 'WARPING FLOOR'], side: 'top', at: 120 },
    { between: ['WARPING FLOOR', 'DRAWING-IN'], side: 'bottom', at: 400 },
    { between: ['WARPING FLOOR', 'BEAM LIFT'], side: 'right', at: 330 },
    { between: ['SIZING ROOM', 'CREEL ROOM'], side: 'top', at: 90 },
  ],
  wardens: [
    { name: 'TAMSIN', route: [{ x: 270, y: 270 }, { x: 540, y: 270 }], loop: false, coneAngle: 0, title: 'rounds' },
    { name: 'PELL', route: [{ x: 330, y: 100 }, { x: 450, y: 100 }], loop: false, coneAngle: Math.PI / 2 },
    { name: 'WICK', route: [{ x: 610, y: 100 }, { x: 720, y: 100 }, { x: 720, y: 170 }, { x: 610, y: 170 }], loop: true, coneAngle: Math.PI },
    { name: 'GARNET', route: [{ x: 330, y: 520 }, { x: 480, y: 520 }], loop: false, coneAngle: Math.PI },
  ],
  bales: [
    [50, 100, 2], [120, 100, 2], [320, 90, 2], [440, 90, 2],
    [620, 260, 3], [740, 260, 2], [620, 370, 2], [740, 380, 2],
    [60, 330, 2], [140, 380, 2], [270, 290, 2], [530, 430, 2],
    [320, 512, 2], [440, 512, 2],
  ],
  rugs: [{ x: 320, y: 300, w: 80, h: 50 }, { x: 620, y: 290, w: 70, h: 50 }],
  looms: [{ x: 280, y: 420, w: 56, h: 24 }, { x: 460, y: 420, w: 56, h: 24 }, { x: 500, y: 300, w: 56, h: 24 }],
  lanterns: [
    { x: 90, y: 160 }, { x: 380, y: 170 }, { x: 650, y: 130 }, { x: 360, y: 380 },
    { x: 120, y: 380 }, { x: 400, y: 530 }, { x: 700, y: 340 },
  ],
  lamps: [
    { x: 90, y: 160, lit: true }, { x: 380, y: 170, lit: true }, { x: 650, y: 130, lit: true }, { x: 360, y: 380, lit: true },
  ],
  loot: [
    { x: 100, y: 120, amount: 40, label: 'creel' },
    { x: 700, y: 100, amount: 50, label: 'beam' },
    { x: 680, y: 300, amount: 60, label: 'silk' },
    { x: 100, y: 330, amount: 30, label: 'sizing' },
  ],
  silkTotal: 3,
  bells: [{ a: 'PELL', b: 'WICK', seconds: 48 }],
  loomBeat: 1.9,
  cart: { x0: 300, x1: 540, y: 360, speed: 34, phase: 0.6 },
  sluice: null,
  brassEye: null,
  boards: [{ x: 300, y: 430, w: 180, h: 26 }],
  tutorial: 'The bobbin cart is cover that moves. Walk in its lee.',
};
