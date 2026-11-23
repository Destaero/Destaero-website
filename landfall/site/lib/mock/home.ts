/* =====================================================================
   travel-booking (Landfall, working name, a placeholder): home data
   Round 3, Developer A (round3-spec.md, Part A). Computes everything the
   homepage shows below the hero from the shared simulated backend: deal
   banners and cards, the first-visit "Recommended for you" list, trending
   routes and stays, browse, popular searches and the footer's popular
   links, for both modes (Flights and Hotels). Pure and server-safe; the
   page computes it once per request and hands it to the client parts.
   Sources, read defensively so the bigger catalogue flows in by itself
   once Developer B wires it into lib/mock/ and lib/data/:
   - HOTELS (lib/mock/hotels.ts): every hotel there is used. Score, review
     count, property type and a usual rate are read from the hotel when it
     has them (score | rating, reviews | reviewCount, type | propertyType,
     usual | usualNightly | typicalNightly); until then the eight existing
     hotels take their figures from content/mock-catalogue.md (HOTEL_FACTS).
   - DESTINATIONS (lib/data/destinations.ts): "Return from" per city wins
     where it lists the city; the catalogue's 24 cities fill the rest.
   - GEO (lib/mock/geo.ts): a flight link is made only to airports the mock
     search knows, so every link returns results.
   City figures (region, flight time, return from, typical return, who
   flies) are content/mock-catalogue.md section 1, word for word. "Usual"
   is always the catalogue's fixed typical price for the same route or
   hotel (demo figures until the client's deals arrive); nothing here
   invents one for a flight.
   Deals: content/mock-catalogue.md section 5, word for word. Fares count
   as a deal only at 12% or more below the route's typical return; hotels
   only through the 18 lower rates in LOWER_RATES (weekend, weeknight,
   long stay, next month), each priced on the same room and plan for the
   same nights, so a deal never compares against a price nobody could
   book. The eight original hotels carry no lower rate. Developer B's data
   has no lower-rate field, so the rates are applied here. Demo data.
   ===================================================================== */
import manifest from '@/lib/images.manifest.json';
import { HOTELS, LOWER_RATES, type RateKind } from '@/lib/mock/hotels';
import { GEO } from '@/lib/mock/geo';
import { CITIES } from '@/lib/data/places';
import * as destinationData from '@/lib/data/destinations';
import { CITY_PHOTOS } from '@/lib/data/destinations';

export type Mode = 'flights' | 'hotels';
export type Region4 = 'Europe' | 'Americas' | 'Asia and Pacific' | 'Africa and Middle East';
export const REGIONS4: Region4[] = ['Europe', 'Americas', 'Asia and Pacific', 'Africa and Middle East'];

const M = manifest as unknown as Record<string, { fallback: unknown } | undefined>;
const has = (name?: string) => !!name && !!M[name]?.fallback;

