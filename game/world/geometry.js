// Geometry for the maze: rectangles, segments and small helpers shared by
// collision, raycasting and the renderer. Points are {x, y}; rects are
// {x, y, w, h} with the origin at the top-left.

/** Distance between two points. */
export function distance(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

/** Angle of the vector from a to b, in radians, wrapped to [-PI, PI]. */
export function angleTo(a, b) {
  return Math.atan2(b.y - a.y, b.x - a.x);
}

/** Smallest absolute difference between two angles. */
export function angleDelta(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return Math.abs(d);
}

/** Is a point inside a rect, with an optional margin inward (negative grows it)? */
export function pointInRect(p, r, margin = 0) {
  return p.x >= r.x + margin && p.x <= r.x + r.w - margin && p.y >= r.y + margin && p.y <= r.y + r.h - margin;
}

/** A circle against a rect: does the circle of radius r at p overlap the rect? */
export function circleHitsRect(p, radius, rect) {
  const cx = Math.max(rect.x, Math.min(p.x, rect.x + rect.w));
  const cy = Math.max(rect.y, Math.min(p.y, rect.y + rect.h));
  const dx = p.x - cx;
  const dy = p.y - cy;
  return dx * dx + dy * dy < radius * radius;
}

/** Segment intersection, returning the nearest parameter t in [0,1] or null. */
export function segmentHit(ax, ay, bx, by, cx, cy, dx, dy) {
  const rX = bx - ax;
  const rY = by - ay;
  const sX = dx - cx;
  const sY = dy - cy;
  const denom = rX * sY - rY * sX;
  if (Math.abs(denom) < 1e-9) return null;
  const t = ((cx - ax) * sY - (cy - ay) * sX) / denom;
  const u = ((cx - ax) * rY - (cy - ay) * rX) / denom;
  if (t < 0 || t > 1 || u < 0 || u > 1) return null;
  return t;
}

/** The four edges of a rect as segments [x1,y1,x2,y2]. */
export function rectEdges(r) {
  return [
    [r.x, r.y, r.x + r.w, r.y],
    [r.x + r.w, r.y, r.x + r.w, r.y + r.h],
    [r.x + r.w, r.y + r.h, r.x, r.y + r.h],
    [r.x, r.y + r.h, r.x, r.y],
  ];
}

/** A rect centred on a point. */
export function rectAt(cx, cy, w, h) {
  return { x: cx - w / 2, y: cy - h / 2, w, h };
}

/** Linear interpolation. */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/** Clamp a value. */
export function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}
