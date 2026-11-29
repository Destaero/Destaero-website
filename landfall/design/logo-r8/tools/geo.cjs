// geometry helpers on the 48 grid. Angles in degrees, screen coords (y down), 0 = right, 90 = down.
const R = (n) => { const v = Math.round(n * 100) / 100; return Object.is(v, -0) ? '0' : String(v); };
const rad = (a) => (a * Math.PI) / 180;
const pt = (cx, cy, r, a) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))];
const P = (p) => `${R(p[0])} ${R(p[1])}`;

function circle(cx, cy, r) {
  return `M${R(cx - r)} ${R(cy)}A${R(r)} ${R(r)} 0 1 0 ${R(cx + r)} ${R(cy)}A${R(r)} ${R(r)} 0 1 0 ${R(cx - r)} ${R(cy)}Z`;
}
// band between two concentric radii, a0 -> a1 clockwise. caps: 'flat' | 'round'
function band(cx, cy, r1, r2, a0, a1, caps = 'flat') {
  const large = (a1 - a0) % 360 > 180 ? 1 : 0;
  const o0 = pt(cx, cy, r2, a0), o1 = pt(cx, cy, r2, a1), i1 = pt(cx, cy, r1, a1), i0 = pt(cx, cy, r1, a0);
  const h = (r2 - r1) / 2;
  if (caps === 'round') {
    return `M${P(o0)}A${R(r2)} ${R(r2)} 0 ${large} 1 ${P(o1)}A${R(h)} ${R(h)} 0 0 1 ${P(i1)}A${R(r1)} ${R(r1)} 0 ${large} 0 ${P(i0)}A${R(h)} ${R(h)} 0 0 1 ${P(o0)}Z`;
  }
  return `M${P(o0)}A${R(r2)} ${R(r2)} 0 ${large} 1 ${P(o1)}L${P(i1)}A${R(r1)} ${R(r1)} 0 ${large} 0 ${P(i0)}Z`;
}
function rrect(x, y, w, h, r) {
  return `M${R(x + r)} ${R(y)}H${R(x + w - r)}A${R(r)} ${R(r)} 0 0 1 ${R(x + w)} ${R(y + r)}V${R(y + h - r)}A${R(r)} ${R(r)} 0 0 1 ${R(x + w - r)} ${R(y + h)}H${R(x + r)}A${R(r)} ${R(r)} 0 0 1 ${R(x)} ${R(y + h - r)}V${R(y + r)}A${R(r)} ${R(r)} 0 0 1 ${R(x + r)} ${R(y)}Z`;
}
function poly(pts) { return 'M' + pts.map(P).join('L') + 'Z'; }
// rotate/translate a list of points
function xf(pts, { rot = 0, ox = 0, oy = 0, tx = 0, ty = 0 }) {
  const c = Math.cos(rad(rot)), s = Math.sin(rad(rot));
  return pts.map(([x, y]) => { const dx = x - ox, dy = y - oy; return [ox + dx * c - dy * s + tx, oy + dx * s + dy * c + ty]; });
}
module.exports = { R, rad, pt, P, circle, band, rrect, poly, xf };
