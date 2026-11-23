/* /api/account/details (signed in): the fuller profile (round 6)
   GET    { details, summary: { memberSince, trips, saved } }
   PATCH  any of { basic, emergency, address, security, documents, flight, loyalty, comms }
          (server/validation.ts accountDetailsPatch): each block sent replaces the saved one,
          null clears it. Answers { details }.
   Identity numbers (passport, Known Traveler Number, Redress) are accepted on PATCH only and
   come back as their last few characters (numberEnding, ktnEnding, redressEnding), never whole. */
import { ok, rateLimit, readJson, route } from '@/server/http';
import { requireUser } from '@/server/auth';
import { getAccountDetails, updateAccountDetails } from '@/server/accounts';
import { accountDetailsPatch } from '@/server/validation';

export const dynamic = 'force-dynamic';

export const GET = route(async () => ok(await getAccountDetails(await requireUser())));

export const PATCH = route(async (ctx) => {
  const u = await requireUser();
  await rateLimit(ctx, 'account-details', 60, 600, u.id);
  const v = await readJson(ctx.req, accountDetailsPatch);
  return ok({ details: await updateAccountDetails(u, v) });
});
