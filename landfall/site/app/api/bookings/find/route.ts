/* POST /api/bookings/find { reference, email }
   "Find your booking" on Trips: the booking reference and the email it was made with. Found:
   { reference, access: 'guest', key } (the guest view's key), 'owner' (the signed-in owner) or
   'sign-in' (it is in an account: sign in to that account). Anything else: 404 booking_not_found,
   the same whichever half was wrong. Rate-limited per visitor (10 in 15 minutes) and per
   reference (10 an hour), so neither a reference nor an email can be guessed by trying. */
import { z } from 'zod';
import { fail, ok, rateLimit, readJson, route } from '@/server/http';
import { getUser } from '@/server/auth';
import { email } from '@/server/validation';
import { sha256 } from '@/server/crypto';
import { log } from '@/server/log';
import { lookupBooking } from '@/server/bookings/lookup';

export const dynamic = 'force-dynamic';

const Body = z.strictObject({
  reference: z.string().trim().transform((s) => s.replace(/[\s-]/g, '').toUpperCase()).pipe(z.string().regex(/^[A-Z0-9]{6}$/, 'six letters and digits')),
  email
});

export const POST = route(async (ctx) => {
  await rateLimit(ctx, 'booking-find', 10, 900);
  const { reference, email: address } = await readJson(ctx.req, Body);
  await rateLimit(ctx, 'booking-find-ref', 10, 3600, sha256(`ref:${reference}`).slice(0, 32));
  const found = await lookupBooking(reference, address, await getUser());
  log.info('booking.lookup', { requestId: ctx.requestId, outcome: found.found ? found.access : 'not_found' });
  if (!found.found) return fail('booking_not_found', 404);
  return ok(found);
});
