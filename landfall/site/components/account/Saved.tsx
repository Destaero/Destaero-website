/* =====================================================================
   Landfall: Trips > Saved (round 6)
   The flights, stays and places a visitor hearted (lib/saved.ts), newest
   first, with chips to show one kind. Each card: the photo, what it is,
   its key facts, the price when it was saved and the way back:
   - a flight leads to a fresh search for the same route, dates and party
     (offers expire, so a saved flight never links to an old offer);
   - a stay leads to its page, with the saved dates while they're ahead;
   - a place offers flights there and stays there.
   Dates already past say so and lead to a search without them. The heart
   on each card removes it. Signed out, the saves live on this device and
   a note offers to sign in and keep them everywhere.
   Also EmptyCard: the Trips empty state with its drawing (TripsArt).
   ===================================================================== */
'use client';
import '@/app/styles/trips.css';
import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { reloadSaved, useSaved } from '@/lib/saved';
import { datesPassed, flightHref, stayHref, type AnySaved, type SavedKind, type SavedItem } from '@/lib/travel/saved';
import { cabinLabel } from '@/lib/cabins';
import { dayRange, duration, plural } from '@/lib/format';
import { placePhoto } from '@/lib/data/destinations';
import { DEFAULT_ORIGIN } from '@/lib/site';
import { useMoney } from '@/components/chrome/Currency';
import Photo, { hasPhoto } from '@/components/ui/Photo';
import Icon from '@/components/ui/Icon';
import Notice from '@/components/ui/Notice';
import { Button, ButtonLink } from '@/components/ui/Button';
import { SaveHeart } from '@/components/ui/SaveButton';
import TripsArt from './TripsArt';

const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

/* ---- the empty state, with its drawing ---- */
export function EmptyCard({ art, title, body, actions, headingLevel = 'h2' }: { art: 'trips' | 'saved'; title: string; body: ReactNode; actions?: ReactNode; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  return (
    <div className="m-card tr-empty">
      <div className="tr-empty__art"><TripsArt variant={art} className="tr-empty__svg" /></div>
      <div className="tr-empty__text">
        <H className="t-section">{title}</H>
        <p className="t-body t-muted">{body}</p>
        {actions && <div className="b-actions">{actions}</div>}
      </div>
    </div>
  );
}

type Filter = 'all' | SavedKind;
const FILTERS: { id: Filter; label: string }[] = [{ id: 'all', label: 'All' }, { id: 'flight', label: 'Flights' }, { id: 'stay', label: 'Stays' }, { id: 'destination', label: 'Places' }];
const next = encodeURIComponent('/bookings?tab=saved');

function SignInNote({ some }: { some: boolean }) {
  return (
    <Notice tone="info" className="tr-note" title={some ? 'Saved on this device only' : 'Keep your saves on every device'}
      actions={<><ButtonLink href={`/login?next=${next}`} variant="outline">Sign in</ButtonLink><Link prefetch={false} className="a-link" href={`/register?next=${next}`}>Create an account</Link></>}>
      <p>{some ? 'Sign in and they join your account, so you’ll see them on your phone and laptop.' : 'Sign in first and everything you save stays with your account.'}</p>
    </Notice>
  );
}

export function SavedPanel() {
  const s = useSaved();
  const [filter, setFilter] = useState<Filter>('all');
  if (!s.ready) return <div className="b-loading tr-loading" role="status"><span className="sr-only">Loading your saves</span><span className="a-skel b-loading__card" aria-hidden="true" /></div>;
  if (s.failed) return (
    <Notice tone="error" title="We couldn’t load your saves" actions={<Button onClick={reloadSaved}>Try again</Button>}>
      <p>They’re safe in your account. Try again in a moment.</p>
    </Notice>
  );
  const signedOut = !s.owner;
  if (!s.items.length) return (
    <div className="tr-saved">
      <EmptyCard art="saved" title="No saves yet"
        body="Tap the heart on a flight, a stay or a city and it waits here, with the price it had when you saved it."
        actions={<ButtonLink href="/#search" arrow>Start exploring</ButtonLink>} />
      {signedOut && <SignInNote some={false} />}
    </div>
  );
  const count = (k: Filter) => (k === 'all' ? s.items.length : s.items.filter((x) => x.kind === k).length);
  const shown = filter !== 'all' && count(filter) === 0 ? 'all' : filter;
  const list = shown === 'all' ? s.items : s.items.filter((x) => x.kind === shown);
  const today = todayIso();
  return (
    <div className="tr-saved">
      {signedOut && <SignInNote some />}
      <div className="tr-filter" role="group" aria-label="Show">
        {FILTERS.filter((f) => f.id === 'all' || count(f.id) > 0).map((f) => (
          <button key={f.id} type="button" className="a-chip" aria-pressed={shown === f.id} onClick={() => setFilter(f.id)}>
            {f.label}<span className="tr-filter__n t-num">{count(f.id)}</span>
          </button>
        ))}
      </div>
      <ul className="tr-grid" aria-label={`${FILTERS.find((f) => f.id === shown)!.label === 'All' ? 'Everything saved' : `Saved ${FILTERS.find((f) => f.id === shown)!.label.toLowerCase()}`}`}>
        {list.map((item) => <li key={`${item.kind}:${item.key}`}><SavedCard item={item} today={today} /></li>)}
      </ul>
    </div>
  );
}

const KIND_WORD: Record<SavedKind, string> = { flight: 'Flight', stay: 'Stay', destination: 'Place' };
const SIZES = '(min-width: 1025px) 380px, (min-width: 641px) 50vw, 100vw';

/* a supplier's photo (an https URL) may have moved since it was saved: then the city's own photo */
function CardPhoto({ name, fallback }: { name: string; fallback: string }) {
  const [broken, setBroken] = useState(false);
  if (/^https:\/\//.test(name) && !broken) {
    return <div className="a-photo tr-card__photo"><img src={name} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setBroken(true)} /></div>;
  }
  const n = broken ? fallback : name;
  return <Photo name={n} alt="" grade={!n.startsWith('hotels/')} sizes={SIZES} className="tr-card__photo" />;
}
const okDate = (s?: string | null) => !!s && /^\d{4}-\d{2}-\d{2}$/.test(s);