/* ---------- the catalogue's 24 cities (section 1) ---------- */
type Row = [name: string, code: string, slug: string, country: string, region6: string, minutes: number, stops: number, fare: number, usual: number, nonstop: string, oneStop: string];
const R: Row[] = [
  ['Lisbon', 'LIS', 'lisbon', 'Portugal', 'Southern Europe', 165, 0, 412, 486, 'Kittiwake Air, Tern Atlantic, Larkspur Airways', 'Petrel Air via MAD, Wren Air via BCN'],
  ['Barcelona', 'BCN', 'barcelona', 'Spain', 'Southern Europe', 135, 0, 296, 318, 'Wren Air, Kittiwake Air, Larkspur Airways', 'Petrel Air via MAD'],
  ['Rome', 'FCO', 'rome', 'Italy', 'Southern Europe', 155, 0, 389, 458, 'Tern Atlantic, Kittiwake Air, Larkspur Airways', 'Wren Air via BCN, Avocet Airways via AMS'],
  ['Athens', 'ATH', 'athens', 'Greece', 'Southern Europe', 220, 0, 338, 418, 'Larkspur Airways, Kittiwake Air', 'Wren Air via BCN, Avocet Airways via AMS'],
  ['Paris', 'CDG', 'paris', 'France', 'Northern and Western Europe', 80, 0, 218, 276, 'Kittiwake Air, Larkspur Airways', ''],
  ['Amsterdam', 'AMS', 'amsterdam', 'Netherlands', 'Northern and Western Europe', 75, 0, 204, 221, 'Avocet Airways, Kittiwake Air, Larkspur Airways', ''],
  ['Copenhagen', 'CPH', 'copenhagen', 'Denmark', 'Northern and Western Europe', 115, 0, 236, 252, 'Larkspur Airways, Kittiwake Air', 'Avocet Airways via AMS'],
  ['Reykjavik', 'KEF', 'reykjavik', 'Iceland', 'Northern and Western Europe', 185, 0, 312, 338, 'Larkspur Airways, Kittiwake Air', ''],
  ['New York', 'JFK', 'new-york', 'United States', 'North America', 490, 0, 684, 812, 'Gannet Air, Kittiwake Air', 'Tern Atlantic via LIS, Avocet Airways via AMS'],
  ['Toronto', 'YYZ', 'toronto', 'Canada', 'North America', 480, 0, 702, 748, 'Kittiwake Air', 'Gannet Air via JFK, Avocet Airways via AMS'],
  ['Los Angeles', 'LAX', 'los-angeles', 'United States', 'North America', 670, 0, 798, 862, 'Kittiwake Air', 'Gannet Air via JFK, Avocet Airways via AMS'],
  ['Miami', 'MIA', 'miami', 'United States', 'North America', 595, 0, 756, 812, 'Kittiwake Air', 'Gannet Air via JFK, Petrel Air via MAD'],
  ['Mexico City', 'MEX', 'mexico-city', 'Mexico', 'Latin America', 710, 0, 1046, 1124, 'Vireo Air, Kittiwake Air', 'Petrel Air via MAD, Gannet Air via JFK'],
  ['Cancún', 'CUN', 'cancun', 'Mexico', 'Latin America', 630, 0, 924, 986, 'Vireo Air', 'Petrel Air via MAD, Gannet Air via JFK, Tern Atlantic via LIS'],
  ['Rio de Janeiro', 'GIG', 'rio-de-janeiro', 'Brazil', 'Latin America', 705, 1, 1094, 1168, '', 'Tern Atlantic via LIS, Petrel Air via MAD, Vireo Air via MEX'],
  ['Buenos Aires', 'EZE', 'buenos-aires', 'Argentina', 'Latin America', 830, 1, 1186, 1262, '', 'Petrel Air via MAD, Tern Atlantic via LIS, Vireo Air via MEX'],
  ['Tokyo', 'HND', 'tokyo', 'Japan', 'Asia and Pacific', 845, 0, 1212, 1428, 'Kittiwake Air', 'Houbara Air via DXB, Tailorbird Air via SIN, Avocet Airways via AMS'],
  ['Singapore', 'SIN', 'singapore', 'Singapore', 'Asia and Pacific', 790, 0, 984, 1164, 'Tailorbird Air, Kittiwake Air, Currawong Air', 'Houbara Air via DXB'],
  ['Sydney', 'SYD', 'sydney', 'Australia', 'Asia and Pacific', 1350, 1, 1486, 1598, '', 'Currawong Air via SIN, Tailorbird Air via SIN, Houbara Air via DXB'],
  ['Bangkok', 'BKK', 'bangkok', 'Thailand', 'Asia and Pacific', 700, 0, 868, 1032, 'Kittiwake Air', 'Houbara Air via DXB, Tailorbird Air via SIN, Avocet Airways via AMS'],
  ['Cape Town', 'CPT', 'cape-town', 'South Africa', 'Africa and Middle East', 705, 0, 1138, 1326, 'Lourie Air, Kittiwake Air', 'Houbara Air via DXB, Avocet Airways via AMS'],
  ['Marrakech', 'RAK', 'marrakech', 'Morocco', 'Africa and Middle East', 220, 0, 274, 346, 'Larkspur Airways, Kittiwake Air', 'Wren Air via BCN, Petrel Air via MAD'],
  ['Dubai', 'DXB', 'dubai', 'United Arab Emirates', 'Africa and Middle East', 415, 0, 612, 664, 'Houbara Air, Kittiwake Air', ''],
  ['Nairobi', 'NBO', 'nairobi', 'Kenya', 'Africa and Middle East', 515, 0, 842, 918, 'Kittiwake Air', 'Houbara Air via DXB, Avocet Airways via AMS']
];
const REGION4: Record<string, Region4> = {
  'Southern Europe': 'Europe', 'Northern and Western Europe': 'Europe', 'North America': 'Americas', 'Latin America': 'Americas',
  'Asia and Pacific': 'Asia and Pacific', 'Africa and Middle East': 'Africa and Middle East'
};

/* the per-city photo table lives with the destinations (lib/data/destinations.ts), shared with My bookings */

export type Photo = { name: string; alt: string };
export type HomeCity = {
  name: string; code: string; slug: string; country: string; region: Region4; minutes: number; stops: number;
  fare: number; usual: number; saving: number; airlines: string[]; nonstop: string[]; oneStop: string[];
  owner: string; photos: Photo[]; hotels: boolean; rate: number | null; hotelCount: number; flies: boolean;
};

