// Destaero logo concepts, round 8. Every mark is drawn on one 48 grid with solid
// shapes only (no ids, masks, clipPaths or gradients). Each part has a role:
//   ink    navy on light grounds, white on the photo and the navy footer
//   land   cyan on light, bright cyan on dark (the arrival colour)
//   action action blue on every ground (Glidepath's island only)
const { R, pt, P, circle, band, rrect, poly, xf } = require('./geo.cjs');

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// ---------- 1 Glidepath: the current mark, exactly as shipped in round 6
const glidepath = {
  slug: 'glidepath',
  name: 'Glidepath',
  tag: 'Current mark',
  idea: 'The mark the site uses now, unchanged: a descent arc comes in to land beside an island, over two bands of sea.',
  parts: [
    { d: 'M0 4.6A29 29 0 0 1 28.1 26.43L20.42 28.39A23.76 23.76 0 0 0 0 10Z', c: 'ink' },
    { d: 'M30 30.4A9 9 0 0 1 48 30.4Z', c: 'action' },
    { d: 'M2.5 33H45.5A2.5 2.5 0 0 1 45.5 38H2.5A2.5 2.5 0 0 1 2.5 33ZM9.9 40.6H38.1A1.9 1.9 0 0 1 38.1 44.4H9.9A1.9 1.9 0 0 1 9.9 40.6Z', c: 'land' },
  ],
  fav: [
    { d: 'M0 6A28 28 0 0 1 26.55 25.1L17.52 28.13A20.07 20.07 0 0 0 0 14Z', c: 'ink' },
    { d: 'M27 33A10.5 10.5 0 0 1 48 33Z', c: 'action' },
    { d: 'M3 36H45A3 3 0 0 1 45 42H3A3 3 0 0 1 3 36Z', c: 'land' },
  ],
  favNote: 'Round 6 favicon cut: heavier arc, bigger island, one band of sea.',
  baseline: 33, // as in round 6: the word's baseline on the shore (the top of the first band of sea)
};

// ---------- 2 Window seat: an aircraft window, the land tilting into view as you bank in.
// (A drawn blind was tried and dropped: its straight edge turned the opening into a cup.)
function windowSeat({ x, y, w, h, rr, f, g, yl, yr }) {
  const ix = x + f, iy = y + f, iw = w - 2 * f, ih = h - 2 * f, ir = rr - f;
  const open = rrect(ix, iy, iw, ih, ir);
  const lx = ix + g, lw = iw - 2 * g, lb = iy + ih - g, lr = ir - g;
  if (yr > lb - lr) throw new Error('window: the horizon must meet the straight side');
  const land = `M${R(lx)} ${R(yl)}L${R(lx + lw)} ${R(yr)}V${R(lb - lr)}A${R(lr)} ${R(lr)} 0 0 1 ${R(lx + lw - lr)} ${R(lb)}H${R(lx + lr)}A${R(lr)} ${R(lr)} 0 0 1 ${R(lx)} ${R(lb - lr)}Z`;
  return [
    { d: rrect(x, y, w, h, rr) + open, c: 'ink', rule: 'evenodd' },
    { d: land, c: 'land' },
  ];
}
const seat = {
  slug: 'window-seat',
  name: 'Window seat',
  tag: 'New',
  idea: 'The view from the window seat as you bank in to land: the horizon tilts and your destination comes into view.',
  // outer window 30 x 42, corner r 13.5 (an aircraft window, 0.45 of its width); frame 4.5;
  // the land sits 2.4 inside the frame, its horizon falling 7.6 across the 16.2 view (25 degrees, a banking turn)
  parts: windowSeat({ x: 9, y: 3, w: 30, h: 42, rr: 13.5, f: 4.5, g: 2.4, yl: 23, yr: 30.6 }),
  // 16px cut: wider window, a 6 frame (2px at 16), a bigger gap, the same bank
  fav: windowSeat({ x: 6, y: 1, w: 36, h: 46, rr: 15, f: 6, g: 3, yl: 21.5, yr: 30.5 }),
  favNote: 'Wider window, frame 6 (2px at 16), bigger gaps, the same bank.',
};

// ---------- 3 Route: the site's own route line, open ring to cyan arrival dot
function routeMark() {
  // the ring leaves from above the centre line (192 degrees) and the dot lands below it (366): the route
  // climbs out short and comes down long, so it reads as a flight landing, not a symmetric bridge
  const cx = 23.2, cy = 29.4, rc = 17, h = 3.3, gap = 2.4;
  const ringR = 5.8, holeR = 2.5, dotR = 7.3;
  const dep = pt(cx, cy, rc, 192), arr = pt(cx, cy, rc, 366);
  const clear = (a, c, r) => { for (let k = 0; k <= 24; k++) { if (dist(pt(cx, cy, rc - h + (2 * h * k) / 24, a), c) < r + gap) return false; } return true; };
  let a0 = 192; while (!clear(a0, dep, ringR)) a0 += 0.05;
  let a1 = 366; while (!clear(a1, arr, dotR)) a1 -= 0.05;
  return [
    { d: band(cx, cy, rc - h, rc + h, a0, a1), c: 'ink' },
    { d: circle(dep[0], dep[1], ringR) + circle(dep[0], dep[1], holeR), c: 'ink', rule: 'evenodd' },
    { d: circle(arr[0], arr[1], dotR), c: 'land' },
  ];
}
function routeFav() {
  // no ring at 16px: the arc rises from a flat foot, 9.5 thick, and lands in a bigger dot
  const cx = 21.6, cy = 29.4, rc = 15.2, h = 4.75, gap = 2.6, dotR = 9.6;
  const arr = pt(cx, cy, rc, 360);
  let a1 = 360; const clear = (a) => { for (let k = 0; k <= 24; k++) { if (dist(pt(cx, cy, rc - h + (2 * h * k) / 24, a), arr) < dotR + gap) return false; } return true; };
  while (!clear(a1)) a1 -= 0.05;
  return [
    { d: band(cx, cy, rc - h, rc + h, 180, a1), c: 'ink' },
    { d: circle(arr[0], arr[1], dotR), c: 'land' },
  ];
}
const route = {
  slug: 'route',
  name: 'Route',
  tag: 'New',
  idea: 'The route line the site draws on every flight: it leaves an open ring and lands in the cyan arrival dot.',
  parts: routeMark(),
  fav: routeFav(),
  favNote: 'No ring at 16px: a flat foot, a heavier arc and a bigger dot.',
  lockScale: 1.2, // a wide, low mark: drawn a little larger beside the word
};

