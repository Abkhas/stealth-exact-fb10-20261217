// The mill's colours, sampled from the reference sheets: brown-black field,
// gold-brown UI lines, warm lantern amber, hush green, alarm pink, and the one
// cold note in the whole game, the cyan canal door.

export const PALETTE = {
  page: '#060403',
  voidDark: '#0d0908',
  voidLight: '#151011',
  wall: '#33231a',
  wallEdge: '#96794b',
  wallTop: '#7a6238',
  floor: '#1d1512',
  floorA: '#1d1512',
  floorB: '#181110',
  corridor: '#1a1310',
  panel: '#14100c',
  panelDark: '#100b0d',
  border: '#7a6238',
  borderDim: '#4a3a22',
  gold: '#d8b878',
  paleGold: '#e8d9ae',
  dimGold: '#9a8256',
  cream: '#e6ddc8',
  bright: '#f6e9c8',
  muted: '#a99a7d',
  amber: '#ffbe5a',
  amberCone: 'rgba(255,190,90,0.20)',
  amberCore: 'rgba(255,214,140,0.28)',
  red: '#ff5a6a',
  redCone: 'rgba(255,60,70,0.30)',
  hush: '#7ee787',
  hushBadge: '#1d3a24',
  alarm: '#ff5a6a',
  footfall: '#ff4d8d',
  exit: '#39d5e8',
  canal: '#39d5e8',
  pink: '#ff4d8d',
  rug: '#3a2a4a',
  rugLine: '#5a4270',
  baleCream: '#cfc8b8',
  baleBlue: '#8fa3b8',
  baleStrap: '#3a3128',
  warden: '#4a2420',
  wardenCoat: '#5e2e26',
  player: '#d8c8a8',
  playerCoat: '#3f5a3a',
  white: '#fffdf4',
  dark: '#1a1210',
};

/** A colour with an alpha, as an rgba() string: hexIn('#ffbe5a', 0.2). */
export function withAlpha(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}
