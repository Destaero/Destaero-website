/* =====================================================================
   Landfall (working name, a placeholder): the booking step line
   Round 3, Developer B (round3-spec.md B3, B4, B8). Three steps drawn
   as the landfall line (styles: .b-steps). Done steps link back where a
   URL exists; the current step carries aria-current="step".
   Round 4 (refine-r4.md 12, item 6): a done step shows a 14px tick in
   navy before its label (labels unchanged). Shown on flight details,
   travelers, guests and checkout.
   Flights: Choose your fare, Travelers, Pay. Stays: Choose your room,
   Guests, Pay.
   ===================================================================== */
import Link from 'next/link';
import Icon from '@/components/ui/Icon';

export type BookingStep = { label: string; href?: string };

export default function Steps({ steps, current }: { steps: BookingStep[]; current: number }) {
  return (
    <ol className="b-steps" aria-label="Booking steps">
      {steps.map((s, i) => {
        if (i < current) {
          const body = <><Icon name="tick" size="sm" className="b-steps__tick" />{s.label}<span className="sr-only">, done</span></>;
          return <li key={s.label} className="is-done">{s.href ? <Link prefetch={false} href={s.href}>{body}</Link> : <span>{body}</span>}</li>;
        }
        if (i === current) return <li key={s.label} className="is-current" aria-current="step"><span>{s.label}</span></li>;
        return <li key={s.label}><span>{s.label}</span></li>;
      })}
    </ol>
  );
}
