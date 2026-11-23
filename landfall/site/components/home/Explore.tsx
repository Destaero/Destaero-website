/* =====================================================================
   Landfall (working name, a placeholder): trending, popular searches, types
   Round 5 (design/refine-r5.md 9.6, 9.9): the region browser is now the
   "Popular searches" section (id popular; the old browse anchors stay as
   empty spans) and the round-3 accordion of popular searches is gone.
   Property types are portrait photo tiles. With stays not bookable
   (staysOpen() false) no stay price shows: the region cards keep their
   flight link only, the city list lists flights, and "Stays people are
   booking" leaves Stays mode.
   Round 3, A6, A7 and A9.
   - Trending: Landfall's route board, not another photo grid. Two columns
     of 6 rows at 1440; each route's landfall line grows with its flight
     time, scaled to the longest route on the board (the concept made
     visible). Rows are links to the search for next weekend.
   - Popular searches: text tabs with the landfall line (By region, By
     city), roving tabindex and arrow keys.
   Data: lib/mock/home.ts. Copy: round3-spec.md A6 and A7, refine-r5.md 9.
   ===================================================================== */
'use client';
import { useEffect, useRef, useState } from 'react';
import Photo, { hasPhoto } from '@/components/ui/Photo';
import LandfallLine from '@/components/ui/LandfallLine';
import ScoreBadge from '@/components/ui/ScoreBadge';
import { Rail } from '@/components/ui/Rail';
import SectionHead from '@/components/ui/SectionHead';
import { ModeSwap, useMode } from '@/components/home/Mode';
import { setSearch } from '@/components/search/store';
import { readRecent } from '@/lib/recent';
import { flightHref, hm, hotelsHref, REGIONS4, stopsText, type HomeData } from '@/lib/mock/home';
/* round 4 (refine-r4.md 6.5): whole US dollars in the data, printed in the display currency:
   say() inside sentences and names ("from about €380"), fig() for standalone figures ("≈ €380") */
import { useMoney } from '@/components/chrome/Currency';

/* ---------- Trending ---------- */
function TrendFlights({ data }: { data: HomeData }) {
  const m = useMoney();
  const say = (n: number) => m.label(n * 100, true);
  const fig = (n: number) => m.show(n * 100, true);
  const [more, setMore] = useState(false);
  const max = Math.max(...data.trendRoutes.map((r) => r.minutes));
  return (
    <>
      {/* FIX1 (honesty): the fares are fixed demo figures in lib/mock/home.ts, so no booking, airline or weekly claim */}
      <SectionHead id="trend-title-flights" title="Popular routes from London"
        sub="Return fares for one adult in economy. Prices are checked again before you pay." />
      <ol className={`m-board${more ? ' is-open' : ''}`}>
        {data.trendRoutes.map((r) => (
          <li key={r.code}>
            <a className="m-board__row" href={r.href} aria-label={`London to ${r.city}, ${stopsText(r.stops)}, ${hm(r.minutes)}, return from ${say(r.fare)}`}>
              <span className="m-board__tile">{r.photo && hasPhoto(r.photo.name) ? <Photo name={r.photo.name} sizes="48px" alt="" box={false} /> : <span className="t-code">{r.code}</span>}</span>
              <span className="m-board__name"><span className="m-board__title">London to {r.city}</span><span className="m-board__meta t-num">{stopsText(r.stops).replace(/^n/, 'N')}, {hm(r.minutes)}</span></span>
              <span className="m-board__line"><LandfallLine grow={r.minutes / max} /></span>
              <span className="m-board__price"><span className="m-board__amount t-num">{fig(r.fare)}</span><span className="m-board__unit">return</span></span>
            </a>
          </li>
        ))}
      </ol>
      <button type="button" className="a-button -ghost m-board__more" onClick={() => setMore(true)} hidden={more}>Show 6 more routes</button>
    </>
  );
}

