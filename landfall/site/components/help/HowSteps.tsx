/* =====================================================================
   Landfall (working name, a placeholder): "How booking works", help hub
   Round 5 (refine-r5.md 10.3 item 6). The round-3 flight steps with the
   landfall line, moved here from the home page (components/home/
   HowBooking.tsx; moved, not shared). One line across four stops, the
   last the landing dot, drawn once in view (1200ms --ease-reveal), the
   dots fading in on arrival. At 390 the line runs down the left, the
   itinerary timeline's language. Reduced motion: drawn.
   Copy: round3-spec.md A8, word for word.
   ===================================================================== */
'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import SectionHead from '@/components/ui/SectionHead';
import type { IconName } from '@/components/chrome/Sprite';
import { prefersReducedMotion } from '@/lib/client';

type Step = { icon: IconName; title: string; text: string };
const STEPS: Step[] = [
  { icon: 'search', title: 'Search', text: 'Pick a route and dates. Every fare shows the total for all travelers.' },
  { icon: 'ticket', title: 'Choose your fare', text: 'Compare what each fare includes: bags, changes, refunds and seats.' },
  { icon: 'card', title: 'Pay by card', text: 'Your card goes through Stripe. We check the price with the airline just before you pay.' },
  { icon: 'plane', title: 'Travel', text: 'Your e-tickets arrive by email and stay in Trips.' }
];

export default function HowSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) { setDrawn(true); return; }
    const io = new IntersectionObserver((en) => { if (en.some((e) => e.isIntersecting)) { setDrawn(true); io.disconnect(); } }, { rootMargin: '0px 0px -15% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="hc-how" aria-labelledby="hc-how-h">
      <SectionHead id="hc-how-h" title="How booking works" sub="From your search to the e-ticket in your inbox"
        more={{ href: '/help/flights/how-to-book-a-flight', label: 'Read the full guide' }} />
      <div ref={ref} className={`hc-how__line${drawn ? ' is-drawn' : ''}`}>
        <span className="hc-how__rule" aria-hidden="true" />
        <ol className="hc-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="hc-steps__step" style={{ ['--i' as string]: i } as React.CSSProperties}>
              <span className={`hc-steps__dot${i === STEPS.length - 1 ? ' -land' : ''}`} aria-hidden="true" />
              <Icon name={s.icon} />
              <h3 className="hc-steps__title">{s.title}</h3>
              <p className="hc-steps__text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
