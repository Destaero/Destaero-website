/* =====================================================================
   Destaero: seasonal garlands
   A wire with things hanging off it, one kind per theme:
   - lights    Christmas: C9 bulbs; each twinkles on its own beat and
               every fourth blinks off and on (app/styles/season.css)
   - lanterns  spring: small paper lanterns lit from inside, in pastels
   - edison    fall: clear Edison bulbs with glowing amber filaments
   (Round 8b: Varun found the spring and fall branches and the summer
   bunting "fabricated"; "the Christmas is the best thing", so every
   theme with a garland now follows it: real things on a wire, hung from
   the top of the screen.)

   The hero (round 8, Varun: the lights "should have been started from
   the top", there were "too many of them", "symmetric, 2 on both
   sides"). HeroGarland hangs one strand from the top edge on each side,
   and the two differ: on the left a long strand round the corner, on
   the right a short shallow one (with the candy cane hooked on it at
   Christmas). Each strand is a quarter of an ellipse about its top
   corner (cornerArc), so it comes in from above the screen and sweeps
   down to the side edge. Its size comes from the page, measured in the
   browser: the wire drops through the header's empty gap (right of the
   logo and Shop travel, left of the account links) and curves away
   before the headline starts, and stops short of the search card.
   Nothing hangs inside the header's band, only the bare wire passes
   through it. Below 1025 the wire drops through the gap between the
   logo and the icons to a hook under the header, and the lights run
   from the hook to each side in two unequal scallops.
   HeroTag (Black Friday, 1025 and up): one swing tag on a string, down
   through the gap between the last two header links, right of the
   headline.

   SwagGarland: scallops across the band above the footer, with
   stockings and candy canes hung at the dips at Christmas.
   Decorative: aria-hidden throughout.
   ===================================================================== */
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { cornerArc, pathOf, rng, spots, swag, type Pt, type Quad } from './geometry';
import { Bulb, Cane, Edison, EdisonDefs, GlowDefs, LIGHTS, Lantern, LanternDefs, Stocking, SwingTag } from './Art';
import { seasonDates, seasonToday } from '@/lib/seasons';
import { SITE } from '@/lib/site';

export type GarlandKind = 'lights' | 'lanterns' | 'edison';
type Box = { l: number; t: number; r: number; b: number };

const GAP: Record<GarlandKind, number> = { lights: 30, lanterns: 40, edison: 38 };
const WIRE: Record<GarlandKind, { stroke: string; width: number }> = {
  lights: { stroke: '#1C2A22', width: 1.7 },
  lanterns: { stroke: '#2B2724', width: 1.3 },
  edison: { stroke: '#2A2421', width: 1.6 }
};
/* how far each thing reaches below the wire, to keep it off the headline and the card */
const REACH: Record<GarlandKind, number> = { lights: 18, lanterns: 30, edison: 30 };

const inside = (x: number, y: number, b: Box, pad: number) => x > b.l - pad && x < b.r + pad && y > b.t - pad && y < b.b + pad;

function Defs({ id, kind }: { id: string; kind: GarlandKind }) {
  if (kind === 'lights') return <GlowDefs id={id} colours={LIGHTS} />;
  if (kind === 'lanterns') return <LanternDefs id={id} />;
  return <EdisonDefs id={id} />;
}