/* ---------- hotels: figures from the hotel, else the catalogue's (section 3) ---------- */
const HOTEL_FACTS: Record<string, { score: number; reviews: number; type: string }> = {
  'casa-lanterna': { score: 9.1, reviews: 1286, type: 'Boutique hotel' },
  'cais-verde-hotel': { score: 8.4, reviews: 2412, type: 'Hotel' },
  'patio-quinze': { score: 8.9, reviews: 734, type: 'Boutique hotel' },
  'ladeira-rooms': { score: 8.2, reviews: 958, type: 'Guesthouse' },
  'ribeira-lofts': { score: 8.6, reviews: 1107, type: 'Aparthotel' },
  'albergo-tre-finestre': { score: 8.7, reviews: 1034, type: 'Hotel' },
  'the-halyard-hotel': { score: 8.9, reviews: 2318, type: 'Boutique hotel' },
  'hotel-kumo-asakusa': { score: 8.8, reviews: 1862, type: 'Hotel' }
};
/* Hotels with lower rates (catalogue section 5); the rate applies to every room and plan inside its window */
export type { RateKind } from '@/lib/mock/hotels';
const FARE_RULE = 0.12;   /* a fare is a deal at 12% or more below the route's typical return */
export const PROPERTY_TYPES = ['Hotel', 'Boutique hotel', 'Guesthouse', 'Apartment', 'Aparthotel', 'Resort'] as const;
/* the order on the home page's property-type tiles (refine-r5.md 9.6). Round 6 (Varun: "remove the boutique
   hotels to increase the card sizes"): five tiles; boutique hotels stay a type in the catalogue and the filters */
const TYPE_ORDER = ['Hotel', 'Resort', 'Apartment', 'Guesthouse', 'Aparthotel'];
export const TYPE_PLURAL: Record<string, string> = { Hotel: 'Hotels', 'Boutique hotel': 'Boutique hotels', Guesthouse: 'Guesthouses', Apartment: 'Apartments', Aparthotel: 'Aparthotels', Resort: 'Resorts' };

export type HomeHotel = {
  id: string; name: string; city: string; cityName: string; area: string; stars: number; type: string;
  score: number | null; reviews: number | null; nightly: number; usual: number | null; free: boolean; breakfast: boolean; photo: Photo | null;
  /* own: the photo is the hotel's own (the eight original hotels); otherwise withLeads() gives each rail its leads */
  own: boolean;
  freeFrom: number | null; breakfastFrom: number | null; breakfastFree: number | null;
};
/* ---------- stay card leads (refine-r5.md 11.3) ----------
   A catalogue hotel without its own photos leads with a property photo, never its city's water. The pool
   is picked by property type; within one rail no photo repeats (round robin over the rail's order, skipping
   photos used already). The stays/ files arrive with the round-5 photography (WP5) and join by themselves
   once they are in the manifest; until then the existing rooms and views carry every type. */
const STAY_POOL: { name: string; types: string[] }[] = [
  { name: 'stays/room-balcony-trees', types: ['Hotel', 'Boutique hotel', 'Guesthouse'] },
  { name: 'stays/room-white-bed', types: ['Hotel', 'Boutique hotel', 'Aparthotel'] },
  { name: 'stays/resort-palm-pool', types: ['Resort'] },
  { name: 'stays/pool-turquoise-sea', types: ['Resort'] },
  { name: 'stays/apartment-kitchen-shelves', types: ['Apartment', 'Aparthotel'] },
  ...['hotels/cl-suite-bridge-view', 'hotels/cl-window-river', 'hotels/hk-skytree-window', 'hotels/hh-rooftop-view', 'hotels/pq-courtyard', 'hotels/lr-double', 'hotels/lr-triple', 'hotels/cv-twin']
    .map((name) => ({ name, types: ['Hotel', 'Boutique hotel', 'Guesthouse', 'Aparthotel'] }))
];
function poolFor(type: string): string[] {
  const mine = STAY_POOL.filter((p) => p.types.includes(type) && has(p.name)).map((p) => p.name);
  /* a type with no photo of its own kind yet (Resort, Apartment before WP5) takes the rooms and views */
  return mine.length ? mine : STAY_POOL.filter((p) => has(p.name)).map((p) => p.name);
}
/* the leads for one rail, in its order: own photos first, then the pool without repeats */
export function withLeads<T extends HomeHotel>(list: T[]): T[] {
  const used = new Set(list.filter((h) => h.own && h.photo).map((h) => h.photo!.name));
  let turn = 0;
  return list.map((h) => {
    if (h.own && h.photo) return h;
    const pool = poolFor(h.type);
    if (!pool.length) return h;
    const start = turn++ % pool.length;
    const order = [...pool.slice(start), ...pool.slice(0, start)];
    const name = order.find((n) => !used.has(n)) ?? order[0];
    used.add(name);
    return { ...h, photo: { name, alt: '' } };
  });
}
type AnyHotel = (typeof HOTELS)[number] & Record<string, unknown>;
const num = (...v: unknown[]) => { for (const x of v) if (typeof x === 'number' && Number.isFinite(x)) return x; return null; };
const str = (...v: unknown[]) => { for (const x of v) if (typeof x === 'string' && x) return x; return null; };

