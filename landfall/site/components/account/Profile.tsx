/* =====================================================================
   Landfall (working name, a placeholder): the account area, round 6
   /account: a side column (greeting with member-since and real counts,
   then one card listing the sections) and a main panel showing the chosen
   section. Sections are hash routes, so /account#travelers and
   /account#communications open straight there (the header menu links to
   them); old hashes (#personal, #emails, #delete) still land.
   - 1025 and up: both columns; no hash shows Profile.
   - Below 1025: like a phone's settings app. No hash shows the list;
     a section replaces it, with Back to return (the browser's Back too).
   Sections: Profile and Travel details (components/account/Details.tsx),
   Travelers (saved travelers), Communications (email choices, saved to
   the account), Payment methods (honest: cards are never kept), Security
   and settings (password, sign out, delete), Help and feedback.
   No coupons, credits, reviews or reward tiers: the business has none.
   Data: /api/account, /api/account/details, /api/account/password,
   /api/account/travelers. Styles: app/styles/account.css.
   ===================================================================== */
'use client';
import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api, type ApiError } from '@/lib/api';
import { refreshSession, signOut, type AccountUser } from '@/lib/session';
import { MQ_DESKTOP, toast } from '@/lib/client';
import { MONTHS } from '@/lib/dates';
import { SITE } from '@/lib/site';
import { useSaved } from '@/lib/saved';
import Dialog from '@/components/ui/Dialog';
import Icon from '@/components/ui/Icon';
import Notice from '@/components/ui/Notice';
import { Button } from '@/components/ui/Button';
import { PasswordField, SelectField, TextField } from '@/components/ui/Field';
import type { IconName } from '@/components/chrome/Sprite';
import { useSignedIn } from './Auth';
import { ProfileSection, TravelSection, failed, fmtDate, mailBreak, type AccountDetails, type AccountSummary, type SaveDetails } from './Details';
import '@/app/styles/account.css';

const TITLES = ['Mr', 'Ms', 'Mrs', 'Miss', 'Dr'];
const WEAK = 'Choose a stronger password: longer, and not a common word or phrase.';

/* a saved traveler as /api/account/travelers sends it (title lower case, date YYYY-MM-DD) */
export type SavedTraveler = { id: string; title: string; given: string; family: string; bornOn: string; gender: 'm' | 'f'; type: 'adult' | 'child' | 'infant' };
type TravelerEdit = { id: string | null; title: string; given: string; family: string; bornOn: string; gender: '' | 'm' | 'f' };
const titleCase = (t: string) => TITLES.find((x) => x.toLowerCase() === t.toLowerCase()) ?? '';
const TYPE_LABEL: Record<SavedTraveler['type'], string> = { adult: 'Adult', child: 'Child', infant: 'Infant' };

/* the traveler type follows the date of birth: under 2 an infant, under 12 a child */
function typeFor(bornOn: string): SavedTraveler['type'] {
  const [y, m, d] = bornOn.split('-').map(Number);
  const now = new Date();
  const age = now.getFullYear() - y - (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d) ? 1 : 0);
  return age < 2 ? 'infant' : age < 12 ? 'child' : 'adult';
}

/* the account's saved travelers, read once the visitor is signed in (also used by Your trips) */
export function useSavedTravelers(enabled: boolean): { list: SavedTraveler[] | null; reload: () => Promise<void> } {
  const [list, setList] = useState<SavedTraveler[] | null>(null);
  const reload = useCallback(async () => {
    const r = await api<{ travelers: SavedTraveler[] }>('/api/account/travelers');
    setList(r.data?.travelers ?? []);
  }, []);
  useEffect(() => { if (enabled) void reload(); }, [enabled, reload]);
  return { list, reload };
}

