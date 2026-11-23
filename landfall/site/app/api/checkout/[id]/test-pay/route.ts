/* POST /api/checkout/<booking id>/test-pay { guestKey? }
   Round 7: the test card's "pay". Only while checkout runs on the test card (server/env.ts testPayments:
   no Stripe keys, and a Duffel test token or the simulated catalogue): authorises this checkout's test
   payment, as Stripe would once a card is confirmed. Nothing is charged anywhere. The browser then calls
   POST /api/checkout/<id>/complete as usual. Answers { authorized }; 404 when the test card is off. */
import { z } from 'zod';
import { notFound } from '@/server/errors';
import { ok, rateLimit, readJson, route } from '@/server/http';
import { supplierLive, testPayments } from '@/server/env';
import { checkoutFor } from '@/server/bookings/access';
import { authorizeTest } from '@/server/payments';

export const dynamic = 'force-dynamic';

const Body = z.object({ guestKey: z.string().max(100).optional() });

export const POST = route<{ id: string }>(async (ctx, { id }) => {
  await rateLimit(ctx, 'checkout-test-pay', 30, 600);
  if (!testPayments()) throw notFound();
  const { guestKey } = await readJson(ctx.req, Body);
  const b = await checkoutFor(id, guestKey);
  if (supplierLive(b.supplier)) throw notFound();
  return ok({ authorized: await authorizeTest(b.id) });
});
