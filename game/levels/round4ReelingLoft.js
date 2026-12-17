// Round 4, The Reeling Loft: the cover shot. Six walled rooms around a centre
// floor, HASK on a rectangular patrol through the middle, two more wardens in
// the side rooms, and the canal door in the right wall of CANAL WAY.

export const round4ReelingLoft = {
  id: 4,
  name: 'The Reeling Loft',
  kind: 'stealth',
  par: 70,
  objective: 'Slip out by the canal door unseen',
  spawn: { x: 430, y: 200 },
  exit: { x: 822, y: 279, side: 'right', room: 'CANAL WAY' },
  rooms: [
    { name: 'SKEIN ROOM', x: 30, y: 78, w: 230, h: 150 },
    { name: 'WINDING BAY', x: 30, y: 352, w: 190, h: 160 },
    { name: 'REELING FLOOR', x: 300, y: 330, w: 260, h: 170 },
    { name: 'SPOOL STORE', x: 590, y: 80, w: 170, h: 140 },
    { name: 'CANAL WAY', x: 590, y: 250, w: 232, h: 110 },
    { name: 'SILK PRESS', x: 590, y: 400, w: 170, h: 130 },
  ],
  centre: { name: 'THE HUSH', x: 260, y: 60, w: 300, h: 250 },
  doors: [
    { between: ['SKEIN ROOM', 'THE HUSH'], side: 'right', at: 150 },
    { between: ['REELING FLOOR', 'THE HUSH'], side: 'top', at: 430 },
    { between: ['SPOOL STORE', 'THE HUSH'], side: 'left', at: 150 },
    { between: ['SPOOL STORE', 'CANAL WAY'], side: 'bottom', at: 660 },
    { between: ['CANAL WAY', 'SILK PRESS'], side: 'bottom', at: 690 },
    { between: ['SILK PRESS', 'REELING FLOOR'], side: 'left', at: 440 },
    { between: ['WINDING BAY', 'REELING FLOOR'], side: 'right', at: 420 },
  ],
  wardens: [
    {
      name: 'HASK',
      route: [{ x: 300, y: 92 }, { x: 544, y: 92 }, { x: 544, y: 288 }, { x: 300, y: 288 }],
      at: { x: 352, y: 168 },
      loop: true,
      state: 'searching',
      suspicion: 45,
      speech: "Who's by the spools?",
      coneAngle: 0.5,
    },
    {
      name: 'LUNE',
      route: [{ x: 66, y: 380 }, { x: 196, y: 380 }, { x: 196, y: 486 }, { x: 66, y: 486 }],
      loop: true,
      coneAngle: 0,
      lampLighter: true,
    },
    { name: 'FENN', route: [{ x: 606, y: 108 }, { x: 728, y: 108 }, { x: 728, y: 198 }, { x: 606, y: 198 }], loop: true, coneAngle: 2.2 },
    { name: 'ODO', route: [{ x: 616, y: 428 }, { x: 736, y: 428 }, { x: 736, y: 506 }, { x: 616, y: 506 }], loop: true, coneAngle: Math.PI },
  ],
  bales: [
    [80, 108, 3], [196, 108, 2], [70, 470, 2], [336, 470, 3], [470, 470, 2],
    [612, 92, 2], [700, 92, 3], [612, 262, 2], [580, 350, 2], [612, 420, 3], [700, 512, 2],
  ],
  rugs: [{ x: 120, y: 150, w: 80, h: 50 }, { x: 660, y: 470, w: 60, h: 40 }],
  looms: [{ x: 340, y: 352, w: 60, h: 26 }, { x: 440, y: 352, w: 60, h: 26 }, { x: 360, y: 420, w: 60, h: 26 }],
  lanterns: [
    { x: 150, y: 200 }, { x: 120, y: 420 }, { x: 420, y: 250 }, { x: 670, y: 150 },
    { x: 720, y: 300 }, { x: 660, y: 470 }, { x: 240, y: 120 },
  ],
  lamps: [
    { x: 150, y: 200, lit: true }, { x: 420, y: 250, lit: true }, { x: 670, y: 150, lit: true }, { x: 660, y: 470, lit: true },
  ],
  loot: [
    { x: 260, y: 200, amount: 75, label: 'silk' },
    { x: 640, y: 300, amount: 100, label: 'silk' },
    { x: 620, y: 200, amount: 50, label: 'silk' },
    { x: 240, y: 440, amount: 50, label: 'silk' },
  ],
  silkTotal: 4,
  bells: [{ a: 'FENN', b: 'ODO', seconds: 56 }],
  loomBeat: 1.5,
  cart: null,
  sluice: null,
  brassEye: null,
  boards: [{ x: 340, y: 470, w: 120, h: 30 }],
  tutorial: null,
};
