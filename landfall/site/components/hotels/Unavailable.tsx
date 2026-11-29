'use client';
/* =====================================================================
   travel-booking, Landfall: a stay page the supplier won't serve
   The hotel detail page (app/hotels/[hotel]/page.tsx) draws this when
   the stays supplier refuses or doesn't answer, instead of an error
   page. Same card as the results page's panels (hotels.css .h-empty).
   - soon: the supplier hasn't switched Stays on for this account
     (Duffel 401/403), so a retry can't work; send people to flights.
   - busy: rate limit, outage or timeout; a retry may work.
   Copy: landfall/content/copy.md, Stays results (coming soon, failed).
   ===================================================================== */
import { useRouter } from 'next/navigation';
import { destinationPhoto } from '@/lib/data/destinations';
import Photo from '@/components/ui/Photo';
import { Button, ButtonLink } from '@/components/ui/Button';
import { setSearch } from '@/components/search/store';
import { AIRPORTS } from '@/lib/data/places';
import { DEFAULT_ORIGIN } from '@/lib/site';

/* FIX1: "Search flights" carries the stay's city and dates over to a flight search, so nothing is typed twice.
   Unknown city: the home search on the Flights tab. adults: the stay's adults travel too (1 to 9, Duffel's limit). */
export function flightsFor(city?: string, checkin?: string, checkout?: string, adults = 1): { href: string; label: string } {
  const to = city ? AIRPORTS.find((a) => a.city === city && a.city !== DEFAULT_ORIGIN.city) : undefined;
  if (!to) return { href: '/', label: 'Search flights' };
  const from = AIRPORTS.find((a) => a.city === DEFAULT_ORIGIN.city)?.code ?? 'LHR';
  const q = checkin && checkout
    ? `from=${from}&to=${to.code}&depart=${checkin}&return=${checkout}&adults=${Math.min(Math.max(adults, 1), 9)}&children=0&infants=0&cabin=economy`
    : `from=${from}&to=${to.code}`;
  return { href: `/flights?${q}`, label: `Search flights to ${city}` };
}

/* photo, level, titleId: the home page's Stays mode shows the "soon" card inside its Deals section
   (refine-r5.md 9.11) with its own photo and an H2, since the hero holds the page's H1.
   title, line: the home card words its own heading, so it doesn't repeat the stays promo above it */
export default function StayUnavailable({ kind, city, photo: own, level = 'h1', titleId, title, line, checkin, checkout }: { kind: 'soon' | 'busy'; city?: string; photo?: string; level?: 'h1' | 'h2' | 'h3'; titleId?: string; title?: string; line?: string; checkin?: string; checkout?: string }) {
  const router = useRouter();
  /* FIX1: "soon" shows the wing photo (it points to flights), sharp at every width */
  const photo = own ? { image: own } : kind === 'soon' ? { image: 'pages/window-wing-coast' } : destinationPhoto(city || 'Lisbon');
  const H = level;
  return (
    <div className="l-container h-unavail">
      <div className="m-card h-empty">
        <Photo name={photo?.image ?? 'pages/quay-colunas'} alt="" sizes="(min-width: 1025px) 440px, (min-width: 641px) 45vw, 100vw" className="h-empty__photo" fx={50} fy={55} />
        <div className="h-empty__text">
          {kind === 'soon' ? (
            <>
              <H className="t-section" id={titleId}>{title ?? 'Stays are coming soon'}</H>
              <p className="t-body t-muted">{line ?? 'You can’t book stays on Destaero yet. Flights are open now, and the price you see is what you pay.'}</p>
              <div className="h-empty__actions">
                {(() => { const f = flightsFor(city, checkin, checkout); return <ButtonLink href={f.href} onClick={() => setSearch({ tab: 'flights' })} arrow>{f.label}</ButtonLink>; })()}
              </div>
            </>
          ) : (
            <>
              <h1 className="t-section">We couldn’t check this stay just now</h1>
              <p className="t-body t-muted">The property didn’t answer in time. Try again in a moment.</p>
              <div className="h-empty__actions">
                <Button onClick={() => router.refresh()} arrow>Try again</Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
