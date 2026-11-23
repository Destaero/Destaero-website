/* =====================================================================
   Landfall: the signed-in account menu (round 6, PHONE+MENU)
   What the header's account dropdown (from 1025) and the menu sheet's
   account group (below 1025) show, so the two always match:
   - a greeting with the initial, the first name and the email;
   - "Your next trip": the signed-in traveler's bookings (GET /api/bookings,
     the list Trips shows) are asked for when the menu first opens, kept
     for a minute, and the soonest upcoming one links to its booking; with
     none, a short line and a link to search flights;
   - the links, each with its icon: Account, Trips, Saved (with the count
     from lib/saved.ts once it is known), Travelers, Communications, Help
     Center; then Sign out (Header.tsx owns signing out).
   No tiers, points or rewards: Landfall has none.
   The trigger, the open and close behaviour, focus and keys stay in
   Header.tsx (dropProps, onPanelKey). In the dropdown the links carry
   .m-drop__item (the trip card's links data-drop-item), so the arrow keys
   move between them as in Shop travel.
   Styles: app/styles/global.css, "account menu" block.
   ===================================================================== */
'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { AccountUser } from '@/lib/session';
import type { Booking } from '@/lib/travel/bookings';
import { registerDict } from '@/lib/travel/flights';
import { bookingStart, bookingTitle } from '@/lib/text';
import { dayRange } from '@/lib/format';
import { useSavedCount } from '@/lib/saved';
import Icon from '@/components/ui/Icon';

type IconName = Parameters<typeof Icon>[0]['name'];
type Item = { label: string; href: string; icon: IconName | 'heart'; saved?: boolean };
export const ACCOUNT_LINKS: Item[] = [
  { label: 'Account', href: '/account', icon: 'user' },
  { label: 'Trips', href: '/bookings', icon: 'suitcase' },
  { label: 'Saved', href: '/bookings?tab=saved', icon: 'heart', saved: true },
  { label: 'Travelers', href: '/account#travelers', icon: 'users' },
  { label: 'Communications', href: '/account#communications', icon: 'mail' },
  { label: 'Help Center', href: '/help', icon: 'help' }
];

export const initialOf = (u: Pick<AccountUser, 'firstName' | 'email'>) => (u.firstName || u.email || '?').trim().charAt(0).toUpperCase();

/* Saved is the heart the save buttons use (components/ui/SaveButton.tsx); the sprite has no heart, so the menu draws
   Phosphor's bold heart outline (MIT, as the sprite's glyphs) inline, the same size and weight as its neighbours */
function Glyph({ name }: { name: Item['icon'] }) {
  if (name !== 'heart') return <Icon name={name} />;
  return (
    <svg className="a-svg" viewBox="0 0 256 256" aria-hidden="true" focusable="false">
      <path d="M178,36c-20.09,0-37.92,7.93-50,21.56C115.92,43.93,98.09,36,78,36a66.08,66.08,0,0,0-66,66c0,72.34,105.81,130.14,110.31,132.57a12,12,0,0,0,11.38,0C138.19,232.14,244,174.34,244,102A66.08,66.08,0,0,0,178,36Zm-5.49,142.36A328.69,328.69,0,0,1,128,210.16a328.69,328.69,0,0,1-44.51-31.8C61.82,159.77,36,131.42,36,102A42,42,0,0,1,78,60c17.8,0,32.7,9.4,38.89,24.54a12,12,0,0,0,22.22,0C145.3,69.4,160.2,60,178,60a42,42,0,0,1,42,42C220,131.42,194.18,159.77,172.51,178.36Z" />
    </svg>
  );
}

/* ---------- the next trip: one request per user, kept for a minute ---------- */
type Next = { state: 'loading' } | { state: 'failed' } | { state: 'ok'; next: Booking | null };
const TTL = 60_000;
let cache: { user: string; at: number; next: Booking | null } | null = null;
let inflight: { user: string; p: Promise<Booking | null | undefined> } | null = null;

const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
/* as Trips counts upcoming: not canceled, completed or failed, and starting today or later */
const upcoming = (b: Booking, t: string) => b.status !== 'canceled' && b.status !== 'completed' && b.status !== 'failed' && bookingStart(b) >= t;

function loadNext(user: string): Promise<Booking | null | undefined> {
  if (inflight?.user === user) return inflight.p;
  const p = api<{ bookings: Booking[] }>('/api/bookings').then((r) => {
    if (r.error) return undefined;
    for (const b of r.data.bookings) if (b.kind === 'flight') registerDict(b.dict);
    const t = todayIso();
    const next = r.data.bookings.filter((b) => upcoming(b, t)).sort((a, b) => bookingStart(a).localeCompare(bookingStart(b)))[0] ?? null;
    cache = { user, at: Date.now(), next };
    return next;
  }).finally(() => { if (inflight?.p === p) inflight = null; });
  inflight = { user, p };
  return p;
}

