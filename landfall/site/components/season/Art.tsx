/* =====================================================================
   Destaero: the seasonal drawings
   Original drawings for the seasonal layer, all decorative. Two kinds:
   - pieces drawn into a garland's SVG, each with its hang point at 0,0
     and pointing down (Bulb, Lantern, Edison, Stocking, Cane, SwingTag);
   - small standalone SVGs placed on the page (HollySprig, CandyCane).
   Round 8 (Varun: the candy cane "is not realistic", the stockings "are
   not designed well"): the cane is a bent tube with helical stripes,
   shaded as a cylinder lit from the top left, and it hangs tilted the
   way its weight pulls it; the stockings are knitted (a stitch texture,
   a patterned band, heel and toe in a second colour) under a fur cuff,
   hung by a loop.
   Round 8b (Varun: the spring and fall branches "don't look real";
   "the Christmas is the best thing", build on it): every theme now hangs
   real things from a wire, as Christmas does. Spring: paper lanterns,
   lit from inside, their wire hoops showing through the paper. Fall:
   Edison bulbs, clear glass round a glowing zig-zag filament. Black
   Friday: a black card swing tag on a cotton string, with a metal eyelet
   and a little barcode.
   The colours are each theme's own: the named exception in
   app/styles/tokens.css, "Seasonal themes". They never colour anything a
   visitor reads or presses. Motion lives in app/styles/season.css.
   ===================================================================== */
'use client';
import { useId } from 'react';
import { rng } from './geometry';

export const LIGHTS = ['#FF4D57', '#3DDC84', '#FFF3D6', '#4CCFF2', '#FFC94D'];
export const AUTUMN = ['#D9532B', '#E8833A', '#B8322A', '#E9B44C', '#A0592F'];
export const PETALS = ['#F8BBD0', '#FFD6E2', '#F4A6BF', '#FFFFFF'];
export const CONFETTI = ['#FFD27A', '#FFF4D6', '#7FE3FF', '#FFB347', '#FFFFFF'];
/* paper lanterns: the paper's colour, and its shade where the paper turns away from the light inside */
export const LANTERNS: { c: string; e: string }[] = [
  { c: '#F6BDCB', e: '#D9879F' }, { c: '#BFE6D2', e: '#7FBF9F' }, { c: '#FFE3A8', e: '#E2AE5C' },
  { c: '#CADFF7', e: '#8BB0DD' }, { c: '#FFF6EA', e: '#DCCBB2' }
];

const vars = (d: number, w: number) => ({ ['--d' as string]: `${d.toFixed(2)}s`, ['--w' as string]: `${w.toFixed(2)}s` }) as React.CSSProperties;

const GLASS = 'M0 4.4C3.7 4.4 4.7 8.9 4.3 11.2 3.9 13.9 2.1 15.4 0 15.4-2.1 15.4-3.9 13.9-4.3 11.2-4.7 8.9-3.7 4.4 0 4.4Z';

/* the glow behind each bulb colour: one radial gradient per colour, ids from the garland */
export function GlowDefs({ id, colours }: { id: string; colours: string[] }) {
  return (
    <defs>
      {colours.map((c, i) => (
        <radialGradient key={c} id={`${id}-g${i}`}>
          <stop offset="0" stopColor={c} stopOpacity=".85" />
          <stop offset=".45" stopColor={c} stopOpacity=".32" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </radialGradient>
      ))}
    </defs>
  );
}

/* a C9 bulb: socket, glass, a highlight, its glow; the dim layer darkens it when the animation turns it down */
export function Bulb({ colour, glow, size = 1, blink, d, w }: { colour: string; glow: string; size?: number; blink?: boolean; d: number; w: number }) {
  return (
    <g className={`lf-bulb${blink ? ' -blink' : ''}`} style={vars(d, w)} transform={size !== 1 ? `scale(${size})` : undefined}>
      <circle className="lf-bulb__glow" cx="0" cy="10.6" r="13" fill={`url(#${glow})`} />
      <rect x="-2.3" y="0" width="4.6" height="5.4" rx="1.1" fill="#22302A" />
      <path d={GLASS} fill={colour} />
      <path className="lf-bulb__dim" d={GLASS} fill="#081109" />
      <ellipse cx="-1.5" cy="9" rx=".95" ry="2.3" fill="#fff" opacity=".72" />
    </g>
  );
}

