/* =====================================================================
   Landfall server: booking emails
   The confirmation email for a flight or a stay, built from the booking
   itself in landfall/content/copy.md's patterns and drawn by the site's
   email renderer (components/flights/email.ts), plus a plain-text part.
   The link opens My bookings for an account, or the confirmation page
   with the booking's guest key for a booking made signed out.
   ===================================================================== */
import 'server-only';
import { appOrigin } from '@/server/env';
import { guestKeyFor } from '@/server/crypto';
import { bookingById, documentsFor, paymentFor } from '@/server/bookings/store';
import { toView } from '@/server/bookings/view';
import { sendEmail } from '@/server/email/send';
import { renderEmail } from '@/components/flights/email';
import { EMAIL_FOOTER, type EmailBlock, type EmailContent } from '@/lib/emails';
import { PALETTE } from '@/lib/palette';
import { clock, dayLong, dayShort, money, plural, isoNights } from '@/lib/format';
import type { BookingRow } from '@/server/db/types';
import { airlineName, cityOf, placeName, registerDict } from '@/lib/travel/registry';
import type { FlightBooking, StayBooking } from '@/lib/travel/bookings';
import type { Slice } from '@/lib/travel/flights';
import { REFUND_PAID, bagsText, changeDetail, feeFormat, refundDetail } from '@/lib/travel/rules';

const stopsText = (n: number) => (n === 0 ? 'nonstop' : n === 1 ? '1 stop' : `${n} stops`);
function legLine(s: Slice): string {
  const flights = s.segments.map((g) => g.flight).join(', ');
  const carriers = [...new Set(s.segments.map((g) => airlineName(g.airline)))].join(' and ');
  const op = [...new Set(s.segments.filter((g) => g.operatedBy).map((g) => airlineName(g.operatedBy!)))];
  const next = Math.floor(s.arr / 1440) > 0 ? ' (next day)' : '';
  return `${dayLong(s.date)}, ${clock(s.dep)} ${placeName(s.from)} to ${clock(s.arr)} ${placeName(s.to)}${next}, ${carriers} ${flights}, ${stopsText(s.stops)}.${op.length ? ` Operated by ${op.join(' and ')}.` : ''}`;
}
/* emails always print the US dollar amount charged as "US$1,284.60" (refine-r4.md 6.7) */
const paidLine = (total: number, card: { brand: string; last4: string } | null) =>
  `Total paid ${money(total, { showCountry: true })}, taxes and fees included${card ? `, with ${card.brand} ending ${card.last4}` : ''}`;
const testNote = 'Test booking: this was made in test mode, so no real ticket or room was booked and no real money was taken.';

/* round 6 (FARES): the fare's bags, changes and refund rule as rows (fees as charged, "US$") */
const usdFee = feeFormat((c) => money(c, { showCountry: true }));
function fareRows(b: FlightBooking): [string, string][] {
  const r = b.rules!;
  const airline = airlineName(r.carrier);
  return [
    ['Fare', `${b.fareName}${r.cabin && r.cabin !== b.fareName ? `, ${r.cabin}` : ''}. ${bagsText(r, airline)}`],
    ['Changes', changeDetail(r.change, usdFee)],
    ['Cancellation', `${refundDetail(r.refund, usdFee)} ${r.refund.status !== 'no' && r.refund.status !== 'unknown' ? REFUND_PAID : ''}`.trim()]
  ];
}
/* the stay's cancellation timeline in a sentence or two */
function stayCancelText(b: StayBooking): string {
  const steps = (b.cancelSteps ?? []).filter((s) => s.refund > 0).sort((x, y) => x.until.localeCompare(y.until));
  if (steps.length) {
    const said = steps.map((s) => (s.refund >= b.amounts.total
      ? `Free cancellation until 23:59 local time on ${dayLong(s.until)}`
      : `until 23:59 local time on ${dayLong(s.until)}, ${s.currency === 'USD' ? money(s.refund, { showCountry: true }) : `${s.currency} ${(s.refund / 100).toFixed(2)}`} back`));
    return `${said.join('; then ')}. After that, this booking can’t be refunded.`;
  }
  return b.freeCancelUntil ? `Free cancellation until 23:59 local time on ${dayLong(b.freeCancelUntil)}. After that, this booking can’t be refunded.` : 'This rate is non-refundable.';
}

