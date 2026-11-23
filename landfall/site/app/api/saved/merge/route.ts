/* POST /api/saved/merge { items: [{ kind, key, payload }] } (signed in, at most 100 items)
   The saves a browser kept while signed out join the account, once, at sign-in. Already saved
   items are skipped and the account's cap of 200 holds. Answers the account's whole list. */
import { ok, rateLimit, readJson, route } from '@/server/http';
import { requireUser } from '@/server/auth';
import { mergeSaved, savedMerge } from '@/server/saved';

export const dynamic = 'force-dynamic';

export const POST = route(async (ctx) => {
  const u = await requireUser();
  await rateLimit(ctx, 'saved-merge', 10, 600, u.id);
  const { items } = await readJson(ctx.req, savedMerge);
  return ok(await mergeSaved(u, items));
});
