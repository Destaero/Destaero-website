/* =====================================================================
   Landfall: the save heart (Trips > Saved)
   One button for every card that can be saved: a toggle (aria-pressed)
   named for the thing it saves ("Save Casa Lanterna"). The heart fills
   in action blue when saved, with a small pop (none with reduced motion).
   Variants: 'photo' (a white round button over a photo), 'plain' (a
   round button on a white card) and 'pill' (an outline pill with the
   word, for a page header).
   The builders below make each kind's small card (lib/travel/saved.ts)
   from what the page already has, so a call site is one line:
   SaveFlight (a result card: the search, the flights shown, the price),
   SaveStay (a stay card or the stay page), SavePlace (a city tile).
   The store is lib/saved.ts.
   ===================================================================== */
'use client';
import '@/app/styles/trips.css';
import { useState } from 'react';
import { clock } from '@/lib/format';
import { toggleSaved, useSaved } from '@/lib/saved';
import { airlineName, cityOf, type FlightSearch, type Offer } from '@/lib/travel/flights';
import { childAges, cityById, type Hotel, type StaySearch } from '@/lib/travel/hotels';
import { flightKey, placeKey, stayKey, KEY_RE, type FlightSave, type PlaceSave, type SavedKind, type SavedPayload, type StaySave } from '@/lib/travel/saved';

type Variant = 'photo' | 'plain' | 'pill';

export function HeartGlyph() {
  return (
    <svg className="lf-save__heart" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 20.3c-.3 0-.6-.1-.8-.3C7.5 16.9 3 13.1 3 8.9 3 6.1 5.1 4 7.8 4c1.7 0 3.2.9 4.2 2.3C13 4.9 14.5 4 16.2 4 18.9 4 21 6.1 21 8.9c0 4.2-4.5 8-8.2 11.1-.2.2-.5.3-.8.3z" />
    </svg>
  );
}

export function SaveHeart<K extends SavedKind>({ kind, itemKey, payload, name, variant = 'photo', className }: {
  kind: K; itemKey: string; payload: SavedPayload[K]; name: string; variant?: Variant; className?: string;
}) {
  const s = useSaved();
  const [pop, setPop] = useState(0);
  if (!KEY_RE.test(itemKey)) return null;
  const on = s.items.some((x) => x.kind === kind && x.key === itemKey);
  const click = async () => {
    const now = await toggleSaved(kind, itemKey, payload);
    if (now) setPop((n) => n + 1);
  };
  const cls = ['lf-save', `-${variant}`, on ? 'is-on' : '', pop ? `-pop${pop % 2}` : '', className || ''].filter(Boolean).join(' ');
  return (
    <button type="button" className={cls} aria-pressed={on} aria-label={variant === 'pill' ? undefined : `Save ${name}`} onClick={click} data-saved-kind={kind}>
      <HeartGlyph />
      {variant === 'pill' && <span>{on ? 'Saved' : 'Save'}<span className="sr-only"> {name}</span></span>}
    </button>
  );
}

/* ---- a flight result: the search it came from, the flights it showed, the price then ---- */
export function SaveFlight({ search, offer, total, className }: { search: FlightSearch; offer: Offer; total: number; className?: string }) {
  const air = airlineName(offer.owner);
  const payload: FlightSave = {
    from: search.from, to: search.to, fromCity: cityOf(search.from), toCity: cityOf(search.to),
    depart: search.depart, ret: search.ret, adults: search.adults, children: search.children, infants: search.infants, cabin: search.cabin,
    airline: /^[A-Z0-9]{2,3}$/.test(offer.owner) ? offer.owner : undefined, airlineName: air.slice(0, 80) || undefined,
    legs: offer.slices.slice(0, 2).map((s) => ({ dep: clock(s.dep), arr: clock(s.arr), plus: Math.min(3, Math.max(0, Math.floor(s.arr / 1440))), stops: s.stops, dur: s.dur })),
    price: Math.round(total)
  };
  const key = flightKey(payload, offer.slices.flatMap((s) => s.segments.map((g) => g.flight)));
  return <SaveHeart kind="flight" itemKey={key} payload={payload} name={`${air} flight, ${payload.fromCity} to ${payload.toCity}`} variant="plain" className={className} />;
}

/* ---- a stay: the property, with the dates and party it was seen with (when dated) ---- */
export function SaveStay({ hotel: h, search, dated, total, nightly, photo, variant = 'photo', className }: {
  hotel: Hotel; search: StaySearch | null; dated: boolean; total?: number | null; nightly?: number | null; photo?: string; variant?: Variant; className?: string;
}) {
  const lead = photo ?? h.photos[h.lead ?? 0]?.name ?? h.photos[0]?.name;
  const place = search?.place || h.city;
  const payload: StaySave = {
    hotel: h.id, name: h.name.slice(0, 120),
    place: /^[A-Za-z0-9_.:-]{1,100}$/.test(place) ? place : undefined,
    cityName: (cityById(h.city)?.name ?? h.city).slice(0, 80) || undefined,
    area: h.area ? h.area.slice(0, 80) : undefined,
    stars: h.stars > 0 ? Math.min(5, Math.round(h.stars)) : undefined,
    score: h.score ? Math.min(10, h.score) : undefined,
    photo: lead && lead.length <= 600 ? lead : undefined,
    ...(dated && search ? {
      checkin: search.checkin, checkout: search.checkout, adults: search.adults, children: search.children, rooms: search.rooms,
      ages: search.children ? childAges(search) : undefined,
      price: total ? Math.round(total) : undefined, nightly: nightly ? Math.round(nightly) : undefined
    } : {})
  };
  return <SaveHeart kind="stay" itemKey={stayKey(h.id)} payload={payload} name={h.name} variant={variant} className={className} />;
}

/* ---- a city ---- */
export function SavePlace({ code, city, country, photo, place, className }: { code: string; city: string; country: string; photo: string; place?: string; className?: string }) {
  const payload: PlaceSave = { code, city, country, photo, ...(place ? { place } : {}) };
  return <SaveHeart kind="destination" itemKey={placeKey(code)} payload={payload} name={city} variant="photo" className={className} />;
}