function flightContent(b: FlightBooking, link: string): EmailContent {
  const city = cityOf(b.to);
  const lead = b.travelers.find((t) => t.lead) ?? b.travelers[0];
  const first = lead?.name.split(' ')[0] ?? '';
  const travelers = b.travelers.map((t) => `${t.name}${t.ticket ? `, e-ticket ${t.ticket}` : ''}`).join('; ');
  const block: EmailBlock = {
    h1: `You’re going to ${city}${first ? `, ${first}` : ''}`, ref: b.ref,
    intro: b.testMode ? [testNote] : undefined,
    rows: [
      ...b.slices.map((s, i): [string, string] => [i === 0 ? 'Outbound' : 'Return', legLine(s)]),
      ['Travelers', travelers + (b.ticketsPending ? '. The airline is issuing your e-tickets; we’ll email you when they’re ready.' : '')],
      /* round 6 (FARES): the fare's rules as booked, in words; older bookings keep the short conditions */
      ...(b.rules ? fareRows(b) : [['Fare', `${b.fareName}.${b.conditions?.change ? ` Changes: ${b.conditions.change}.` : ''}${b.conditions?.refund ? ` Refunds: ${b.conditions.refund}.` : ''}`] as [string, string]]),
      ...(b.supplierReference ? [['Airline reference', b.supplierReference] as [string, string]] : []),
      ['Paid', paidLine(b.amounts.total, b.card)]
    ],
    paras: [`Before you fly: check in with ${airlineName(b.airline)} online before you go${b.supplierReference ? `, using airline reference ${b.supplierReference}` : ''}. Bring the passport or ID you entered for each traveler.`],
    button: { label: 'View your booking', href: link }
  };
  return {
    id: 'flight-confirmed', subject: `You’re going to ${city} on ${dayShort(b.depart)}`,
    preview: `Booking reference ${b.ref}. Your flights, travelers and e-ticket numbers are inside.`,
    group: 'Bookings', block, support: EMAIL_FOOTER.support, reason: EMAIL_FOOTER.reason
  };
}

function stayContent(b: StayBooking, link: string): EmailContent {
  const nights = isoNights(b.search.checkin, b.search.checkout);
  const first = b.guests[0]?.split(' ')[0] ?? '';
  const where = [b.stay.name, b.stay.area, b.stay.cityName, b.stay.country].filter(Boolean).join(', ');
  const block: EmailBlock = {
    h1: `You’re staying at ${b.stay.name}${first ? `, ${first}` : ''}`, ref: b.ref,
    intro: b.testMode ? [testNote] : undefined,
    rows: [
      ['Stay', `${where}. ${b.roomName}${b.board ? `, ${b.board.toLowerCase()}` : ''}, ${plural(b.search.adults, 'adult', 'adults')}${b.search.children ? `, ${plural(b.search.children, 'child', 'children')}` : ''}.`],
      ['Check in', `${dayLong(b.search.checkin)}${b.stay.checkIn ? `, from ${b.stay.checkIn}` : ''}.`],
      ['Check out', `${dayLong(b.search.checkout)}${b.stay.checkOut ? `, until ${b.stay.checkOut}` : ''}. ${plural(nights, 'night', 'nights')}.`],
      ...(b.supplierReference ? [['Property confirmation', b.supplierReference] as [string, string]] : []),
      ['Paid', paidLine(b.amounts.total, b.card)],
      ['Cancellation', stayCancelText(b)]
    ],
    paras: [
      ...(b.payAtHotel ? [`To pay at the property: ${b.payAtHotel.currency} ${(b.payAtHotel.amount / 100).toFixed(2)} in local taxes or fees.`] : []),
      ...(b.stay.keyCollection ? [`Key collection: ${b.stay.keyCollection}`] : [])
    ],
    button: { label: 'View your booking', href: link }
  };
  return {
    id: 'hotel-confirmed', subject: `You’re staying at ${b.stay.name}, ${b.stay.cityName}, from ${dayShort(b.search.checkin)}`,
    preview: `Booking reference ${b.ref}.${b.stay.checkIn ? ` Check-in from ${b.stay.checkIn} on ${dayLong(b.search.checkin)}.` : ''}`,
    group: 'Bookings', block, support: EMAIL_FOOTER.support, reason: EMAIL_FOOTER.reason
  };
}

