/* =====================================================================
   Destaero: what each seasonal theme adds
   DECOR (components/season/spec.ts) lists, per theme, the pieces it
   uses and the rules they keep; the components below place them. The
   dates and the words are in lib/seasons.ts; the look and the motion are
   in app/styles/season.css. Everything here is decoration (aria-hidden),
   except the promo tag's words and the footer's Pause animations.

   Where things go
   - HeroDecor, inside the hero photo above its scrim: the garland strung
     from the top edge (HeroGarland), Black Friday's swing tag (HeroTag),
     New Year's fireworks, falling snow, petals or leaves, and the
     snowdrift at the hero's foot.
   - PromoDecor: inside the promo band, snow, petals, leaves or confetti
     falling (and at Christmas a drift under the flight path); holly on
     its corner at Christmas; the tag with the theme's label.
   - BandDecor: across the band above the footer, on every page that has
     it: a garland (with stockings and candy canes at Christmas), falling
     particles, or New Year's fireworks.
   - MotionToggle: Pause animations in the footer's last line (round 8,
     Varun: no pause button in the hero). Hidden for reduced motion and
     for themes with nothing moving.
   - CSS only (season.css): Christmas's frost and settled snow on the
     destination cards, the lead deal's ribbon, the Recommended panel's
     snowflakes; Black Friday's black promo band (the footer keeps its
     usual navy: Varun, round 8b).
   The search card and its button carry nothing (round 8).
   ===================================================================== */
'use client';
import { useEffect, useRef, useState } from 'react';
import { useSeason, useSeasonMotion } from '@/components/chrome/Season';
import { HollySprig } from './Art';
import Fireworks from './Fireworks';
import { HeroGarland, HeroTag, SwagGarland, useWidth } from './Garland';
import Particles from './Particles';
import { DECOR, moves } from './spec';
import { rng } from './geometry';

/* a smooth outline along the top of a profile, closed along the bottom of a box h high */
function ridge(w: number, h: number, top: (x: number) => number, step = 6): string {
  const pts: [number, number][] = [];
  for (let x = -step; x <= w + step; x += step) pts.push([x, h - top(x)]);
  let d = `M${pts[0][0]} ${h + 2}L${pts[0][0]} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${pts[i][0]} ${pts[i][1].toFixed(1)} ${mx} ${my.toFixed(1)}`;
  }
  return `${d}L${pts[pts.length - 1][0]} ${h + 2}Z`;
}

/* ---- the snowdrift at the hero's foot ----
   Banked up on the right and low on the left, under the arrival caption, so the caption stays on the photo.
   Built as snow piles up: rounded mounds overlapping, each lit from above (white on top, blue-grey where it
   turns away and where the mound in front meets it), a shadowed row behind, and a white front that runs into
   the page. A few glints twinkle on the crests. */
