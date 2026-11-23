-- =====================================================================
-- Landfall, round 7: the test card
-- While Stripe has no keys and every booking is a test booking (a Duffel
-- test token or the simulated catalogue), checkout pays with a test card
-- (server/payments/test.ts). Its payments rows say provider 'test' and
-- intent ids start with test_pi_. Nothing is charged anywhere. The server
-- never pairs a test payment with a live supplier (server/env.ts
-- testPayments, and fulfil's live-mode check).
-- =====================================================================

-- the inline check from the core schema, named by Postgres
alter table public.payments drop constraint if exists payments_provider_check;
alter table public.payments add constraint payments_provider_check check (provider in ('stripe', 'test'));

-- a test payment always has a test intent id, and only a test payment does
alter table public.payments add constraint payments_test_intent_check
  check ((provider = 'test') = (intent_id like 'test\_pi\_%'));