function SavedCard({ item, today }: { item: AnySaved; today: string }) {
  const m = useMoney();
  const gone = datesPassed(item, today);
  let photo: string, fallback: string, title: string, href: string | null, go: ReactNode;
  const facts: string[] = [];
  let price: { amount: string; note: string } | null = null;

  if (item.kind === 'flight') {
    const p = item.payload;
    photo = fallback = placePhoto(p.to, p.toCity).name;
    title = `${p.fromCity} to ${p.toCity}`;
    href = flightHref(p, today);
    if (okDate(p.depart)) facts.push(`${p.ret && okDate(p.ret) ? dayRange(p.depart, p.ret) : `${dayRange(p.depart, null)}, one way`}`);
    facts.push(`${plural(p.adults + p.children + p.infants, 'traveler', 'travelers')}, ${cabinLabel(p.cabin)}`);
    const leg = p.legs?.[0];
    if (p.airlineName || leg) facts.push([p.airlineName, leg && `${leg.dep} to ${leg.arr}${leg.plus ? ` (+${leg.plus})` : ''}`, leg && (leg.stops ? plural(leg.stops, 'stop', 'stops') : 'nonstop'), leg && duration(leg.dur)].filter(Boolean).join(', '));
    if (typeof p.price === 'number') price = { amount: `${m.show(p.price, true)} total`, note: plural(p.adults + p.children + p.infants, 'traveler', 'travelers') };
    go = <Link prefetch={false} className="a-link tr-card__go" href={href} aria-label={`${gone ? 'Pick new dates' : 'Search again'}: ${title}`}>{gone ? 'Pick new dates' : 'Search again'}</Link>;
  } else if (item.kind === 'stay') {
    const p = item.payload;
    fallback = placePhoto(null, p.cityName).name;
    photo = p.photo && hasPhoto(p.photo) ? p.photo : fallback;
    title = p.name;
    href = stayHref(p, today);
    const where = [p.area, p.cityName].filter(Boolean).join(', ');
    if (where) facts.push(where);
    if (okDate(p.checkin) && okDate(p.checkout)) facts.push([dayRange(p.checkin!, p.checkout!), p.adults ? plural(p.adults + (p.children ?? 0), 'guest', 'guests') : ''].filter(Boolean).join(', '));
    if (typeof p.price === 'number') price = { amount: `${m.show(p.price, true)} total`, note: typeof p.nightly === 'number' ? `${m.show(p.nightly, true)} a night` : '' };
    go = <Link prefetch={false} className="a-link tr-card__go" href={href} aria-label={`${gone ? 'Choose new dates' : 'See the stay'}: ${title}`}>{gone ? 'Choose new dates' : 'See the stay'}</Link>;
  } else {
    const p = item.payload;
    fallback = placePhoto(p.code, p.city).name;
    photo = hasPhoto(p.photo) ? p.photo : fallback;
    title = p.city;
    href = null;
    facts.push(p.country);
    go = (
      <span className="tr-card__links">
        <Link prefetch={false} className="a-link tr-card__go" href={`/flights?from=${DEFAULT_ORIGIN.code}&to=${encodeURIComponent(p.code)}`} aria-label={`Search flights to ${p.city}`}>Flights</Link>
        {p.place && <Link prefetch={false} className="a-link tr-card__go" href={`/hotels?place=${encodeURIComponent(p.place)}`} aria-label={`Search stays in ${p.city}`}>Stays</Link>}
      </span>
    );
  }

  return (
    <article className="m-card tr-card">
      <div className="tr-card__media">
        <CardPhoto name={photo} fallback={fallback} />
        <span className="tr-card__kind">{KIND_WORD[item.kind]}</span>
      </div>
      <SaveHeart kind={item.kind} itemKey={item.key} payload={(item as SavedItem).payload} name={title} variant="photo" className="tr-card__heart" />
      <div className="tr-card__body">
        <h3 className="tr-card__title">{href ? <Link prefetch={false} className="tr-card__link" href={href}>{title}</Link> : title}</h3>
        {facts.map((f) => <p key={f} className="t-small t-muted t-num">{f}</p>)}
        {gone && <p className="tr-card__gone t-small"><Icon name="info" size="sm" />These dates have passed</p>}
        {price && (
          <p className="tr-card__price">
            <span className="t-small t-muted">Price when saved</span>
            <span className="tr-card__amount t-num">{price.amount}{price.note && <span className="t-small t-muted">, {price.note}</span>}</span>
          </p>
        )}
        <div className="tr-card__foot">{go}</div>
      </div>
    </article>
  );
}
