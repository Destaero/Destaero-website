/* =====================================================================
   travel-booking, Landfall (working name, a placeholder): Home
   Round 3 (round3-spec.md, Part A). Flights is "/", Hotels "/?mode=hotels";
   the page renders the mode from searchParams so a shared link paints on
   the first frame, and the switch then runs in place on the client
   (components/home/Mode.tsx). Round 5 order (design/refine-r5.md 9.1),
   one order for both modes: hero with the search card (and the pinned
   compact search), promo banner, trending destinations, why book with
   Landfall, deals, Recommended for you, property types, before and after
   you book, the route board, popular searches, FAQs; the pre-footer band
   and the footer come from the layout. Data for both modes:
   lib/mock/home.ts. staysOpen() (server/env.ts) says whether stays can be
   booked; when it is false no stay price or promotion shows (9.2).
   ===================================================================== */
import type { Metadata } from 'next';
import Hero, { HERO_SIZES } from '@/components/home/Hero';
import Destinations from '@/components/home/Destinations';
import { HomeMode } from '@/components/home/Mode';
import Deals from '@/components/home/Deals';
import Recommended from '@/components/home/Recommended';
import { Browse, PropertyTypes, Trending } from '@/components/home/Explore';
import { Faqs } from '@/components/home/HowBooking';
import Promo from '@/components/home/Promo';
import Why from '@/components/home/Why';
import Benefits from '@/components/home/Benefits';
import CompactSearch from '@/components/search/CompactSearch';
import { photoSrcSet } from '@/components/ui/Photo';
import { DESTINATIONS } from '@/lib/data/destinations';
import { homeData } from '@/lib/mock/home';
import { staysOpen as staysBookable, supplyMode } from '@/server/env';

export const metadata: Metadata = {
  title: { absolute: 'Destaero | Flights and stays, priced up front' },
  description: 'Search flights and stays, compare every option by the total you’ll pay, and check out by card through Stripe.'
};

type Search = Record<string, string | string[] | undefined>;

export default async function Home({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const mode = (Array.isArray(sp.mode) ? sp.mode[0] : sp.mode) === 'hotels' ? 'hotels' : 'flights';
  /* the catalogue's hotel pages exist only on the simulated supplier (lib/mock/home.ts, homeData) */
  let hotelPages = false;
  try { hotelPages = supplyMode() === 'simulated'; } catch { /* a config error: the city searches still work */ }
  /* can stays be booked here? Unknown (a config error) counts as no: no stay price is shown as bookable */
  let staysOpen = false;
  try { staysOpen = staysBookable(); } catch { /* stays stay closed */ }
  const data = homeData(undefined, { hotelPages });
  const rateOf = (code: string) => data.cities.find((c) => c.code === code);
  /* the hero's Stays caption names a nightly price only while stays can be booked ("Stays in Lisbon" otherwise) */
  const heroStays: Record<string, number | null> = staysOpen ? { LIS: rateOf('LIS')?.rate ?? null, CPT: rateOf('CPT')?.rate ?? null, JFK: rateOf('JFK')?.rate ?? null } : {};
  const destStays = Object.fromEntries(DESTINATIONS.map((d) => [d.code, { slug: rateOf(d.code)?.slug ?? '', from: rateOf(d.code)?.rate ?? null }]));
  return (
    <HomeMode initial={mode}>
      {/* the LCP image: the first hero photo, preloaded at the size the hero asks for */}
      <link rel="preload" as="image" imageSrcSet={photoSrcSet('hero/lisbon-alfama-river')} imageSizes={HERO_SIZES} fetchPriority="high" />
      <Hero stays={heroStays} staysOpen={staysOpen} />
      <CompactSearch mode="home" />
      <Promo data={data} staysOpen={staysOpen} />
      <Destinations stays={destStays} staysOpen={staysOpen} />
      <Why staysOpen={staysOpen} />
      <Deals data={data} staysOpen={staysOpen} />
      <Recommended data={data} staysOpen={staysOpen} />
      <PropertyTypes data={data} staysOpen={staysOpen} />
      <Benefits />
      <Trending data={data} staysOpen={staysOpen} />
      <Browse data={data} staysOpen={staysOpen} />
      <Faqs />
    </HomeMode>
  );
}
