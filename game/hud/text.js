// Type in the mill: two faces (a condensed sans for labels, a small caps for
// numbers) and one helper that sets, measures and letter-spaces a string.

export const FONTS = {
  label: '500 9px "Segoe UI", "Helvetica Neue", Arial, sans-serif',
  labelBold: '700 9px "Segoe UI", "Helvetica Neue", Arial, sans-serif',
  number: '700 13px "Consolas", "SF Mono", Menlo, monospace',
  numberBig: '700 22px "Consolas", "SF Mono", Menlo, monospace',
  name: '700 11px "Segoe UI", "Helvetica Neue", Arial, sans-serif',
  room: '600 8px "Segoe UI", "Helvetica Neue", Arial, sans-serif',
  title: '700 34px "Segoe UI", "Helvetica Neue", Arial, sans-serif',
  small: '500 8px "Segoe UI", "Helvetica Neue", Arial, sans-serif',
  mono: '600 10px "Consolas", "SF Mono", Menlo, monospace',
};

export function text(ctx, str, x, y, { font = FONTS.label, color = '#e9c982', align = 'left', baseline = 'alphabetic', spacing = 0, alpha = 1 } = {}) {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = spacing ? 'left' : align;
  ctx.textBaseline = baseline;
  ctx.globalAlpha *= alpha;
  if (!spacing) {
    ctx.fillText(str, x, y);
    ctx.restore();
    return;
  }
  const total = measure(ctx, str, spacing);
  let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  for (const ch of str) {
    ctx.fillText(ch, cx, y);
    cx += ctx.measureText(ch).width + spacing;
  }
  ctx.restore();
}

export function measure(ctx, str, spacing = 0) {
  ctx.save();
  const w = ctx.measureText(str).width + spacing * Math.max(0, str.length - 1);
  ctx.restore();
  return w;
}

export function ellipsize(str, max) {
  if (str.length <= max) return str;
  return `${str.slice(0, Math.max(0, max - 1))}…`;
}