function homeHotel(h: AnyHotel): HomeHotel | null {
  const rooms = Array.isArray(h.rooms) ? h.rooms : [];
  const cents = rooms.length ? Math.min(...rooms.map((r) => r.nightly)) : num(h.nightly, h.from);
  if (!cents) return null;
  const nightly = Math.round(cents > 2000 ? cents / 100 : cents);
  const f = HOTEL_FACTS[h.id];
  /* every plan of every room, in whole dollars: the cheapest overall, with free cancellation, with breakfast */
  const plans = rooms.flatMap((r) => (r.plans && r.plans.length ? r.plans : [{ nightly: r.nightly, refundable: r.refundable, breakfast: r.breakfast }]))
    .map((p) => ({ ...p, usd: Math.round(p.nightly > 2000 ? p.nightly / 100 : p.nightly) }));
  const low = (list: typeof plans) => (list.length ? Math.min(...list.map((p) => p.usd)) : null);
  /* round 5 (refine-r5.md 11.3): the eight original hotels lead with their own photos; the catalogue's other
     hotels lead with a property photo for their type (STAY_POOL), never their city's water */
  const city = CITIES.find((c) => c.id === h.city);
  const own = f ? (Array.isArray(h.photos) ? h.photos : []).find((p) => has(p.name)) : undefined;
  const type = str(h.type, h.propertyType, f?.type) ?? 'Hotel';
  const pool = poolFor(type);
  const hashId = [...h.id].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const pick = pool.length ? { name: pool[hashId % pool.length], alt: '' } : null;
  const ph = own ? { name: own.name, caption: own.caption } : null;
  return {
    id: h.id, name: h.name, city: h.city, cityName: city?.name ?? h.city, area: h.area, stars: h.stars,
    type, own: !!ph,
    score: num(h.score, h.rating, h.reviewScore, f?.score), reviews: num(h.reviews, h.reviewCount, f?.reviews),
    nightly, usual: null,
    free: plans.some((p) => p.refundable), breakfast: plans.some((p) => p.breakfast),
    freeFrom: low(plans.filter((p) => p.refundable)), breakfastFrom: low(plans.filter((p) => p.breakfast)), breakfastFree: low(plans.filter((p) => p.breakfast && p.refundable)),
    photo: ph ? { name: ph.name, alt: `${h.name}, ${ph.caption}` } : pick
  };
}
export const HOME_HOTELS: HomeHotel[] = (HOTELS as AnyHotel[]).map(homeHotel).filter((h): h is HomeHotel => !!h);

/* ---------- cities, merged ---------- */
const destList: { code: string; from: string }[] = Array.isArray((destinationData as Record<string, unknown>).DESTINATIONS) ? (destinationData.DESTINATIONS as { code: string; from: string }[]) : [];
const dollarsOf = (s: string) => Number(String(s).replace(/[^0-9.]/g, '')) || 0;

export const HOME_CITIES: HomeCity[] = R.map(([name, code, slug, country, region6, minutes, stops, fare, usual, nonstop, oneStop]) => {
  const d = destList.find((x) => x.code === code);
  const f = d ? dollarsOf(d.from) || fare : fare;
  const ns = nonstop ? nonstop.split(', ') : [];
  const os = oneStop ? oneStop.split(', ') : [];
  const inCity = HOME_HOTELS.filter((h) => h.city === slug);
  const owner = code === 'LIS' ? 'Petrel Air' : (ns[0] || os[0]?.split(' via ')[0] || '');
  return {
    name, code, slug, country, region: REGION4[region6], minutes, stops, fare: f, usual, saving: Math.max(0, usual - f),
    airlines: [...ns, ...os.map((s) => s.split(' via ')[0])], nonstop: ns, oneStop: os, owner,
    photos: (CITY_PHOTOS[code] || []).filter((p) => has(p.name) && p.alt),
    hotels: inCity.length > 0 && CITIES.some((c) => c.id === slug), rate: inCity.length ? Math.min(...inCity.map((h) => h.nightly)) : null,
    hotelCount: inCity.length, flies: !!GEO[code]
  };
});
export const cityByCode = (code: string) => HOME_CITIES.find((c) => c.code === code);
export const cityBySlug = (slug: string) => HOME_CITIES.find((c) => c.slug === slug);

