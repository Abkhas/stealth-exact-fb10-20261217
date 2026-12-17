// Round 1, The Dye Hall: the first steps. Long vats to hide behind, one
// warden with a slow round, and the canal door at the far end.

export const round1DyeHall = {
  id: 1,
  name: 'The Dye Hall',
  kind: 'stealth',
  par: 70,
  objective: 'Slip out by the canal door unseen',
  spawn: { x: 120, y: 200 },
  exit: { x: 822, y: 279, side: 'right', room: 'FINISHING ROOM' },
  rooms: [
    { name: 'VAT FLOOR', x: 30, y: 70, w: 300, h: 240 },
    { name: 'DRYING RACK', x: 30, y: 380, w: 260, h: 170 },
    { name: 'MORDANT STORE', x: 420, y: 70, w: 200, h: 160 },
    { name: 'COPPER SEAT', x: 420, y: 300, w: 210, h: 240 },
    { name: 'FINISHING ROOM', x: 660, y: 200, w: 162, h: 200 },
  ],
  centre: null,
  doors: [
    { between: ['VAT FLOOR', 'MORDANT STORE'], side: 'right', at: 140 },
    { between: ['VAT FLOOR', 'DRYING RACK'], side: 'bottom', at: 130 },
    { between: ['MORDANT STORE', 'COPPER SEAT'], side: 'bottom', at: 520 },
    { between: ['DRYING RACK', 'COPPER SEAT'], side: 'right', at: 460 },
    { between: ['COPPER SEAT', 'FINISHING ROOM'], side: 'right', at: 360 },
    { between: ['COPPER SEAT', 'FINISHING ROOM'], side: 'right', at: 220 },
  ],
  wardens: [
    { name: 'HASK', route: [{ x: 90, y: 110 }, { x: 290, y: 110 }, { x: 290, y: 270 }, { x: 90, y: 270 }], loop: true, coneAngle: 0 },
    { name: 'LUNE', route: [{ x: 470, y: 350 }, { x: 590, y: 350 }, { x: 590, y: 500 }, { x: 470, y: 500 }], loop: true, coneAngle: Math.PI / 2 },
    { name: 'FENN', route: [{ x: 690, y: 230 }, { x: 690, y: 380 }], loop: false, coneAngle: Math.PI },
  ],
  bales: [
    [60, 100, 2], [200, 100, 2], [60, 250, 2], [200, 250, 3],
    [60, 420, 2], [180, 480, 2], [460, 100, 2], [560, 160, 3],
    [470, 340, 2], [560, 460, 2], [700, 240, 2], [700, 340, 2],
  ],
  rugs: [{ x: 120, y: 170, w: 80, h: 50 }, { x: 480, y: 380, w: 70, h: 50 }],
  looms: [{ x: 100, y: 420, w: 58, h: 26 }, { x: 180, y: 420, w: 58, h: 26 }, { x: 480, y: 420, w: 58, h: 26 }],
  lanterns: [
    { x: 160, y: 130 }, { x: 260, y: 200 }, { x: 120, y: 460 }, { x: 500, y: 120 },
    { x: 520, y: 420 }, { x: 700, y: 280 },
  ],
  lamps: [
    { x: 160, y: 130, lit: true }, { x: 260, y: 200, lit: true }, { x: 500, y: 120, lit: true }, { x: 520, y: 420, lit: true },
  ],
  loot: [
    { x: 260, y: 140, amount: 50, label: 'dye' },
    { x: 130, y: 430, amount: 35, label: 'cloth' },
    { x: 540, y: 120, amount: 40, label: 'mordant' },
    { x: 700, y: 300, amount: 60, label: 'silk' },
  ],
  silkTotal: 3,
  bells: [{ a: 'HASK', b: 'LUNE', seconds: 50 }],
  loomBeat: 1.6,
  cart: null,
  sluice: null,
  brassEye: null,
  boards: [{ x: 320, y: 200, w: 90, h: 26 }],
  tutorial: null,
};
