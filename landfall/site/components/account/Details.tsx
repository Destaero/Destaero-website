/* =====================================================================
   Landfall (working name, a placeholder): account, round 6
   The Profile and Travel details sections of /account (components/
   account/Profile.tsx draws the page around them).
   - Profile: Basic information (name, date of birth, gender, accessibility
     needs), Contact (mobile, email with the confirm-by-link change),
     Emergency contact, Home address.
   - Travel details: Airport security (Known Traveler and Redress numbers),
     Travel documents (nationality, passport), Flight preferences (seat,
     home airport), Loyalty programs.
   Each block shows its values or "Not provided" and opens its own inline
   form with Edit; one block is open at a time and focus returns to its
   Edit button when it closes. Data: /api/account/details (server/
   accounts.ts). Identity numbers are only ever sent, never read back:
   the server answers with their last few characters.
   ===================================================================== */
'use client';
import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { api, type ApiError } from '@/lib/api';
import { refreshSession, type AccountUser } from '@/lib/session';
import { toast } from '@/lib/client';
import { MONTHS } from '@/lib/dates';
import { COUNTRIES, countryName } from '@/lib/data/countries';
import { AIRPORTS, type Airport } from '@/lib/data/places';
import { formatPhone } from '@/lib/data/dialcodes';
import Notice from '@/components/ui/Notice';
import Icon from '@/components/ui/Icon';
import PhoneField from '@/components/ui/PhoneField';
import { Button } from '@/components/ui/Button';
import { Checkbox, SelectField, TextArea, TextField } from '@/components/ui/Field';

/* ---------- data, as GET /api/account/details sends it ---------- */
export type Gender = 'woman' | 'man' | 'nonbinary' | 'self' | 'undisclosed';
export type Seat = 'window' | 'aisle' | 'any';
type Emergency = { name: string; phone: string; relation: string };
type Address = { line1: string; line2: string; city: string; region: string; postcode: string; country: string };
type HomeAirport = { code: string; name: string; city: string };
type Loyalty = { airline: string; number: string };
export type AccountDetails = {
  bornOn: string | null; gender: Gender | null; genderSelf: string | null; accessibility: string | null;
  emergency: Emergency | null; address: Address | null;
  nationality: string | null;
  passport: { country: string | null; expiresOn: string | null; numberEnding: string | null };
  security: { ktnEnding: string | null; redressEnding: string | null };
  seat: Seat | null; homeAirport: HomeAirport | null;
  loyalty: Loyalty[];
  comms: { reminders: boolean; checkin: boolean };
};
export type AccountSummary = { memberSince: string | null; trips: number; saved: number };
export type SaveDetails = (patch: Record<string, unknown>) => Promise<ApiError | null>;

/* ---------- shared bits ---------- */
type Errs = Record<string, string>;
const TOO_MANY = 'Too many changes in a short time. Wait a few minutes, then try again.';
export const failed = (e: ApiError) => (e.code === 'network' ? 'We couldn’t reach Landfall just now. Check your connection and try again.' : e.code === 'too_many_requests' ? TOO_MANY : 'Something went wrong on our side. Try again in a moment.');
const fieldsOf = (e: ApiError) => new Set(((e.fields as { path: string }[] | undefined) ?? []).map((f) => f.path));
const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const realDate = (s: string) => { if (!ISO.test(s)) return false; const [y, m, d] = s.split('-').map(Number); const t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCMonth() === m - 1 && t.getUTCDate() === d; };
/* "March 12, 1990" */
export const fmtDate = (s: string) => { const [y, m, d] = s.split('-').map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; };
const squash = (s: string) => s.replace(/[\s-]/g, '').toUpperCase();
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const mailBreak = (e: string) => { const i = e.indexOf('@'); return i < 0 ? e : <>{e.slice(0, i + 1)}<wbr />{e.slice(i + 1)}</>; };

const GENDER_LABEL: Record<Gender, string> = { woman: 'Woman', man: 'Man', nonbinary: 'Non-binary', self: 'Prefer to self-describe', undisclosed: 'Prefer not to say' };
const SEAT_LABEL: Record<Seat, string> = { window: 'Window', aisle: 'Aisle', any: 'No preference' };

function focusFirst(order: string[], errs: Errs) {
  const k = order.find((x) => errs[x]);
  if (k) document.getElementById(k)?.focus();
}

/* one block: title, a line under it, Edit (hidden while its form is open), then values or the form */
function Block({ id, title, sub, open, onEdit, children }: { id: string; title: string; sub?: ReactNode; open: boolean; onEdit: () => void; children: ReactNode }) {
  return (
    <section className="m-card ac-block" aria-labelledby={`${id}-h`}>
      <div className="ac-block__head">
        <div className="ac-block__text">
          <h3 id={`${id}-h`} className="ac-block__title">{title}</h3>
          {sub && <p className="ac-block__sub">{sub}</p>}
        </div>
        {!open && <Button variant="outline" icon="edit" id={`${id}-edit`} className="ac-block__edit" onClick={onEdit} aria-label={`Edit ${title.toLowerCase()}`}>Edit</Button>}
      </div>
      {children}
    </section>
  );
}