/* ---------- dates: computed from today, so nothing goes stale ---------- */
function isoOf(d: Date) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function plusDays(d: Date, n: number) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
export function dealDates(now = new Date()) {
  const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let dep = plusDays(base, 10);
  while (dep.getDay() !== 2) dep = plusDays(dep, 1);           /* the first Tuesday at least 10 days out */
  let fri = plusDays(base, 7);
  while (fri.getDay() !== 5) fri = plusDays(fri, 1);           /* "next weekend": the Friday at least a week out */
  return {
    depart: isoOf(dep), ret: isoOf(plusDays(dep, 7)), checkin: isoOf(dep), checkout: isoOf(plusDays(dep, 4)),
    alt1: isoOf(plusDays(dep, 14)), alt1r: isoOf(plusDays(dep, 21)), alt2: isoOf(plusDays(dep, 28)), alt2r: isoOf(plusDays(dep, 35)),
    wkFri: isoOf(fri), wkSun: isoOf(plusDays(fri, 2)),
    ...rateDates(base)
  };
}
/* Lower-rate windows (catalogue section 5): this weekend (the coming Friday and Saturday nights), weeknights
   (the coming Sunday to Thursday, within 30 days), a long stay (4 nights within 60 days), and next month */
function rateDates(base: Date) {
  let fri = base; while (fri.getDay() !== 5) fri = plusDays(fri, 1);
  let sun = plusDays(base, 1); while (sun.getDay() !== 0) sun = plusDays(sun, 1);
  let end = plusDays(base, 30); while (end.getDay() > 4) end = plusDays(end, -1);
  const m1 = new Date(base.getFullYear(), base.getMonth() + 1, 1);
  return {
    weekendIn: isoOf(fri), weekendOut: isoOf(plusDays(fri, 2)), weekIn: isoOf(sun), weekOut: isoOf(plusDays(sun, 4)), weekEnd: isoOf(end),
    monthIn: isoOf(m1), monthOut: isoOf(plusDays(m1, 4)), monthName: MONTH[m1.getMonth()]
  };
}
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export type DealDates = ReturnType<typeof dealDates>;

export const flightHref = (to: string, depart?: string, ret?: string, from = 'LHR') =>
  depart ? `/flights?from=${from}&to=${to}&depart=${depart}${ret ? `&return=${ret}` : ''}&adults=1&children=0&infants=0&cabin=economy` : `/flights?from=${from}&to=${to}`;
export const hotelsHref = (slug: string, checkin?: string, checkout?: string, extra = '') =>
  checkin ? `/hotels?place=${slug}&checkin=${checkin}&checkout=${checkout}&adults=2&children=0&rooms=1${extra}` : `/hotels?place=${slug}${extra}`;
export const hotelHref = (id: string, checkin: string, checkout: string) => `/hotels/${id}?checkin=${checkin}&checkout=${checkout}&adults=2&children=0&rooms=1`;

/* ---------- what the homepage shows ---------- */
/* usual: the route's typical return; pct: the whole share below it, floor(saving / usual * 100), 0 when not a deal */
export type FlightCard = { code: string; city: string; photo: Photo; depart: string; ret: string; fare: number; usual: number; saving: number; pct: number; minutes: number; stops: number; owner: string; region: Region4; weekend: boolean; href: string };
export type HotelCard = HomeHotel & { checkin: string; checkout: string; nights: number; total: number; saving: number; href: string;
  /* deal cards only (catalogue section 5, deal card lines); pct: the lower rate's share off the usual nightly rate */
  deal?: { kind: RateKind; tag: string; usualNightly: number; reason: string; pct: number } };
/* the promo banner (refine-r5.md 9.3): computed from the deals, never typed */
export type PromoStats = {
  flights: { maxPct: number; routes: number; top: FlightCard } | null;
  stays: { maxPct: number; stays: number; top: HotelCard; kinds: RateKind[] } | null;
};

/* hotelPages: the catalogue's hotels have their own pages only on the simulated supplier. On Duffel
   they don't exist, so each hotel card opens its city's stays search for the same dates instead. */
