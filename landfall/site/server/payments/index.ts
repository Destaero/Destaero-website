/* =====================================================================
   Landfall server: payments (round 7)
   The one place the booking code takes payments from. New payments go
   to Stripe when its keys are set, else to the test card while every
   booking is a test booking (server/env.ts paymentsMode); without
   either, checkout is unavailable. An existing payment always goes back
   to the provider that made it (test card ids start with test_pi_).
   ===================================================================== */
import 'server-only';
import type Stripe from 'stripe';
import { paymentsMode } from '@/server/env';
import { unavailable } from '@/server/errors';
import * as stripe from './stripe';
import * as test from './test';

export const providerOf = (intentId: string): 'stripe' | 'test' => (test.isTestIntent(intentId) ? 'test' : 'stripe');

export async function createAuthorization(p: Parameters<typeof stripe.createAuthorization>[0]): Promise<Stripe.PaymentIntent> {
  const mode = paymentsMode();
  if (mode === 'stripe') return stripe.createAuthorization(p);
  if (mode === 'test') return test.createAuthorization(p);
  throw unavailable('payments_unavailable');
}
export const retrieveIntent = (id: string) => (test.isTestIntent(id) ? test.retrieveIntent(id) : stripe.retrieveIntent(id));
export const captureIntent = (id: string) => (test.isTestIntent(id) ? test.captureIntent(id) : stripe.captureIntent(id));
export const releaseIntent = (id: string) => (test.isTestIntent(id) ? test.releaseIntent(id) : stripe.releaseIntent(id));
export { cardOf } from './stripe';
export { authorizeTest } from './test';
