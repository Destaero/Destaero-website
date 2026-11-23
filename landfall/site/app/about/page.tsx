/* =====================================================================
   travel-booking, Landfall (working name, a placeholder): About
   Group H. Kasa text styles in a 680 column under a 21:9 water photo.
   Copy: landfall/content/copy.md, About (interim body from scope facts).
   Round 5 (refine-r5.md 4.4 and 12, item 17): Graphik only, the H2s are
   reading-page heads (t-section), a link to the Help Center.
   ===================================================================== */
import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import Photo from '@/components/ui/Photo';
import { staysOpen } from '@/server/env';

export const metadata: Metadata = {
  title: 'About us',
  description: 'Landfall is a place to search, book and keep flights and stays, with every price shown as a full total and card payments by Stripe.'
};

export default function AboutPage() {
  /* stays can be booked only once the supplier switches them on (refine-r5.md 9.2): the page says so */
  const open = staysOpen();
  return (
    <div className="t-page t-about">
      <div className="l-container">
        <Photo name="pages/wing-over-mountains" priority alt="An airliner's wing over green mountain ridges, white clouds in a blue sky above" sizes="(min-width: 1312px) 1248px, 94vw" className="x-banner" fx={50} fy={50} />
      </div>
      <article className="l-narrow x-read">
        <h1 className="t-display t-h1">About Landfall</h1>
        <p className="t-lead">Search, book and keep your flights and stays in one place.</p>
        {/* CLIENT COPY REQUIRED: the company story, in the client's own words, replaces this interim body (scope facts only). */}
        <h2 className="t-section">What you can book</h2>
        <p>{open ? 'Flights and stays: hotels, apartments and more.' : 'Flights today, and stays (hotels, apartments and more) once they open on Landfall.'} Search flights by where you’re leaving from, where you’re going, your dates, how many people are traveling and the cabin you want. Search stays by city, dates, guests and rooms. Results show the total price, and you can filter and sort them until the right one is at the top.</p>
        <h2 className="t-section">How booking works</h2>
        <p>Choose a flight and fare, or a stay and room, and add the travelers’ details. Just before you pay, we check the price and availability again with the airline or property, so you book what’s really there. You pay by card through Stripe. Your confirmation, booking reference and itinerary come to you by email.</p>
        <h2 className="t-section">Your trips, in one place</h2>
        <p>With an account, Trips keeps your upcoming and past bookings, their references and the travel documents the airline issues, on your phone or your computer.</p>
        <h2 className="t-section">Talk to us</h2>
        <p>Call <a className="a-link" href={SITE.phoneHref}>{SITE.phone}</a> or email <a className="a-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>. If it’s about a trip, have your booking reference ready. Answers to the most common questions are in the <a className="a-link" href="/help">Help Center</a>.</p>
      </article>
    </div>
  );
}
