/* =====================================================================
   Landfall: saved items (Trips > Saved), shared by the browser and the server
   What a heart keeps: a small card, never a supplier offer. Flight offers
   expire within the hour, so a saved flight keeps the route, the dates,
   the party and the flights it showed, and leads back to a fresh search;
   a stay keeps the property and the dates it was seen with; a place keeps
   the city. Prices are whole-party totals in US cents, "when saved".
   - keys: one per thing, the same wherever its heart is (a stay's key is
     its property, so the results card and the stay page agree);
   - hrefs: built from the stored fields at render time, never stored, so
     a saved card can only ever link inside the site.
   server/saved.ts validates every field before it is written.
   ===================================================================== */
import type { Cabin } from '@/lib/cabins';

export type SavedKind = 'flight' | 'stay' | 'destination';

export type FlightLeg = { dep: string; arr: string; plus: number; stops: number; dur: number };
export type FlightSave = {
  from: string; to: string; fromCity: string; toCity: string;
  depart: string; ret: string | null; adults: number; children: number; infants: number; cabin: Cabin;
  airline?: string; airlineName?: string; legs?: FlightLeg[];
  price?: number;
};
export type StaySave = {
  hotel: string; name: string; place?: string; cityName?: string; area?: string; stars?: number; score?: number; photo?: string;
  checkin?: string; checkout?: string; adults?: number; children?: number; ages?: number[]; rooms?: number;
  price?: number; nightly?: number;
};
export type PlaceSave = { code: string; city: string; country: string; photo: string; place?: string };

export type SavedPayload = { flight: FlightSave; stay: StaySave; destination: PlaceSave };
export type SavedItem<K extends SavedKind = SavedKind> = { id?: string; kind: K; key: string; payload: SavedPayload[K]; at: string };
export type AnySaved = SavedItem<'flight'> | SavedItem<'stay'> | SavedItem<'destination'>;

/* an account keeps at most this many; a browser signed out keeps fewer */
export const MAX_SAVED = 200;
export const MAX_LOCAL = 60;
export const KEY_RE = /^[A-Za-z0-9._:+-]{1,300}$/;

const clean = (s: string) => s.replace(/[^A-Za-z0-9]/g, '');

export function flightKey(p: Pick<FlightSave, 'from' | 'to' | 'depart' | 'ret' | 'adults' | 'children' | 'infants' | 'cabin'>, flights: string[]): string {
  return [`${p.from}-${p.to}`, p.depart, p.ret ?? 'ow', `${p.adults}-${p.children}-${p.infants}`, p.cabin, flights.map(clean).filter(Boolean).join('+') || 'any'].join('.').slice(0, 300);
}
export const stayKey = (hotelId: string) => hotelId.slice(0, 300);
export const placeKey = (code: string) => code.toUpperCase();

const passed = (iso: string | undefined | null, today: string) => !!iso && iso < today;

/* a fresh search for a saved flight: its dates while they are ahead, else the route alone */
export function flightHref(p: FlightSave, today: string): string {
  if (passed(p.depart, today)) return `/flights?${new URLSearchParams({ from: p.from, to: p.to })}`;
  const q = new URLSearchParams({ from: p.from, to: p.to, depart: p.depart });
  if (p.ret) q.set('return', p.ret);
  q.set('adults', String(p.adults)); q.set('children', String(p.children)); q.set('infants', String(p.infants)); q.set('cabin', p.cabin);
  return `/flights?${q}`;
}
/* the stay's own page, with the saved dates while they are ahead */
export function stayHref(p: StaySave, today: string): string {
  const base = `/hotels/${encodeURIComponent(p.hotel)}`;
  if (!p.checkin || !p.checkout || passed(p.checkin, today)) return base;
  const q = new URLSearchParams({ checkin: p.checkin, checkout: p.checkout, adults: String(p.adults ?? 2), children: String(p.children ?? 0), rooms: String(p.rooms ?? 1) });
  if (p.place) q.set('place', p.place);
  if ((p.children ?? 0) > 0 && p.ages?.length) q.set('ages', p.ages.join(','));
  return `${base}?${q}`;
}
export const datesPassed = (item: AnySaved, today: string): boolean =>
  item.kind === 'flight' ? passed(item.payload.depart, today) : item.kind === 'stay' ? passed(item.payload.checkin, today) : false;