const NONE = <span className="ac-none">Not provided</span>;
function Rows({ items }: { items: [string, ReactNode | null | undefined][] }) {
  return (
    <dl className="ac-dl">
      {items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value || NONE}</dd></div>)}
    </dl>
  );
}

function Actions({ busy, onCancel, extra }: { busy: boolean; onCancel: () => void; extra?: ReactNode }) {
  return (
    <div className="ac-form__actions">
      <Button type="submit" disabled={busy}>{busy ? 'Saving' : 'Save'}</Button>
      <Button variant="outline" onClick={onCancel}>Cancel</Button>
      {extra}
    </div>
  );
}

/* the block that is open, and focus back on its Edit button when it closes */
function useEditing() {
  const [editing, setEditing] = useState<string | null>(null);
  const back = useRef<string | null>(null);
  useEffect(() => {
    if (editing || !back.current) return;
    const id = back.current;
    back.current = null;
    requestAnimationFrame(() => document.getElementById(`${id}-edit`)?.focus());
  }, [editing]);
  return {
    editing,
    open: (id: string) => setEditing(id),
    close: () => { back.current = editing; setEditing(null); }
  };
}

/* the first field of a form that just opened takes focus */
function useAutoFocus(id: string) {
  useEffect(() => { requestAnimationFrame(() => document.getElementById(id)?.focus()); }, [id]);
}

/* ======================================================================
   Profile
   ====================================================================== */
export function ProfileSection({ user, details, save }: { user: AccountUser; details: AccountDetails | null; save: SaveDetails }) {
  const ed = useEditing();
  const [pending, setPending] = useState<string | null>(user.emailPending ?? null);
  const d = details;
  return (
    <>
      <Block id="basic" title="Basic information" sub="Only your name is needed. The rest is up to you." open={ed.editing === 'basic'} onEdit={() => ed.open('basic')}>
        {ed.editing === 'basic' && d ? <BasicForm user={user} d={d} save={save} done={ed.close} /> : (
          <Rows items={[
            ['Name', `${user.firstName} ${user.lastName}`.trim()],
            ['Date of birth', d?.bornOn ? fmtDate(d.bornOn) : null],
            ['Gender', d?.gender ? (d.gender === 'self' ? d.genderSelf : GENDER_LABEL[d.gender]) : null],
            ['Accessibility needs', d?.accessibility ? <span className="ac-pre">{d.accessibility}</span> : null]
          ]} />
        )}
      </Block>

      <Block id="contact" title="Contact" sub="We fill these in for you when you book." open={ed.editing === 'contact'} onEdit={() => ed.open('contact')}>
        {pending && <Notice tone="info">We sent a link to {mailBreak(pending)}. Your email changes once you open it.</Notice>}
        {ed.editing === 'contact' ? <ContactForm user={user} home={d?.address?.country ?? d?.nationality ?? undefined} done={ed.close} onPending={setPending} /> : (
          <Rows items={[
            ['Mobile number', user.phone ? <span className="t-num">{formatPhone(user.phone)}</span> : null],
            ['Email', mailBreak(user.email)]
          ]} />
        )}
      </Block>

      <Block id="emergency" title="Emergency contact" sub="Someone to call if something happens while you travel." open={ed.editing === 'emergency'} onEdit={() => ed.open('emergency')}>
        {ed.editing === 'emergency' && d ? <EmergencyForm d={d} save={save} done={ed.close} /> : (
          d?.emergency ? (
            <Rows items={[
              ['Name', d.emergency.name],
              ['Phone', <span className="t-num" key="p">{formatPhone(d.emergency.phone)}</span>],
              ['Relationship', d.emergency.relation]
            ]} />
          ) : <p className="ac-none">Not provided</p>
        )}
      </Block>

      <Block id="address" title="Home address" open={ed.editing === 'address'} onEdit={() => ed.open('address')}>
        {ed.editing === 'address' && d ? <AddressForm d={d} save={save} done={ed.close} /> : (
          d?.address ? (
            <address className="ac-address">
              {d.address.line1}<br />
              {d.address.line2 && <>{d.address.line2}<br /></>}
              {[d.address.city, d.address.region, d.address.postcode].filter(Boolean).join(', ')}<br />
              {countryName(d.address.country)}
            </address>
          ) : <p className="ac-none">Not provided</p>
        )}
      </Block>
    </>
  );
}

