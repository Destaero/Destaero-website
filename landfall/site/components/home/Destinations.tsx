/* =====================================================================
   Landfall (working name, a placeholder): popular destinations
   European Sleeper's price-led cards: navy, radius 24, the photo 8:5
   flush at the top with its own radius, the city in Graphik 600, the fare
   in white, an arrow bottom right; 3 columns at 1440, 2 from 641,
   80px rows at 390. The whole card is one link that fills To and opens
   Dates in the hero search (without JS it goes to the results page).
   Round 3 (A2): the section follows the mode. Hotels mode: "Hotels where
   the city meets the water", per-night rates, links run hotel searches
   (with JS they fill Destination and open Dates). The layout stays.
   Copy: landfall/content/copy.md, Popular destinations; round3-spec.md A2.
   ===================================================================== */
'use client';
import { DESTINATIONS, destinationHref } from '@/lib/data/destinations';
import { AIRPORTS } from '@/lib/data/places';
import { DEFAULT_ORIGIN } from '@/lib/site';
import { requestSearch } from '@/lib/client';
import Photo from '@/components/ui/Photo';
import SectionHead from '@/components/ui/SectionHead';
import { airportByCode, cityById, getSearch, setSearch, type Tab } from '@/components/search/store';
import { ModeSwap, useMode } from '@/components/home/Mode';
import { useMoney } from '@/components/chrome/Currency';
import { SavePlace } from '@/components/ui/SaveButton';
import { useSeason } from '@/components/chrome/Season';

type Props = { stays: Record<string, { slug: string; from: number | null }>; staysOpen?: boolean };
/* the mosaic: two large, then three */
const TREND = ['LIS', 'JFK', 'FCO', 'HND', 'CPT'];
/* focal points checked on the round-5 cuts (WP5); the rest sit at 50/50 */
const FOCUS: Record<string, [number, number]> = { JFK: [50, 55], FCO: [50, 55] };

export default function Destinations({ stays, staysOpen = true }: Props) {
  const mode = useMode();
  const m = useMoney();
  const say = (n: number) => m.label(n * 100, true);
  /* the seasonal layer (lib/seasons.ts): a short opening sentence on the sub-line, when the theme has one */
  const lead = useSeason()?.trending;
  const opening = lead ? `${lead} ` : '';
  function pick(e: React.MouseEvent, code: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const to = airportByCode(code);
    if (!to) return;
    e.preventDefault();
    const cur = getSearch();
    setSearch({ tab: 'flights', to, from: cur.from && cur.from.city === to.city ? null : cur.from });
    requestSearch('flights', getSearch().from ? 'dates' : 'from', `${to.city} added. Now choose your dates.`);
  }
  function pickStay(e: React.MouseEvent, slug: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const dest = cityById(slug);
    if (!dest) return;
    e.preventDefault();
    setSearch({ tab: 'hotels', dest });
    requestSearch('hotels', 'dates', `${dest.name} added. Now choose your dates.`);
  }

  /* Trending destinations (Varun, 2026-11-21, after Booking.com's): a mosaic of the city photos, two
     large over three, the city and country on the photo. A card fills in the search card and opens the
     dates, as before. Round 5 (refine-r5.md 9.7): a third line gives the lowest return fare, or in Stays
     mode the lowest nightly rate, and only while stays can be booked (staysOpen()). */
  const grid = (mode: Tab) => (
    <ul className="o-tdest">
      {TREND.map((code) => DESTINATIONS.find((d) => d.code === code)!).map((d, i) => {
        const st = stays[d.code];
        const hotel = mode === 'hotels';
        const country = AIRPORTS.find((a) => a.code === d.code)?.country ?? '';
        const href = hotel ? `/hotels?place=${st?.slug ?? ''}` : destinationHref(d);
        const fare = Number(d.from.replace(/[^0-9.]/g, '')) || 0;
        const price = hotel ? (staysOpen && st?.from ? `Stays from ${say(st.from)} a night` : '') : fare ? `Return from ${say(fare)}` : '';
        const name = hotel ? `${d.city}, ${country}. ${price ? `${price}. ` : ''}Search stays in ${d.city}.` : `${d.city}, ${country}. ${price ? `${price}. ` : ''}Search flights from ${DEFAULT_ORIGIN.city} to ${d.city}.`;
        return (
          <li key={d.code} className={i < 2 ? '-lg' : undefined}>
            <a className="m-tdest" href={href} onClick={(e) => (hotel ? pickStay(e, st?.slug ?? '') : pick(e, d.code))} aria-label={name}>
              <Photo name={d.image} sizes={i < 2 ? '(min-width: 1025px) 620px, (min-width: 641px) 50vw, 100vw' : '(min-width: 1025px) 410px, (min-width: 641px) 50vw, 100vw'} alt="" fx={FOCUS[d.code]?.[0]} fy={FOCUS[d.code]?.[1]} className="m-tdest__photo" />
              <span className="m-tdest__text">
                <span className="m-tdest__city">{d.city}</span>
                <span className="m-tdest__country">{country}</span>
                {price && <span className="m-tdest__price t-num">{price}</span>}
              </span>
            </a>
            {/* round 6 (TRIPS): keep the city in Trips > Saved */}
            {country && <SavePlace code={d.code} city={d.city} country={country} photo={d.image} place={st?.slug} />}
          </li>
        );
      })}
    </ul>
  );

  return (
    <section className="o-dest" id="destinations" aria-labelledby={`dest-title-${mode}`}>
      <div className="l-container">
        <ModeSwap
          flights={<>
            <SectionHead split id="dest-title-flights" titleClass="o-dest__title" title="Trending destinations"
              sub={`${opening}Pick a city, then choose your dates.`} />
            {grid('flights')}
          </>}
          hotels={<>
            <SectionHead split id="dest-title-hotels" titleClass="o-dest__title" title="Trending destinations"
              sub={`${opening}${lead ? 'Pick a city, then choose your dates.' : 'Cities travelers search for stays. Pick one, then choose your dates.'}`} />
            {grid('hotels')}
          </>}
        />
      </div>
    </section>
  );
}
