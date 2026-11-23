/* GET /api/flights/offers/<id>/extras[?fare=light]
   Round 6 (FARES): the extra bags the airline sells with each fare of this itinerary (or only the
   fare asked for), with their price, weight and size limits, by fare tier: { fares: { light: ExtraBag[] | null, ... } }.
   null for a fare means the airline couldn't be asked just now; [] means it sells none.
   Read only, so no CSRF check; rate limited like the fare check. */
import { ok, rateLimit, route } from '@/server/http';
import { fareExtras } from '@/server/flights';
import { conflict } from '@/server/errors';
import { isFare } from '@/lib/travel/flights';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

export const GET = route<{ id: string }>(async (ctx, { id }) => {
  await rateLimit(ctx, 'fare-extras', 30, 60);
  const fare = new URL(ctx.req.url).searchParams.get('fare');
  const fares = await fareExtras(id, isFare(fare) ? fare : undefined);
  if (!fares) throw conflict('offer_expired');
  return ok({ fares });
});
