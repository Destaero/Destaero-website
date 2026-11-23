/* =====================================================================
   Landfall (working name, a placeholder): questions before you book
   Round 5 (design/refine-r5.md 9.10): six questions per mode, then a link
   to the Help Center. "How booking works" moved to the Help Center hub
   (components/help/HowSteps.tsx) and its trust row became the "Why book
   with Landfall?" panel (components/home/Why.tsx).
   FAQs: Kasa's hairline accordion in one 840 column, single open, ids
   faq-<slug> for links from elsewhere. A hash that names a flight
   question switches to Flights and opens it.
   Copy: round3-spec.md A10, word for word.
   ===================================================================== */
'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import SectionHead from '@/components/ui/SectionHead';
import { ModeSwap, useMode } from '@/components/home/Mode';
import { getSearch, setSearch } from '@/components/search/store';

/* ---------- FAQs ---------- */
type Faq = { id: string; q: string; a: React.ReactNode };
const FAQS: Record<'flights' | 'hotels', Faq[]> = {
  flights: [
    { id: 'faq-taxes', q: 'Does the price include taxes and fees?', a: 'Yes. Every fare shows the total for all travelers with taxes and fees included. The price per traveler sits under it.' },
    { id: 'faq-bags', q: 'What can I take on board?', a: 'It depends on the fare. Each fare lists its cabin bag and checked bags before you choose it.' },
    { id: 'faq-change', q: 'Can I change or cancel my flight?', a: 'Each fare shows its change and refund rules before you pay. Booked flights can be managed in Trips where the airline allows it.' },
    { id: 'faq-price-changed', q: 'Why did the price change before I paid?', a: 'Airlines can change a fare at any time. We check it again just before payment and show you the new total, so you can continue or go back.' },
    { id: 'faq-eticket', q: 'When do I get my e-ticket?', a: 'Usually within a few minutes of paying. It comes by email and is saved in Trips.' },
    { id: 'faq-contact', q: 'How do I contact you about a booking?', a: <>Call, email or write to us with your booking reference: <Link prefetch={false} className="a-link" href="/help#contact">see the contact options</Link>.</> }
  ],
  hotels: [
    { id: 'faq-h-whole-stay', q: 'Is the price for the whole stay?', a: 'Yes. The total covers every night for your room and guests, with taxes and fees included. The nightly price sits under it.' },
    { id: 'faq-h-free-cancellation', q: 'What does free cancellation mean?', a: "You can cancel without a charge until the date shown on the rate. After that, the property's cancellation terms apply." },
    { id: 'faq-h-breakfast', q: 'Is breakfast included?', a: 'Only on rates that say so. Each room lists what its rate includes.' },
    { id: 'faq-h-check-in', q: 'When can I check in?', a: 'Check-in and check-out times are on each property’s page under House rules.' },
    /* the catalogue's house rules say a local tourist tax, if the city charges one, is paid at the hotel (mock-catalogue.md, Default house rules);
       the build shows no deposits, so the answer names none (as the Help Center's stay prices article) */
    { id: 'faq-h-pay', q: 'Do I pay now or at the property?', a: 'You pay now by card through Stripe. Some cities charge a local tourist tax, paid at the property; the property’s page says so when they do.' },
    { id: 'faq-h-contact', q: 'How do I contact you about a booking?', a: <>Call, email or write to us with your booking reference: <Link prefetch={false} className="a-link" href="/help#contact">see the contact options</Link>.</> }
  ]
};

function FaqList({ mode, open, setOpen }: { mode: 'flights' | 'hotels'; open: string | null; setOpen: (id: string | null) => void }) {
  return (
    <ul className="m-faq">
      {FAQS[mode].map((f) => {
        const isOpen = open === f.id;
        return (
          <li key={f.id} id={f.id} className={`m-faq__item${isOpen ? ' is-open' : ''}`}>
            <h3 className="m-faq__h">
              <button type="button" className="m-faq__btn" aria-expanded={isOpen} aria-controls={`${f.id}-a`} onClick={() => setOpen(isOpen ? null : f.id)}>
                <span>{f.q}</span><Icon name={isOpen ? 'minus' : 'plus'} />
              </button>
            </h3>
            <div className="m-faq__a" id={`${f.id}-a`} role="region" aria-label={f.q} hidden={!isOpen}><p>{f.a}</p></div>
          </li>
        );
      })}
    </ul>
  );
}

export function Faqs() {
  const mode = useMode();
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    const on = () => {
      const id = location.hash.slice(1);
      if (!id.startsWith('faq-')) return;
      const flights = FAQS.flights.some((f) => f.id === id);
      if (flights && getSearch().tab !== 'flights') setSearch({ tab: 'flights' });
      setOpen(id);
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'center' }), 80);
    };
    on();
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return (
    <section className="o-sec o-faqs" id="faqs" aria-labelledby="faqs-title">
      <div className="l-container">
        <div className="o-faqs__col">
          <SectionHead id="faqs-title" titleClass="o-faqs__title" title="Questions before you book"
            more={{ href: mode === 'hotels' ? '/help/stays' : '/help/flights', label: 'More answers', aria: 'More answers in the Help Center' }} />
          <ModeSwap flights={<FaqList mode="flights" open={open} setOpen={setOpen} />} hotels={<FaqList mode="hotels" open={open} setOpen={setOpen} />} />
        </div>
      </div>
    </section>
  );
}
