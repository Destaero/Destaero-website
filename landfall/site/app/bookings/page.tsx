/* Trips (group H; round 6: Booked and Saved, ?tab=saved). Copy: landfall/content/copy.md, My bookings. noindex (layout).
   MyBookings reads the tab from the URL (useSearchParams), so it renders inside Suspense with the same skeleton. */
import { Suspense } from 'react';
import type { Metadata } from 'next';
import { MyBookings } from '@/components/account/Bookings';

export const metadata: Metadata = { title: 'Trips' };

function Loading() {
  return (
    <div className="l-container b-dash">
      <h1 className="t-page">Trips</h1>
      <div className="b-loading" role="status"><span className="sr-only">Loading your trips</span><span className="a-skel b-loading__tabs" aria-hidden="true" /><span className="a-skel b-loading__card" aria-hidden="true" /></div>
    </div>
  );
}

export default function Page() { return <div className="t-page t-bookings"><Suspense fallback={<Loading />}><MyBookings /></Suspense></div>; }
