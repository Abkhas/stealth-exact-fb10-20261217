// The badges above heads and the speech bubbles beside them: NEAR MISS,
// SEEN!, CLATTER, IN THE HUSH, a warden's HMM or ? or !, all drawn as small
// pill labels in the mill's own colours.

import { PALETTE, withAlpha } from '../palette.js';
import { FONTS, text, measure } from './text.js';
import { roundRect } from './panel.js';

const TONE = {
  amber: { bg: 'rgba(255,190,90,0.14)', fg: PALETTE.amber, edge: withAlpha(PALETTE.amber, 0.6) },
  green: { bg: 'rgba(126,231,135,0.12)', fg: PALETTE.hush, edge: withAlpha(PALETTE.hush, 0.6) },
  red: { bg: 'rgba(255,90,106,0.16)', fg: PALETTE.alarm, edge: withAlpha(PALETTE.alarm, 0.7) },
  dark: { bg: 'rgba(0,0,0,0.5)', fg: PALETTE.dimGold, edge: withAlpha(PALETTE.dimGold, 0.5) },
};

/** One pill; returns its width so a stack can centre. */
export function badge(ctx, x, y, label, tone = 'amber') {
  const t = TONE[tone] ?? TONE.amber;
  ctx.save();
  ctx.font = FONTS.small;
  const w = measure(ctx, label) + 10;
  const h = 12;
  roundRect(ctx, x - w / 2, y - h / 2, w, h, 5);
  ctx.fillStyle = t.bg;
  ctx.fill();
  ctx.strokeStyle = t.edge;
  ctx.lineWidth = 1;
  ctx.stroke();
  text(ctx, label, x, y + 3, { font: FONTS.small, color: t.fg, align: 'center' });
  ctx.restore();
  return w;
}

/** A stack of pills above an actor. */
export function drawBadges(ctx, actor, extra = []) {
  const list = [...(actor.badges ?? []), ...extra];
  if (!list.length) return;
  let y = actor.y - 26;
  for (const b of list) {
    badge(ctx, actor.x, y, b.text, b.tone);
    y -= 14;
  }
}

/** The warden's speech: HMM when searching, ? when puzzled, ! when seen. */
export function drawSpeech(ctx, w, time) {
  if (!w.speech) return;
  const bob = Math.sin(time * 3 + w.x * 0.1) * 1.5;
  badge(ctx, w.x, w.y - 34 + bob, w.speech, w.state === 'seen' ? 'red' : 'dark');
}
