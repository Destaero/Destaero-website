/* =====================================================================
   Destaero: New Year fireworks (round 8b, Varun: "a New Year thing,
   with some fireworks")
   One canvas filling its box. A rocket climbs from below with a short
   spark trail, slows, and bursts: a peony (an even sphere of stars), a
   willow (gold stars on long trails that droop and linger) or a ring.
   Stars slow in the air, fall under gravity, fade, and some crackle as
   they go out. Trails come from fading the last frames instead of
   clearing them, and stars add their light where they cross.
   Where they burst: in the hero, the sky beside the headline (1025 and
   up, left and right of it, never on the header's words) or over the
   city below the headline on a phone; in the band above the footer,
   either side of its question. Two rockets in the air at most, one every
   0.7 to 1.8 seconds in the hero, slower in the band.
   It runs only while on screen and the tab is visible; Pause animations
   and reduced motion stop it, leaving one still frame of two bursts.
   ===================================================================== */
'use client';
import { useEffect, useRef } from 'react';
import { useSeasonMotion } from '@/components/chrome/Season';
import { useHeroLayout } from './Garland';

type Star = { x: number; y: number; vx: number; vy: number; life: number; max: number; c: string; r: number; drag: number; g: number; crackle: boolean };
type Rocket = { x: number; y: number; vx: number; vy: number; ty: number; kind: Kind; c: string[] };
type Kind = 'peony' | 'willow' | 'ring';
type Zone = { x: [number, number][]; y: [number, number]; scale: number };

const GOLD = ['#FFD27A', '#FFE7A8', '#FFC24D'];
const PALETTES: string[][] = [GOLD, ['#FFFFFF', '#FFF4D6'], ['#7FE3FF', '#E3FBFF'], ['#FFD27A', '#7FE3FF'], ['#FF9DBB', '#FFE7F0']];