/* mounted only while a menu is open, so the bookings are asked for on the first open, not on every page */
function useNextTrip(user: string): Next {
  const fresh = cache && cache.user === user && Date.now() - cache.at < TTL ? cache : null;
  const [s, setS] = useState<Next>(fresh ? { state: 'ok', next: fresh.next } : { state: 'loading' });
  useEffect(() => {
    if (fresh) return;
    let live = true;
    void loadNext(user).then((next) => { if (live) setS(next === undefined ? { state: 'failed' } : { state: 'ok', next }); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);
  return s;
}

/* "Mon, Dec 14 to Mon, Dec 21", with the year when the trip is in another year */
function tripDates(b: Booking): string {
  const start = bookingStart(b);
  const end = b.kind === 'flight' ? b.ret : b.search.checkout;
  return dayRange(start, end, +start.slice(0, 4) !== new Date().getFullYear());
}

/* ---------- parts ---------- */
function Greeting({ user, idPrefix }: { user: AccountUser; idPrefix: string }) {
  return (
    <div className="m-acct__who">
      <span className="m-acct__avatar" aria-hidden="true">{initialOf(user)}</span>
      <span className="m-acct__names">
        <span className="m-acct__hi" id={`${idPrefix}-hi`}>Hi, {user.firstName || 'there'}</span>
        <span className="m-acct__email">{user.email}</span>
      </span>
    </div>
  );
}

function NextTrip({ user, onGo, drop }: { user: AccountUser; onGo: () => void; drop: boolean }) {
  const s = useNextTrip(user.id);
  /* in the dropdown the arrow keys reach these links too (Header.tsx onPanelKey) */
  const nav = drop ? { 'data-drop-item': '' } : {};
  if (s.state === 'loading') {
    return (
      <div className="m-acct__trip -loading" role="status">
        <span className="sr-only">Looking for your next trip</span>
        <span className="a-skel m-acct__skel" aria-hidden="true" />
        <span className="a-skel m-acct__skel -short" aria-hidden="true" />
      </div>
    );
  }
  if (s.state === 'ok' && s.next) {
    const b = s.next;
    return (
      <Link prefetch={false} className="m-acct__trip -link" href={`/bookings/${b.ref}`} onClick={onGo} {...nav}>
        <span className="m-acct__tripicon" aria-hidden="true"><Icon name={b.kind === 'flight' ? 'plane' : 'bed'} /></span>
        <span className="m-acct__triptext">
          <span className="m-acct__eyebrow">Your next trip</span>
          <span className="m-acct__triptitle">{bookingTitle(b)}</span>
          <span className="m-acct__tripline">{tripDates(b)}</span>
        </span>
        <Icon name="chev-r" size="sm" className="m-acct__tripchev" />
      </Link>
    );
  }
  return (
    <div className="m-acct__trip -empty">
      <span className="m-acct__tripicon" aria-hidden="true"><Icon name="suitcase" /></span>
      <span className="m-acct__triptext">
        <span className="m-acct__eyebrow">Your next trip</span>
        <span className="m-acct__tripnone">{s.state === 'failed' ? 'We couldn’t check your trips just now.' : 'Nothing booked yet. Where to next?'}</span>
        {s.state === 'failed'
          ? <Link prefetch={false} className="m-acct__triplink" href="/bookings" onClick={onGo} {...nav}>Go to Trips</Link>
          : <Link prefetch={false} className="m-acct__triplink" href="/" onClick={onGo} {...nav}>Search flights</Link>}
      </span>
    </div>
  );
}

function SavedCount() {
  const n = useSavedCount();
  if (!n) return null;
  return <span className="m-acct__count t-num"><span className="sr-only">, </span>{n}<span className="sr-only">{n === 1 ? ' item' : ' items'}</span></span>;
}

/* ---------- the header dropdown's content (Header.tsx draws the panel around it) ---------- */
export function AccountPanel({ user, onGo, onSignOut }: { user: AccountUser; onGo: () => void; onSignOut: () => void }) {
  return (
    <>
      <Greeting user={user} idPrefix="drop-acct" />
      <NextTrip user={user} onGo={onGo} drop />
      <ul className="m-drop__list m-acct__links">
        {ACCOUNT_LINKS.map((i) => (
          <li key={i.label}>
            <Link prefetch={false} className="m-drop__item m-acct__item" href={i.href} onClick={onGo}>
              <span className="m-drop__icon" aria-hidden="true"><Glyph name={i.icon} /></span>
              <span className="m-drop__label">{i.label}</span>
              {i.saved && <SavedCount />}
            </Link>
          </li>
        ))}
      </ul>
      <div className="m-drop__rule" />
      <button type="button" className="m-drop__item m-acct__item m-acct__out" onClick={onSignOut}>
        <span className="m-drop__icon" aria-hidden="true"><Icon name="signout" /></span>
        <span className="m-drop__label">Sign out</span>
      </button>
    </>
  );
}

/* ---------- the menu sheet's account group (below 1025) ---------- */
export function AccountSheet({ user, onGo, onSignOut }: { user: AccountUser; onGo: () => void; onSignOut: () => void }) {
  return (
    <div className="m-acct -sheet">
      <Greeting user={user} idPrefix="menu-acct" />
      <NextTrip user={user} onGo={onGo} drop={false} />
      {ACCOUNT_LINKS.map((i) => (
        <Link key={i.label} prefetch={false} className="o-menu__shop m-acct__row" href={i.href} onClick={onGo}>
          <Glyph name={i.icon} />
          <span className="o-menu__label">{i.label}{i.saved && <SavedCount />}</span>
        </Link>
      ))}
      <button type="button" className="o-menu__shop m-acct__row" onClick={onSignOut}>
        <Icon name="signout" />
        <span className="o-menu__label">Sign out</span>
      </button>
    </div>
  );
}