export function homeData(now = new Date(), { hotelPages = true }: { hotelPages?: boolean } = {}) {
  const dd = dealDates(now);
  const stayHref = (h: { id: string; city: string }, checkin: string, checkout: string) =>
    hotelPages ? hotelHref(h.id, checkin, checkout) : hotelsHref(h.city, checkin, checkout);
  const photoCities = HOME_CITIES.filter((c) => c.flies && c.photos.length);
  const flightCard = (c: HomeCity, dep = dd.depart, ret = dd.ret, photoIdx = 0): FlightCard => ({
    code: c.code, city: c.name, photo: c.photos[Math.min(photoIdx, c.photos.length - 1)], depart: dep, ret, fare: c.fare, usual: c.usual,
    saving: fareDeal(c) ? c.saving : 0, pct: fareDeal(c) ? Math.floor(c.saving / c.usual * 100) : 0, minutes: c.minutes, stops: c.stops, owner: c.owner, region: c.region, weekend: c.minutes <= 240, href: flightHref(c.code, dep, ret)
  });
  const hotelCard = (h: HomeHotel, nights = 4): HotelCard => ({
    ...h, checkin: dd.checkin, checkout: nights === 4 ? dd.checkout : isoOf(plusDays(new Date(dd.checkin + 'T00:00'), nights)), nights,
    total: h.nightly * nights, saving: h.usual ? (h.usual - h.nightly) * nights : 0, href: stayHref(h, dd.checkin, dd.checkout)
  });

  /* Deals, flights: only routes whose lowest return is 12% or more below the typical return, biggest share first */
  /* each deal on its own week (Tuesdays, so the weekday price holds), 7 nights */
  const WEEKS: [string, string][] = [[dd.depart, dd.ret], [isoOf(plusDays(new Date(dd.depart + 'T00:00'), 7)), isoOf(plusDays(new Date(dd.depart + 'T00:00'), 14))], [dd.alt1, dd.alt1r], [dd.alt2, dd.alt2r]];
  const flightDeals = photoCities.filter(fareDeal).sort((a, b) => b.saving / b.usual - a.saving / a.usual).map((c, i) => flightCard(c, WEEKS[i % 4][0], WEEKS[i % 4][1]));
  /* Banners: Lisbon large (the concept's home city) and the biggest long-haul saving small */
  const lis = cityByCode('LIS');
  const flightBanners = {
    large: lis && lis.photos.length ? flightCard(lis, dd.depart, dd.ret, lis.photos.length - 1) : flightDeals[0],
    small: flightDeals.find((d) => d.code !== 'LIS' && d.code === 'CPT') || flightDeals.find((d) => d.code !== 'LIS')!
  };
  const smallCity = cityByCode(flightBanners.small.code);
  if (smallCity && smallCity.photos.length > 1) flightBanners.small = flightCard(smallCity, dd.depart, dd.ret, 1);

  /* Deals, hotels: the catalogue's 18 lower rates, each on its own window; the usual price is the same room
     on the same plan for the same nights. Biggest share first, then no city twice in a row. */
  const withPhoto = HOME_HOTELS.filter((h) => h.photo);
  const RANGE: Record<RateKind, [string, string]> = { weekend: [dd.weekendIn, dd.weekendOut], weeknight: [dd.weekIn, dd.weekOut], long: [dd.checkin, dd.checkout], month: [dd.monthIn, dd.monthOut] };
  const dealCard = (h: HomeHotel): HotelCard | null => {
    const r = LOWER_RATES[h.id];
    if (!r) return null;
    const [checkin, checkout] = RANGE[r.kind];
    const nights = Math.round((dt(checkout).getTime() - dt(checkin).getTime()) / 864e5);
    const price = Math.round(h.nightly * (1 - r.pct / 100));
    const tag = r.kind === 'weekend' ? 'Weekend rate' : r.kind === 'weeknight' ? 'Weeknight rate' : r.kind === 'long' ? 'Long-stay rate' : `${dd.monthName} rate`;
    const reason = r.kind === 'weekend' ? `Lower rate for Friday and Saturday nights, ${shortRange(checkin, checkout)}`
      : r.kind === 'weeknight' ? `Lower rate on Sunday to Thursday nights until ${shortDay(dd.weekEnd)}`
      : r.kind === 'long' ? 'Lower rate when you stay 4 nights or more' : `Lower rate on every night in ${dd.monthName}`;
    return { ...h, nightly: price, checkin, checkout, nights, total: price * nights, saving: (h.nightly - price) * nights,
      href: stayHref(h, checkin, checkout), deal: { kind: r.kind, tag, usualNightly: h.nightly, reason, pct: r.pct } };
  };
  const ranked = withPhoto.map(dealCard).filter((h): h is HotelCard => !!h).sort((a, b) => b.saving / (b.total + b.saving) - a.saving / (a.total + a.saving));
  const dealOrder: HotelCard[] = [];
  while (ranked.length) { const i = ranked.findIndex((h) => h.city !== dealOrder[dealOrder.length - 1]?.city); dealOrder.push(ranked.splice(i < 0 ? 0 : i, 1)[0]); }
  /* the rail shows 10: their leads are given in that order, so no photo repeats inside it */
  const hotelDeals = withLeads(dealOrder.slice(0, 10));
  /* Banners: Lisbon's weekend rate (banner line 1) and breakfast included in Tokyo (banner line 6) */
  const lisWeekend = hotelDeals.filter((h) => h.city === 'lisbon' && h.deal?.kind === 'weekend').sort((a, b) => a.nightly - b.nightly)[0] || null;
  const tokyoBreakfast = HOME_HOTELS.filter((h) => h.city === 'tokyo' && h.breakfastFrom);
  const hotelBanners = {
    lisbon: lisWeekend && { price: lisWeekend.nightly, saving: (lisWeekend.deal?.usualNightly ?? lisWeekend.nightly) - lisWeekend.nightly, checkin: dd.weekendIn, checkout: dd.weekendOut },
    tokyo: tokyoBreakfast.length ? { count: tokyoBreakfast.length, price: Math.min(...tokyoBreakfast.map((h) => h.breakfastFrom as number)), checkin: dd.checkin, checkout: dd.checkout } : null
  };

  /* Recommended, first visit: somewhere warm in the weeks ahead. Round 5 (refine-r5.md 11.1, no photo twice
     on one page): the cities on the deal banners, in the deal rail and in Trending destinations come last, so
     the rail's photos are its own. The dusk photos (Mexico City, Los Angeles) sit four cards apart. */
  const avoidF = new Set([flightBanners.large.code, flightBanners.small.code, ...flightDeals.map((d) => d.code), 'LIS', 'JFK', 'FCO', 'HND', 'CPT']);
  const WARM = ['MIA', 'CUN', 'MEX', 'SYD', 'GIG', 'DXB', 'NBO', 'LAX', 'BKK', 'SIN', 'RAK', 'ATH', 'BCN', 'CPT', 'JFK', 'FCO', 'HND', 'LIS'];
  const warm = WARM.map(cityByCode).filter((c): c is HomeCity => !!c && c.flies && c.photos.length > 0);
  const recoFlights = [...warm.filter((c) => !avoidF.has(c.code)), ...warm.filter((c) => avoidF.has(c.code))]
    .map((c, i) => flightCard(c, i % 2 ? dd.alt1 : dd.alt2, i % 2 ? dd.alt1r : dd.alt2r, 0)).slice(0, 8);
  const avoidH = new Set(hotelDeals.slice(0, 4).map((h) => h.id));
  const recoHotels = [...withPhoto.filter((h) => !avoidH.has(h.id)), ...withPhoto.filter((h) => avoidH.has(h.id))]
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0)).slice(0, 8).map((h) => hotelCard(h));
  const recoLeads = withLeads(recoHotels);

  /* Trending: 12 routes (cheapest per minute of flying is not a trend, so the catalogue's busiest first: short haul, then long haul) */
  const TREND = ['LIS', 'BCN', 'FCO', 'CDG', 'AMS', 'ATH', 'JFK', 'MIA', 'CPT', 'HND', 'MEX', 'SIN', 'BKK', 'SYD', 'RAK', 'DXB'];
  const trendRoutes = TREND.map(cityByCode).filter((c): c is HomeCity => !!c && c.flies && c.photos.length > 0).slice(0, 12)
    .map((c) => ({ code: c.code, city: c.name, minutes: c.minutes, stops: c.stops, airlines: c.airlines.length, fare: c.fare, photo: c.photos[0] || null, href: flightHref(c.code, dd.wkFri, dd.wkSun) }));
  const trendStays = withLeads([...HOME_HOTELS].sort((a, b) => (b.reviews ?? 0) - (a.reviews ?? 0)).slice(0, 12).map((h) => hotelCard(h)));
  const topStayCities = [...new Set(trendStays.map((h) => h.city))].slice(0, 6).map((s) => ({ slug: s, name: cityBySlug(s)?.name ?? s }));

  /* Property types (refine-r5.md 9.6 and 11.2): only the types in the catalogue, in the order Hotels,
     Resorts, Apartments, Guesthouses, Aparthotels (round 6: no Boutique hotels tile; its photo,
     types/boutique-bedroom at focus 50 55, stays in the manifest). Each tile leads with a photo of the
     type itself; the round-5 types/ cut is used once it is in the manifest, the round-4 photo until then.
     alt "" on the tile (its label names the type). */
  const TYPE_PHOTO: Record<string, string[]> = {
    Hotel: ['types/hotel-white-modern'],
    Resort: ['types/resort-infinity-pool'],
    Apartment: ['types/apartment-living-room'],
    Guesthouse: ['types/guesthouse-riad-pool'],
    Aparthotel: ['types/aparthotel-city-view']
  };
  /* focal points checked on the cuts (WP5) */
  const TYPE_FOCUS: Record<string, [number, number]> = { 'types/resort-infinity-pool': [50, 55], 'types/guesthouse-riad-pool': [50, 60] };
  const types = TYPE_ORDER.map((t) => {
    const list = HOME_HOTELS.filter((h) => h.type === t);
    const name = (TYPE_PHOTO[t] || []).find(has);
    const photo = name ? { name, alt: '', fx: TYPE_FOCUS[name]?.[0], fy: TYPE_FOCUS[name]?.[1] } : null;
    return { type: t, plural: TYPE_PLURAL[t], count: list.length, from: list.length ? Math.min(...list.map((h) => h.nightly)) : null, photo };
  }).filter((t) => t.count > 0 && t.photo);

  /* the promo banner (refine-r5.md 9.3), computed from the deals the page shows: the largest whole share below
     the usual price, the deal that has it and how many deals there are. Shown only with something honest to
     say: 10% or more, on 3 deals or more. */
  const fd = flightDeals.slice(0, 10);
  /* the deal rail leaves out the two banner cities: their deals are the banners just above it, so the Deals
     section shows each of the fd routes once (the promo's "10 cities") and no city photo twice */
  const flightRail = fd.filter((d) => d.code !== flightBanners.large.code && d.code !== flightBanners.small.code);
  const fMax = fd.length ? Math.max(...fd.map((d) => d.pct)) : 0;
  const sMax = hotelDeals.length ? Math.max(...hotelDeals.map((h) => h.deal?.pct ?? 0)) : 0;
  const promo: PromoStats = {
    flights: fd.length >= 3 && fMax >= 10 ? { maxPct: fMax, routes: fd.length, top: fd.find((d) => d.pct === fMax)! } : null,
    stays: hotelDeals.length >= 3 && sMax >= 10
      ? { maxPct: sMax, stays: hotelDeals.length, top: hotelDeals.find((h) => h.deal?.pct === sMax)!, kinds: (['weekend', 'weeknight', 'long', 'month'] as RateKind[]).filter((k) => hotelDeals.some((h) => h.deal?.kind === k)) }
      : null
  };

  const FOOT_ROUTES = ['LIS', 'JFK', 'FCO', 'HND', 'CPT', 'MEX', 'BCN', 'ATH', 'CDG', 'AMS', 'DXB', 'SIN', 'MIA', 'YYZ', 'SYD', 'LAX'];
  const footFlights = FOOT_ROUTES.map(cityByCode).filter((c): c is HomeCity => !!c && c.flies).slice(0, 12).map((c) => ({ text: `London to ${c.name}`, href: flightHref(c.code) }));
  const FOOT_STAYS = ['lisbon', 'new-york', 'rome', 'tokyo', 'cape-town', 'mexico-city', 'paris', 'barcelona', 'amsterdam', 'singapore', 'sydney', 'marrakech'];
  const footHotels = FOOT_STAYS.filter((s) => HOME_HOTELS.some((h) => h.city === s) && CITIES.some((c) => c.id === s)).slice(0, 12).map((s) => ({ text: cityBySlug(s)?.name ?? s, href: hotelsHref(s) }));

  return {
    dates: dd, flightDeals: fd, flightRail, hotelDeals, flightBanners, hotelBanners, promo,
    recoFlights, recoHotels: recoLeads, trendRoutes, trendStays, topStayCities, types, footFlights, footHotels,
    cities: HOME_CITIES, hotels: HOME_HOTELS.map((h) => hotelCard(h))
  };
}
export type HomeData = ReturnType<typeof homeData>;

/* ---------- formats ---------- */
const fareDeal = (c: HomeCity) => c.usual > 0 && c.saving / c.usual >= FARE_RULE;
export const shortDay = (s: string) => { const d = dt(s); return `${MON[d.getMonth()]} ${d.getDate()}`; };
export const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
export function hm(min: number) { const h = Math.floor(min / 60), m = min % 60; return m ? `${h}h ${String(m).padStart(2, '0')}m` : `${h}h`; }
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const dt = (s: string) => new Date(s + 'T00:00');
export const dayLabel = (s: string) => { const d = dt(s); return `${DAY[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`; };
export function shortRange(a: string, b: string) {
  const x = dt(a), y = dt(b);
  return x.getMonth() === y.getMonth() ? `${MON[x.getMonth()]} ${x.getDate()} to ${y.getDate()}` : `${MON[x.getMonth()]} ${x.getDate()} to ${MON[y.getMonth()]} ${y.getDate()}`;
}
export const stopsText = (n: number) => (n === 0 ? 'nonstop' : n === 1 ? '1 stop' : `${n} stops`);