function BasicForm({ user, d, save, done }: { user: AccountUser; d: AccountDetails; save: SaveDetails; done: () => void }) {
  const [v, setV] = useState({ firstName: user.firstName, lastName: user.lastName, bornOn: d.bornOn ?? '', gender: d.gender ?? '', genderSelf: d.genderSelf ?? '', accessibility: d.accessibility ?? '' });
  const [errs, setErrs] = useState<Errs>({});
  const [busy, setBusy] = useState(false);
  useAutoFocus('bi-first');
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const er: Errs = {};
    if (!v.firstName.trim()) er['bi-first'] = 'Enter your first name.';
    else if (v.firstName.trim().length > 60) er['bi-first'] = 'Use 60 characters at most.';
    if (!v.lastName.trim()) er['bi-last'] = 'Enter your last name.';
    else if (v.lastName.trim().length > 60) er['bi-last'] = 'Use 60 characters at most.';
    if (v.bornOn && (!realDate(v.bornOn) || v.bornOn >= todayIso() || v.bornOn < '1900-01-01')) er['bi-born'] = 'Enter a real date of birth, in the past.';
    if (v.gender === 'self' && !v.genderSelf.trim()) er['bi-self'] = 'Describe your gender in a few words, or choose another option.';
    if (v.accessibility.trim().length > 300) er['bi-access'] = 'Keep it to 300 characters.';
    setErrs(er);
    if (Object.keys(er).length) { focusFirst(['bi-first', 'bi-last', 'bi-born', 'bi-gender', 'bi-self', 'bi-access'], er); return; }
    setBusy(true);
    if (v.firstName.trim() !== user.firstName || v.lastName.trim() !== user.lastName) {
      const r = await api('/api/account', { method: 'PATCH', body: { firstName: v.firstName.trim(), lastName: v.lastName.trim(), phone: user.phone } });
      if (r.error) { setBusy(false); setErrs({ _form: failed(r.error) }); return; }
      await refreshSession();
    }
    const err = await save({ basic: { bornOn: v.bornOn, gender: v.gender, genderSelf: v.gender === 'self' ? v.genderSelf.trim() : '', accessibility: v.accessibility.trim() } });
    setBusy(false);
    if (err) {
      const f = err.code === 'validation_failed' ? fieldsOf(err) : new Set<string>();
      const next: Errs = {};
      if (f.has('basic.bornOn')) next['bi-born'] = 'Enter a real date of birth, in the past.';
      if (f.has('basic.genderSelf')) next['bi-self'] = 'Describe your gender in a few words, or choose another option.';
      if (!Object.keys(next).length) next._form = failed(err);
      setErrs(next);
      return;
    }
    toast('Saved');
    done();
  }

  return (
    <form className="ac-form" onSubmit={submit} noValidate>
      {errs._form && <Notice tone="error" focusOnMount role="alert">{errs._form}</Notice>}
      <div className="m-field__row -two">
        <TextField id="bi-first" label="First name" autoComplete="given-name" maxLength={60} value={v.firstName} onChange={set('firstName')} error={errs['bi-first']} />
        <TextField id="bi-last" label="Last name" autoComplete="family-name" maxLength={60} value={v.lastName} onChange={set('lastName')} error={errs['bi-last']} />
      </div>
      <div className="m-field__row -two">
        <TextField id="bi-born" label="Date of birth" optional type="date" autoComplete="bday" min="1900-01-01" max={todayIso()} value={v.bornOn} onChange={set('bornOn')} error={errs['bi-born']} />
        <SelectField id="bi-gender" label="Gender" optional value={v.gender} onChange={set('gender')}>
          <option value="">Not provided</option>
          {(Object.keys(GENDER_LABEL) as Gender[]).map((g) => <option key={g} value={g}>{GENDER_LABEL[g]}</option>)}
        </SelectField>
      </div>
      {v.gender === 'self' && <TextField id="bi-self" label="Your gender" maxLength={40} value={v.genderSelf} onChange={set('genderSelf')} error={errs['bi-self']} />}
      <p className="ac-form__note t-small t-muted">Gender here is for your profile only. Tickets use the gender shown on the passport.</p>
      <TextArea id="bi-access" label="Accessibility needs" optional rows={3} maxLength={300} hint="For example, help getting through the airport, or a room without steps." value={v.accessibility} onChange={set('accessibility')} error={errs['bi-access']} />
      <Actions busy={busy} onCancel={done} />
    </form>
  );
}

/* home: the country of the saved address (or nationality), where an empty number field starts */
function ContactForm({ user, home, done, onPending }: { user: AccountUser; home?: string; done: () => void; onPending: (e: string | null) => void }) {
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);
  const [errs, setErrs] = useState<Errs>({});
  const [busy, setBusy] = useState(false);
  const emailChanged = email.trim().toLowerCase() !== user.email.toLowerCase();

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const er: Errs = {};
    if (!EMAIL.test(email.trim())) er['ct-email'] = 'Enter an email address like name@example.com.';
    if (phone && !/^\+[1-9]\d{6,14}$/.test(phone)) er['ct-phone'] = 'Check the number and the country code.';
    setErrs(er);
    if (Object.keys(er).length) { focusFirst(['ct-phone', 'ct-email'], er); return; }
    setBusy(true);
    const r = await api<{ account: { emailPending: string | null } }>('/api/account', { method: 'PATCH', body: { firstName: user.firstName, lastName: user.lastName, phone, email: email.trim() } });
    setBusy(false);
    if (r.error) {
      const next: Errs = {};
      if (r.error.code === 'email_taken') next['ct-email'] = 'An account with this email already exists.';
      else if (r.error.code === 'validation_failed') {
        const f = fieldsOf(r.error);
        if (f.has('phone')) next['ct-phone'] = 'Check the number and the country code.';
        if (f.has('email')) next['ct-email'] = 'Enter an email address like name@example.com.';
      }
      if (!Object.keys(next).length) next._form = failed(r.error);
      setErrs(next);
      focusFirst(['ct-phone', 'ct-email'], next);
      return;
    }
    if (r.data.account.emailPending) onPending(r.data.account.emailPending);
    await refreshSession();
    toast(r.data.account.emailPending ? 'Saved. Check your inbox to confirm the new email.' : 'Saved');
    done();
  }

  return (
    <form className="ac-form" onSubmit={submit} noValidate>
      {errs._form && <Notice tone="error" focusOnMount role="alert">{errs._form}</Notice>}
      <PhoneField id="ct-phone" label="Mobile number" optional autoComplete="tel" defaultCountry={home} value={phone} onChange={setPhone} error={errs['ct-phone']} />
      <TextField id="ct-email" label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errs['ct-email']}
        hint={emailChanged ? 'We’ll send a link to the new address. The change takes effect once you open it.' : 'You sign in with this email, and your booking emails go here.'} />
      <Actions busy={busy} onCancel={done} />
    </form>
  );
}