/* ---------- the fuller profile: read once, each save answers with the new state ---------- */
const PREFS_KEY = 'lf.emailprefs'; /* round 5 kept the email choices in this browser; moved to the account once */
function useAccountDetails(enabled: boolean) {
  const [details, setDetails] = useState<AccountDetails | null>(null);
  const [summary, setSummary] = useState<AccountSummary | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const load = useCallback(async () => {
    setError(null);
    const r = await api<{ details: AccountDetails; summary: AccountSummary }>('/api/account/details');
    if (r.error) { setError(r.error); return; }
    setDetails(r.data.details);
    setSummary(r.data.summary);
  }, []);
  const save: SaveDetails = useCallback(async (patch) => {
    const r = await api<{ details: AccountDetails }>('/api/account/details', { method: 'PATCH', body: patch });
    if (r.error) return r.error;
    setDetails(r.data.details);
    return null;
  }, []);
  useEffect(() => { if (enabled) void load(); }, [enabled, load]);
  /* a choice turned off in this browser before round 6 carries over, if the account still has the defaults */
  const loaded = !!details;
  useEffect(() => {
    if (!details) return;
    let raw: string | null = null;
    try { raw = window.localStorage.getItem(PREFS_KEY); window.localStorage.removeItem(PREFS_KEY); } catch { return; }
    if (!raw) return;
    try {
      const old = JSON.parse(raw) as Record<string, unknown>;
      const next = { reminders: old.reminders !== false, checkin: old.checkin !== false };
      const atDefaults = details.comms.reminders && details.comms.checkin;
      if (atDefaults && (!next.reminders || !next.checkin)) void save({ comms: next });
    } catch { /* unreadable: the account's choices stand */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);
  return { details, summary, error, load, save };
}

/* ---------- sections and the hash that picks one ---------- */
type SectionId = 'profile' | 'details' | 'travelers' | 'communications' | 'payments' | 'security' | 'help';
const SECTIONS: { id: SectionId; title: string; nav: string; sub: string; icon: IconName }[] = [
  { id: 'profile', title: 'Profile', nav: 'Name, contact details and address', sub: 'Your details, kept with your account.', icon: 'user' },
  { id: 'details', title: 'Travel details', nav: 'Passport, airport security, seat and loyalty', sub: 'Documents, airport numbers and how you like to fly.', icon: 'doc' },
  { id: 'travelers', title: 'Travelers', nav: 'People you book for', sub: 'Save the people you travel with, so their details fill in for you when you book.', icon: 'users' },
  { id: 'communications', title: 'Communications', nav: 'The emails you get from us', sub: 'Choose which emails you get from us.', icon: 'mail' },
  { id: 'payments', title: 'Payment methods', nav: 'How paying works here', sub: 'How you pay for a booking, and why there are no saved cards.', icon: 'card' },
  { id: 'security', title: 'Security and settings', nav: 'Password, sign out, delete account', sub: 'Your sign-in, your password and your account.', icon: 'lock' },
  { id: 'help', title: 'Help and feedback', nav: 'Help Center and ways to reach us', sub: 'Answers to common questions, and how to reach a person.', icon: 'help' }
];
const ALIASES: Record<string, SectionId> = { personal: 'profile', emails: 'communications', email: 'communications', delete: 'security', password: 'security' };

function readHash(): SectionId | null {
  let h = '';
  try { h = decodeURIComponent(window.location.hash.slice(1)); } catch { /* malformed: no section */ }
  const id = ALIASES[h] ?? h;
  return SECTIONS.some((s) => s.id === id) ? (id as SectionId) : null;
}

/* The section in the URL hash. Links to /account#x arrive by plain anchors (hashchange), Back and
   Forward (popstate) and Next's router (history.pushState, seen through the Navigation API where the
   browser has it, else by a light check of the hash). undefined until the hash has been read. */
function useSection() {
  const [section, setSection] = useState<SectionId | null | undefined>(undefined);
  /* the section this page opened from the phone list with its own history entry: Back can pop it */
  const pushed = useRef<SectionId | null>(null);
  useEffect(() => {
    const read = () => {
      const id = readHash();
      if (id !== pushed.current) pushed.current = null;
      setSection(id);
      const h = window.location.hash.slice(1);
      if (id && h !== id) window.history.replaceState(window.history.state, '', `#${id}`);
    };
    read();
    window.addEventListener('hashchange', read);
    window.addEventListener('popstate', read);
    /* Next writes history inside an insertion effect, where a state update is not allowed: read after it */
    let t = 0;
    const later = () => { window.clearTimeout(t); t = window.setTimeout(read, 0); };
    const nav = (window as unknown as { navigation?: EventTarget }).navigation;
    nav?.addEventListener('currententrychange', later);
    let last = window.location.hash;
    const poll = nav ? 0 : window.setInterval(() => { if (window.location.hash !== last) { last = window.location.hash; read(); } }, 300);
    return () => {
      window.removeEventListener('hashchange', read);
      window.removeEventListener('popstate', read);
      nav?.removeEventListener('currententrychange', later);
      window.clearTimeout(t);
      if (poll) window.clearInterval(poll);
    };
  }, []);
  const go = useCallback((id: SectionId) => {
    const fromList = !window.matchMedia(MQ_DESKTOP).matches && !readHash();
    if (readHash() !== id) window.history.pushState(null, '', `#${id}`);
    pushed.current = fromList ? id : null;
    setSection(id);
    requestAnimationFrame(() => {
      const panel = document.querySelector('.ac-main');
      if (!window.matchMedia(MQ_DESKTOP).matches || (panel && panel.getBoundingClientRect().top < 0)) window.scrollTo({ top: 0 });
      document.getElementById('ac-title')?.focus({ preventScroll: true });
    });
  }, []);
  const back = useCallback(() => {
    if (pushed.current && pushed.current === readHash()) { pushed.current = null; window.history.back(); }
    else { window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search); setSection(null); }
    requestAnimationFrame(() => { window.scrollTo({ top: 0 }); document.querySelector<HTMLElement>('.ac-nav__item')?.focus({ preventScroll: true }); });
  }, []);
  return { section, go, back };
}

const memberSince = (iso: string | null) => {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

export default function Profile() {
  const router = useRouter();
  const user = useSignedIn('/account');
  const { list: travelerList, reload } = useSavedTravelers(!!user);
  const acct = useAccountDetails(!!user);
  const { section, go, back } = useSection();
  /* the Saved list's own store (lib/saved.ts), so the count follows hearts at once; the server's count until it is ready */
  const savedLive = useSaved();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(MQ_DESKTOP);
    setWide(mq.matches);
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  if (!user || section === undefined) {
    return (
      <div className="l-container ac is-list" aria-busy="true">
        <span className="sr-only" role="status">Loading your account</span>
        <div className="ac-side"><span className="a-skel ac-skel -hello" /><span className="a-skel ac-skel -nav" /></div>
        <div className="ac-main"><span className="a-skel ac-skel -head" /><span className="a-skel ac-skel -block" /><span className="a-skel ac-skel -block" /></div>
      </div>
    );
  }

  const shown: SectionId = section ?? 'profile';
  const current = section ?? (wide ? 'profile' : null);
  const meta = SECTIONS.find((s) => s.id === shown)!;
  const doSignOut = async () => { await signOut(); toast('You’ve signed out'); router.push('/'); };
  const open = (id: SectionId) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(id);
  };
  const since = memberSince(acct.summary?.memberSince ?? null);

  return (
    <div className={`l-container ac ${section ? 'is-section' : 'is-list'}`}>
      <h1 className="sr-only">Your account</h1>
      <div className="ac-side">
        <section className="m-card ac-hello" aria-label="You">
          <span className="ac-hello__avatar" aria-hidden="true">{(user.firstName || user.email).trim().charAt(0).toUpperCase()}</span>
          <div className="ac-hello__text">
            <p className="ac-hello__hi">Hi, {user.firstName || 'there'}</p>
            <p className="ac-hello__mail">{mailBreak(user.email)}</p>
            {since && <p className="ac-hello__since">Member since {since}</p>}
          </div>
          {acct.summary && (
            <ul className="ac-hello__stats">
              <li><Link prefetch={false} href="/bookings" className="ac-hello__stat"><span className="ac-hello__n t-num">{acct.summary.trips}</span><span>{acct.summary.trips === 1 ? 'trip booked' : 'trips booked'}</span></Link></li>
              <li><Link prefetch={false} href="/bookings?tab=saved" className="ac-hello__stat"><span className="ac-hello__n t-num">{savedLive.ready ? savedLive.items.length : acct.summary.saved}</span><span>saved</span></Link></li>
            </ul>
          )}
        </section>
        <nav className="m-card ac-nav" aria-label="Account sections">
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a className="ac-nav__item" href={`#${s.id}`} aria-current={current === s.id ? 'page' : undefined} onClick={open(s.id)}>
                  <span className="ac-nav__tile" aria-hidden="true"><Icon name={s.icon} /></span>
                  <span className="ac-nav__text"><span className="ac-nav__title">{s.title}</span><span className="ac-nav__sub">{s.nav}</span></span>
                  <Icon name="chev-r" className="ac-nav__chev" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ac-side__out"><Button variant="outline" icon="signout" onClick={doSignOut}>Sign out</Button></div>
      </div>

      <div className="ac-main">
        <button type="button" className="ac-back" onClick={back}><Icon name="chev-l" /><span>Your account</span></button>
        <div className="ac-head">
          <h2 id="ac-title" className="ac-head__title" tabIndex={-1}>{meta.title}</h2>
          <p className="ac-head__sub">{meta.sub}</p>
        </div>
        <div className="ac-blocks">
          {(shown === 'profile' || shown === 'details' || shown === 'communications') && !acct.details ? (
            acct.error ? (
              <Notice tone="error" title="We couldn’t load your details" actions={<Button variant="outline" onClick={() => void acct.load()}>Try again</Button>}>{failed(acct.error)}</Notice>
            ) : <><span className="a-skel ac-skel -block" /><span className="a-skel ac-skel -block" /><span className="sr-only" role="status">Loading your details</span></>
          ) : shown === 'profile' ? <ProfileSection user={user} details={acct.details} save={acct.save} />
            : shown === 'details' ? <TravelSection details={acct.details} save={acct.save} />
            : shown === 'travelers' ? <TravelersSection list={travelerList} reload={reload} />
            : shown === 'communications' ? <CommsSection user={user} details={acct.details!} save={acct.save} />
            : shown === 'payments' ? <PaymentsSection />
            : shown === 'security' ? <SecuritySection user={user} onSignOut={doSignOut} onProfile={() => go('profile')} />
            : <HelpSection />}
        </div>
      </div>
    </div>
  );
}

/* ======================================================================
   Travelers
   ====================================================================== */
function TravelersSection({ list, reload }: { list: SavedTraveler[] | null; reload: () => Promise<void> }) {
  const [trv, setTrv] = useState<TravelerEdit | null>(null);
  const [tErr, setTErr] = useState<Record<string, string>>({});
  const [removing, setRemoving] = useState<SavedTraveler | null>(null);
  const [busy, setBusy] = useState(false);

  const saveTrv = async (e: FormEvent) => {
    e.preventDefault();
    if (!trv || busy) return;
    const er: Record<string, string> = {};
    const today = new Date().toISOString().slice(0, 10);
    if (!trv.title) er.title = 'Choose a title.';
    if (!trv.given.trim()) er.given = 'Enter given names as they appear on the passport.';
    if (!trv.family.trim()) er.family = 'Enter a family name.';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(trv.bornOn) || trv.bornOn >= today || trv.bornOn < '1900-01-02') er.bornOn = 'Enter the date of birth as on the passport.';
    if (!trv.gender) er.gender = 'Choose the gender as on the passport.';
    if (!Object.keys(er).length) {
      setBusy(true);
      const body = { title: trv.title, given: trv.given.trim(), family: trv.family.trim(), bornOn: trv.bornOn, gender: trv.gender, type: typeFor(trv.bornOn) };
      const r = trv.id
        ? await api(`/api/account/travelers/${trv.id}`, { method: 'PATCH', body })
        : await api('/api/account/travelers', { method: 'POST', body });
      setBusy(false);
      if (!r.error) { const isNew = !trv.id; setTrv(null); await reload(); toast(isNew ? 'Traveler added' : 'Saved'); return; }
      if (r.error.code === 'too_many_travelers') er.given = 'You can save up to 20 travelers. Remove one to add another.';
      else if (r.error.code === 'validation_failed') er.given = 'Check the names and the date of birth.';
      else er.given = failed(r.error);
    }
    setTErr(er);
    const first = ['title', 'given', 'family', 'bornOn', 'gender'].find((k) => er[k]);
    if (first) document.getElementById(`tv-${first}`)?.focus();
  };
  const removeTrv = async () => {
    if (!removing) return;
    const r = await api(`/api/account/travelers/${removing.id}`, { method: 'DELETE' });
    setRemoving(null);
    if (r.error) { toast('We couldn’t remove that traveler. Try again.'); return; }
    await reload();
    toast('Traveler removed');
  };
  const add = () => { setTErr({}); setTrv({ id: null, title: '', given: '', family: '', bornOn: '', gender: '' }); };

  return (
    <>
      <section className="m-card ac-block" aria-labelledby="tv-h">
        <div className="ac-block__head">
          <div className="ac-block__text">
            <h3 id="tv-h" className="ac-block__title">Saved travelers</h3>
            <p className="ac-block__sub">Names and dates of birth as on each passport. You can save up to 20.</p>
          </div>
        </div>
        {list === null ? <p className="ac-none" role="status">Loading saved travelers</p> : list.length ? (
          <ul className="ac-people">
            {list.map((t) => (
              <li key={t.id} className="ac-people__row">
                <span className="ac-people__init" aria-hidden="true">{(t.given[0] || '?').toUpperCase()}</span>
                <span className="ac-people__text">
                  <span className="ac-people__name">{titleCase(t.title)} {t.given} {t.family}</span>
                  <span className="ac-people__meta">{TYPE_LABEL[t.type]}, born {fmtDate(t.bornOn)}</span>
                </span>
                <span className="ac-people__btns">
                  <Button variant="outline" onClick={() => { setTErr({}); setTrv({ id: t.id, title: titleCase(t.title), given: t.given, family: t.family, bornOn: t.bornOn, gender: t.gender }); }} aria-label={`Edit ${t.given} ${t.family}`}>Edit</Button>
                  <Button variant="outline" onClick={() => setRemoving(t)} aria-label={`Remove ${t.given} ${t.family}`}>Remove</Button>
                </span>
              </li>
            ))}
          </ul>
        ) : <p className="ac-none">No saved travelers yet.</p>}
        <div><Button variant="outline" icon="plus" onClick={add}>Add a traveler</Button></div>
      </section>

      <Dialog open={!!trv} onClose={() => setTrv(null)} title={trv?.id ? `${trv.given} ${trv.family}` : 'Add a traveler'} sheet>
        {trv && (
          <form className="ac-form" onSubmit={saveTrv} noValidate id="tv-form">
            <SelectField id="tv-title" label="Title" value={trv.title} onChange={(e) => setTrv({ ...trv, title: e.target.value })} error={tErr.title}>
              <option value="">Choose a title</option>{TITLES.map((t) => <option key={t}>{t}</option>)}
            </SelectField>
            <TextField id="tv-given" label="Given names" hint="First and middle names, as on the passport." value={trv.given} onChange={(e) => setTrv({ ...trv, given: e.target.value })} error={tErr.given} />
            <TextField id="tv-family" label="Family name" value={trv.family} onChange={(e) => setTrv({ ...trv, family: e.target.value })} error={tErr.family} />
            <TextField id="tv-bornOn" label="Date of birth" type="date" max={new Date().toISOString().slice(0, 10)} value={trv.bornOn} onChange={(e) => setTrv({ ...trv, bornOn: e.target.value })} error={tErr.bornOn} />
            <SelectField id="tv-gender" label="Gender, as on the passport" value={trv.gender} onChange={(e) => setTrv({ ...trv, gender: e.target.value as TravelerEdit['gender'] })} error={tErr.gender}>
              <option value="">Choose</option><option value="f">Female</option><option value="m">Male</option>
            </SelectField>
            <Button type="submit" block disabled={busy}>Save changes</Button>
          </form>
        )}
      </Dialog>
      <Dialog open={!!removing} onClose={() => setRemoving(null)} title={removing ? `Remove ${removing.given} ${removing.family}?` : ''}
        footer={<><Button variant="outline" onClick={() => setRemoving(null)}>Keep</Button><Button onClick={removeTrv}>Remove</Button></>}>
        <p>This won’t change any booking already made.</p>
      </Dialog>
    </>
  );
}

