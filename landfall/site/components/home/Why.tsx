/* =====================================================================
   Landfall (working name, a placeholder): "Why book with Landfall?"
   Round 5 (design/refine-r5.md 9.4). One shade panel led by a photo, with
   four promises the build keeps today in a 2 by 2 list: the total up
   front, the price checked before you pay, the card charged only once the
   airline or property confirms (server/payments/stripe.ts authorises at
   Pay and captures after confirmation), and help with every booking.
   It replaces round 3's trust row. Only "Visit the Help Center" links.
   1025 and up: photo 40% beside the list; 641 to 1024: photo on top
   16:7; 390: photo 16:9 over four rows with hairlines.
   ===================================================================== */
'use client';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Photo, { hasPhoto } from '@/components/ui/Photo';
import { ModeSwap } from '@/components/home/Mode';
import SectionHead from '@/components/ui/SectionHead';
import type { IconName } from '@/components/chrome/Sprite';

type Item = { icon: IconName; title: string; line: React.ReactNode };
const help = <> <Link prefetch={false} className="a-link" href="/help">Visit the Help Center</Link></>;
const ITEMS: Record<'flights' | 'hotels', Item[]> = {
  flights: [
    { icon: 'receipt-duo', title: 'The total, up front', line: 'Every fare is the total for everyone on the booking, with nothing added at checkout.' },
    { icon: 'seal-duo', title: 'Checked before you pay', line: 'We confirm the fare with the airline just before payment. If it changed, you decide.' },
    { icon: 'shield-duo', title: 'Charged once it’s confirmed', line: 'Your card goes to Stripe, and we take the payment only when the airline confirms.' },
    { icon: 'headset-duo', title: 'Help with every booking', line: <>Call, email or write to us with your booking reference.{help}</> }
  ],
  hotels: [
    { icon: 'receipt-duo', title: 'The whole stay, priced', line: 'Every rate covers all nights, rooms and guests, with nothing added at checkout.' },
    { icon: 'seal-duo', title: 'Confirmed before you pay', line: 'We check the room with the property just before payment.' },
    { icon: 'shield-duo', title: 'Charged once it’s confirmed', line: 'Your card goes to Stripe, and we take the payment only when the property confirms.' },
    { icon: 'headset-duo', title: 'Help with every booking', line: <>Call, email or write to us with your booking reference.{help}</> }
  ]
};

/* why/wing-over-clouds (refine-r5.md 11.4): 4:3, shown 16:9 at 390 and 16:7 at 641 to 1024 by its focal point */
const PHOTO = { name: 'why/wing-over-clouds', fx: 50, fy: 55 };

function List({ mode }: { mode: 'flights' | 'hotels' }) {
  return (
    <ul className="m-why__list">
      {ITEMS[mode].map((it) => (
        <li key={it.title} className="m-why__item">
          <Icon name={it.icon} size="spot-lg" />
          <span className="m-why__body">
            <strong className="m-why__title">{it.title}</strong>
            <span className="m-why__line">{it.line}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Why({ staysOpen = true }: { staysOpen?: boolean }) {
  const photo = hasPhoto(PHOTO.name) ? PHOTO : null;
  return (
    <section className="o-sec o-why" id="why" aria-labelledby="why-title">
      <div className="l-container">
        <SectionHead id="why-title" title="Why book with Landfall?" />
        <div className="m-why">
          {photo && <Photo name={photo.name} alt="" fx={photo.fx} fy={photo.fy} className="m-why__photo" sizes="(min-width: 1025px) 500px, 100vw" />}
          <ModeSwap className="m-why__swap" flights={<List mode="flights" />} hotels={<List mode={staysOpen ? 'hotels' : 'flights'} />} />
        </div>
      </div>
    </section>
  );
}