function EmergencyForm({ d, save, done }: { d: AccountDetails; save: SaveDetails; done: () => void }) {
  const [v, setV] = useState<Emergency>(d.emergency ?? { name: '', phone: '', relation: '' });
  const [errs, setErrs] = useState<Errs>({});
  const [busy, setBusy] = useState(false);
  useAutoFocus('em-name');

  async function send(patch: Emergency | null) {
    setBusy(true);
    const err = await save({ emergency: patch });
    setBusy(false);
    if (err) {
      const f = err.code === 'validation_failed' ? fieldsOf(err) : new Set<string>();
      setErrs(f.has('emergency.phone') ? { 'em-phone': 'Check the number and the country code.' } : { _form: failed(err) });
      return;
    }
    toast(patch ? 'Saved' : 'Emergency contact removed');
    done();
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const er: Errs = {};
    if (!v.name.trim()) er['em-name'] = 'Enter their name.';
    if (!v.phone) er['em-phone'] = 'Enter a phone number for them.';
    else if (!/^\+[1-9]\d{6,14}$/.test(v.phone)) er['em-phone'] = 'Check the number and the country code.';
    setErrs(er);
    if (Object.keys(er).length) { focusFirst(['em-name', 'em-phone'], er); return; }
    void send({ name: v.name.trim(), phone: v.phone, relation: v.relation.trim() });
  }

  return (
    <form className="ac-form" onSubmit={submit} noValidate>
      {errs._form && <Notice tone="error" focusOnMount role="alert">{errs._form}</Notice>}
      <TextField id="em-name" label="Full name" autoComplete="off" maxLength={80} value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} error={errs['em-name']} />
      <div className="m-field__row -two">
        <PhoneField id="em-phone" label="Phone" autoComplete="off" defaultCountry={d.address?.country ?? d.nationality ?? undefined} value={v.phone} onChange={(phone) => setV({ ...v, phone })} error={errs['em-phone']} />
        <TextField id="em-rel" label="Relationship" optional autoComplete="off" maxLength={40} hint="For example, partner, parent or friend." value={v.relation} onChange={(e) => setV({ ...v, relation: e.target.value })} />
      </div>
      <Actions busy={busy} onCancel={done} extra={d.emergency ? <Button variant="outline" icon="trash" className="ac-form__remove" disabled={busy} onClick={() => void send(null)}>Remove contact</Button> : undefined} />
    </form>
  );
}

function AddressForm({ d, save, done }: { d: AccountDetails; save: SaveDetails; done: () => void }) {
  const [v, setV] = useState<Address>(d.address ?? { line1: '', line2: '', city: '', region: '', postcode: '', country: '' });
  const [errs, setErrs] = useState<Errs>({});
  const [busy, setBusy] = useState(false);
  useAutoFocus('ad-line1');
  const set = (k: keyof Address) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  async function send(patch: Address | null) {
    setBusy(true);
    const err = await save({ address: patch });
    setBusy(false);
    if (err) {
      const f = err.code === 'validation_failed' ? fieldsOf(err) : new Set<string>();
      setErrs(f.has('address.postcode') ? { 'ad-post': 'Use letters, digits, spaces and hyphens only.' } : { _form: failed(err) });
      return;
    }
    toast(patch ? 'Saved' : 'Address removed');
    done();
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const er: Errs = {};
    if (!v.line1.trim()) er['ad-line1'] = 'Enter the first line of your address.';
    if (!v.city.trim()) er['ad-city'] = 'Enter your town or city.';
    if (v.postcode && !/^[A-Za-z0-9 -]*$/.test(v.postcode.trim())) er['ad-post'] = 'Use letters, digits, spaces and hyphens only.';
    if (!v.country) er['ad-country'] = 'Choose your country.';
    setErrs(er);
    if (Object.keys(er).length) { focusFirst(['ad-line1', 'ad-city', 'ad-post', 'ad-country'], er); return; }
    void send({ line1: v.line1.trim(), line2: v.line2.trim(), city: v.city.trim(), region: v.region.trim(), postcode: v.postcode.trim(), country: v.country });
  }

  return (
    <form className="ac-form" onSubmit={submit} noValidate>
      {errs._form && <Notice tone="error" focusOnMount role="alert">{errs._form}</Notice>}
      <TextField id="ad-line1" label="Address line 1" autoComplete="address-line1" maxLength={100} value={v.line1} onChange={set('line1')} error={errs['ad-line1']} />
      <TextField id="ad-line2" label="Address line 2" optional autoComplete="address-line2" maxLength={100} value={v.line2} onChange={set('line2')} />
      <div className="m-field__row -two">
        <TextField id="ad-city" label="Town or city" autoComplete="address-level2" maxLength={60} value={v.city} onChange={set('city')} error={errs['ad-city']} />
        <TextField id="ad-region" label="State, county or province" optional autoComplete="address-level1" maxLength={60} value={v.region} onChange={set('region')} />
      </div>
      <div className="m-field__row -two">
        <TextField id="ad-post" label="Postcode or ZIP code" optional autoComplete="postal-code" maxLength={16} value={v.postcode} onChange={set('postcode')} error={errs['ad-post']} />
        <SelectField id="ad-country" label="Country" value={v.country} onChange={set('country')} error={errs['ad-country']}>
          <option value="" disabled>Choose a country</option>
          {COUNTRIES.map(([c, n]) => <option key={c} value={c}>{n}</option>)}
        </SelectField>
      </div>
      <Actions busy={busy} onCancel={done} extra={d.address ? <Button variant="outline" icon="trash" className="ac-form__remove" disabled={busy} onClick={() => void send(null)}>Remove address</Button> : undefined} />
    </form>
  );
}