export function emailText(e: EmailContent): string {
  const b = e.block;
  return [
    b.h1, b.ref ? `Booking reference: ${b.ref}` : '', ...(b.intro ?? []),
    ...(b.rows ?? []).map(([k, v]) => `${k}: ${v}`), ...(b.paras ?? []),
    `${b.button.label}: ${b.button.href}`, '', e.support, e.reason
  ].filter((x) => x !== undefined).join('\n\n');
}

export async function sendBookingConfirmation(bookingId: string): Promise<void> {
  const b = await bookingById(bookingId);
  if (!b || b.status !== 'confirmed') return;
  const [pay, docs] = await Promise.all([paymentFor(b.id), documentsFor(b.id)]);
  const view = toView(b, pay, docs);
  if (view.kind === 'flight') registerDict(view.dict);
  const origin = appOrigin();
  const link = b.user_id ? `${origin}/bookings/${b.reference}` : `${origin}/confirmation/${b.reference}?key=${guestKeyFor(b.id)}`;
  const content = view.kind === 'flight' ? flightContent(view, link) : stayContent(view, link);
  await sendEmail({
    template: 'booking_confirmed', to: b.contact_email, subject: content.subject,
    html: renderEmail(content, PALETTE), text: emailText(content), bookingId: b.id, dedupeKey: `booking_confirmed:${b.id}`
  });
}

/* sent once when e-tickets arrive after the booking was confirmed without them */
export async function sendTicketsIssued(bookingId: string): Promise<void> {
  const b = await bookingById(bookingId);
  if (!b || b.status !== 'confirmed' || b.kind !== 'flight') return;
  const [pay, docs] = await Promise.all([paymentFor(b.id), documentsFor(b.id)]);
  const view = toView(b, pay, docs);
  if (view.kind !== 'flight' || view.ticketsPending) return;
  registerDict(view.dict);
  const origin = appOrigin();
  const link = b.user_id ? `${origin}/bookings/${b.reference}` : `${origin}/confirmation/${b.reference}?key=${guestKeyFor(b.id)}`;
  const content: EmailContent = {
    id: 'tickets-issued', subject: `Your e-tickets for ${cityOf(view.to)} are ready`,
    preview: `Booking reference ${view.ref}. Your e-ticket numbers are inside.`, group: 'Bookings',
    block: {
      h1: 'Your e-tickets are ready', ref: view.ref,
      rows: view.travelers.map((t): [string, string] => [t.name, t.ticket ? `E-ticket ${t.ticket}` : 'E-ticket issued']),
      paras: [`Check in with ${airlineName(view.airline)} online before you go${view.supplierReference ? `, using airline reference ${view.supplierReference}` : ''}.`],
      button: { label: 'View your booking', href: link }
    },
    support: EMAIL_FOOTER.support, reason: EMAIL_FOOTER.reason
  };
  await sendEmail({ template: 'tickets_issued', to: b.contact_email, subject: content.subject, html: renderEmail(content, PALETTE), text: emailText(content), bookingId: b.id, dedupeKey: `tickets_issued:${b.id}` });
}