function Drift() {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, cap: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const cap = el.closest('.o-hero')?.querySelector('.o-hero__caption')?.getBoundingClientRect();
      setBox({ w: Math.round(r.width), cap: cap && cap.width ? Math.round(cap.right - r.left) : 0 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const { w, cap } = box;
  const wide = w >= 1025;
  const H = wide ? Math.round(Math.min(124, Math.max(76, w * 0.07))) : 40;
  const low = wide ? 13 : 9, high = wide ? H - 20 : 26;
  const xs = Math.min(w * 0.5, Math.max(w * 0.2, (cap || w * 0.28) + 40)), xe = w * 0.86;
  const rand = rng(w || 1);
  const ph = [rand() * 6.28, rand() * 6.28, rand() * 6.28];
  const prof = (x: number) => {
    let base: number;
    if (x <= xs) base = low;
    else if (x <= xe) { const t = (x - xs) / (xe - xs); base = low + (high - low) * t * t * (3 - 2 * t); }
    else base = high - high * 0.14 * Math.min(1.5, (x - xe) / Math.max(1, w - xe));
    return Math.max(3, base * (1 + Math.sin(x / 74 + ph[0]) * 0.09 + Math.sin(x / 29 + ph[1]) * 0.04) + Math.sin(x / 11 + ph[2]) * 0.6);
  };
  /* mounds along the width, wider where the drift is deep; a back row a little higher and in shadow */
  const row = (shift: number, k: number) => {
    const out: { cx: number; ry: number; rx: number }[] = [];
    if (!w) return out;
    for (let x = -30 + shift; x < w + 60; ) {
      const hgt = prof(x) * k * (0.82 + rand() * 0.3);
      const rx = Math.max(40, hgt * (3 + rand() * 1.8));
      out.push({ cx: x, ry: hgt, rx });
      x += rx * (0.75 + rand() * 0.35);
    }
    return out;
  };
  const back = row(40, 1.16), front = row(0, 1);
  const glints = Array.from({ length: wide ? 9 : 4 }, (_, i) => {
    const x = xs + ((w - xs) * (i + 0.5 + (rand() - 0.5) * 0.6)) / (wide ? 9 : 4);
    return { x, y: H - prof(x) + 4 + rand() * 6, s: 1.6 + rand() * 1.6, d: 2.4 + rand() * 2.4, w: -rand() * 4 };
  });
  return (
    <div ref={ref} className="lf-drift" style={{ height: H }}>
      {w > 0 && (
        <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} focusable="false">
          <defs>
            <radialGradient id="lf-mound" cx=".44" cy=".18" r=".78">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset=".5" stopColor="#F6F9FC" />
              <stop offset=".8" stopColor="#E0E8F2" />
              <stop offset="1" stopColor="#C7D4E5" />
            </radialGradient>
            <radialGradient id="lf-mound-back" cx=".4" cy=".2" r=".8">
              <stop offset="0" stopColor="#EEF3F9" />
              <stop offset=".6" stopColor="#D6E0EC" />
              <stop offset="1" stopColor="#B4C4D9" />
            </radialGradient>
          </defs>
          {back.map((m, i) => <ellipse key={`b${i}`} cx={m.cx.toFixed(1)} cy={(H + m.ry * 0.3).toFixed(1)} rx={m.rx.toFixed(1)} ry={(m.ry * 1.3).toFixed(1)} fill="url(#lf-mound-back)" />)}
          {front.map((m, i) => <ellipse key={`f${i}`} cx={m.cx.toFixed(1)} cy={(H + m.ry * 0.32).toFixed(1)} rx={m.rx.toFixed(1)} ry={(m.ry * 1.18).toFixed(1)} fill="url(#lf-mound)" />)}
          <path d={ridge(w, H, (x) => Math.min(prof(x - 70) * 0.42, 22) + 1)} fill="#FFFFFF" />
          {glints.map((g, i) => (
            <path key={i} className="lf-glint" style={{ ['--d' as string]: `${g.d.toFixed(2)}s`, ['--w' as string]: `${g.w.toFixed(2)}s` } as React.CSSProperties}
              d={`M${g.x.toFixed(1)} ${(g.y - g.s * 2).toFixed(1)}L${(g.x + g.s * 0.35).toFixed(1)} ${(g.y - g.s * 0.35).toFixed(1)}L${(g.x + g.s * 2).toFixed(1)} ${g.y.toFixed(1)}L${(g.x + g.s * 0.35).toFixed(1)} ${(g.y + g.s * 0.35).toFixed(1)}L${g.x.toFixed(1)} ${(g.y + g.s * 2).toFixed(1)}L${(g.x - g.s * 0.35).toFixed(1)} ${(g.y + g.s * 0.35).toFixed(1)}L${(g.x - g.s * 2).toFixed(1)} ${g.y.toFixed(1)}L${(g.x - g.s * 0.35).toFixed(1)} ${(g.y - g.s * 0.35).toFixed(1)}Z`}
              fill="#FFFFFF" />
          ))}
        </svg>
      )}
    </div>
  );
}

export function HeroDecor() {
  const season = useSeason();
  if (!season) return null;
  const d = DECOR[season.id];
  return (
    <div className="lf-season lf-hero" aria-hidden="true">
      {d.fireworks && <Fireworks where="hero" className="lf-hero__fireworks" />}
      {d.fall && <Particles kind={d.fall} className="lf-hero__fall" />}
      {d.drift && <Drift />}
      {d.garland && <HeroGarland kind={d.garland} cane={d.cane} />}
      {d.tag && <HeroTag />}
    </div>
  );
}

/* the drift along the promo band's foot: nothing under the words, building up under the flight path and the button */
function PromoDrift() {
  const [ref, w] = useWidth<HTMLSpanElement>();
  const H = 38;
  const prof = (x: number) => {
    const s = w * 0.5, e = w * 0.8;
    if (x <= s) return -4;
    const base = x <= e ? 26 * Math.sin(((x - s) / (e - s)) * (Math.PI / 2)) : 26 - 6 * ((x - e) / (w - e));
    return base * (1 + Math.sin(x / 40) * 0.08) + Math.sin(x / 13) * 0.5;
  };
  return (
    <span ref={ref} className="lf-promo__drift" style={{ height: H }}>
      {w > 0 && (
        <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} focusable="false">
          <defs>
            <linearGradient id="lf-pdrift" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#D7E4EE" /></linearGradient>
          </defs>
          <path d={ridge(w, H, (x) => prof(x + 30) * 1.15 + 3)} fill="#FFFFFF" opacity=".22" />
          <path d={ridge(w, H, prof)} fill="url(#lf-pdrift)" />
          <path d={ridge(w, H, (x) => prof(x - 50) * 0.45)} fill="#FFFFFF" />
        </svg>
      )}
    </span>
  );
}

export function PromoDecor() {
  const season = useSeason();
  if (!season) return null;
  const d = DECOR[season.id];
  return (<>
    {d.promoFall && (
      <span className="lf-season lf-promo__sky" aria-hidden="true">
        <Particles kind={d.promoFall} density={d.promoFall === 'snow' ? 0.55 : 0.8} className="lf-promo__fall" />
        {d.promoDrift && <PromoDrift />}
      </span>
    )}
    {d.sprig === 'holly' && (
      <span className="lf-season lf-promo" aria-hidden="true">
        <HollySprig className="lf-promo__sprig -holly" />
      </span>
    )}
    <span className="lf-tag"><span className="lf-tag__in">{season.label}</span></span>
  </>);
}

export function BandDecor() {
  const season = useSeason();
  if (!season) return null;
  const d = DECOR[season.id];
  if (!d.band && !d.bandFall && !d.bandFireworks) return null;
  return (
    <div className="lf-season lf-band" aria-hidden="true">
      {d.bandFireworks && <Fireworks where="band" className="lf-band__fireworks" />}
      {d.bandFall && <Particles kind={d.bandFall} density={0.7} className="lf-band__fall" />}
      {d.band && (
        <SwagGarland kind={d.band} top={12} sag={26} height={d.stockings ? 128 : 84} every={340} min={2} max={5}
          hang={d.stockings ? 'stockings' : undefined} scale={1.1} gap={d.band === 'lights' ? 34 : 44} className="lf-band__swag" />
      )}
    </div>
  );
}

/* the footer's Pause animations: stops the lights, the snow and everything else that moves, remembered in this browser */
export function MotionToggle() {
  const season = useSeason();
  const { reduced, paused, toggle } = useSeasonMotion();
  if (!season || reduced || !moves(season.id)) return null;
  return <button type="button" className="o-footer__link lf-still" onClick={toggle}>{paused ? 'Play animations' : 'Pause animations'}</button>;
}
