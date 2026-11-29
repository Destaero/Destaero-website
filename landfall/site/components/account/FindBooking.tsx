/* =====================================================================
   Landfall: Trips > "Find your booking" (round 6)
   A row that opens a small form: the 6-character booking reference and
   the email the booking was made with (POST /api/bookings/find). The
   server checks both together and answers the same way whichever is
   wrong, and limits tries (server/bookings/lookup.ts). When they match:
   - a booking made signed out opens its guest view (/confirmation/<ref>,
     the page the confirmation email links to); the key is kept in this
     tab's sessionStorage, as checkout does, never put in the address;
   - a booking in the visitor's own account opens its page;
   - a booking in an account asks the visitor to sign in to it.
   ===================================================================== */
'use client';
import '@/app/styles/trips.css';
import { useId, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useSession } from '@/lib/session';
import Icon from '@/components/ui/Icon';
import Notice from '@/components/ui/Notice';
import { TextField } from '@/components/ui/Field';
import { Button, ButtonLink } from '@/components/ui/Button';

type Found = { found: true; reference: string; access: 'owner' | 'sign-in' | 'guest'; key?: string };
type Outcome = { kind: 'idle' } | { kind: 'busy' } | { kind: 'missing'; ref: string } | { kind: 'limited' } | { kind: 'failed' } | { kind: 'account'; ref: string };

const cleanRef = (s: string) => s.replace(/[\s-]/g, '').toUpperCase();

export default function FindBooking() {
  const router = useRouter();
  const session = useSession();
  const id = useId();
  const refInput = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [ref, setRef] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ ref?: string; email?: string }>({});
  const [out, setOut] = useState<Outcome>({ kind: 'idle' });

  function toggle() {
    setOpen((v) => !v);
    if (!open) requestAnimationFrame(() => refInput.current?.focus());
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const r = cleanRef(ref), m = email.trim();
    const errs = {
      ref: /^[A-Z0-9]{6}$/.test(r) ? undefined : 'Enter the 6-character booking reference',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m) ? undefined : 'Enter the email you booked with, like name@example.com'
    };
    setErrors(errs);
    if (errs.ref || errs.email) { document.getElementById(errs.ref ? `${id}-ref` : `${id}-email`)?.focus(); return; }
    setOut({ kind: 'busy' });
    const res = await api<Found>('/api/bookings/find', { method: 'POST', body: { reference: r, email: m } });
    if (res.error) {
      setOut(res.error.status === 404 || res.error.status === 422 ? { kind: 'missing', ref: r } : res.error.status === 429 ? { kind: 'limited' } : { kind: 'failed' });
      return;
    }
    const f = res.data;
    if (f.access === 'guest' && f.key) {
      try { window.sessionStorage.setItem(`landfall:guest:${f.reference}`, f.key); } catch { /* storage blocked: the page asks to sign in or use the email link */ }
      router.push(`/confirmation/${f.reference}`);
      return;
    }
    if (f.access === 'owner') { router.push(`/bookings/${f.reference}`); return; }
    setOut({ kind: 'account', ref: f.reference });
  }

  const busy = out.kind === 'busy';
  return (
    <section className="m-card tr-find">
      <h2 className="tr-find__h">
        <button type="button" className="tr-find__row" aria-expanded={open} aria-controls={`${id}-form`} onClick={toggle}>
          <Icon name="ticket-duo" size="spot" className="tr-find__icon" />
          <span className="tr-find__text">
            <span className="tr-find__title">Find your booking</span>
            <span className="tr-find__sub">Booked without signing in? Use the 6-character reference from your confirmation email.</span>
          </span>
          <Icon name={open ? 'chev-u' : 'chev-d'} className="tr-find__chev" />
        </button>
      </h2>
      <div id={`${id}-form`} className="tr-find__body" hidden={!open}>
        <form className="tr-find__form" noValidate onSubmit={submit}>
          <TextField ref={refInput} id={`${id}-ref`} label="Booking reference" value={ref} error={errors.ref}
            onChange={(e) => setRef(e.target.value)} autoComplete="off" autoCapitalize="characters" spellCheck={false} maxLength={9} className="tr-find__ref" />
          <TextField id={`${id}-email`} type="email" label="Email you booked with" value={email} error={errors.email}
            onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" maxLength={254} />
          <div className="tr-find__go"><Button type="submit" disabled={busy} aria-disabled={busy}>{busy ? 'Looking it up' : 'Find booking'}</Button></div>
        </form>
        <div aria-live="polite">
          {out.kind === 'missing' && (
            <Notice tone="error" title="We couldn’t find that booking">
              <p>Check the reference and the email against your confirmation email; both need to match. Still stuck? <Link prefetch={false} className="a-link" href={`/contact?ref=${encodeURIComponent(out.ref)}`}>Contact us</Link> with your reference.</p>
            </Notice>
          )}
          {out.kind === 'limited' && (
            <Notice tone="error" title="Too many tries for now">
              <p>For your security, wait a few minutes before trying again, or <Link prefetch={false} className="a-link" href="/contact">contact us</Link> and we’ll find it for you.</p>
            </Notice>
          )}
          {out.kind === 'failed' && (
            <Notice tone="error" title="We couldn’t look it up just now">
              <p>Your booking is safe. Try again in a moment.</p>
            </Notice>
          )}
          {out.kind === 'account' && (
            <Notice tone="info" title="This booking is in a Destaero account"
              actions={<ButtonLink href={`/login?next=${encodeURIComponent(`/bookings/${out.ref}`)}`} variant="outline">Sign in</ButtonLink>}>
              <p>{session.user ? 'It belongs to a different account. Sign out, then sign in with the account you booked with to see it.' : 'Sign in with the account you booked with to see it.'}</p>
            </Notice>
          )}
        </div>
      </div>
    </section>
  );
}