function Strand({ id, kind, quads, seed, small, scale = 1, gap, clear = [], from = -Infinity, avoid = [] }: {
  id: string; kind: GarlandKind; quads: Quad[]; seed: number; small?: boolean; scale?: number; gap?: number;
  /* no bulb near these points (where a stocking or a cane hangs) */
  clear?: Pt[];
  /* nothing hangs above this line (the header's band): only the wire passes through it */
  from?: number;
  /* nothing hangs over these boxes (the headline, the search card) */
  avoid?: Box[];
}) {
  const rand = rng(seed);
  const wire = WIRE[kind];
  const step = (gap ?? GAP[kind] * (small ? 0.86 : 1)) * scale;
  const reach = REACH[kind] * scale;
  const list = spots(quads, step, step * (0.3 + rand() * 0.4)).filter((s) =>
    s.y > from && !clear.some((c) => Math.hypot(c.x - s.x, c.y - s.y) < 16 * scale) && !avoid.some((b) => inside(s.x, s.y, b, 6) || inside(s.x, s.y + reach, b, 6)));
  const path = pathOf(quads);
  /* where the wire passes through the header's band it fades, so it reads as coming from above without drawing a
     line beside the header's words */
  const lead = Number.isFinite(from);
  const stroke = lead ? `url(#${id}-${kind}-lead)` : wire.stroke;
  return (
    <g>
      {lead && (
        <defs>
          <linearGradient id={`${id}-${kind}-lead`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={from + 14}>
            <stop offset="0" stopColor={wire.stroke} stopOpacity=".3" />
            <stop offset=".7" stopColor={wire.stroke} stopOpacity=".55" />
            <stop offset="1" stopColor={wire.stroke} />
          </linearGradient>
        </defs>
      )}
      {/* its shadow on the photo: an offset copy, cheaper than a filter over a moving layer */}
      <path className="lf-wire" d={path} stroke="#0B1A42" strokeOpacity={lead ? '.18' : '.28'} strokeWidth={wire.width + 0.6} transform="translate(1.2 2.2)" />
      <path className="lf-wire" d={path} stroke={stroke} strokeWidth={wire.width} />
      <path className="lf-wire" d={path} stroke="#FFFFFF" strokeOpacity=".14" strokeWidth=".6" transform="translate(0 -.6)" />
      {list.map((s) => {
        const r = rand(), r2 = rand();
        const at = `translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${s.hang.toFixed(1)})`;
        const size = (small ? 0.82 : 1) * scale;
        if (kind === 'lights') {
          const ci = s.k % LIGHTS.length;
          return <g key={s.k} transform={at}><Bulb colour={LIGHTS[ci]} glow={`${id}-g${ci}`} size={size} blink={s.k % 4 === 2} d={2.4 + r * 2.2} w={-r2 * 4} /></g>;
        }
        if (kind === 'lanterns') return <g key={s.k} transform={at}><Lantern id={id} k={s.k} size={size * (0.9 + r * 0.2)} d={4 + r * 3} w={-r2 * 5} /></g>;
        return <g key={s.k} transform={at}><Edison id={id} size={size} d={3 + r * 3} w={-r2 * 4} /></g>;
      })}
    </g>
  );
}

/* ---- the hero's layout, measured: where a wire can pass through the header, and what it must keep off ---- */
type HeroLayout = {
  w: number; h: number;
  /* the header's height: its text sits in this band, so nothing hangs above it */
  nav: number;
  wide: boolean;
  /* the first x right of the header's left group (the logo, and Shop travel at 1025 and up) */
  left: number;
  /* the last x left of the header's right group */
  right: number;
  /* the free width right of the header's right group */
  margin: number;
  /* the middle of the gap between the header's last two links (Trips and Sign in), where a string can pass */
  slot: number | null;
  title: Box | null; sub: Box | null; card: Box | null;
};

export function useHeroLayout(ref: React.RefObject<HTMLElement | null>): HeroLayout | null {
  const [lay, setLay] = useState<HeroLayout | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const hero = el.closest('.o-hero');
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const hb = el.getBoundingClientRect();
        if (!hb.width) return;
        /* inside the hero: relative to its top; the header is fixed, so its items are measured from the window's top */
        const inHero = (s: string): Box | null => {
          const e = hero?.querySelector(s);
          const r = e?.getBoundingClientRect();
          return r && r.width ? { l: r.left - hb.left, t: r.top - hb.top, r: r.right - hb.left, b: r.bottom - hb.top } : null;
        };
        const inHeader = (s: string): Box | null => {
          const r = document.querySelector(s)?.getBoundingClientRect();
          return r && r.width ? { l: r.left - hb.left, t: r.top, r: r.right - hb.left, b: r.bottom } : null;
        };
        const header = document.querySelector('.o-header')?.getBoundingClientRect();
        const logo = inHeader('.o-header .a-logo'), links = inHeader('.o-header__nav'), end = inHeader('.o-header__end');
        const items = Array.from(document.querySelectorAll('.o-header__end > *')).map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0).sort((a, b) => a.left - b.left);
        const lastTwo = items.slice(-2);
        const slot = lastTwo.length === 2 && lastTwo[1].left - lastTwo[0].right >= 14 ? (lastTwo[0].right + lastTwo[1].left) / 2 - hb.left : null;
        const w = Math.round(hb.width);
        const leftEdge = Math.max(logo?.r ?? 0, links?.r ?? 0);
        setLay({
          w, h: Math.round(hb.height),
          nav: Math.round(header?.height ?? 64),
          wide: w >= 1025,
          left: Math.round(leftEdge + 22),
          right: Math.round((end?.l ?? w) - 22),
          margin: Math.round(w - (end?.r ?? w)),
          slot: slot === null ? null : Math.round(slot),
          title: inHero('.o-hero__title'), sub: inHero('.o-hero__sub'), card: inHero('.m-search')
        });
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [ref]);
  return lay;
}

