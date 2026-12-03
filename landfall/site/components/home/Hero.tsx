/* =====================================================================
   Landfall (working name, a placeholder): home hero
   See the place first (spec 1): three cities where they meet the water,
   full-bleed, crossfading every 6.5s (900ms), each settling from 1.06
   to 1 over 7s, the whole photo zooming to 1.125 as the hero scrolls
   away (Varun V5). No play and pause button (Varun, round 4): the
   slideshow keeps rotating while the page is open, and holds while the
   pointer is on the caption or the search card, while keyboard focus is
   in the hero, while a search panel or sheet is open and while the tab
   is hidden; a release waits a fresh 6.5s. Reduced motion: nothing
   moves, and switching it on mid-visit stops everything at once
   (refine-r4.md section 10). Centred headline with Kasa's word reveal,
   subline, the search card with its own Flights and Stays tabs, and the
   arrival caption naming a real fare with "Fly here", printed through
   useMoney() in the visitor's currency.
   Ported from landfall/prototype/ (index.html and global.js).
   Copy: landfall/content/copy.md, Home, Hero.
   ===================================================================== */
'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { MQ_REDUCE, addScrollJob, prefersReducedMotion, requestSearch } from '@/lib/client';
import Icon from '@/components/ui/Icon';
import Photo from '@/components/ui/Photo';
import SearchCard from '@/components/search/SearchCard';
import { useMoney } from '@/components/chrome/Currency';
import { HeroDecor } from '@/components/season/Decor';
import { airportByCode, cityById, getSearch, setSearch, useSearch, type Tab } from '@/components/search/store';

const SLIDE_MS = 6500;   /* --d-slide */
const ZOOM_MAX = 1.125;  /* --zoom-scroll */

/* sizes allow for the scroll zoom to 1.125, so 1440 and up at DPR 2 ask for the 3200 file (round 5, 11.2) */
export const HERO_SIZES = '(min-aspect-ratio: 3/2) 113vw, 169vh';
/* fare: the return fare from London in whole US dollars; the caption prints it in the visitor's currency (section 6.5) */
const SLIDES = [
  { key: 'lisbon', slug: 'lisbon', photo: 'hero/lisbon-alfama-river', sizes: HERO_SIZES, place: 'Lisbon', code: 'LIS', fare: 412,
    alt: "Lisbon's Alfama roofs running down to the Tagus under a deep blue sky, a cruise ship at the quay" },
  { key: 'lagos', slug: 'lagos', photo: 'hero/lagos-lagoon-civic-towers', sizes: HERO_SIZES, place: 'Lagos', code: 'LOS', fare: 786,
    alt: "Lagos's Civic Towers and the lagoon at Victoria Island under a blue sky with white clouds" },
  { key: 'capetown', slug: 'cape-town', photo: 'hero/cape-town-table-mountain', sizes: HERO_SIZES, place: 'Cape Town', code: 'CPT', fare: 1138,
    alt: "Table Mountain's flat top above Cape Town's towers and harbour under a deep blue sky" },
  /* the New York photo is 8:5, so tall viewports need a wider file */
  { key: 'newyork', slug: 'new-york', photo: 'hero/new-york-lower-manhattan', sizes: '(min-aspect-ratio: 8/5) 113vw, 180vh', place: 'New York', code: 'JFK', fare: 684,
    alt: "Lower Manhattan's towers and One World Trade Center across the harbour under a blue sky streaked with cloud" },
  { key: 'cairo', slug: 'cairo', photo: 'hero/cairo-nile-felucca', sizes: HERO_SIZES, place: 'Cairo', code: 'CAI', fare: 428,
    alt: 'A felucca sailing on the Nile in Cairo, the Cairo Tower and the city behind it under a blue sky' }
];

/* round 3, A1: the copy follows the mode; the photos do not (the place is the same whichever way you arrive).
   Round 6 (Varun: make the headline more appealing, and stop "taxes and fees in every price", which made the
   site sound expensive): the two titles differ by their first word only, so the mode switch re-runs one word,
   and the price line says what the visitor gets (the price shown is the price paid) instead of naming charges.
   Both titles fit one row at 1025 and up (max-width 22ch), so the card never moves when the tab changes */
const COPY = {
  flights: { title: 'Fly somewhere you’ll love', sub: 'Flights and stays, priced up front. Nothing is added at checkout.' },
  hotels: { title: 'Stay somewhere you’ll love', sub: 'Hotels, apartments and more, with the whole stay priced up front.' }
} as const;
/* FIX1: while stays can't be booked (staysOpen() false) the flights line doesn't promise them.
   r5 polish: neither line announces "coming soon" any more */
const COPY_CLOSED = {
  flights: { title: COPY.flights.title, sub: 'The price you see is what you pay. Nothing is added at checkout.' },
  hotels: { title: COPY.hotels.title, sub: COPY.hotels.sub }
} as const;

type Props = { stays?: Record<string, number | null>; staysOpen?: boolean };