/* ======================================================================
   Travel details
   ====================================================================== */
const ending = (e: string | null) => (e ? <>Ending in <span className="t-num ac-code">{e}</span></> : null);

export function TravelSection({ details, save }: { details: AccountDetails | null; save: SaveDetails }) {
  const ed = useEditing();
  const d = details;
  const expired = !!d?.passport.expiresOn && d.passport.expiresOn < todayIso();
  return (
    <>
      <Block id="documents" title="Travel documents" sub="Your passport number is stored encrypted. We only ever show its last few characters." open={ed.editing === 'documents'} onEdit={() => ed.open('documents')}>
        {ed.editing === 'documents' && d ? <DocumentsForm d={d} save={save} done={ed.close} /> : (
          <Rows items={[
            ['Nationality', d?.nationality ? countryName(d.nationality) : null],
            ['Passport number', ending(d?.passport.numberEnding ?? null)],
            ['Issuing country', d?.passport.country ? countryName(d.passport.country) : null],
            ['Expiry date', d?.passport.expiresOn ? <>{fmtDate(d.passport.expiresOn)}{expired && <span className="ac-flag">Expired</span>}</> : null]
          ]} />
        )}
      </Block>

      <Block id="airport" title="Airport security" sub="Stored encrypted, like your passport number." open={ed.editing === 'airport'} onEdit={() => ed.open('airport')}>
        {ed.editing === 'airport' && d ? <AirportSecurityForm d={d} save={save} done={ed.close} /> : (
          <Rows items={[
            ['Known Traveler Number', ending(d?.security.ktnEnding ?? null)],
            ['Redress number', ending(d?.security.redressEnding ?? null)]
          ]} />
        )}
      </Block>

      <Block id="flight" title="Flight preferences" open={ed.editing === 'flight'} onEdit={() => ed.open('flight')}>
        {ed.editing === 'flight' && d ? <FlightForm d={d} save={save} done={ed.close} /> : (
          <Rows items={[
            ['Seat', d?.seat ? SEAT_LABEL[d.seat] : null],
            ['Home airport', d?.homeAirport ? <>{d.homeAirport.name} <span className="ac-code">{d.homeAirport.code}</span></> : null]
          ]} />
        )}
      </Block>

      <Block id="loyalty" title="Loyalty programs" sub="Membership numbers for the airlines you fly with." open={ed.editing === 'loyalty'} onEdit={() => ed.open('loyalty')}>
        {ed.editing === 'loyalty' && d ? <LoyaltyForm d={d} save={save} done={ed.close} /> : (
          d?.loyalty.length ? (
            <dl className="ac-dl">
              {d.loyalty.map((l) => <div key={`${l.airline}|${l.number}`}><dt>{l.airline}</dt><dd className="t-num ac-code">{l.number}</dd></div>)}
            </dl>
          ) : <p className="ac-none">No programs saved yet.</p>
        )}
      </Block>
    </>
  );
}

/* a saved identity number: the field starts empty (we never have it to show), with a box to remove it */
function SecretField({ id, label, hint, saved, value, onChange, remove, onRemove, error, maxLength }: {
  id: string; label: string; hint: string; saved: string | null; value: string; onChange: (v: string) => void;
  remove: boolean; onRemove: (on: boolean) => void; error?: string; maxLength: number;
}) {
  return (
    <div className="ac-secret">
      <TextField id={id} label={label} optional autoComplete="off" spellCheck={false} autoCapitalize="characters" maxLength={maxLength}
        hint={saved ? <>Saved, ending in <span className="t-num">{saved}</span>. Type a new number to replace it, or leave this empty to keep it.</> : hint}
        value={value} disabled={remove} onChange={(e) => onChange(e.target.value)} error={error} />
      {saved && <Checkbox checked={remove} onChange={(e) => onRemove(e.target.checked)}>Remove the saved number</Checkbox>}
    </div>
  );
}