export default function Fireworks({ where, className }: { where: 'hero' | 'band'; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const lay = useHeroLayout(ref as React.RefObject<HTMLElement | null>);
  const { on } = useSeasonMotion();
  /* where bursts may go, from the measured hero (or the band's own box) */
  const zoneRef = useRef<Zone | null>(null);
  if (where === 'hero' && lay) {
    if (lay.wide && lay.title) {
      const top = lay.nav + 46, bottom = Math.max(top + 40, (lay.card?.t ?? lay.h * 0.35) - 70);
      zoneRef.current = { x: [[lay.w * 0.05, Math.max(lay.w * 0.1, lay.title.l - 60)], [Math.min(lay.w * 0.9, lay.title.r + 60), lay.w * 0.95]], y: [top, bottom], scale: 1 };
    } else {
      const top = (lay.sub?.b ?? lay.h * 0.45) + 50, bottom = Math.max(top + 30, (lay.card?.t ?? lay.h * 0.8) - 110);
      zoneRef.current = { x: [[lay.w * 0.15, lay.w * 0.85]], y: [top, bottom], scale: 0.62 };
    }
  }

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    let w = 0, h = 0, raf = 0, seen = true, last = 0, wait = 150;
    const stars: Star[] = [];
    const rockets: Rocket[] = [];
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const R = Math.random;
    const zone = (): Zone => zoneRef.current && where === 'hero' ? zoneRef.current
      : { x: [[w * 0.04, w * 0.3], [w * 0.7, w * 0.96]], y: [h * 0.18, h * 0.42], scale: 0.62 };

    const launch = () => {
      const z = zone();
      const band = z.x[Math.floor(R() * z.x.length)];
      const tx = band[0] + R() * Math.max(1, band[1] - band[0]);
      const ty = z.y[0] + R() * Math.max(1, z.y[1] - z.y[0]);
      const kinds: Kind[] = ['peony', 'peony', 'willow', 'peony', 'willow', 'ring'];
      const kind = kinds[Math.floor(R() * kinds.length)];
      const c = kind === 'willow' ? GOLD : PALETTES[Math.floor(R() * PALETTES.length)];
      /* launched from the city below (the lower part of the photo), not from the very bottom, so a burst follows
         the launch within about a second and a half */
      const y0 = where === 'hero' ? Math.min(h + 10, Math.max(ty + 260, h * 0.74)) : h + 10;
      /* fast enough to reach the burst height just as it slows to a stop */
      const vy = -Math.sqrt(2 * 0.06 * (y0 - ty)) * 1.02;
      rockets.push({ x: tx + (R() - 0.5) * 30, y: y0, vx: (R() - 0.5) * 0.35, vy, ty, kind, c });
    };

    const burst = (r: Rocket) => {
      const s = zone().scale;
      const n = Math.round((r.kind === 'willow' ? 90 : r.kind === 'ring' ? 64 : 120) * (0.55 + s * 0.45));
      const speed = (r.kind === 'willow' ? 3.6 : r.kind === 'ring' ? 4 : 4.6) * s;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + R() * 0.12;
        /* a sphere seen from the side: most stars short of full speed; a ring all at full speed */
        const sp = r.kind === 'ring' ? speed : speed * Math.sqrt(R()) * (0.6 + R() * 0.4);
        const max = r.kind === 'willow' ? 120 + R() * 40 : 72 + R() * 36;
        stars.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: max, max, c: r.c[i % r.c.length], r: (r.kind === 'willow' ? 1.5 : 1.9) * (0.7 + s * 0.3), drag: r.kind === 'willow' ? 0.968 : 0.955, g: r.kind === 'willow' ? 0.03 : 0.045, crackle: R() < 0.3 });
      }
      /* the flash */
      const fl = ctx.createRadialGradient(r.x, r.y, 0, r.x, r.y, 46 * s);
      fl.addColorStop(0, 'rgba(255,244,214,.55)');
      fl.addColorStop(1, 'rgba(255,244,214,0)');
      ctx.fillStyle = fl;
      ctx.beginPath();
      ctx.arc(r.x, r.y, 46 * s, 0, Math.PI * 2);
      ctx.fill();
    };

    const frame = (dt: number) => {
      /* fade what was drawn, so stars leave trails */
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0,0,0,${Math.min(0.4, 0.13 * dt)})`;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.vy += 0.06 * dt;
        r.x += r.vx * dt; r.y += r.vy * dt;
        ctx.fillStyle = 'rgba(255,226,170,.9)';
        ctx.beginPath(); ctx.arc(r.x, r.y, 1.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,190,110,.35)';
        ctx.beginPath(); ctx.arc(r.x + (R() - 0.5) * 1.5, r.y + 3 + R() * 4, 1, 0, Math.PI * 2); ctx.fill();
        if (r.vy >= -0.4 || r.y <= r.ty) { burst(r); rockets.splice(i, 1); }
      }
      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        s.vx *= Math.pow(s.drag, dt); s.vy = s.vy * Math.pow(s.drag, dt) + s.g * dt;
        s.x += s.vx * dt; s.y += s.vy * dt;
        s.life -= dt;
        if (s.life <= 0) { stars.splice(i, 1); continue; }
        const k = s.life / s.max;
        let alpha = Math.pow(k, 0.7);
        if (s.crackle && k < 0.3) alpha *= R() < 0.5 ? 1.4 : 0.15;
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.fillStyle = s.c;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r * (0.6 + k * 0.6), 0, Math.PI * 2); ctx.fill();
        /* a soft bloom round each star while it is bright */
        if (k > 0.35) { ctx.globalAlpha = Math.min(1, alpha) * 0.16; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 3.2, 0, Math.PI * 2); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    const size = () => {
      const r = cv.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    /* the still frame: two bursts, part way through */
    const still = () => {
      ctx.clearRect(0, 0, w, h);
      stars.length = 0; rockets.length = 0;
      for (let k = 0; k < 2; k++) {
        const z = zone();
        const band = z.x[k % z.x.length];
        burst({ x: (band[0] + band[1]) / 2, y: (z.y[0] + z.y[1]) / 2 - k * 20, vx: 0, vy: 0, ty: 0, kind: k ? 'willow' : 'peony', c: k ? GOLD : PALETTES[3] });
      }
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < 22; i++) frame(1);
    };

    const step = (now: number) => {
      const dt = last ? Math.min(3, (now - last) / 16.67) : 1;
      last = now;
      wait -= dt * 16.67;
      if (wait <= 0 && rockets.length < 2 && stars.length < 520) {
        launch();
        wait = where === 'hero' ? 700 + R() * 1100 : 1800 + R() * 2000;
      }
      frame(dt);
      raf = requestAnimationFrame(step);
    };
    const run = () => { if (!raf && on && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(step); } };
    const halt = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };

    size();
    if (!on) still();
    const ro = new ResizeObserver(() => { size(); if (!on) still(); });
    ro.observe(cv);
    const io = new IntersectionObserver((en) => { seen = en.some((e) => e.isIntersecting); if (seen) run(); else halt(); });
    io.observe(cv);
    const vis = () => { if (document.hidden) halt(); else run(); };
    document.addEventListener('visibilitychange', vis);
    run();
    return () => { halt(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, [on, where]);

  return <canvas ref={ref} className={`lf-particles${className ? ` ${className}` : ''}`} aria-hidden="true" />;
}