export default function Hero({ stays = {}, staysOpen = true }: Props) {
  const copy = staysOpen ? COPY : COPY_CLOSED;
  const s = useSearch();
  const mode: Tab = s.tab;
  const [rerun, setRerun] = useState(false);
  const [animated, setAnimated] = useState(false);
  const lastMode = useRef(mode);
  const [idx, setIdx] = useState(0);
  const [settling, setSettling] = useState<number | null>(0);
  const [reduced, setReduced] = useState(false);
  const [swapping, setSwapping] = useState(false);
  const [caption, setCaption] = useState(0);
  const [searching, setSearching] = useState(false);
  /* hold (section 10): the pointer on the caption or the card, keyboard focus in the hero, a search panel open */
  const [pointerOn, setPointerOn] = useState(false);
  const [focusOn, setFocusOn] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const zoom = useRef<HTMLDivElement>(null);
  const money = useMoney();
  const held = pointerOn || focusOn || searching;

  /* load sequence: the js class is set in the head; is-loaded starts the reveal, is-settled drops the delays */
  useEffect(() => {
    const root = document.documentElement;
    let t = 0;
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => { root.classList.add('is-loaded'); t = window.setTimeout(() => root.classList.add('is-settled'), 2000); }));
    if (location.hash === '#hotels') setSearch({ tab: 'hotels' });
    if (location.hash === '#search') window.setTimeout(() => requestSearch(undefined, 'focus-from'), 400);
    return () => { cancelAnimationFrame(raf); window.clearTimeout(t); root.classList.remove('is-loaded', 'is-settled'); };
  }, []);

  /* reduced motion, read on mount and followed while the page is open: switching it on stops everything at once,
     on the photo that is showing (no last crossfade) */
  useEffect(() => {
    const mq = window.matchMedia(MQ_REDUCE);
    const apply = () => {
      setReduced(mq.matches);
      if (!mq.matches) return;
      setSettling(null);
      if (zoom.current) zoom.current.style.transform = '';
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  /* the hold: the pointer on the caption or the card (mouse and pen; a tap that opens a field holds through
     "searching"), and keyboard focus anywhere in the hero (focus-visible, so a mouse click on Fly here does not
     hold it for good) */
  useEffect(() => {
    const h = hero.current;
    if (!h) return;
    const targets = Array.from(h.querySelectorAll<HTMLElement>('.o-hero__caption, [data-hero-card]'));
    const enter = (e: PointerEvent) => { if (e.pointerType !== 'touch') setPointerOn(true); };
    const leave = (e: PointerEvent) => { if (e.pointerType !== 'touch') setPointerOn(false); };
    const focusIn = (e: FocusEvent) => {
      let visible = true;
      try { visible = (e.target as HTMLElement).matches(':focus-visible'); } catch { /* an engine without :focus-visible: any focus holds */ }
      setFocusOn(visible);
    };
    const focusOut = (e: FocusEvent) => { const to = e.relatedTarget as Node | null; if (!to || !h.contains(to)) setFocusOn(false); };
    targets.forEach((el) => { el.addEventListener('pointerenter', enter); el.addEventListener('pointerleave', leave); });
    h.addEventListener('focusin', focusIn);
    h.addEventListener('focusout', focusOut);
    return () => {
      targets.forEach((el) => { el.removeEventListener('pointerenter', enter); el.removeEventListener('pointerleave', leave); });
      h.removeEventListener('focusin', focusIn);
      h.removeEventListener('focusout', focusOut);
    };
  }, []);

  /* crossfade: the caption fades out, swaps, and fades back with the photo */
  const show = useCallback((n: number) => {
    const next = (n + SLIDES.length) % SLIDES.length;
    setIdx(next);
    setSettling(next);
    setSwapping(true);
    /* the caption changes at the crossfade's midpoint (--d-fade 900ms), on the same timer as the photo */
    window.setTimeout(() => { setCaption(next); setSwapping(false); }, 450);
  }, []);
  /* the next photo after a full 6.5s; a hold clears the timer and a release starts a fresh 6.5s. It keeps
     rotating for as long as the page is open (Varun, round 4) */
  useEffect(() => {
    if (held || reduced) return;
    let hidden = document.hidden;
    let t = hidden ? 0 : window.setTimeout(() => show(idx + 1), SLIDE_MS);
    const onVis = () => {
      hidden = document.hidden;
      window.clearTimeout(t);
      if (!hidden) t = window.setTimeout(() => show(idx + 1), SLIDE_MS);
    };
    document.addEventListener('visibilitychange', onVis);
    return () => { window.clearTimeout(t); document.removeEventListener('visibilitychange', onVis); };
  }, [idx, held, reduced, show]);

  /* scroll zoom to 1.125 over the hero (Varun V5); the visitor's own scrolling drives it, so it keeps working while held */
  useEffect(() => {
    if (reduced) return;
    return addScrollJob((y) => {
      const el = zoom.current, h = hero.current;
      if (!el || !h) return;
      const p = Math.min(1, Math.max(0, y / h.offsetHeight));
      el.style.transform = `scale(${(1 + (ZOOM_MAX - 1) * p).toFixed(4)})`;
    });
  }, [reduced]);

  /* mode switch (the card's tabs): the headline re-runs its word reveal, the subline and card body rise in (CSS, data-modeanim) */
  useEffect(() => {
    if (lastMode.current === mode) return;
    lastMode.current = mode;
    setAnimated(true);
    if (prefersReducedMotion()) return;
    setRerun(true);
    const t = window.setTimeout(() => setRerun(false), 34);
    return () => window.clearTimeout(t);
  }, [mode]);
  function stayHere() {
    const dest = cityById(SLIDES[caption].slug);
    if (!dest) return;
    setSearch({ tab: 'hotels', dest });
    const cur = getSearch();
    requestSearch('hotels', cur.start && cur.end ? 'rooms' : 'dates', `${dest.name} added. Now choose your dates.`);
  }
  function flyHere() {
    const code = SLIDES[caption].code;
    const to = airportByCode(code);
    if (!to) return;
    const cur = getSearch();
    setSearch({ tab: 'flights', to, from: cur.from && cur.from.city === to.city ? null : cur.from });
    requestSearch('flights', getSearch().from ? 'dates' : 'from', `${to.city} added. Now choose your dates.`);
  }

  const cap = SLIDES[caption];
  const TITLE = copy[mode].title;
  const words = TITLE.split(' ');
  /* prices inside a sentence: "from $412", or "from about €380" in another currency (section 6.5) */
  const from = money.label(cap.fare * 100, true);
  const fareLong = `London to ${cap.place}, return from ${from}`;
  const fareChip = `${cap.place}, return from ${from}`;
  const flyName = `Fly here: ${fareLong} for one adult, taxes and fees included`;
  const rate = stays[cap.code];
  const night = rate ? money.label(rate * 100, true) : '';
  const stayLong = rate ? `Stays in ${cap.place} from ${night} a night` : `Stays in ${cap.place}`;
  const stayName = `Stay here: ${stayLong}${rate ? ', taxes and fees included' : ''}`;
  return (
    <section ref={hero} className={`o-hero${held ? ' is-held' : ''}${searching ? ' is-searching' : ''}`} aria-labelledby="hero-title" data-modeanim={animated || undefined}>
      <div className="o-hero__photo" data-hero-photo>
        <div className="o-hero__zoom" ref={zoom}>
          {/* Each slide: one city seen where it meets the water (the image rule). Focal points per photo in global.css. */}
          {SLIDES.map((sl, i) => (
            <figure key={sl.key} className={`o-hero__slide -${sl.key}${i === idx ? ' is-current' : ''}${settling === i && !reduced ? ' is-settling' : ''}`} aria-hidden={i !== idx || undefined}>
              <Photo name={sl.photo} sizes={sl.sizes} alt={i === idx ? sl.alt : ''} priority={i === 0} box={false} />
            </figure>
          ))}
        </div>
        <div className="o-hero__scrim" aria-hidden="true" />
        {/* the seasonal layer (components/season/Decor.tsx): lights from the top edge, snow, the drift at the foot; over
            the photo, under the text. The search card carries none of it, and there is no pause button here (round 8:
            Pause animations is in the footer) */}
        <HeroDecor />
      </div>

      <div className="o-hero__inner">
        <h1 className={`o-hero__title t-display t-hero${rerun ? ' -rerun' : ''}`} id="hero-title" aria-label={TITLE} key={mode}>
          {words.map((w, i) => <span key={i}><span className="w" aria-hidden="true" style={{ ['--i' as string]: i } as React.CSSProperties}>{w}</span>{i < words.length - 1 ? ' ' : ''}</span>)}
        </h1>
        <p className="o-hero__sub t-lead" key={`sub-${mode}`}>{copy[mode].sub}</p>
      </div>

      <SearchCard variant="hero" listen onPanel={setSearching} />

      {/* arrival caption: after the card in DOM order, placed on the photo by the grid; not a live region */}
      <div className="o-hero__caption">
        <span className={`o-hero__place${swapping ? ' is-swapping' : ''}`}>{cap.place}</span>
        <span className={`o-hero__fare${swapping ? ' is-swapping' : ''}`}>
          {mode === 'hotels' ? (<>
            <span className="o-hero__fareLong">{stayLong}</span>
            <span className="o-hero__fareShort">{rate ? `${cap.place}, from ${night} a night` : `Stays in ${cap.place}`}</span>
            <button type="button" className="a-flyhere" aria-label={stayName} onClick={stayHere}><span className="a-flyhere__text">Stay here</span><Icon name="arrow" /></button>
          </>) : (<>
            <span className="o-hero__fareLong">{fareLong}</span>
            <span className="o-hero__fareShort">{fareChip}</span>
            <button type="button" className="a-flyhere" aria-label={flyName} onClick={flyHere}><span className="a-flyhere__text">Fly here</span><Icon name="arrow" /></button>
          </>)}
        </span>
      </div>
    </section>
  );
}
