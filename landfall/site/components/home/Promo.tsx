/* =====================================================================
   Landfall (working name, a placeholder): the promo banner
   Round 5 (design/refine-r5.md 9.3). One navy band under the hero: a
   chip, one headline, one line, the fine print and one white pill.
   Every figure is computed from the deals the page shows (lib/mock/home.ts,
   homeData().promo): the largest whole share below the usual price and
   how many deals carry one. Those deal and usual figures are the demo
   catalogue's fixed figures until the client's deals arrive, so the fine
   print names what the percentage applies to and nothing more.
   - Flights: the FlightPath from London to the top deal's airport, drawn
     once when 40% of the band is in view (reduced motion: drawn, the
     plane at the end).
   - Stays, open (staysOpen()): the top stay deal's lead photo.
   - Stays, not open: "Stays are coming to Landfall" and a Search flights
     button that switches the page to Flights and focuses From.
   Only the button links; the band itself is not a link.
   ===================================================================== */
'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import Photo, { hasPhoto } from '@/components/ui/Photo';
import FlightPath from '@/components/ui/FlightPath';
import { PromoDecor } from '@/components/season/Decor';
import { ModeSwap, useMode } from '@/components/home/Mode';
import { requestSearch } from '@/lib/client';
import { DEFAULT_ORIGIN } from '@/lib/site';
import type { HomeData, RateKind } from '@/lib/mock/home';

/* the Deals section listens for this and shows all its deals (components/home/Deals.tsx) */
export const DEALS_ALL_EVENT = 'landfall:deals-all';

function kindsText(kinds: RateKind[], month: string): string {
  const words = kinds.map((k) => (k === 'weekend' ? 'weekend' : k === 'weeknight' ? 'weeknight' : k === 'long' ? 'long-stay' : month));
  const list = words.length > 1 ? `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}` : words[0] ?? '';
  return list.charAt(0).toUpperCase() + list.slice(1);
}

function Band({ id, chip, title, line, fine, art, cta }: {
  id: string; chip: React.ReactNode; title: string; line: string; fine?: string; art: React.ReactNode; cta: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setGo(true); return; }
    const io = new IntersectionObserver((en) => { if (en.some((e) => e.isIntersecting)) { setGo(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`m-promo${go ? ' is-go' : ''}`}>
      <div className="m-promo__text">
        <span className="m-promo__chip t-micro">{chip}</span>
        <h2 className="m-promo__title t-promo" id={id}>{title}</h2>
        <p className="m-promo__line">{line}</p>
        {fine && <p className="m-promo__fine">{fine}</p>}
      </div>
      <div className="m-promo__art" aria-hidden="true">{art}</div>
      <div className="m-promo__cta">{cta}</div>
      {/* the seasonal layer: a sprig on the corner and the theme's tag (the band's colour and snow are CSS, season.css) */}
      <PromoDecor />
    </div>
  );
}

function seeDeals() { window.dispatchEvent(new Event(DEALS_ALL_EVENT)); }

export default function Promo({ data, staysOpen }: { data: HomeData; staysOpen: boolean }) {
  const mode = useMode();
  const { flights, stays } = data.promo;

  const flightBand = flights && (
    <Band id="promo-title-flights"
      chip={<><Icon name="plane" size="sm" />Flights from {DEFAULT_ORIGIN.city}</>}
      title={`Up to ${flights.maxPct}% below the usual fare`}
      line={`Return flights to ${flights.routes} cities, with nothing added at checkout`}
      fine={`Return fares from ${DEFAULT_ORIGIN.city} for one adult in economy, against each route's usual fare. Prices are checked again before you pay.`}
      art={<FlightPath from={DEFAULT_ORIGIN.code} to={flights.top.code} mode="once" className="m-promo__route" />}
      cta={<a className="a-button -bright m-promo__button" href="#deals" onClick={seeDeals}>See deals<Icon name="arrow" /></a>}
    />
  );

  const top = stays?.top;
  const stayBand = !staysOpen ? (
    <Band id="promo-title-hotels"
      chip={<><Icon name="bed" size="sm" />Stays</>}
      title="Start your trip with the flight"
      line="Every fare you see is the fare you pay."
      art={<span className="m-promo__spot -on-dark"><Icon name="bed-duo" size="spot-xl" /></span>}
      cta={<button type="button" className="a-button -bright m-promo__button" onClick={() => requestSearch('flights', 'focus-from')}>Search flights<Icon name="arrow" /></button>}
    />
  ) : stays && top ? (
    <Band id="promo-title-hotels"
      chip={<><Icon name="bed" size="sm" />Stays</>}
      title={`Up to ${stays.maxPct}% off the usual nightly rate`}
      line={`${kindsText(stays.kinds, data.dates.monthName)} rates at ${stays.stays} stays, with nothing added at checkout`}
      fine="Against the usual nightly rate for the same room. Per room per night. Prices are checked again before you pay."
      art={top.photo && hasPhoto(top.photo.name) ? <span className="m-promo__photo"><Photo name={top.photo.name} sizes="120px" alt="" box={false} grade={!top.own} /></span> : null}
      cta={<a className="a-button -bright m-promo__button" href="#deals" onClick={seeDeals}>See deals<Icon name="arrow" /></a>}
    />
  ) : null;

  if (!flightBand && !stayBand) return null;
  return (
    <section className={`o-promo${!stayBand ? ' -only-flights' : ''}${!flightBand ? ' -only-hotels' : ''}`} aria-labelledby={`promo-title-${mode}`}>
      <div className="l-container">
        <ModeSwap flights={flightBand} hotels={stayBand} />
      </div>
    </section>
  );
}