function TrendStays({ data }: { data: HomeData }) {
  const m = useMoney();
  const say = (n: number) => m.label(n * 100, true);
  const fig = (n: number) => m.show(n * 100, true);
  const [city, setCity] = useState('All');
  const [more, setMore] = useState(false);
  const rows = data.trendStays.filter((h) => city === 'All' || h.city === city);
  const max = Math.max(...data.trendStays.map((h) => h.nights));
  return (
    <>
      <SectionHead id="trend-title-hotels" title="Popular stays" sub="Well-reviewed places, priced for 4 nights" />
      <div className="m-chiprow" role="toolbar" aria-label="Filter stays by city">
        {[{ slug: 'All', name: 'All' }, ...data.topStayCities].map((c) => (
          <button key={c.slug} type="button" className="a-chip" aria-pressed={city === c.slug} onClick={() => setCity(c.slug)}>{c.name}</button>
        ))}
      </div>
      <ol className={`m-board${more ? ' is-open' : ''}`}>
        {rows.map((h) => (
          <li key={h.id}>
            <a className="m-board__row" href={h.href}>
              <span className="m-board__tile">{h.photo ? <Photo name={h.photo.name} sizes="48px" alt="" box={false} grade={false} /> : null}</span>
              <span className="m-board__name"><span className="m-board__title">{h.name}</span><span className="m-board__meta">{h.area}, {h.cityName}</span>{h.score ? <span className="m-board__phonescore"><ScoreBadge score={h.score} count={h.reviews ?? undefined} compact /></span> : null}</span>
              <span className="m-board__line -score">{h.score ? <ScoreBadge score={h.score} count={h.reviews ?? undefined} /> : <LandfallLine grow={h.nights / max} label={`${h.nights} nights`} />}</span>
              <span className="m-board__price"><span className="m-board__amount t-num">{fig(h.nightly)} a night</span><span className="m-board__unit t-num">{fig(h.total)} for {h.nights} nights</span></span>
            </a>
          </li>
        ))}
      </ol>
      {rows.length > 6 && <button type="button" className="a-button -ghost m-board__more" onClick={() => setMore(true)} hidden={more}>Show {rows.length - 6} more</button>}
    </>
  );
}

export function Trending({ data, staysOpen = true }: { data: HomeData; staysOpen?: boolean }) {
  const mode = useMode();
  return (
    <section className={`o-sec o-trend${staysOpen ? '' : ' -only-flights'}`} id="trending" aria-labelledby={`trend-title-${mode}`}>
      <div className="l-container">
        <ModeSwap flights={<TrendFlights data={data} />} hotels={staysOpen ? <TrendStays data={data} /> : null} />
      </div>
    </section>
  );
}

/* ---------- Popular searches (the region browser) ---------- */
type BTab = 'region' | 'city';