function AirportSecurityForm({ d, save, done }: { d: AccountDetails; save: SaveDetails; done: () => void }) {
  const [ktn, setKtn] = useState('');
  const [redress, setRedress] = useState('');
  const [drop, setDrop] = useState({ ktn: false, redress: false });
  const [errs, setErrs] = useState<Errs>({});
  const [busy, setBusy] = useState(false);
  useAutoFocus('as-ktn');

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const er: Errs = {};
    const k = squash(ktn), r = squash(redress);
    if (!drop.ktn && k && !/^[A-Z0-9]{6,15}$/.test(k)) er['as-ktn'] = 'Check the number. It has 6 to 15 letters and digits.';
    if (!drop.redress && r && !/^[A-Z0-9]{4,13}$/.test(r)) er['as-redress'] = 'Check the number. It has 4 to 13 letters and digits.';
    setErrs(er);
    if (Object.keys(er).length) { focusFirst(['as-ktn', 'as-redress'], er); return; }
    const security: Record<string, string | null> = {};
    if (drop.ktn) security.ktn = null; else if (k) security.ktn = k;
    if (drop.redress) security.redress = null; else if (r) security.redress = r;
    if (!Object.keys(security).length) { done(); return; }
    setBusy(true);
    const err = await save({ security });
    setBusy(false);
    if (err) {
      const f = err.code === 'validation_failed' ? fieldsOf(err) : new Set<string>();
      const next: Errs = {};
      if (f.has('security.ktn')) next['as-ktn'] = 'Check the number. It has 6 to 15 letters and digits.';
      if (f.has('security.redress')) next['as-redress'] = 'Check the number. It has 4 to 13 letters and digits.';
      if (!Object.keys(next).length) next._form = failed(err);
      setErrs(next);
      return;
    }
    setKtn(''); setRedress('');
    toast('Saved');
    done();
  }

  return (
    <form className="ac-form" onSubmit={submit} noValidate autoComplete="off">
      {errs._form && <Notice tone="error" focusOnMount role="alert">{errs._form}</Notice>}
      <SecretField id="as-ktn" label="Known Traveler Number" maxLength={20} hint="From TSA PreCheck, Global Entry, NEXUS or SENTRI." saved={d.security.ktnEnding} value={ktn} onChange={setKtn} remove={drop.ktn} onRemove={(on) => setDrop({ ...drop, ktn: on })} error={errs['as-ktn']} />
      <SecretField id="as-redress" label="Redress number" maxLength={20} hint="Only if the US Department of Homeland Security (DHS TRIP) gave you one." saved={d.security.redressEnding} value={redress} onChange={setRedress} remove={drop.redress} onRemove={(on) => setDrop({ ...drop, redress: on })} error={errs['as-redress']} />
      <Actions busy={busy} onCancel={done} />
    </form>
  );
}

function DocumentsForm({ d, save, done }: { d: AccountDetails; save: SaveDetails; done: () => void }) {
  const [v, setV] = useState({ nationality: d.nationality ?? '', number: '', country: d.passport.country ?? '', expires: d.passport.expiresOn ?? '' });
  const [drop, setDrop] = useState(false);
  const [errs, setErrs] = useState<Errs>({});
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const er: Errs = {};
    const num = squash(v.number);
    if (!drop && num && !/^[A-Z0-9]{5,20}$/.test(num)) er['td-number'] = 'Enter the passport number with letters and digits only.';
    if (v.expires && !realDate(v.expires)) er['td-expires'] = 'Enter the expiry date shown on the passport.';
    else if (v.expires && v.expires < todayIso()) er['td-expires'] = 'This date has passed. Check the expiry date on the passport.';
    else if (v.expires && v.expires > '2100-12-31') er['td-expires'] = 'Enter the expiry date shown on the passport.';
    setErrs(er);
    if (Object.keys(er).length) { focusFirst(['td-number', 'td-expires'], er); return; }
    const documents: Record<string, string | null> = { nationality: v.nationality, passportCountry: v.country, passportExpires: v.expires };
    if (drop) documents.passportNumber = null; else if (num) documents.passportNumber = num;
    setBusy(true);
    const err = await save({ documents });
    setBusy(false);
    if (err) {
      const f = err.code === 'validation_failed' ? fieldsOf(err) : new Set<string>();
      const next: Errs = {};
      if (f.has('documents.passportNumber')) next['td-number'] = 'Enter the passport number with letters and digits only.';
      if (f.has('documents.passportExpires')) next['td-expires'] = 'Enter the expiry date shown on the passport.';
      if (!Object.keys(next).length) next._form = failed(err);
      setErrs(next);
      return;
    }
    toast('Saved');
    done();
  }

  return (
    <form className="ac-form" onSubmit={submit} noValidate autoComplete="off">
      {errs._form && <Notice tone="error" focusOnMount role="alert">{errs._form}</Notice>}
      <SelectField id="td-nat" label="Nationality" optional value={v.nationality} onChange={set('nationality')}>
        <option value="">Not provided</option>
        {COUNTRIES.map(([c, n]) => <option key={c} value={c}>{n}</option>)}
      </SelectField>
      <fieldset className="ac-fieldset">
        <legend className="ac-fieldset__legend">Passport</legend>
        <SecretField id="td-number" label="Passport number" maxLength={24} hint="As printed on the photo page." saved={d.passport.numberEnding} value={v.number} onChange={(number) => setV({ ...v, number })} remove={drop} onRemove={setDrop} error={errs['td-number']} />
        <div className="m-field__row -two">
          <SelectField id="td-country" label="Issuing country" optional value={v.country} onChange={set('country')}>
            <option value="">Not provided</option>
            {COUNTRIES.map(([c, n]) => <option key={c} value={c}>{n}</option>)}
          </SelectField>
          <TextField id="td-expires" label="Expiry date" optional type="date" min={todayIso()} max="2100-12-31" value={v.expires} onChange={set('expires')} error={errs['td-expires']} />
        </div>
      </fieldset>
      <Actions busy={busy} onCancel={done} />
    </form>
  );
}

