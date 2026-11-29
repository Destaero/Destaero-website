/* =====================================================================
   Landfall (working name, a placeholder): geometry for the seasonal
   garlands (components/season/Garland.tsx). A garland is a chain of
   quadratic curves (a wire, a twine or a branch); things hang off it at
   even spacing along its length. Pure functions, no randomness except
   the seeded rng below, so the server and the browser draw the same.
   ===================================================================== */
export type Pt = { x: number; y: number };
export type Quad = { a: Pt; c: Pt; b: Pt };

const r1 = (n: number) => Math.round(n * 10) / 10;

export function point(q: Quad, t: number): Pt {
  const u = 1 - t;
  return { x: u * u * q.a.x + 2 * u * t * q.c.x + t * t * q.b.x, y: u * u * q.a.y + 2 * u * t * q.c.y + t * t * q.b.y };
}

function slope(q: Quad, t: number): Pt {
  const u = 1 - t;
  return { x: 2 * u * (q.c.x - q.a.x) + 2 * t * (q.b.x - q.c.x), y: 2 * u * (q.c.y - q.a.y) + 2 * t * (q.b.y - q.c.y) };
}

/* the SVG path of a chain of curves (each starts where the last ended) */
export function pathOf(qs: Quad[]): string {
  if (!qs.length) return '';
  return `M${r1(qs[0].a.x)} ${r1(qs[0].a.y)}` + qs.map((q) => ` Q${r1(q.c.x)} ${r1(q.c.y)} ${r1(q.b.x)} ${r1(q.b.y)}`).join('');
}

/* A spot on the wire:
   hang  - degrees to turn a shape drawn pointing straight down so it hangs off the wire (between the wire's
           downward normal and straight down, as a bulb on a flex does);
   along - degrees of the wire's direction, read left to right (for flags and leaves that lie along it);
   k     - its index, for cycling colours. */
export type Spot = { x: number; y: number; hang: number; along: number; k: number };

export function spots(qs: Quad[], gap: number, offset = gap / 2): Spot[] {
  const out: Spot[] = [];
  const N = 80;
  let next = offset, run = 0, k = 0;
  for (const q of qs) {
    let prev = point(q, 0);
    for (let i = 1; i <= N; i++) {
      const p = point(q, i / N);
      const seg = Math.hypot(p.x - prev.x, p.y - prev.y);
      while (seg > 0 && run + seg >= next) {
        const t = (i - 1 + (next - run) / seg) / N;
        const at = point(q, t), s = slope(q, t);
        const len = Math.hypot(s.x, s.y) || 1;
        let tx = s.x / len, ty = s.y / len;
        if (tx < 0) { tx = -tx; ty = -ty; }
        /* with tx >= 0 the normal (-ty, tx) points down the page */
        const dx = -ty * 0.55, dy = tx * 0.55 + 0.45;
        out.push({ x: at.x, y: at.y, hang: (Math.atan2(-dx, dy) * 180) / Math.PI, along: (Math.atan2(ty, tx) * 180) / Math.PI, k: k++ });
        next += gap;
      }
      run += seg;
      prev = p;
    }
  }
  return out;
}

/* a sagging swag across a width: n scallops pinned at y = top, each dipping by sag at its middle */
export function swag(width: number, n: number, top: number, sag: number, overhang = 8): { quads: Quad[]; dips: Pt[] } {
  const quads: Quad[] = [];
  const dips: Pt[] = [];
  const span = (width + overhang * 2) / n;
  for (let i = 0; i < n; i++) {
    const x0 = -overhang + span * i, x1 = x0 + span;
    quads.push({ a: { x: x0, y: top }, c: { x: (x0 + x1) / 2, y: top + sag * 2 }, b: { x: x1, y: top } });
    dips.push({ x: (x0 + x1) / 2, y: top + sag });
  }
  return { quads, dips };
}

/* A quarter of an ellipse round one of the hero's top corners, as a chain of curves: the hero garlands. It runs
   from just above the top edge (y < 0, so the wire comes in from above the screen) round to just past the side
   edge. cx, cy is the corner; a and b are how far it reaches along the top and down the side; dir is 1 for the
   left corner (the curve lies right of cx) and -1 for the right. Each piece's control point is where the
   ellipse's tangents at its two ends meet, so the chain follows the ellipse closely. */
export function cornerArc(cx: number, cy: number, a: number, b: number, dir: 1 | -1, over = 10, pieces = 6): Quad[] {
  const from = -Math.asin(Math.min(0.9, over / b));
  const to = Math.PI / 2 + Math.asin(Math.min(0.9, over / a));
  const at = (t: number): Pt => ({ x: cx + dir * a * Math.cos(t), y: cy + b * Math.sin(t) });
  const out: Quad[] = [];
  for (let i = 0; i < pieces; i++) {
    const t1 = from + ((to - from) * i) / pieces, t2 = from + ((to - from) * (i + 1)) / pieces;
    const m = (t1 + t2) / 2, h = (t2 - t1) / 2;
    out.push({ a: at(t1), c: { x: cx + (dir * a * Math.cos(m)) / Math.cos(h), y: cy + (b * Math.sin(m)) / Math.cos(h) }, b: at(t2) });
  }
  return out;
}

/* a small seeded random (mulberry32): the same garland on every render */
export function rng(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
