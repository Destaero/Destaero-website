/* GET /api/hotels/search?place&checkin&checkout&adults&children&rooms
   Hotel results: each hotel with its cheapest rate for the stay, all rooms, taxes included.
   503 stays_not_enabled when the supplier refuses the account (the page says Stays are coming soon). */
import { ok, rateLimit, route } from '@/server/http';
import { searchStays } from '@/server/stays';
import { SupplyError, unavailable, unprocessable } from '@/server/errors';
import { parseStaySearch } from '@/lib/travel/hotels';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export const GET = route(async (ctx) => {
  const q = Object.fromEntries(new URL(ctx.req.url).searchParams.entries());
  const parsed = parseStaySearch(q);
  if (!parsed || !parsed.complete || !parsed.search.place) throw unprocessable('invalid_search');
  await rateLimit(ctx, 'stay-search', 20, 60);
  try {
    return ok({ results: await searchStays(parsed.search) });
  } catch (e) {
    /* the supplier refuses this account (Stays not switched on yet, or a revoked token): an honest
       "coming soon" in the browser instead of a retry that cannot succeed. Logged loudly in duffel.ts. */
    if (e instanceof SupplyError && e.detail.reason === 'access_denied') throw unavailable('stays_not_enabled');
    throw e;
  }
});