function FlightForm({ d, save, done }: { d: AccountDetails; save: SaveDetails; done: () => void }) {
  const [seat, setSeat] = useState<string>(d.seat ?? '');
  const [home, setHome] = useState<HomeAirport | null>(d.homeAirport);
  const [errs, setErrs] = useState<Errs>({});
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const err = await save({ flight: { seat, homeAirport: home } });
    setBusy(false);
    if (err) { setErrs({ _form: failed(err) }); return; }
    toast('Saved');
    done();
  }

  return (
    <form className="ac-form" onSubmit={submit} noValidate>
      {errs._form && <Notice tone="error" focusOnMount role="alert">{errs._form}</Notice>}
      <SelectField id="fp-seat" label="Seat" optional value={seat} onChange={(e) => setSeat(e.target.value)}>
        <option value="">Not provided</option>
        {(Object.keys(SEAT_LABEL) as Seat[]).map((s) => <option key={s} value={s}>{SEAT_LABEL[s]}</option>)}
      </SelectField>
      <AirportField id="fp-home" label="Home airport" value={home} onChange={setHome} />
      <Actions busy={busy} onCancel={done} />
    </form>
  );
}

function LoyaltyForm({ d, save, done }: { d: AccountDetails; save: SaveDetails; done: () => void }) {
  const MAX = 10;
  const [rows, setRows] = useState<(Loyalty & { key: number })[]>(() => (d.loyalty.length ? d.loyalty : [{ airline: '', number: '' }]).map((l, i) => ({ ...l, key: i })));
  const next = useRef(rows.length);
  const [errs, setErrs] = useState<Errs>({});
  const [busy, setBusy] = useState(false);
  useAutoFocus('lp-airline-0');
  const set = (i: number, patch: Partial<Loyalty>) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const er: Errs = {};
    const list: Loyalty[] = [];
    rows.forEach((r, i) => {
      const airline = r.airline.trim(), number = squash(r.number);
      if (!airline && !number) return;
      if (!airline) er[`lp-airline-${i}`] = 'Enter the airline or program.';
      if (!number) er[`lp-number-${i}`] = 'Enter the membership number.';
      else if (!/^[A-Z0-9]{3,25}$/.test(number)) er[`lp-number-${i}`] = 'Use 3 to 25 letters and digits.';
      list.push({ airline, number });
    });
    setErrs(er);
    if (Object.keys(er).length) { focusFirst(rows.flatMap((_, i) => [`lp-airline-${i}`, `lp-number-${i}`]), er); return; }
    setBusy(true);
    const err = await save({ loyalty: list });
    setBusy(false);
    if (err) { setErrs({ _form: failed(err) }); return; }
    toast('Saved');
    done();
  }
  function add() {
    if (rows.length >= MAX) return;
    const i = rows.length;
    setRows([...rows, { airline: '', number: '', key: (next.current += 1) }]);
    requestAnimationFrame(() => document.getElementById(`lp-airline-${i}`)?.focus());
  }
  function remove(i: number) {
    const left = rows.filter((_, j) => j !== i);
    setRows(left.length ? left : [{ airline: '', number: '', key: (next.current += 1) }]);
    requestAnimationFrame(() => document.getElementById(`lp-airline-${Math.max(0, Math.min(i, left.length - 1))}`)?.focus());
  }

  return (
    <form className="ac-form" onSubmit={submit} noValidate autoComplete="off">
      {errs._form && <Notice tone="error" focusOnMount role="alert">{errs._form}</Notice>}
      <ul className="ac-loyalty">
        {rows.map((r, i) => (
          <li key={r.key} className="ac-loyalty__row">
            <TextField id={`lp-airline-${i}`} label="Airline or program" maxLength={60} value={r.airline} onChange={(e) => set(i, { airline: e.target.value })} error={errs[`lp-airline-${i}`]} />
            <TextField id={`lp-number-${i}`} label="Membership number" maxLength={30} spellCheck={false} autoCapitalize="characters" value={r.number} onChange={(e) => set(i, { number: e.target.value })} error={errs[`lp-number-${i}`]} />
            {(rows.length > 1 || r.airline || r.number) && (
              <button type="button" className="a-roundx ac-loyalty__x" onClick={() => remove(i)} aria-label={r.airline.trim() ? `Remove ${r.airline.trim()}` : `Remove program ${i + 1}`}><Icon name="trash" size="sm" /></button>
            )}
          </li>
        ))}
      </ul>
      {rows.length < MAX ? <div><Button variant="outline" icon="plus" onClick={add}>Add another program</Button></div> : <p className="t-small t-muted">You can save up to {MAX} programs.</p>}
      <Actions busy={busy} onCancel={done} />
    </form>
  );
}

