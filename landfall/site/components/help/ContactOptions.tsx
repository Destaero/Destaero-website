/* =====================================================================
   Landfall (working name, a placeholder): Help Center contact options
   Round 5 (refine-r5.md 10.3 to 10.5).
   - ContactOptions: call, email or send a message. Boxes in a row at
     1025 and up on the hub (stacked below); `rows` for the topic and
     article asides. The phone and email come from lib/site.ts only. No
     support hours are shown until the client gives them.
   - QuickCards: the hub's two link cards under the search, "Find your
     booking" (its line changes when signed in) and "Contact us". A
     client component for that one line: useSession() renders signed out
     until it knows, so server and first client render match.
   ===================================================================== */
'use client';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { SITE } from '@/lib/site';
import { useSession } from '@/lib/session';

export default function ContactOptions({ rows, headingLevel = 3 }: { rows?: boolean; headingLevel?: 3 | 4 }) {
  const H = headingLevel === 3 ? 'h3' : 'h4';
  return (
    <ul className={['hc-contact', rows ? '-rows' : ''].filter(Boolean).join(' ')}>
      <li className="hc-contact__opt">
        <Icon name="phone-duo" size="spot-lg" />
        <H className="hc-contact__title">Call us</H>
        <a className="hc-contact__value t-num" href={SITE.phoneHref} aria-label={`Call ${SITE.phone}`}>{SITE.phone}</a>
        <p className="hc-contact__hours">{SITE.phoneHours}</p>
      </li>
      <li className="hc-contact__opt">
        <Icon name="mail-duo" size="spot-lg" />
        <H className="hc-contact__title">Email us</H>
        <a className="hc-contact__value" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        <p className="hc-contact__hours">{SITE.emailReply}</p>
      </li>
      <li className="hc-contact__opt">
        <Icon name="chat-duo" size="spot-lg" />
        <H className="hc-contact__title">Send us a message</H>
        <Link prefetch={false} className="hc-contact__value" href="/contact">Open the form</Link>
      </li>
    </ul>
  );
}

export function QuickCards() {
  const { user } = useSession();
  return (
    <ul className="hc-quick">
      <li>
        <Link prefetch={false} className="hc-quick__card" href="/bookings">
          <Icon name="ticket-duo" size="spot-xl" />
          <span className="hc-quick__text">
            <span className="hc-quick__title">Find your booking</span>
            <span className="hc-quick__line">{user ? 'Your upcoming and past trips, with their references.' : 'Sign in to see Trips, or use the booking reference in your confirmation email.'}</span>
          </span>
          <Icon name="chev-r" className="hc-quick__caret" />
        </Link>
      </li>
      <li>
        <a className="hc-quick__card" href="#contact">
          <Icon name="headset-duo" size="spot-xl" />
          <span className="hc-quick__text">
            <span className="hc-quick__title">Contact us</span>
            <span className="hc-quick__line">Call, email or send a message with your booking reference.</span>
          </span>
          <Icon name="chev-r" className="hc-quick__caret" />
        </a>
      </li>
    </ul>
  );
}