/* ---------- round 7: reminders ----------
   Sent once each by the scheduled job (server/bookings/reconcile.ts): a trip reminder up to 3 days before a
   flight or stay starts, and a check-in reminder the day before a flight. An account turns either off under
   Communications (account_details.comms); the job checks that before calling. */
export type ReminderKind = 'trip' | 'checkin';
const linkFor = (b: BookingRow) => (b.user_id ? `${appOrigin()}/bookings/${b.reference}` : `${appOrigin()}/confirmation/${b.reference}?key=${guestKeyFor(b.id)}`);
const todayUtc = () => new Date().toISOString().slice(0, 10);
/* "tomorrow", "in 3 days", "today" */
function whenText(start: string): string {
  const n = isoNights(todayUtc(), start);
  return n <= 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`;
}
const names = (b: FlightBooking) => b.travelers.map((t) => t.name).join('; ');

function flightReminder(b: FlightBooking, kind: ReminderKind, link: string): EmailContent {
  const city = cityOf(b.to);
  const airline = airlineName(b.airline);
  const pnr = b.supplierReference;
  if (kind === 'checkin') {
    return {
      id: 'checkin-reminder', subject: `Check in for your flight to ${city}`,
      preview: `Your flight leaves ${dayLong(b.depart)}. Online check-in is usually open by now.`, group: 'Bookings',
      block: {
        h1: `Time to check in for ${city}`, ref: b.ref,
        intro: [...(b.testMode ? [testNote] : []), `Online check-in for your flight on ${dayLong(b.depart)} is usually open by now. Check in with ${airline}${pnr ? ` using airline reference ${pnr}` : ''}, then keep your boarding pass on your phone or print it.`],
        rows: [['Outbound', legLine(b.slices[0])], ['Travelers', names(b)]],
        button: { label: 'View your booking', href: link }
      },
      support: EMAIL_FOOTER.support, reason: EMAIL_FOOTER.reminder
    };
  }
  const when = whenText(b.depart);
  return {
    id: 'trip-reminder', subject: `Your trip to ${city} is ${when}`,
    preview: `Booking reference ${b.ref}. Your flights and what to do before you go.`, group: 'Bookings',
    block: {
      h1: `Your trip to ${city} is ${when}`, ref: b.ref,
      intro: b.testMode ? [testNote] : undefined,
      rows: [
        ...b.slices.map((s, i): [string, string] => [i === 0 ? 'Outbound' : 'Return', legLine(s)]),
        ['Travelers', names(b)],
        ...(pnr ? [['Airline reference', pnr] as [string, string]] : [])
      ],
      paras: [`Check in online with ${airline} when check-in opens, usually 24 to 48 hours before departure${pnr ? `, using airline reference ${pnr}` : ''}. Bring the passport or ID you entered for each traveler.`],
      button: { label: 'View your booking', href: link }
    },
    support: EMAIL_FOOTER.support, reason: EMAIL_FOOTER.reminder
  };
}

function stayReminder(b: StayBooking, link: string): EmailContent {
  const when = whenText(b.search.checkin);
  const nights = isoNights(b.search.checkin, b.search.checkout);
  const where = [b.stay.name, b.stay.area, b.stay.cityName, b.stay.country].filter(Boolean).join(', ');
  return {
    id: 'stay-reminder', subject: `Your stay at ${b.stay.name} starts ${when}`,
    preview: `Booking reference ${b.ref}.${b.stay.checkIn ? ` Check-in from ${b.stay.checkIn} on ${dayLong(b.search.checkin)}.` : ''}`, group: 'Bookings',
    block: {
      h1: `Your stay at ${b.stay.name} starts ${when}`, ref: b.ref,
      intro: b.testMode ? [testNote] : undefined,
      rows: [
        ['Check in', `${dayLong(b.search.checkin)}${b.stay.checkIn ? `, from ${b.stay.checkIn}` : ''}.`],
        ['Check out', `${dayLong(b.search.checkout)}${b.stay.checkOut ? `, until ${b.stay.checkOut}` : ''}. ${plural(nights, 'night', 'nights')}.`],
        ['Address', where],
        ...(b.supplierReference ? [['Property confirmation', b.supplierReference] as [string, string]] : [])
      ],
      paras: [
        'Bring the ID of the guest the booking is under. The property may ask for a card for incidentals when you arrive.',
        ...(b.stay.keyCollection ? [`Key collection: ${b.stay.keyCollection}`] : [])
      ],
      button: { label: 'View your booking', href: link }
    },
    support: EMAIL_FOOTER.support, reason: EMAIL_FOOTER.reminder
  };
}

/* one reminder, once (the dedupe key); false when the booking can't have it */
export async function sendReminder(bookingId: string, kind: ReminderKind): Promise<boolean> {
  const b = await bookingById(bookingId);
  if (!b || b.status !== 'confirmed' || (kind === 'checkin' && b.kind !== 'flight')) return false;
  const [pay, docs] = await Promise.all([paymentFor(b.id), documentsFor(b.id)]);
  const view = toView(b, pay, docs);
  if (view.kind === 'flight') registerDict(view.dict);
  const content = view.kind === 'flight' ? flightReminder(view, kind, linkFor(b)) : stayReminder(view, linkFor(b));
  const r = await sendEmail({ template: `${kind}_reminder`, to: b.contact_email, subject: content.subject, html: renderEmail(content, PALETTE), text: emailText(content), bookingId: b.id, dedupeKey: `${kind}_reminder:${b.id}` });
  return r === 'sent' || r === 'logged';
}

/* "Basic email notifications for relevant booking events": an airline schedule change, a cancellation */
/* eventKey: the supplier event behind a change, so each change is emailed once */
export async function sendBookingNotice(bookingId: string, kind: 'changed' | 'cancelled', eventKey = ''): Promise<void> {
  const b = await bookingById(bookingId);
  if (!b) return;
  const [pay, docs] = await Promise.all([paymentFor(b.id), documentsFor(b.id)]);
  const view = toView(b, pay, docs);
  if (view.kind === 'flight') registerDict(view.dict);
  const origin = appOrigin();
  const link = b.user_id ? `${origin}/bookings/${b.reference}` : `${origin}/confirmation/${b.reference}?key=${guestKeyFor(b.id)}`;
  const what = view.kind === 'flight' ? `your flight to ${cityOf(view.to)}` : `your stay at ${view.stay.name}`;
  const content: EmailContent = kind === 'changed'
    ? {
      id: 'booking-changed', subject: `The airline changed ${what}`, preview: `Booking reference ${view.ref}. Check the new times.`, group: 'Bookings',
      block: { h1: 'Your flight times changed', ref: view.ref, intro: [`The airline changed the schedule of ${what}. Check the new times on your booking. If they don't work for you, contact us with your booking reference and we'll go through the options the airline offers.`], button: { label: 'View your booking', href: link } },
      support: EMAIL_FOOTER.support, reason: EMAIL_FOOTER.reason
    }
    : {
      id: 'booking-cancelled', subject: `Your booking ${view.ref} is canceled`, preview: `We've canceled ${what}.`, group: 'Bookings',
      block: { h1: 'Your booking is canceled', ref: view.ref, intro: [`We've canceled ${what}. Any refund due goes back to the card you paid with; banks usually show it within 5 to 10 business days.`], button: { label: 'View your booking', href: link } },
      support: EMAIL_FOOTER.support, reason: EMAIL_FOOTER.reason
    };
  await sendEmail({ template: `booking_${kind}`, to: b.contact_email, subject: content.subject, html: renderEmail(content, PALETTE), text: emailText(content), bookingId: b.id, dedupeKey: `booking_${kind}:${b.id}:${eventKey}` });
}
