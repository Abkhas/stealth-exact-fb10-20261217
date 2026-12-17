// Round 2, The Spinning Gallery: a long gallery of spinning frames, two
// wardens on short rounds and one at the canal end.

export const round2SpinningGallery = {
  id: 2,
  name: 'The Spinning Gallery',
  kind: 'stealth',
  par: 85,
  objective: 'Slip out by the canal door unseen',
  spawn: { x: 110, y: 160 },
  exit: { x: 822, y: 279, side: 'right', room: 'CANAL END' },
  rooms: [
    { name: 'FRAME ROW', x: 30, y: 70, w: 280, h: 180 },
    { name: 'ROVING ROOM', x: 30, y: 330, w: 200, h: 190 },
    { name: 'SPINNING FLOOR', x: 360, y: 70, w: 300, h: 210 },
    { name: 'THROSTLE NOOK', x: 360, y: 360, w: 220, h: 170 },
    { name: 'CANAL END', x: 700, y: 220, w: 122, h: 180 },
  ],
  centre: null,
  doors: [
    { between: ['FRAME ROW', 'SPINNING FLOOR'], side: 'right', at: 130 },
    { between: ['THROSTLE NOOK', 'SPINNING FLOOR'], side: 'top', at: 400 },
    { between: ['FRAME ROW', 'ROVING ROOM'], side: 'bottom', at: 120 },
    { between: ['SPINNING FLOOR', 'THROSTLE NOOK'], side: 'bottom', at: 430 },
    { between: ['SPINNING FLOOR', 'CANAL END'], side: 'right', at: 280 },
    { between: ['THROSTLE NOOK', 'CANAL END'], side: 'right', at: 430 },
  ],
  wardens: [
    { name: 'HOLLIS', route: [{ x: 80, y: 100 }, { x: 280, y: 100 }, { x: 280, y: 220 }, { x: 80, y: 220 }], loop: true, coneAngle: 0 },
    { name: 'WREN', route: [{ x: 390, y: 110 }, { x: 620, y: 110 }], loop: false, coneAngle: Math.PI },
    { name: 'ANSEL', route: [{ x: 390, y: 400 }, { x: 540, y: 400 }, { x: 540, y: 500 }, { x: 390, y: 500 }], loop: true, coneAngle: Math.PI / 2 },
    { name: 'PELL', route: [{ x: 720, y: 250 }, { x: 720, y: 370 }], loop: false, coneAngle: Math.PI },
  ],
  bales: [
    [60, 100, 2], [180, 100, 2], [60, 220, 2], [180, 220, 3],
    [60, 360, 2], [160, 460, 2], [390, 100, 2], [520, 100, 3], [620, 180, 2],
    [390, 390, 2], [500, 460, 2], [720, 250, 2], [720, 360, 2],
  ],
  rugs: [{ x: 120, y: 150, w: 80, h: 50 }, { x: 420, y: 430, w: 70, h: 44 }],
  looms: [{ x: 400, y: 200, w: 58, h: 26 }, { x: 480, y: 200, w: 58, h: 26 }, { x: 560, y: 200, w: 58, h: 26 }],
  lanterns: [
    { x: 160, y: 140 }, { x: 240, y: 200 }, { x: 120, y: 430 }, { x: 470, y: 130 },
    { x: 440, y: 470 }, { x: 760, y: 300 }, { x: 600, y: 240 },
  ],
  lamps: [
    { x: 160, y: 140, lit: true }, { x: 470, y: 130, lit: true }, { x: 440, y: 470, lit: true }, { x: 760, y: 300, lit: true },
  ],
  loot: [
    { x: 200, y: 150, amount: 40, label: 'roving' },
    { x: 100, y: 470, amount: 35, label: 'cloth' },
    { x: 560, y: 130, amount: 55, label: 'silk' },
    { x: 460, y: 400, amount: 40, label: 'throstle' },
  ],
  silkTotal: 3,
  bells: [{ a: 'WREN', b: 'ANSEL', seconds: 52 }],
  loomBeat: 1.8,
  cart: null,
  sluice: null,
  brassEye: null,
  boards: [{ x: 300, y: 250, w: 100, h: 26 }],
  tutorial: null,
};
