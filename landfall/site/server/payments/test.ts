/* =====================================================================
   Landfall server: the test card (round 7)
   Checkout's payment while Stripe has no keys and every booking is a
   test booking (server/env.ts testPayments). It answers the same calls as
   server/payments/stripe.ts with PaymentIntent-shaped objects, so
   checkout, fulfilment, the webhook safety net and the scheduled job run
   their usual path. The state lives in the booking's payments row
   (provider 'test', intent id test_pi_<booking id>):
     requires_payment -> the test "pay" (authorizeTest) -> authorized
     authorized -> captured when the booking is confirmed, or cancelled
   Nothing is charged anywhere: there is no card and no money. The
   intent's livemode is always false, so fulfilment refuses to pair it
   with a live supplier.
   ===================================================================== */
import 'server-only';
import type Stripe from 'stripe';
import { adminDb } from '@/server/db/supabase';
import type { PaymentRow, PaymentStatus } from '@/server/db/types';

const PREFIX = 'test_pi_';
export const isTestIntent = (id: string) => id.startsWith(PREFIX);
/* what the receipt, the booking page and the email show: "Test card ending 4242" */
export const TEST_CARD = { brand: 'Test card', last4: '4242' } as const;

const STATUS: Record<PaymentStatus, Stripe.PaymentIntent.Status> = {
  requires_payment: 'requires_payment_method', authorized: 'requires_capture', captured: 'succeeded',
  cancelled: 'canceled', failed: 'canceled', refunded: 'succeeded', partially_refunded: 'succeeded'
};

type Shape = { id: string; bookingId: string; reference?: string; amount: number; currency: string; status: Stripe.PaymentIntent.Status; card?: { brand: string; last4: string } | null };
/* the few PaymentIntent fields the booking code reads */
function intent(s: Shape): Stripe.PaymentIntent {
  return {
    id: s.id, object: 'payment_intent', amount: s.amount, currency: s.currency.toLowerCase(), status: s.status,
    livemode: false, client_secret: `${s.id}_secret_test`, capture_method: 'manual',
    metadata: { booking_id: s.bookingId, ...(s.reference ? { reference: s.reference } : {}) },
    latest_charge: s.card ? { payment_method_details: { card: { brand: s.card.brand, last4: s.card.last4 } } } : null
  } as unknown as Stripe.PaymentIntent;
}

async function row(id: string): Promise<PaymentRow> {
  const { data, error } = await adminDb().from('payments').select('*').eq('intent_id', id).maybeSingle();
  if (error) throw new Error(`payments.read: ${error.message}`);
  if (!data) throw new Error(`test payment ${id} not found`);
  return data;
}
const fromRow = (p: PaymentRow) => intent({
  id: p.intent_id, bookingId: p.booking_id, amount: p.amount, currency: p.currency, status: STATUS[p.status],
  card: p.card_last4 ? { brand: p.card_brand ?? TEST_CARD.brand, last4: p.card_last4 } : null
});

/* one intent per booking: the id comes from the booking, so a retry makes the same one
   (checkout's authorize() then writes the payments row, ignoring a duplicate) */
export async function createAuthorization(p: { bookingId: string; reference: string; amount: number; currency: string }): Promise<Stripe.PaymentIntent> {
  return intent({ id: `${PREFIX}${p.bookingId.replace(/-/g, '')}`, bookingId: p.bookingId, reference: p.reference, amount: p.amount, currency: p.currency, status: 'requires_payment_method' });
}

export const retrieveIntent = async (id: string) => fromRow(await row(id));

/* the callers record captured or cancelled themselves; these answer what the intent would be afterwards */
export async function captureIntent(id: string): Promise<Stripe.PaymentIntent.Status> {
  const s = (await row(id)).status;
  return s === 'cancelled' || s === 'failed' ? 'canceled' : s === 'requires_payment' ? 'requires_payment_method' : 'succeeded';
}
export async function releaseIntent(id: string): Promise<Stripe.PaymentIntent.Status> {
  const s = (await row(id)).status;
  return s === 'captured' || s === 'refunded' || s === 'partially_refunded' ? 'succeeded' : 'canceled';
}

/* the customer's "pay" with the test card: authorised, as Stripe would be after the card is confirmed.
   Only while the booking still waits for payment; answers whether its payment is now authorised. */
export async function authorizeTest(bookingId: string): Promise<boolean> {
  const db = adminDb();
  const { data: b } = await db.from('bookings').select('status').eq('id', bookingId).maybeSingle();
  const { data: pay } = await db.from('payments').select('*').eq('booking_id', bookingId).eq('provider', 'test').order('created_at', { ascending: false }).limit(1).maybeSingle();
  if (!b || !pay) return false;
  if (pay.status !== 'requires_payment') return pay.status === 'authorized' || pay.status === 'captured';
  if (b.status !== 'pending_payment') return false;
  const { data, error } = await db.from('payments')
    .update({ status: 'authorized', authorized_at: new Date().toISOString(), card_brand: TEST_CARD.brand, card_last4: TEST_CARD.last4 })
    .eq('id', pay.id).eq('status', 'requires_payment').select('id');
  if (error) throw new Error(`payments.authorize_test: ${error.message}`);
  return !!data?.length || (await row(pay.intent_id)).status === 'authorized';
}
