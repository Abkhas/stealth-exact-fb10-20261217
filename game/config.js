// The one tuning table: the 1024x640 stage, the HUD geometry measured from the
// reference screenshots, and the bodies' speeds and senses. Every module reads
// its numbers from here, so a layout change is one edit, never a hunt.

export const STAGE = { width: 1024, height: 640 };

export const LAYOUT = {
  header: {
    band: { x: 0, y: 4, w: 1024, h: 38 },
    levelPlate: { x: 4, y: 4, w: 232, h: 38 },
    brand: { cx: 278, cy: 27 },
    alarm: { x: 322, y: 4, w: 290, h: 38 },
    timer: { x: 616, y: 4, w: 214, h: 38 },
    roundCentre: { x: 20, y: 23, r: 11 },
    levelName: { x: 38, y: 22 },
    objective: { x: 38, y: 36 },
    alarmLabel: { x: 332, y: 27 },
    alarmBar: { x: 382, y: 14, w: 150, h: 16 },
    alarmPercent: { x: 602, y: 22 },
    alarmWord: { x: 602, y: 36 },
    timerText: { x: 626, y: 32 },
    loot: { x: 820, y: 30 },
  },
  rail: {
    x: 836,
    w: 184,
    top: 4,
    bottom: 636,
    state: { x: 836, y: 4, w: 184, h: 64 },
    meters: { x: 836, y: 72, w: 184, h: 74 },
    wardens: { x: 836, y: 150, w: 184, h: 92 },
    legend: { x: 836, y: 246, w: 184, h: 132 },
    onSite: { x: 836, y: 382, w: 184, h: 78 },
    rounds: { x: 836, y: 464, w: 184, h: 92 },
    padding: 8,
    rowHeight: 17,
    headingDrop: 16,
  },
  playfield: { x: 4, y: 46, w: 826, h: 540 },
  footer: {
    x: 4,
    y: 590,
    w: 826,
    h: 46,
    slots: [4, 94, 184],
    slotW: 86,
    hands: { x: 274, w: 214 },
    active: { x: 492, w: 338 },
    nameBaseline: 612,
    priceBaseline: 630,
  },
};

export const PLAYER = {
  radius: 7,
  walkSpeed: 112,
  sneakSpeed: 54,
  tiptoeFactor: 0.48,
  ringRadius: 13,
  stepNoiseWalk: 1,
  stepNoiseSneak: 0.34,
};

export const WARDEN = {
  radius: 7,
  bodyRadius: 9,
  patrolSpeed: 38,
  searchSpeed: 58,
  coneLength: 230,
  coneHalfAngle: (28 * Math.PI) / 180,
  lanternRadius: 46,
  waypointPause: 0.8,
  turnRate: 2.6,
  hearingRadius: 120,
};

export const DETECTION = {
  riseNear: 62,
  riseFar: 22,
  riseInLight: 1.35,
  riseClatter: 1.25,
  riseConeEdge: 0.4,
  decay: 16,
  seenAt: 100,
  huntingAt: 55,
  nearMissWidth: 14,
  nearMissAlarm: 2.5,
  seenAlarm: 14,
  alarmDecay: 3.2,
  maxAlarm: 100,
};

export const FOOTFALL = {
  clatterThreshold: 0.55,
  softDecay: 1.6,
  walkRise: 0.9,
  sneakRise: 0.22,
};

export const NOISE = {
  ringLife: 1.1,
  spoolLife: 1.4,
  spoolRadius: 70,
  loomMaskSeconds: 1.5,
};

export const TOOLS = {
  spool: { name: 'Spool', price: 25, function: 'Toss it: the clatter draws a warden.' },
  lint: { name: 'Lint', price: 150, function: 'Smoke the lamp: the hush holds a breath longer.' },
  pick: { name: 'Pick', price: 75, function: 'Hold it to a lock: the tumblers give.' },
};

export const TOOL_ORDER = ['spool', 'lint', 'pick'];

export const BADGE = { h: 16, gap: 3, text: 10 };

export const SPEECH = { h: 20, radius: 4, tail: 5, text: 11 };

export const ROOM = {
  wall: 12,
  plateH: 18,
  plateText: 11,
  baleUnit: { w: 26, h: 16 },
  lanternGlow: 46,
};

export const CAMPAIGN = {
  rounds: 7,
  wardens: 29,
  systems: 6,
};

export const STEP = 1 / 60;
