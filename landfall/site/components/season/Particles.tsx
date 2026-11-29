/* =====================================================================
   Landfall (working name, a placeholder): falling seasonal particles
   One canvas filling its box: snow, blossom petals (notched, each with a
   deeper pink base), maple leaves, or New Year confetti (paper squares
   that flutter, catching the light as they turn). Density scales with
   the box's area and is capped, so a phone gets
   fewer. It runs only while the box is on screen and the tab is visible,
   and stops when the visitor pauses the seasonal animation (the footer's
   Pause animations) or asks for reduced motion: then it draws one still
   frame, so the snow is still there, not moving.
   ===================================================================== */
'use client';
import { useEffect, useRef } from 'react';
import { useSeasonMotion } from '@/components/chrome/Season';
import { AUTUMN, CONFETTI, PETALS } from './Art';

export type FallKind = 'snow' | 'petals' | 'leaves' | 'confetti';

type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; sway: number; ph: number; rot: number; vr: number; c: string };

/* area per particle (px²) and the cap */
const DENSITY: Record<FallKind, [number, number]> = { snow: [9000, 120], petals: [24000, 40], leaves: [32000, 24], confetti: [9000, 70] };

/* shapes, drawn about 0,0 at unit size: a notched petal (7 tall) and a maple leaf (20 tall) */
const PETAL = 'M0 3.1C-2.8 1.9-3.2-2.1-1.2-3.3-.6-3.6-.2-3.1 0-2.7.2-3.1.6-3.6 1.2-3.3 3.2-2.1 2.8 1.9 0 3.1Z';
const MAPLE = 'M0-10.2 1.5-5.4 5.2-7.1 4.2-2.9 9-3.5 6.3-.1 9.5 2 4.4 2.7 5.4 6.5 1 4.6.6 10.2H-.6L-1 4.6-5.4 6.5-4.4 2.7-9.5 2-6.3-.1-9-3.5-4.2-2.9-5.2-7.1-1.5-5.4Z';

function make(kind: FallKind, w: number, h: number, anywhere: boolean): P {
  const R = Math.random;
  const y = anywhere ? R() * h : -12 - R() * 40;
  switch (kind) {
    case 'snow': {
      const r = 0.8 + R() * R() * 3.2;
      return { x: R() * w, y, r, vx: 0, vy: 0.25 + r * 0.22 + R() * 0.2, a: 0.45 + R() * 0.5, sway: 0.008 + R() * 0.012, ph: R() * 6.3, rot: 0, vr: 0, c: '#FFFFFF' };
    }
    case 'petals':
      return { x: R() * w, y, r: 3 + R() * 3, vx: 0.25 + R() * 0.3, vy: 0.45 + R() * 0.45, a: 0.85, sway: 0.01 + R() * 0.01, ph: R() * 6.3, rot: R() * 6.3, vr: (R() - 0.5) * 0.05, c: PETALS[Math.floor(R() * PETALS.length)] };
    case 'leaves':
      return { x: R() * w, y, r: 6 + R() * 5, vx: 0.15 + R() * 0.25, vy: 0.55 + R() * 0.5, a: 0.95, sway: 0.008 + R() * 0.01, ph: R() * 6.3, rot: R() * 6.3, vr: (R() - 0.5) * 0.04, c: AUTUMN[Math.floor(R() * AUTUMN.length)] };
    case 'confetti':
      return { x: R() * w, y, r: 2.2 + R() * 2, vx: (R() - 0.5) * 0.3, vy: 0.35 + R() * 0.45, a: 0.95, sway: 0.02 + R() * 0.03, ph: R() * 6.3, rot: R() * 6.3, vr: (R() - 0.5) * 0.08, c: CONFETTI[Math.floor(R() * CONFETTI.length)] };
  }
}

export default function Particles({ kind, density = 1, className }: { kind: FallKind; density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { on } = useSeasonMotion();

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    let w = 0, h = 0, raf = 0, seen = true, t = 0, last = 0;
    let parts: P[] = [];
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const petal = new Path2D(PETAL), maple = new Path2D(MAPLE);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        if (kind === 'snow') {
          ctx.globalAlpha = p.a;
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }
        /* the turn: a flat thing seen edge-on as it tumbles, and a little darker when its back is to the light */
        const turn = Math.cos(t * p.sway * 2 + p.ph);
        ctx.save();
        ctx.globalAlpha = p.a;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(turn * 0.85 + (turn >= 0 ? 0.15 : -0.15), 1);
        ctx.fillStyle = p.c;
        if (kind === 'petals') {
          ctx.scale(p.r / 3.2, p.r / 3.2);
          ctx.fill(petal);
          ctx.globalAlpha = p.a * 0.35;
          ctx.fillStyle = '#E0577E';
          ctx.beginPath();
          ctx.ellipse(0, 2.2, 0.8, 1, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (kind === 'leaves') {
          ctx.scale(p.r / 10, p.r / 10);
          ctx.fill(maple);
          ctx.globalAlpha = 0.28;
          ctx.strokeStyle = '#3A1A0A';
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(0, 10);
          ctx.lineTo(0, -7);
          ctx.moveTo(0, 2);
          ctx.lineTo(5, -2.6);
          ctx.moveTo(0, 2);
          ctx.lineTo(-5, -2.6);
          ctx.stroke();
        } else {
          ctx.fillRect(-p.r, -p.r * 0.55, p.r * 2, p.r * 1.1);
        }
        if (turn < 0) {
          ctx.globalAlpha = 0.18 * -turn;
          ctx.fillStyle = '#000';
          if (kind === 'confetti') ctx.fillRect(-p.r, -p.r * 0.55, p.r * 2, p.r * 1.1);
          else ctx.fill(kind === 'petals' ? petal : maple);
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    const size = () => {
      const r = cv.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const [per, cap] = DENSITY[kind];
      const n = Math.min(cap, Math.round(((w * h) / per) * density));
      while (parts.length < n) parts.push(make(kind, w, h, true));
      parts = parts.slice(0, n);
      for (const p of parts) { if (p.x > w) p.x = Math.random() * w; }
      draw();
    };

    const step = (now: number) => {
      const dt = last ? Math.min(3, (now - last) / 16.67) : 1;
      last = now;
      t += dt;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(t * p.sway + p.ph) * (kind === 'snow' ? 0.35 : 0.7)) * dt;
        p.rot += p.vr * dt;
        if (p.y > h + 14) parts[i] = make(kind, w, h, false);
        else if (p.x > w + 14) p.x = -12;
        else if (p.x < -14) p.x = w + 12;
      }
      draw();
      raf = requestAnimationFrame(step);
    };
    const run = () => { if (!raf && on && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(step); } };
    const halt = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver((en) => { seen = en.some((e) => e.isIntersecting); if (seen) run(); else halt(); });
    io.observe(cv);
    const vis = () => { if (document.hidden) halt(); else run(); };
    document.addEventListener('visibilitychange', vis);
    run();
    return () => { halt(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, [kind, density, on]);

  return <canvas ref={ref} className={`lf-particles${className ? ` ${className}` : ''}`} aria-hidden="true" />;
}