/* ======================================================================
   Communications: saved to the account; the scheduled job reads them before
   it sends a trip or check-in reminder (round 7, server/bookings/reconcile.ts)
   ====================================================================== */
const PREFS: ['reminders' | 'checkin', string, string][] = [
  ['reminders', 'Trip reminders', 'An email up to 3 days before your trip, with your booking reference.'],
  ['checkin', 'Check-in reminders', 'An email the day before your flight, when online check-in is usually open.']
];
function CommsSection({ user, details, save }: { user: AccountUser; details: AccountDetails; save: SaveDetails }) {
  const [opt, setOpt] = useState<AccountDetails['comms'] | null>(null);
  const [saving, setSaving] = useState(false);
  const comms = opt ?? details.comms;
  async function flip(k: 'reminders' | 'checkin') {
    if (saving) return;
    const next = { ...comms, [k]: !comms[k] };
    setOpt(next);
    setSaving(true);
    const err = await save({ comms: next });
    setSaving(false);
    setOpt(null);
    toast(err ? 'We couldn’t save that. Try again.' : 'Saved');
  }
  return (
    <>
      <section className="m-card ac-block" aria-labelledby="em-h">
        <div className="ac-block__head"><div className="ac-block__text"><h3 id="em-h" className="ac-block__title">Booking emails</h3></div></div>
        <p className="ac-always"><Icon name="check" size="sm" /><span>Confirmations, receipts and changes to your bookings are always sent to <b>{mailBreak(user.email)}</b>. You can’t turn these off, because they hold your tickets and references.</span></p>
      </section>
      <section className="m-card ac-block" aria-labelledby="em2-h">
        <div className="ac-block__head"><div className="ac-block__text"><h3 id="em2-h" className="ac-block__title">Reminders</h3><p className="ac-block__sub">Your choice. Changes save straight away.</p></div></div>
        <ul className="bk-prefs ac-prefs">
          {PREFS.map(([k, label, hint]) => (
            <li key={k}>
              <span className="bk-prefs__text"><span id={`em-${k}`} className="bk-prefs__label">{label}</span><span className="t-small t-muted" id={`em-${k}-hint`}>{hint}</span></span>
              <button type="button" role="switch" aria-checked={!!comms[k]} aria-labelledby={`em-${k}`} aria-describedby={`em-${k}-hint`} aria-disabled={saving || undefined} className="bk-switch" onClick={() => void flip(k)}><span className="bk-switch__knob" aria-hidden="true" /></button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

/* ======================================================================
   Payment methods: the site keeps no cards, so it says so
   ====================================================================== */
function PaymentsSection() {
  return (
    <section className="m-card ac-block ac-pay" aria-labelledby="pm-h">
      <Icon name="card-duo" size="spot-lg" className="ac-pay__art" />
      <div className="ac-pay__text">
        <h3 id="pm-h" className="ac-block__title">No saved cards</h3>
        <p>You pay by card at checkout, through Stripe, our payment provider. Your card number goes straight to Stripe, so Landfall never sees or stores it, and there are no cards to manage here.</p>
        <p className="t-muted">To see what you paid for a trip, open the booking in Your trips.</p>
        <div className="ac-pay__links">
          <Link prefetch={false} className="a-link" href="/bookings">Your trips</Link>
          <Link prefetch={false} className="a-link" href="/help/payments">How payments work</Link>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   Security and settings
   ====================================================================== */
function SecuritySection({ user, onSignOut, onProfile }: { user: AccountUser; onSignOut: () => void; onProfile: () => void }) {
  const router = useRouter();
  const [pwOpen, setPwOpen] = useState(false);
  const [pw, setPw] = useState({ cur: '', a: '', b: '' });
  const [pwErr, setPwErr] = useState<Record<string, string>>({});
  const [deleting, setDeleting] = useState(false);
  const [delPw, setDelPw] = useState('');
  const [delErr, setDelErr] = useState<string>();
  const [busy, setBusy] = useState(false);
  const closePw = () => { setPwOpen(false); setPw({ cur: '', a: '', b: '' }); setPwErr({}); requestAnimationFrame(() => document.getElementById('pw-open')?.focus()); };

  const savePw = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const er: Record<string, string> = {};
    if (!pw.cur) er.cur = 'Enter your current password.';
    if (pw.a.length < 8) er.a = 'Use at least 8 characters.';
    else if (pw.a.length > 72) er.a = 'Use 72 characters at most.';
    else if (pw.a !== pw.b) er.b = 'These passwords don’t match.';
    if (!Object.keys(er).length) {
      setBusy(true);
      const r = await api<{ changed: boolean }>('/api/account/password', { method: 'POST', body: { current: pw.cur, next: pw.a } });
      setBusy(false);
      if (!r.error) { closePw(); toast('Password changed'); return; }
      const c = r.error.code;
      if (c === 'mismatch') er.cur = 'Your current password isn’t right.';
      else if (c === 'same_password') er.a = 'Choose a password you haven’t used for this account before.';
      else if (c === 'weak_password') er.a = WEAK;
      else if (c === 'validation_failed') er.a = 'Use between 8 and 72 characters.';
      else er.cur = failed(r.error);
    }
    setPwErr(er);
    const first = ['cur', 'a', 'b'].find((k) => er[k]);
    if (first) document.getElementById(`pw-${first}`)?.focus();
  };
  const deleteAcct = async () => {
    if (busy) return;
    if (!delPw) { setDelErr('Enter your password to confirm.'); document.getElementById('del-pw')?.focus(); return; }
    setBusy(true);
    const r = await api<{ deleted: boolean }>('/api/account', { method: 'DELETE', body: { password: delPw } });
    setBusy(false);
    if (r.error) { setDelErr(r.error.code === 'mismatch' ? 'That password isn’t right.' : failed(r.error)); document.getElementById('del-pw')?.focus(); return; }
    setDeleting(false);
    await refreshSession();
    toast('Your account is deleted');
    router.push('/');
  };

  return (
    <>
      <section className="m-card ac-block" aria-labelledby="si-h">
        <div className="ac-block__head"><div className="ac-block__text"><h3 id="si-h" className="ac-block__title">Sign-in email</h3></div></div>
        <p className="ac-value">{mailBreak(user.email)}</p>
        <p className="t-small t-muted">To change it, edit Contact in <a className="a-link" href="#profile" onClick={(e) => { e.preventDefault(); onProfile(); }}>your profile</a>. We confirm a new address by email first.</p>
      </section>

      <section className="m-card ac-block" aria-labelledby="pw-h">
        <div className="ac-block__head">
          <div className="ac-block__text"><h3 id="pw-h" className="ac-block__title">Password</h3><p className="ac-block__sub">Use at least 8 characters, and one you don’t use anywhere else.</p></div>
          {!pwOpen && <Button variant="outline" icon="lock" id="pw-open" onClick={() => { setPwErr({}); setPwOpen(true); requestAnimationFrame(() => document.getElementById('pw-cur')?.focus()); }}>Change password</Button>}
        </div>
        {pwOpen && (
          <form className="ac-form" onSubmit={savePw} noValidate>
            <PasswordField id="pw-cur" label="Current password" autoComplete="current-password" value={pw.cur} onChange={(e) => setPw({ ...pw, cur: e.target.value })} error={pwErr.cur} />
            <PasswordField id="pw-a" label="New password" autoComplete="new-password" hint="At least 8 characters." value={pw.a} onChange={(e) => setPw({ ...pw, a: e.target.value })} error={pwErr.a} />
            <PasswordField id="pw-b" label="Confirm new password" autoComplete="new-password" value={pw.b} onChange={(e) => setPw({ ...pw, b: e.target.value })} error={pwErr.b} />
            <div className="ac-form__actions"><Button type="submit" disabled={busy}>{busy ? 'Saving' : 'Save password'}</Button><Button variant="outline" onClick={closePw}>Cancel</Button></div>
          </form>
        )}
      </section>

      <section className="m-card ac-block" aria-labelledby="so-h">
        <div className="ac-block__head">
          <div className="ac-block__text"><h3 id="so-h" className="ac-block__title">Sign out</h3><p className="ac-block__sub">Signs you out on this device.</p></div>
          <Button variant="outline" icon="signout" onClick={onSignOut}>Sign out</Button>
        </div>
      </section>

      <section className="m-card ac-block" aria-labelledby="del-h">
        <div className="ac-block__head"><div className="ac-block__text"><h3 id="del-h" className="ac-block__title">Delete account</h3><p className="ac-block__sub">Deleting your account removes your profile, travel details and saved travelers, and signs you out. Bookings you’ve already made stay valid with the airline or property.</p></div></div>
        <div><Button variant="outline" icon="trash" className="p-danger" onClick={() => { setDelPw(''); setDelErr(undefined); setDeleting(true); }}>Delete account</Button></div>
      </section>

      <Dialog open={deleting} onClose={() => setDeleting(false)} title="Delete your account?"
        footer={<><Button variant="outline" onClick={() => setDeleting(false)}>Keep my account</Button><Button onClick={deleteAcct} disabled={busy}>Delete my account</Button></>}>
        <p>This can’t be undone. Your bookings stay valid, but you won’t see them here any more.</p>
        <PasswordField id="del-pw" label="Your password" autoComplete="current-password" value={delPw} onChange={(e) => setDelPw(e.target.value)} error={delErr} />
      </Dialog>
    </>
  );
}

/* ======================================================================
   Help and feedback
   ====================================================================== */
function HelpSection() {
  const rows: { href: string; icon: IconName; title: string; sub: string; external?: boolean }[] = [
    { href: '/help', icon: 'help', title: 'Help Center', sub: 'Answers about booking, payments, changes and refunds.' },
    { href: '/help/trips', icon: 'user', title: 'Your trips and account', sub: 'Booking references, e-tickets and this account.' },
    { href: '/contact', icon: 'chat', title: 'Send us a message', sub: 'Questions, problems or ideas for the site.' },
    { href: SITE.phoneHref, icon: 'phone', title: `Call ${SITE.phone}`, sub: SITE.phoneHours, external: true },
    { href: `mailto:${SITE.email}`, icon: 'mail', title: `Email ${SITE.email}`, sub: `${SITE.emailReply}.`, external: true }
  ];
  return (
    <section className="m-card ac-block ac-helplist" aria-label="Ways to get help">
      <ul>
        {rows.map((r) => {
          const inner = <><span className="ac-nav__tile" aria-hidden="true"><Icon name={r.icon} /></span><span className="ac-nav__text"><span className="ac-nav__title">{r.title}</span><span className="ac-nav__sub">{r.sub}</span></span><Icon name="chev-r" className="ac-nav__chev" /></>;
          return <li key={r.href}>{r.external ? <a className="ac-nav__item" href={r.href}>{inner}</a> : <Link prefetch={false} className="ac-nav__item" href={r.href}>{inner}</Link>}</li>;
        })}
      </ul>
    </section>
  );
}