/* below 1025: the wire comes down through the gap between the logo and the icons to a hook just under the header,
   and the lights run from the hook to each side in two scallops of different lengths and depths */
function smallHang(lay: HeroLayout): { lead: Quad; left: Quad; right: Quad; at: Pt } {
  const x = Math.round(lay.left + (lay.right - lay.left) * 0.62), y = lay.nav + 4;
  const deep = lay.w < 641 ? 20 : 26;
  return {
    at: { x, y },
    lead: { a: { x, y: -8 }, c: { x, y: y / 2 }, b: { x, y } },
    right: { a: { x, y }, c: { x: (x + lay.w) / 2, y: y + deep * 1.3 }, b: { x: lay.w + 10, y: y + 10 } },
    left: { a: { x, y }, c: { x: x / 2, y: y + deep * 2 }, b: { x: -10, y: y + 16 } }
  };
}

/* the two strands' sizes at 1025 and up: a (along the top) and b (down the side) for each corner */
function hang(lay: HeroLayout) {
  /* left: as far down the side as the card allows, and no further than keeps the curve left of the headline:
     at the headline's top the ellipse must be at least 28px left of it */
  const a = lay.left;
  let b = Math.min(lay.card ? lay.card.t - 38 : lay.nav + 180, lay.nav + 190);
  if (lay.title) {
    const k = (lay.title.l - 28) / a;
    if (k < 1) b = Math.min(b, (lay.title.t + 6) / Math.sqrt(1 - Math.max(0, k) ** 2));
  }
  b = Math.max(b, lay.nav + 56);
  /* right: shorter and shallower; down the margin when it is wide, else through the gap left of the account links */
  const aR = lay.margin >= 170 ? lay.margin - 36 : lay.w - lay.right;
  return { left: { a, b }, right: { a: aR, b: lay.nav + 58 } };
}

function SmallGarland({ lay, id, kind }: { lay: HeroLayout; id: string; kind: GarlandKind }) {
  const k = smallHang(lay);
  const avoid = [lay.title, lay.sub, lay.card].filter((b): b is Box => !!b);
  const gap = kind === 'lights' ? 30 : 40;
  return (
    <svg width={lay.w} height={lay.h} viewBox={`0 0 ${lay.w} ${lay.h}`} focusable="false">
      <Defs id={id} kind={kind} />
      <Strand id={id} kind={kind} quads={[k.lead, k.right]} seed={29} scale={0.9} gap={gap} from={lay.nav + 8} avoid={avoid} small />
      <Strand id={id} kind={kind} quads={[k.left]} seed={11} scale={0.9} gap={gap} from={lay.nav + 8} avoid={avoid} small />
      <circle cx={k.at.x} cy={k.at.y} r="2.4" fill="#2A3530" />
    </svg>
  );
}

export function HeroGarland({ kind, cane }: { kind: GarlandKind; cane?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = `lfh${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const lay = useHeroLayout(ref);
  if (lay && !lay.wide) return <div ref={ref} className={`lf-garland -${kind}`} aria-hidden="true"><SmallGarland lay={lay} id={id} kind={kind} /></div>;
  const h = lay ? hang(lay) : null;
  const pad = (b: Box | null) => (b ? [b] : []);
  const avoid = lay ? [...pad(lay.title), ...pad(lay.sub), ...pad(lay.card)] : [];
  const from = lay ? lay.nav + 6 : 0;
  const scale = 1.12;
  const gap = kind === 'lights' ? 40 : 50;
  /* the cane hooks on the right strand, two thirds of the way down (1025 and up) */
  const hook = lay && h?.right && cane ? (() => {
    const t = (68 * Math.PI) / 180;
    return { x: lay.w - h.right.a * Math.cos(t), y: h.right.b * Math.sin(t) };
  })() : null;
  return (
    <div ref={ref} className={`lf-garland -${kind}`} aria-hidden="true">
      {lay && h && (
        <svg width={lay.w} height={lay.h} viewBox={`0 0 ${lay.w} ${lay.h}`} focusable="false">
          <Defs id={id} kind={kind} />
          <defs><filter id={`${id}-sh`} x="-40%" y="-20%" width="180%" height="140%"><feDropShadow dx="1.4" dy="2.6" stdDeviation="1.6" floodColor="#0B1A42" floodOpacity=".45" /></filter></defs>
          {h.left && <Strand id={id} kind={kind} quads={cornerArc(0, 0, h.left.a, h.left.b, 1)} seed={11} scale={scale} gap={gap} from={from} avoid={avoid} />}
          {h.right && <Strand id={id} kind={kind} quads={cornerArc(lay.w, 0, h.right.a, h.right.b, -1)} seed={29} scale={scale} gap={gap * 0.92} from={from} avoid={avoid} clear={hook ? [hook] : []} />}
          {hook && <g transform={`translate(${hook.x.toFixed(1)} ${hook.y.toFixed(1)})`} filter={`url(#${id}-sh)`}><Cane id={`${id}c`} size={1.26} sway d={6.5} w={-2} /></g>}
        </svg>
      )}
    </div>
  );
}