/* ---------- home airport: a combobox over the built-in airports, plus the supplier's (/api/places) ---------- */
type Suggestion = { code: string; name: string; city: string; country: string; type: 'airport' | 'city' };
function AirportField({ id, label, value, onChange }: { id: string; label: string; value: HomeAirport | null; onChange: (v: HomeAirport | null) => void }) {
  const [q, setQ] = useState('');
  const [searching, setSearching] = useState(!value);
  const [remote, setRemote] = useState<Airport[]>([]);
  const [looking, setLooking] = useState(false);
  const [active, setActive] = useState(0);
  const [openList, setOpenList] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = q.trim();
    if (t.length < 2) { setRemote([]); setLooking(false); return; }
    const ctl = new AbortController();
    setLooking(true);
    const timer = window.setTimeout(() => {
      void api<{ places: Suggestion[] }>(`/api/places?q=${encodeURIComponent(t)}&type=airport`, { signal: ctl.signal }).then((r) => {
        if (ctl.signal.aborted) return;
        setLooking(false);
        setRemote((r.data?.places ?? []).filter((p) => p.type === 'airport').map((p) => ({ code: p.code, name: p.name, city: p.city, country: p.country })));
      });
    }, 200);
    return () => { ctl.abort(); window.clearTimeout(timer); };
  }, [q]);

  const items = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    const local = AIRPORTS.filter((a) => a.code.toLowerCase() === t || a.city.toLowerCase().startsWith(t) || a.name.toLowerCase().startsWith(t) || a.name.toLowerCase().includes(` ${t}`));
    return [...local, ...remote.filter((a) => !local.some((x) => x.code === a.code))].slice(0, 8);
  }, [q, remote]);
  useEffect(() => { setActive(0); }, [items.length]);

  function pick(a: Airport) {
    onChange({ code: a.code, name: a.name, city: a.city });
    setQ(''); setOpenList(false); setSearching(false);
    requestAnimationFrame(() => document.getElementById(`${id}-change`)?.focus());
  }
  function onKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpenList(true); setActive((a) => Math.min(a + 1, items.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); if (openList && items[active]) pick(items[active]); }
    else if (e.key === 'Escape') { if (openList) { e.preventDefault(); e.stopPropagation(); setOpenList(false); } }
  }

  if (!searching && value) {
    return (
      <div className="m-field">
        <span className="m-field__label" id={`${id}-label`}>{label}<span className="m-field__opt"> (optional)</span></span>
        <div className="ac-airport" aria-labelledby={`${id}-label`} role="group">
          <span className="ac-airport__tile" aria-hidden="true"><Icon name="plane" /></span>
          <span className="ac-airport__name">{value.name}{value.city && value.city !== value.name ? <span className="ac-airport__city">{value.city}</span> : null}</span>
          <span className="ac-code">{value.code}</span>
          <span className="ac-airport__btns">
            <Button variant="outline" id={`${id}-change`} onClick={() => { setSearching(true); requestAnimationFrame(() => input.current?.focus()); }} aria-label={`Change home airport, now ${value.name}`}>Change</Button>
            <Button variant="outline" onClick={() => { onChange(null); setSearching(true); requestAnimationFrame(() => input.current?.focus()); }} aria-label="Remove home airport">Remove</Button>
          </span>
        </div>
      </div>
    );
  }

  const listId = `${id}-list`;
  const show = openList && q.trim().length > 0;
  return (
    <div className="m-field ac-combo">
      <label className="m-field__label" htmlFor={id}>{label}<span className="m-field__opt"> (optional)</span></label>
      <p className="m-field__hint" id={`${id}-hint`}>Type a city or airport, then choose from the list.</p>
      <div className="m-field__control">
        <input ref={input} id={id} className="m-field__input" type="text" autoComplete="off" spellCheck={false} placeholder="City or airport"
          role="combobox" aria-expanded={show} aria-controls={listId} aria-autocomplete="list" aria-describedby={`${id}-hint`}
          aria-activedescendant={show && items[active] ? `${id}-opt-${items[active].code}` : undefined}
          value={q} onChange={(e) => { setQ(e.target.value); setOpenList(true); }} onKeyDown={onKey} onBlur={() => window.setTimeout(() => setOpenList(false), 150)} onFocus={() => setOpenList(true)} />
        {show && (
          <ul className="ac-combo__list" id={listId} role="listbox" aria-label="Airports">
            {items.length ? items.map((a, i) => (
              <li key={a.code} id={`${id}-opt-${a.code}`} role="option" aria-selected={i === active} className={`ac-combo__opt${i === active ? ' is-active' : ''}`}
                onMouseDown={(e) => e.preventDefault()} onClick={() => pick(a)} onMouseEnter={() => setActive(i)}>
                <span className="ac-combo__name">{a.name}<span className="ac-combo__meta">{[a.city, a.country].filter(Boolean).join(', ')}</span></span>
                <span className="ac-code">{a.code}</span>
              </li>
            )) : <li className="ac-combo__none" role="presentation">{looking ? 'Looking up airports' : 'No airports match. Check the spelling or type a three-letter code.'}</li>}
          </ul>
        )}
      </div>
      {value && <button type="button" className="a-link ac-combo__keep" onClick={() => { setQ(''); setSearching(false); requestAnimationFrame(() => document.getElementById(`${id}-change`)?.focus()); }}>Keep {value.name}</button>}
    </div>
  );
}