// ---------- 4 Wing pin: a map pin with the camber of a wing section, leaning in
function wingPin({ rot = -14, r = 13.2, tail = [4, 31.5], holeR = 6.4, dotR = 3.9, fill = 44 } = {}) {
  // upright: head centre (0,0); the left side bulges like a wing's upper surface, the right side is flatter
  const T = tail;
  const L1 = [-3.5, 24], L2 = [-r, 13], L = [-r, 0], Rt = [r, 0], R1 = [r, 8], R2 = [10.5, 19];
  // sample to find the bounding box after rotation, then scale to `fill` tall and centre on 24,24
  const cub = (p0, p1, p2, p3) => { const o = []; for (let i = 0; i <= 40; i++) { const t = i / 40, u = 1 - t; o.push([u*u*u*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t*t*t*p3[0], u*u*u*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t*t*t*p3[1]]); } return o; };
  const top = []; for (let a = 180; a <= 360; a += 2) top.push(pt(0, 0, r, a));
  const samp = xf([...cub(T, L1, L2, L), ...top, ...cub(Rt, R1, R2, T)], { rot });
  const xs = samp.map(p => p[0]), ys = samp.map(p => p[1]);
  const s = fill / (Math.max(...ys) - Math.min(...ys));
  const bx = (Math.min(...xs) + Math.max(...xs)) / 2, by = (Math.min(...ys) + Math.max(...ys)) / 2;
  const map = (p) => { const q = xf([p], { rot })[0]; return [24 + (q[0] - bx) * s, 24 + (q[1] - by) * s]; };
  const [t, l1, l2, l, rt, r1, r2, c0] = [T, L1, L2, L, Rt, R1, R2, [0, 0]].map(map);
  const rs = r * s;
  const body = `M${P(t)}C${P(l1)} ${P(l2)} ${P(l)}A${R(rs)} ${R(rs)} 0 0 1 ${P(rt)}C${P(r1)} ${P(r2)} ${P(t)}Z`;
  return [
    { d: body + circle(c0[0], c0[1], holeR * s), c: 'ink', rule: 'evenodd' },
    { d: circle(c0[0], c0[1], dotR * s), c: 'land' },
  ];
}
const pin = {
  slug: 'wing-pin',
  name: 'Wing pin',
  tag: 'New',
  idea: 'A map pin drawn with the curve of a wing section, leaning in as it comes down on the destination.',
  parts: wingPin({ fill: 40 }),
  fav: wingPin({ fill: 46, holeR: 7.2, dotR: 4.4 }),
  favNote: 'Fills the square, with a bigger hole and dot.',
};

// ---------- 5 Windsock: the airfield windsock, striped navy and cyan
function windsock({ pole, A, B, hm, ht, cuts, gap }) {
  const L = dist(A, B); const ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L; const nx = -uy, ny = ux;
  const at = (t, sd) => { const hh = hm + (ht - hm) * t; return [A[0] + ux * L * t + nx * hh * sd, A[1] + uy * L * t + ny * hh * sd]; };
  const g = gap / L; const n = cuts.length - 1;
  const parts = [{ d: rrect(...pole), c: 'ink' }];
  for (let i = 0; i < n; i++) {
    const t0 = cuts[i] + (i ? g / 2 : 0), t1 = cuts[i + 1] - (i < n - 1 ? g / 2 : 0);
    parts.push({ d: poly([at(t0, -1), at(t1, -1), at(t1, 1), at(t0, 1)]), c: i % 2 ? 'land' : 'ink' });
  }
  return parts;
}
const sock = {
  slug: 'windsock',
  name: 'Windsock',
  tag: 'New, wildcard',
  idea: 'The windsock on the airfield where you land: a welcome, and it points the way, straight at the name.',
  parts: windsock({ pole: [2.8, 5, 4.6, 38.6, 2.3], A: [9.8, 14], B: [45.2, 23], hm: 9.4, ht: 3.6, cuts: [0, 0.29, 0.55, 0.79, 1], gap: 2.2 }),
  fav: windsock({ pole: [1.5, 3, 6.4, 42, 3.2], A: [10.4, 13.5], B: [46.8, 23.5], hm: 11.2, ht: 4.6, cuts: [0, 0.3, 0.56, 0.79, 1], gap: 2.8 }),
  favNote: 'A heavier pole and a fatter sock with wider gaps.',
};

module.exports = [glidepath, seat, route, pin, sock];
