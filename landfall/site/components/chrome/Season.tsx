/* =====================================================================
   Landfall (working name, a placeholder): the seasonal layer in the page
   The root layout works out the theme on the server (server/season.ts,
   from the calendar in lib/seasons.ts) and hands it down here, so the
   server and the browser always print the same theme. Components read it
   with useSeason(); null means no theme.
   Motion: the theme's moving parts (falling snow, twinkling lights)
   can be paused by the visitor with Pause animations in the footer
   (components/season/Decor.tsx, MotionToggle; round 8 moved it out of
   the hero), and never move for anyone who asks their device for
   reduced motion. The choice
   is kept in this browser (localStorage); while still, <html> carries
   data-season-motion="still" and app/styles/season.css stops every
   animation. useSeasonMotion().on says whether things may move.
   SeasonGlyph is each theme's small drawing (the footer line, /seasons).
   ===================================================================== */
'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { MQ_REDUCE } from '@/lib/client';
import type { Season, SeasonGlyphName } from '@/lib/seasons';
import { CandyCane } from '@/components/season/Art';

type Motion = { on: boolean; reduced: boolean; paused: boolean; toggle: () => void };

const SeasonContext = createContext<Season | null>(null);
const MotionContext = createContext<Motion>({ on: false, reduced: true, paused: false, toggle: () => {} });
const MOTION_KEY = 'lf.seasonMotion';

export function SeasonProvider({ season, children }: { season: Season | null; children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  /* nothing moves until the browser has said it may (the server and the first paint are still) */
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    try { setPaused(localStorage.getItem(MOTION_KEY) === 'paused'); } catch { /* storage blocked: motion on */ }
    const mq = window.matchMedia(MQ_REDUCE);
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    if (season && (paused || reduced)) root.dataset.seasonMotion = 'still';
    else delete root.dataset.seasonMotion;
  }, [season, paused, reduced]);
  const toggle = useCallback(() => {
    setPaused((was) => {
      const now = !was;
      try { if (now) localStorage.setItem(MOTION_KEY, 'paused'); else localStorage.removeItem(MOTION_KEY); } catch { /* kept for this visit only */ }
      return now;
    });
  }, []);
  const motion = useMemo<Motion>(() => ({ on: !!season && !paused && !reduced, reduced, paused, toggle }), [season, paused, reduced, toggle]);
  return (
    <SeasonContext.Provider value={season}>
      <MotionContext.Provider value={motion}>{children}</MotionContext.Provider>
    </SeasonContext.Provider>
  );
}

export const useSeason = (): Season | null => useContext(SeasonContext);
export const useSeasonMotion = (): Motion => useContext(MotionContext);

/* each theme's small drawing, about 16 to 24px, in its own colour (--c-season) */
export function SeasonGlyph({ name, className }: { name: SeasonGlyphName; className?: string }) {
  const cls = `a-season${className ? ` ${className}` : ''}`;
  if (name === 'cane') return <CandyCane className={`${cls} -cane`} />;
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {name === 'tag' && (<><path d="M8.6 6.2h6.8l2.6 2.8v11.2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9z" /><circle cx="12" cy="9.4" r="1.3" /><path d="M12 8.1V2.6" /></>)}
      {name === 'burst' && (<><path d="M12 2.6v4M12 17.4v4M2.6 12h4M17.4 12h4M5.4 5.4l2.8 2.8M15.8 15.8l2.8 2.8M18.6 5.4l-2.8 2.8M8.2 15.8l-2.8 2.8" /><circle cx="12" cy="12" r="1.2" fill="currentColor" /></>)}
      {name === 'lantern' && (<><path d="M12 2.4v2.6" /><circle cx="12" cy="13" r="7.4" /><path d="M5.2 10.4c4.4 1.6 9.2 1.6 13.6 0M5.2 15.6c4.4 1.6 9.2 1.6 13.6 0" /></>)}
      {name === 'leaf' && (<><path d="M5 19c0-8.2 5.2-13.2 14.2-14.2C18.2 13.8 13.2 19 5 19z" /><path d="M3.4 20.6 14.2 9.8" /></>)}
    </svg>
  );
}