function BrowsePane({ mode, data, staysOpen }: { mode: 'flights' | 'hotels'; data: HomeData; staysOpen: boolean }) {
  const m = useMoney();
  const say = (n: number) => m.label(n * 100, true);
  const tabs: { id: BTab; label: string }[] = [{ id: 'region', label: 'By region' }, { id: 'city', label: 'By city' }];
  const [tab, setTab] = useState<BTab>('region');
  const [region, setRegion] = useState<string>(REGIONS4[0]);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = (t: BTab) => `browse-${mode}-${t}`;
  function key(e: React.KeyboardEvent, i: number) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const j = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    setTab(tabs[j].id);
    refs.current[j]?.focus();
  }
  const d = data.dates;
  /* stays links and prices only while stays can be booked */
  const stays = staysOpen && mode === 'hotels';
  const cities = data.cities.filter((c) => c.flies || (staysOpen && c.hotels));
  return (
    <>
      <SectionHead id={`popular-title-${mode}`} title="Popular searches" sub={staysOpen ? 'Flights and stays from London, by region or by city' : 'Flights from London, by region or by city'} />
      <div className="a-texttabs o-browse__tabs" role="tablist" aria-label={stays ? 'Popular stay searches' : 'Popular flight searches'}>
        {tabs.map((t, i) => (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" className="a-texttab" id={`${id(t.id)}-tab`} aria-controls={id(t.id)} aria-selected={tab === t.id} tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)} onKeyDown={(e) => key(e, i)}>{t.label}</button>
        ))}
      </div>
      {tab === 'region' && (
        <div className="o-browse__panel" role="tabpanel" id={id('region')} aria-labelledby={`${id('region')}-tab`} tabIndex={0}>
          <div className="m-chiprow" role="toolbar" aria-label="Regions">
            {REGIONS4.map((r) => <button key={r} type="button" className="a-chip" aria-pressed={region === r} onClick={() => setRegion(r)}>{r}</button>)}
          </div>
          <ul className="m-tiles">
            {cities.filter((c) => c.region === region).slice(0, 6).map((c) => (
              <li key={c.code} className="m-tile">
                {c.photos[0] && hasPhoto(c.photos[0].name) && <span className="m-tile__photo"><Photo name={c.photos[0].name} sizes="112px" alt="" box={false} /></span>}
                <span className="m-tile__body">
                <span className="m-tile__city">{c.name}</span>
                <span className="m-tile__meta">{c.country}, {hm(c.minutes)} from London</span>
                <span className="m-tile__links">
                  {c.flies && <a className="a-link t-num" href={flightHref(c.code, d.depart, d.ret)}>Flights from {say(c.fare)}</a>}
                  {staysOpen && c.hotels && c.rate && <a className="a-link t-num" href={hotelsHref(c.slug, d.checkin, d.checkout)}>Stays from {say(c.rate)} a night</a>}
                </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {tab === 'city' && (
        <div className="o-browse__panel" role="tabpanel" id={id('city')} aria-labelledby={`${id('city')}-tab`} tabIndex={0}>
          <ul className="m-citylist">
            {[...cities].filter((c) => (stays ? c.hotels : c.flies)).sort((a, b) => a.name.localeCompare(b.name)).map((c) => (
              <li key={c.code}>
                <a href={stays ? hotelsHref(c.slug, d.checkin, d.checkout) : flightHref(c.code, d.depart, d.ret)}>
                  <span className="m-citylist__name">{c.name}</span>
                  <span className="m-citylist__price t-num">{stays ? `From ${say(c.rate ?? 0)} a night` : `Return from ${say(c.fare)}`}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export function Browse({ data, staysOpen = true }: { data: HomeData; staysOpen?: boolean }) {
  const mode = useMode();
  /* the round-3 "#browse-types" link now lands on the property types */
  useEffect(() => {
    const on = () => {
      if (location.hash !== '#browse-types') return;
      setSearch({ tab: 'hotels' });
      window.setTimeout(() => document.getElementById('property-types')?.scrollIntoView({ block: 'start' }), 60);
    };
    on();
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return (
    <section className="o-sec o-browse" id="popular" aria-labelledby={`popular-title-${mode}`}>
      <span id="browse" className="o-anchor" aria-hidden="true" />
      <span id="browse-types" className="o-anchor" aria-hidden="true" />
      <div className="l-container">
        <ModeSwap flights={<BrowsePane mode="flights" data={data} staysOpen={staysOpen} />} hotels={<BrowsePane mode="hotels" data={data} staysOpen={staysOpen} />} />
      </div>
    </section>
  );
}

/* ---------- Browse by property type (Varun, 2026-11-21, after Booking.com's) ----------
   A rail of the property types, each led by a photo of the type itself. A short line says what each
   type is, instead of a count or a price: those would come from the demo catalogue, not a live search.
   A card opens hotel results for the type (in the city searched last, when there is one).
   Round 6 (Varun: "remove the boutique hotels to increase the card sizes"): five tiles, one row that fills the
   container at 1025 and up, a wider rail below (home.css 9.6). */
const TYPE_LINE: Record<string, string> = {
  Hotel: 'Front desk and daily service',
  Guesthouse: 'Home-style stays with a host',
  Apartment: 'Space to spread out and your own kitchen',
  Aparthotel: 'An apartment with hotel service',
  Resort: 'Pools, beaches and everything on site'
};
export function PropertyTypes({ data, staysOpen = true }: { data: HomeData; staysOpen?: boolean }) {
  const [recentPlace, setRecentPlace] = useState('');
  useEffect(() => { const r = readRecent().find((e) => e.params.place); if (r) setRecentPlace(r.params.place); }, []);
  if (!data.types.length) return null;
  return (
    <section className="o-sec o-types" id="property-types" aria-labelledby="types-title">
      <div className="l-container">
        <Rail label="Property types" className="-types" head={<>
          <SectionHead id="types-title" title="Browse by property type"
            sub={staysOpen ? 'From full-service hotels to apartments with a kitchen' : 'Hotels, resorts, apartments and more, to look at now and book once stays open.'} />
        </>}>
          {data.types.map((t) => (
            <a key={t.type} className="m-type" href={recentPlace ? `/hotels?place=${recentPlace}&type=${encodeURIComponent(t.type)}` : `/hotels?type=${encodeURIComponent(t.type)}`}>
              <Photo name={t.photo!.name} alt="" fx={t.photo!.fx} fy={t.photo!.fy} className="m-type__photo" sizes="(min-width: 1440px) 232px, (min-width: 1025px) 18vw, (min-width: 641px) 264px, 192px" />
              <span className="m-type__label">
                <span className="m-type__name">{t.plural}</span>
                <span className="m-type__line">{TYPE_LINE[t.type] ?? ''}</span>
              </span>
            </a>
          ))}
        </Rail>
      </div>
    </section>
  );
}