/* ---- spring: a paper lantern ----
   Paper round a wire frame, a small bulb inside: brightest at the middle and a deeper shade at the rim, the front
   halves of the wire hoops showing through, a dark ring at the top opening and light spilling from the bottom one. */
export function LanternDefs({ id }: { id: string }) {
  return (
    <defs>
      {LANTERNS.map((l, i) => (
        <radialGradient key={l.c} id={`${id}-l${i}`} cx=".46" cy=".44" r=".6">
          <stop offset="0" stopColor="#FFFCF2" />
          <stop offset=".42" stopColor={l.c} stopOpacity=".92" />
          <stop offset=".82" stopColor={l.c} />
          <stop offset="1" stopColor={l.e} />
        </radialGradient>
      ))}
      <radialGradient id={`${id}-lg`}>
        <stop offset="0" stopColor="#FFE9B8" stopOpacity=".5" />
        <stop offset=".45" stopColor="#FFDCA0" stopOpacity=".16" />
        <stop offset="1" stopColor="#FFDCA0" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}
const LR = 11.5, LCY = 5 + LR;
const RIBS = [-0.6, -0.22, 0.16, 0.52].map((k) => {
  const y = LCY + LR * k, rx = LR * Math.sqrt(1 - k * k);
  return `M${(-rx).toFixed(2)} ${y.toFixed(2)}A${rx.toFixed(2)} ${(rx * 0.24).toFixed(2)} 0 0 0 ${rx.toFixed(2)} ${y.toFixed(2)}`;
}).join('');
export function Lantern({ id, k, size = 1, d, w }: { id: string; k: number; size?: number; d: number; w: number }) {
  const i = k % LANTERNS.length;
  return (
    <g className="lf-lantern" style={vars(d, w)} transform={size !== 1 ? `scale(${size})` : undefined}>
      <circle className="lf-lantern__glow" cx="0" cy={LCY} r={LR * 2.5} fill={`url(#${id}-lg)`} />
      <rect x="-1.9" y="0" width="3.8" height="4.4" rx=".9" fill="#2B2724" />
      <circle cx="0" cy={LCY} r={LR} fill={`url(#${id}-l${i})`} />
      <path d={RIBS} fill="none" stroke="#4E3B2C" strokeOpacity=".18" strokeWidth=".55" />
      <ellipse cx="0" cy={LCY - LR * 0.94} rx={LR * 0.32} ry={LR * 0.1} fill="#3F342C" opacity=".8" />
      <ellipse cx="0" cy={LCY + LR * 0.96} rx={LR * 0.34} ry={LR * 0.1} fill="#FFF3D2" />
      <ellipse cx={-LR * 0.4} cy={LCY - LR * 0.38} rx={LR * 0.18} ry={LR * 0.34} fill="#FFFFFF" opacity=".32" transform={`rotate(28 ${-LR * 0.4} ${LCY - LR * 0.38})`} />
    </g>
  );
}

/* ---- fall: an Edison bulb ----
   A bronze socket, a clear glass globe with the faintest amber tint, two support wires and a zig-zag filament
   glowing amber (a soft halo round a hot core), and a highlight on the glass. */
export function EdisonDefs({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-eg`}>
        <stop offset="0" stopColor="#FFC877" stopOpacity=".62" />
        <stop offset=".4" stopColor="#FFB347" stopOpacity=".2" />
        <stop offset="1" stopColor="#FFB347" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}
const ER = 8.8, ECY = 11 + ER;
/* a short glowing coil slung between the two support wires (a zig-zag read as a letter at this size) */
const FILAMENT = `M-3.2 ${ECY + 0.4}q.4 -1.3 .8 0t.8 0t.8 0t.8 0t.8 0t.8 0t.8 0t.8 0`;
export function Edison({ id, size = 1, d, w }: { id: string; size?: number; d: number; w: number }) {
  return (
    <g className="lf-edison" style={vars(d, w)} transform={size !== 1 ? `scale(${size})` : undefined}>
      <circle className="lf-edison__glow" cx="0" cy={ECY} r="27" fill={`url(#${id}-eg)`} />
      <rect x="-3" y="0" width="6" height="7.4" rx="1.2" fill="#29221E" />
      <rect x="-3.5" y="6.6" width="7" height="3.6" rx=".9" fill="#7A6348" />
      <path d="M-3 8.1H3M-3 9.4H3" stroke="#3B2F25" strokeOpacity=".55" strokeWidth=".45" />
      <circle cx="0" cy={ECY} r={ER} fill="#FFD9A0" fillOpacity=".14" stroke="#FFF1DC" strokeOpacity=".42" strokeWidth=".6" />
      <circle className="lf-edison__fil" cx="0" cy={ECY + 0.4} r="4.6" fill="#FFB347" fillOpacity=".38" />
      <path d={`M-1.1 10.4L-3.2 ${ECY + 0.4}M1.1 10.4L3.2 ${ECY + 0.4}`} stroke="#B89A78" strokeOpacity=".7" strokeWidth=".45" fill="none" />
      <path className="lf-edison__fil" d={FILAMENT} stroke="#FFB347" strokeOpacity=".55" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" fill="none" />
      <path d={FILAMENT} stroke="#FFF0C8" strokeWidth=".85" strokeLinejoin="round" strokeLinecap="round" fill="none" />
      <path d={`M${-ER * 0.66} ${ECY + ER * 0.05}A${ER * 0.72} ${ER * 0.72} 0 0 1 ${-ER * 0.12} ${ECY - ER * 0.7}`} stroke="#FFFFFF" strokeOpacity=".55" strokeWidth=".9" strokeLinecap="round" fill="none" />
    </g>
  );
}

/* ---- Black Friday: a swing tag ----
   Matte black card, the top corners cut, a printed hairline border, the words in Graphik (live text), a little
   barcode, a metal eyelet round the punched hole, and a cotton string looped through it, knotted, and running up.
   Drawn with the knot at 0,0 and the tag below it; `lead` is how far the string runs up from the knot. */
const TW = 96, TH = 150, TC = 20, HOLE = 22;
const TAG = `M${-TW / 2 + TC} ${8}H${TW / 2 - TC}L${TW / 2} ${8 + TC}V${8 + TH - 9}Q${TW / 2} ${8 + TH} ${TW / 2 - 9} ${8 + TH}H${-TW / 2 + 9}Q${-TW / 2} ${8 + TH} ${-TW / 2} ${8 + TH - 9}V${8 + TC}Z`;
const BARS = (() => {
  const rand = rng(23);
  let d = '', x = -22;
  while (x < 22) { const bw = 0.6 + rand() * 1.8; d += `M${x.toFixed(1)} 0h${bw.toFixed(1)}v11h${(-bw).toFixed(1)}Z`; x += bw + 0.7 + rand() * 1.4; }
  return d;
})();
export function SwingTag({ lead, fade, top, bottom, d = 7, w = 0 }: { lead: number; fade: number; top: string; bottom: string; d?: number; w?: number }) {
  const hy = 8 + HOLE;
  return (
    <g className="lf-swing" style={{ ...vars(d, w), transformOrigin: `0px ${(-lead).toFixed(1)}px` }}>
      <defs>
        {/* the string fades where it passes through the header's band, as the garland wires do */}
        <linearGradient id="lf-tag-lead" gradientUnits="userSpaceOnUse" x1="0" y1={-lead} x2="0" y2={-lead + fade}>
          <stop offset="0" stopColor="#EDE6D8" stopOpacity=".3" />
          <stop offset="1" stopColor="#EDE6D8" />
        </linearGradient>
        <linearGradient id="lf-tag-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#23252D" />
          <stop offset=".45" stopColor="#111217" />
          <stop offset="1" stopColor="#08090C" />
        </linearGradient>
        <radialGradient id="lf-tag-ring" cx=".38" cy=".32" r=".75">
          <stop offset="0" stopColor="#F5F6F8" />
          <stop offset=".5" stopColor="#A9AEB8" />
          <stop offset="1" stopColor="#585D67" />
        </radialGradient>
        <filter id="lf-tag-shadow" x="-30%" y="-20%" width="160%" height="150%"><feDropShadow dx="2" dy="5" stdDeviation="4" floodColor="#03050C" floodOpacity=".55" /></filter>
      </defs>
      {/* the string: from above, down to the knot, then two strands round through the hole */}
      <path d={`M0 ${-lead}V0`} stroke="url(#lf-tag-lead)" strokeWidth="1.3" />
      <g className="lf-swing__turn">
        <g filter="url(#lf-tag-shadow)">
          <path d={`${TAG}M0 ${hy - 4.6}a4.6 4.6 0 1 0 .01 0Z`} fill="url(#lf-tag-card)" fillRule="evenodd" />
        </g>
        <path d={TAG} fill="none" stroke="#FFFFFF" strokeOpacity=".08" strokeWidth=".8" />
        <path d={`M${-TW / 2 + TC + 2} ${14}H${TW / 2 - TC - 2}L${TW / 2 - 6} ${8 + TC + 2}V${8 + TH - 12}Q${TW / 2 - 6} ${8 + TH - 6} ${TW / 2 - 12} ${8 + TH - 6}H${-TW / 2 + 12}Q${-TW / 2 + 6} ${8 + TH - 6} ${-TW / 2 + 6} ${8 + TH - 12}V${8 + TC + 2}Z`} fill="none" stroke="#FFFFFF" strokeOpacity=".16" strokeWidth=".7" />
        <path d={`M0 ${hy - 8.4}a8.4 8.4 0 1 0 .01 0ZM0 ${hy - 4.8}a4.8 4.8 0 1 1 -.01 0Z`} fill="url(#lf-tag-ring)" fillRule="evenodd" />
        <circle cx="0" cy={hy} r="4.8" fill="none" stroke="#000" strokeOpacity=".5" strokeWidth=".8" />
        <text className="lf-swing__big" x="0" y="66" textAnchor="middle">BLACK</text>
        <text className="lf-swing__big" x="0" y="89" textAnchor="middle">FRIDAY</text>
        <path d="M-18 100H18" stroke="#FFFFFF" strokeOpacity=".45" strokeWidth=".8" />
        <text className="lf-swing__small" x="0" y="115" textAnchor="middle">{top}</text>
        <g transform="translate(0 124)"><path d={BARS} fill="#FFFFFF" opacity=".55" /></g>
        <text className="lf-swing__tiny" x="0" y="148" textAnchor="middle">{bottom}</text>
      </g>
      <path d={`M0 0C-3.5 ${hy * 0.4} -3.6 ${hy * 0.75} -2.2 ${hy - 3}M0 0C3.5 ${hy * 0.4} 3.6 ${hy * 0.75} 2.2 ${hy - 3}`} stroke="#EDE6D8" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <circle cx="0" cy="0" r="2.1" fill="#E2DACB" />
    </g>
  );
}

/* ---- the candy cane ----
   A tube T thick bent round a hook of radius R. Its centre line runs from the tip of the short end, up and over
   the crown, and down the long shaft; the inside of the crown rests on 0,0 (the wire it hangs from). Each stripe
   is a band of a helix: seen from the front, a helix on a cylinder shows as a slanted S across the tube, so each
   edge is drawn from the angle round the tube (u = sin of it across, a quarter turn of pitch along). */
const T = 7.4, R = 7.8, L = 58, TIP = 7, P = 13;
const CY = R - T / 2;
const ARC = Math.PI * R;
const CANE = `M${-R} ${CY + TIP}V${CY}A${R} ${R} 0 0 1 ${R} ${CY}V${CY + L}`;
function caneAt(s: number) {
  if (s <= TIP) return { x: -R, y: CY + TIP - s, tx: 0, ty: -1 };
  if (s <= TIP + ARC) {
    const f = Math.PI + (s - TIP) / R;
    return { x: R * Math.cos(f), y: CY + R * Math.sin(f), tx: -Math.sin(f), ty: Math.cos(f) };
  }
  return { x: R, y: CY + (s - TIP - ARC), tx: 0, ty: 1 };
}
function band(sa: number, sb: number): string {
  const edge = (s0: number) => {
    const out: string[] = [];
    for (let i = 0; i <= 8; i++) {
      const phi = -Math.PI / 2 + (Math.PI * i) / 8;
      const c = caneAt(s0 + (P * phi) / (2 * Math.PI));
      const u = (T / 2) * 1.2 * Math.sin(phi);
      out.push(`${(c.x - c.ty * u).toFixed(2)} ${(c.y + c.tx * u).toFixed(2)}`);
    }
    return out;
  };
  return `M${[...edge(sa), ...edge(sb).reverse()].join('L')}Z`;
}
const STRIPES = (() => {
  const total = TIP + ARC + L;
  let red = '', green = '';
  for (let s = -P; s < total + P; s += P) {
    red += band(s, s + 5.2);
    green += band(s + 7.6, s + 8.7);
  }
  return { red, green };
})();
/* how far the cane leans where it hangs: its weight sits right of the hook (the long shaft), so it swings until
   its centre of mass is under the wire */
const LEAN = (() => {
  const m = [TIP, ARC, L];
  const x = (-R * m[0] + 0 * m[1] + R * m[2]) / (m[0] + m[1] + m[2]);
  const y = ((CY + TIP / 2) * m[0] + (CY - (2 * R) / Math.PI) * m[1] + (CY + L / 2) * m[2]) / (m[0] + m[1] + m[2]);
  return (Math.atan2(x, y) * 180) / Math.PI;
})();

export function Cane({ id, size = 1, hang = true, sway, d = 5, w = 0 }: { id: string; size?: number; hang?: boolean; sway?: boolean; d?: number; w?: number }) {
  const body = (
    <g transform={`${hang ? `rotate(${LEAN.toFixed(1)}) ` : ''}scale(${size})`}>
      <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="-20" y="-14" width="40" height="86">
        <path d={CANE} stroke="#fff" strokeWidth={T} strokeLinecap="round" fill="none" />
      </mask>
      <mask id={`${id}-r`} maskUnits="userSpaceOnUse" x="-20" y="-14" width="40" height="86">
        <path d={CANE} stroke="#fff" strokeWidth={T} strokeLinecap="round" fill="none" />
        <path d={CANE} stroke="#000" strokeWidth={T * 0.42} strokeLinecap="round" fill="none" />
      </mask>
      <path d={CANE} stroke="#FBF7F1" strokeWidth={T} strokeLinecap="round" fill="none" />
      <g mask={`url(#${id}-m)`}>
        <path d={STRIPES.red} fill="#D0182B" />
        <path d={STRIPES.green} fill="#1E7F46" />
        <path d={CANE} stroke="#4A0812" strokeOpacity=".24" strokeWidth={T * 0.5} transform="translate(2 1.3)" strokeLinecap="round" fill="none" />
        <path d={CANE} stroke="#FFFFFF" strokeOpacity=".9" strokeWidth={T * 0.16} transform="translate(-1.55 -1.25)" strokeLinecap="round" fill="none" />
      </g>
      <rect mask={`url(#${id}-r)`} x="-20" y="-14" width="40" height="86" fill="#2B0610" opacity=".2" />
    </g>
  );
  return sway ? <g className="lf-sway -slow" style={vars(d, w)}>{body}</g> : body;
}

/* ---- the stocking ----
   Knitted: a stitch texture over the colour, a patterned band under the cuff (or stripes), heel and toe in a
   second colour, shading for the leg's round and the foot, and a fur cuff with a soft, uneven edge. Hung by a
   loop whose top is at 0,0. Toe to the right. */
const SOCK = 'M-11 17L-11.4 41C-11.9 51.5-6.6 59.6 2.4 61.2L17.6 62.4C25.4 63 29.6 58.2 27.9 53.4 26.8 49.6 22.4 47.4 16.6 46.1 12.9 45.2 12.2 41.2 12.6 36L13 17Z';
/* the cuff's outline: small soft bumps along the top and the bottom, rounded ends */
const CUFF = (() => {
  const rand = rng(7);
  const x0 = -14.2, x1 = 15.8, y0 = 5.4, y1 = 19, n = 9;
  const step = (x1 - x0) / n;
  let d = `M${x0} ${y0 + 1.4}`;
  for (let i = 0; i < n; i++) {
    const xa = x0 + step * i, xb = xa + step;
    d += `Q${((xa + xb) / 2).toFixed(2)} ${(y0 - 1.1 - rand() * 1.1).toFixed(2)} ${xb.toFixed(2)} ${(y0 + (rand() - 0.5) * 0.6).toFixed(2)}`;
  }
  d += `Q${x1 + 2.4} ${(y0 + y1) / 2} ${x1} ${y1}`;
  for (let i = n; i > 0; i--) {
    const xa = x0 + step * i, xb = xa - step;
    d += `Q${((xa + xb) / 2).toFixed(2)} ${(y1 + 1.2 + rand() * 1.2).toFixed(2)} ${xb.toFixed(2)} ${(y1 + (rand() - 0.5) * 0.6).toFixed(2)}`;
  }
  d += `Q${x0 - 2.4} ${(y0 + y1) / 2} ${x0} ${y0 + 1.4}Z`;
  return d;
})();
const TUFTS = 'M-10 9.5q1 -1.2 2 0M-4 12q1 -1.2 2 0M2.5 9q1 -1.2 2 0M8.5 12.4q1 -1.2 2 0M-7 15.6q1 -1.2 2 0M5 16q1 -1.2 2 0M12 8.6q.8 -1 1.6 0';
const STOCKINGS = [
  { body: '#B3152A', second: '#1C6A40', loop: '#E7DCC6' },
  { body: '#1B6840', second: '#B3152A', loop: '#E7DCC6' },
  { body: '#FAF4EA', second: '#C4182C', loop: '#C4182C' }
] as const;

export function Stocking({ id, variant, d, w }: { id: string; variant: 0 | 1 | 2; d: number; w: number }) {
  const c = STOCKINGS[variant];
  return (
    <g className="lf-sway -slow" style={vars(d, w)}>
      <defs>
        <clipPath id={`${id}-b`}><path d={SOCK} /></clipPath>
        <pattern id={`${id}-k`} width="3" height="2.6" patternUnits="userSpaceOnUse">
          <path d="M0 0L1.5 2.2L3 0" fill="none" stroke="#000" strokeOpacity=".17" strokeWidth=".55" />
          <path d="M0 .5L1.5 2.7L3 .5" fill="none" stroke="#fff" strokeOpacity=".09" strokeWidth=".4" />
        </pattern>
        <linearGradient id={`${id}-l`} gradientUnits="userSpaceOnUse" x1="-12" y1="0" x2="13.5" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".28" />
          <stop offset=".22" stopColor="#000" stopOpacity=".04" />
          <stop offset=".42" stopColor="#fff" stopOpacity=".12" />
          <stop offset=".7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".3" />
        </linearGradient>
        <radialGradient id={`${id}-f`} gradientUnits="userSpaceOnUse" cx="8" cy="52.5" r="21" gradientTransform="translate(8 52.5) scale(1 .5) translate(-8 -52.5)">
          <stop offset="0" stopColor="#fff" stopOpacity=".1" />
          <stop offset=".6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".3" />
        </radialGradient>
        <linearGradient id={`${id}-u`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".32" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".55" stopColor="#F3F5F8" />
          <stop offset="1" stopColor="#D9DFE8" />
        </linearGradient>
      </defs>
      {/* the loop it hangs by */}
      <path d="M-4 7.5C-4-2.4 5-2.4 5 7.5" stroke={c.loop} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d={SOCK} fill={c.body} />
      <g clipPath={`url(#${id}-b)`}>
        {variant === 2
          ? [21, 28.5, 36, 43.5, 51, 58.5].map((y) => <rect key={y} x="-14" y={y} width="46" height="3.6" fill={c.second} />)
          : (<>
              <rect x="-14" y="24.6" width="30" height="6.6" fill={c.second} />
              <path d="M-14 24.2H16M-14 31.6H16" stroke="#fff" strokeOpacity=".85" strokeWidth=".7" />
              {[-9, -5, -1, 3, 7, 11].map((x) => <path key={x} d={`M${x} 25.9l1.5 2 -1.5 2 -1.5 -2Z`} fill="#fff" opacity=".9" />)}
            </>)}
        <circle cx="-5.4" cy="55.4" r="9.6" fill={c.second} />
        <circle cx="25.6" cy="57.2" r="7.4" fill={c.second} />
        <rect x="-14" y="15" width="46" height="50" fill={`url(#${id}-k)`} />
        <rect x="-14" y="15" width="28" height="34" fill={`url(#${id}-l)`} />
        <rect x="-14" y="40" width="46" height="25" fill={`url(#${id}-f)`} />
        <rect x="-14" y="17" width="30" height="6" fill={`url(#${id}-u)`} />
      </g>
      <path d={SOCK} fill="none" stroke="#000" strokeOpacity=".2" strokeWidth=".7" />
      <path d={CUFF} fill={`url(#${id}-c)`} />
      <path d={TUFTS} fill="none" stroke="#C9D2DE" strokeWidth=".55" strokeLinecap="round" />
      <path d={CUFF} fill="none" stroke="#000" strokeOpacity=".08" strokeWidth=".6" />
    </g>
  );
}

/* standalone pieces */
const HOLLY = 'M0 0C3-5 6-4 8-8 10-4 14-5 17-9 18-4 22-4 26-7 26-3 29-1 34 0 29 1 26 3 26 7 22 4 18 4 17 9 14 5 10 4 8 8 6 4 3 5 0 0Z';
export function HollySprig({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 84 58" aria-hidden="true" focusable="false">
      <g transform="translate(42 30)">
        <path d={HOLLY} fill="#1B6E40" transform="rotate(-158) scale(1.05)" />
        <path d="M1 0H31" stroke="#0F4F2C" strokeWidth="1.1" transform="rotate(-158) scale(1.05)" />
        <path d={HOLLY} fill="#2A9457" transform="rotate(-24)" />
        <path d="M1 0H31" stroke="#17663A" strokeWidth="1.1" transform="rotate(-24)" />
        <path d={HOLLY} fill="#237F4B" transform="rotate(82) scale(.72)" />
        {[[-3, 1], [3.6, -2.4], [2.4, 5]].map(([x, y]) => (
          <g key={`${x}${y}`}>
            <circle cx={x} cy={y} r="4.8" fill="#D62839" />
            <circle cx={x} cy={y} r="4.8" fill="#000" opacity=".16" style={{ clipPath: 'inset(50% 0 0 0)' }} />
            <circle cx={x - 1.5} cy={y - 1.6} r="1.4" fill="#fff" opacity=".6" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* the cane on its own (the footer line, the staff page): upright, not hanging */
export function CandyCane({ className }: { className?: string }) {
  const id = `lfc${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg className={className} viewBox="-13 -9 26 76" aria-hidden="true" focusable="false">
      <Cane id={id} hang={false} />
    </svg>
  );
}
