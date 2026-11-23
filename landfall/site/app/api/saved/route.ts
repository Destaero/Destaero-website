/* /api/saved (signed in): Trips > Saved, the flights, stays and places a customer hearts
   GET     the list, newest first (at most 200)
   POST    { kind, key, payload }: save one (already saved: the row kept before)
   DELETE  ?kind=<flight|stay|destination>&key=<key>: remove one (removing what isn't saved is fine)
   Payloads are checked field by field in server/saved.ts. */
import { ok, rateLimit, readJson, readQuery, route } from '@/server/http';
import { requireUser } from '@/server/auth';
import { addSaved, listSaved, removeSaved, savedInput, savedKey } from '@/server/saved';

export const dynamic = 'force-dynamic';

export const GET = route(async () => ok({ items: await listSaved(await requireUser()) }));

export const POST = route(async (ctx) => {
  const u = await requireUser();
  await rateLimit(ctx, 'saved', 120, 600, u.id);
  return ok({ item: await addSaved(u, await readJson(ctx.req, savedInput)) }, 201);
});

export const DELETE = route(async (ctx) => {
  const u = await requireUser();
  await rateLimit(ctx, 'saved', 120, 600, u.id);
  const { kind, key } = readQuery(ctx.req, savedKey);
  await removeSaved(u, kind, key);
  return ok({ deleted: true });
});