/* ---- Black Friday: one swing tag, 1025 and up ----
   Its string comes down through the gap between the header's last two links (right of the headline), and the tag
   hangs below the header, its bottom kept clear of the search card (it shrinks a little if the space is short). */
const day = (iso: string) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric' }).format(new Date(`${iso}T00:00:00Z`));
export function HeroTag() {
  const ref = useRef<HTMLDivElement>(null);
  const lay = useHeroLayout(ref);
  let tag: React.ReactNode = null;
  if (lay && lay.wide && lay.slot !== null) {
    const top = lay.nav + 24;
    const room = (lay.card ? lay.card.t - 18 : top + 170) - top;
    const k = Math.max(0.7, Math.min(1.08, room / 160));
    const { from, to } = seasonDates('black-friday', Number(seasonToday().slice(0, 4)));
    tag = (
      <g transform={`translate(${lay.slot} ${top}) scale(${k.toFixed(3)})`}>
        <SwingTag lead={(top + 8) / k} fade={(lay.nav + 8) / k} top={`${day(from)} – ${day(to)}`.toUpperCase()} bottom={SITE.name.toUpperCase()} />
      </g>
    );
  }
  return (
    <div ref={ref} className="lf-garland -tag" aria-hidden="true">
      {lay && <svg width={lay.w} height={lay.h} viewBox={`0 0 ${lay.w} ${lay.h}`} focusable="false">{tag}</svg>}
    </div>
  );
}

/* the width of a box, followed as it changes */
export function useWidth<T extends HTMLElement>(): [React.RefObject<T | null>, number] {
  const ref = useRef<T>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(Math.round(el.getBoundingClientRect().width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

type Hang = 'stockings';

export function SwagGarland({ kind, top, sag, height, every = 380, min = 2, max = 5, hang, small, scale = 1, gap, className }: {
  kind: GarlandKind; top: number; sag: number; height: number; every?: number; min?: number; max?: number; hang?: Hang; small?: boolean; scale?: number; gap?: number; className?: string;
}) {
  const id = `lfg${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [ref, w] = useWidth<HTMLDivElement>();
  const n = Math.max(min, Math.min(max, Math.round(w / every)));
  const { quads, dips } = swag(w, n, top, sag);
  return (
    <div ref={ref} className={`lf-swag${className ? ` ${className}` : ''}`} style={{ height }} aria-hidden="true">
      {w > 0 && (
        <svg width={w} height={height} viewBox={`0 0 ${w} ${height}`} focusable="false">
          <Defs id={id} kind={kind} />
          <Strand id={id} kind={kind} quads={quads} seed={w + n} small={small} scale={scale} gap={gap} clear={hang ? dips : []} />
          {hang === 'stockings' && <Hangers id={id} dips={dips} />}
        </svg>
      )}
    </div>
  );
}

/* Christmas: stockings at the outer dips, candy canes hooked over the wire at the inner ones. Each hangs from the
   wire itself, drawn over it so the loop and the hook read as passing round it. */
function Hangers({ id, dips }: { id: string; dips: Pt[] }) {
  const last = dips.length - 1;
  return (
    <g>
      {dips.map((p, i) => {
        const outer = i === 0 || i === last;
        const at = `translate(${p.x.toFixed(1)} ${(p.y - 0.6).toFixed(1)})`;
        if (outer) return <g key={i} transform={`${at} scale(1.08)`}><Stocking id={`${id}s${i}`} variant={(i === 0 ? 0 : 1) as 0 | 1} d={4.6} w={-i * 0.9} /></g>;
        if (dips.length > 3 && i === Math.floor(dips.length / 2) && dips.length % 2 === 1) return null;
        return <g key={i} transform={at}>{i % 2 ? <Cane id={`${id}c${i}`} size={1.2} sway d={5.4} w={-i} /> : <g transform="scale(1.08)"><Stocking id={`${id}s${i}`} variant={2} d={5} w={-i} /></g>}</g>;
      })}
    </g>
  );
}
