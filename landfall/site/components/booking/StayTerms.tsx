/* =====================================================================
   Landfall, round 6 (FARES): a stay's rate terms, read the same way on
   the property page, the guest form, checkout, the confirmation and Trips
   - cancelTimeline(): the cancellation timeline from the rate: each step
     until a date (the property's local day) and what comes back, then
     "No refund". Duffel sends the steps (cancellation_timeline); the
     simulated catalogue has one free-cancellation date.
   - <CancelTimeline>: the timeline drawn as steps on a line;
   - <StayTerms>: the timeline, then check-in and check-out, payment,
     anything paid at the property, meals, changes and the rate's own
     conditions. `booked` words it for a booking already made.
   Refund lines are general practice worded with "usually" and "may".
   ===================================================================== */
'use client';
import { addIsoDays, dayShort } from '@/lib/format';
import { fromMinor } from '@/lib/travel/money';
import { useMoney } from '@/components/chrome/Currency';
import type { CancelStep } from '@/lib/travel/hotels';
import Icon from '@/components/ui/Icon';
import type { IconName } from '@/components/chrome/Sprite';

export type TermsPlan = {
  refundable: boolean; freeCancelUntil?: string | null; cancelSteps?: CancelStep[];
  payAtHotel?: { amount: number; currency: string } | null;
  conditions?: { title: string; body: string }[]; board?: string | null;
};
type Step = { kind: 'yes' | 'fee' | 'no'; when: string; what: string };

/* the steps, earliest first; total: what the guest paid (the full refund) */
export function cancelTimeline(p: TermsPlan, total: number, money: (cents: number, currency: string) => string): Step[] {
  const steps = (p.cancelSteps ?? []).filter((s) => s.until).slice().sort((a, b) => a.until.localeCompare(b.until));
  const out: Step[] = [];
  if (steps.length) {
    for (const s of steps) {
      const full = s.refund >= total;
      if (s.refund <= 0) continue;
      out.push({ kind: full ? 'yes' : 'fee', when: `Until 23:59 on ${dayShort(s.until)}`, what: full ? `Free cancellation, the full ${money(total, s.currency)} back` : `Cancel and get ${money(s.refund, s.currency)} back` });
    }
    const last = steps[steps.length - 1].until;
    out.push({ kind: 'no', when: `From ${dayShort(addIsoDays(last, 1))}`, what: 'No refund if you cancel' });
    return out;
  }
  if (p.refundable && p.freeCancelUntil) {
    return [
      { kind: 'yes', when: `Until 23:59 on ${dayShort(p.freeCancelUntil)}`, what: `Free cancellation, the full ${money(total, 'USD')} back` },
      { kind: 'no', when: `From ${dayShort(addIsoDays(p.freeCancelUntil, 1))}`, what: 'No refund if you cancel' }
    ];
  }
  return [{ kind: 'no', when: 'From the moment you book', what: 'Non-refundable: no refund if you cancel' }];
}
/* one line for summaries: "Free cancellation until Tue, Dec 15", "Non-refundable" */
export function cancelLine(p: TermsPlan, total: number): string {
  const steps = (p.cancelSteps ?? []).slice().sort((a, b) => a.until.localeCompare(b.until));
  const free = steps.filter((s) => s.refund >= total).pop();
  if (free) return `Free cancellation until ${dayShort(free.until)}`;
  if (steps.some((s) => s.refund > 0)) return `Partly refundable until ${dayShort(steps[steps.length - 1].until)}`;
  if (p.refundable && p.freeCancelUntil) return `Free cancellation until ${dayShort(p.freeCancelUntil)}`;
  return 'Non-refundable';
}

const MARK: Record<Step['kind'], IconName> = { yes: 'tick', fee: 'plus', no: 'minus' };
export function CancelTimeline({ plan, total }: { plan: TermsPlan; total: number }) {
  const m = useMoney();
  const money = (c: number, cur: string) => (cur === 'USD' ? m.usd(c) : `${cur} ${fromMinor(c, cur)}`);
  return (
    <ol className="st-line" aria-label="Cancellation timeline">
      {cancelTimeline(plan, total, money).map((s, i) => (
        <li key={i} className={`st-step -${s.kind}`}>
          <span className="st-step__mark" aria-hidden="true"><Icon name={MARK[s.kind]} /></span>
          <span className="st-step__body"><span className="st-step__when t-num">{s.when}</span><span className="st-step__what t-num">{s.what}</span></span>
        </li>
      ))}
    </ol>
  );
}

export function StayTerms({ plan, total, checkIn, checkOut, booked, host = 'property', heading = 3 }: {
  plan: TermsPlan; total: number; checkIn?: string; checkOut?: string; booked?: boolean; host?: string; heading?: 3 | 4;
}) {
  const H = (heading === 3 ? 'h3' : 'h4') as 'h3';
  const at = plan.payAtHotel;
  const refundable = cancelTimeline(plan, total, () => '').some((s) => s.kind !== 'no');
  return (
    <div className="st">
      <section className="st" aria-label="Cancellation">
        <H className="st-h">Cancellation</H>
        <CancelTimeline plan={plan} total={total} />
        <ul className="fr-notes">
          <li>Dates are the {host}’s local time. {booked ? 'To cancel, contact us with your booking reference.' : 'To cancel after booking, contact us with your booking reference.'}</li>
          {refundable && <li>Refunds go back to the card you paid with. Banks usually show them within 5 to 10 business days.</li>}
          <li>If you don’t arrive and haven’t canceled, the {host} may keep the full amount.</li>
        </ul>
      </section>
      <dl className="st-facts">
        {(checkIn || checkOut) && <div><dt><Icon name="clock" size="sm" />Check-in and check-out</dt><dd className="t-num">{[checkIn && `Check-in from ${checkIn}`, checkOut && `check-out until ${checkOut}`].filter(Boolean).join(', ')}</dd></div>}
        <div><dt><Icon name="card" size="sm" />Payment</dt><dd>{booked ? 'Paid in full by card when you booked.' : 'You pay the full price now, by card. Your bank holds it, and we take it once the property confirms.'}</dd></div>
        <div><dt><Icon name="building" size="sm" />At the {host}</dt><dd className="t-num">{at ? `${at.currency} ${fromMinor(at.amount, at.currency)} in local taxes or fees, paid at the ${host}, not to us.` : 'Tourist tax, if the city charges one, is paid at the property.'}</dd></div>
        {plan.board && <div><dt><Icon name="coffee" size="sm" />Meals</dt><dd>{plan.board}</dd></div>}
        <div><dt><Icon name="change" size="sm" />Changes</dt><dd>Date changes depend on the {host}. Contact us with your booking reference and we’ll ask.</dd></div>
        {(plan.conditions ?? []).map((c, i) => <div key={`${c.title}-${i}`}><dt><Icon name="info" size="sm" />{c.title || 'Terms'}</dt><dd>{c.body}</dd></div>)}
      </dl>
    </div>
  );
}
