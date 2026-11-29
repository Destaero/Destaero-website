# Landfall: current site map for phase two (AI trip planner, seasonal themes)

Read-only survey of `landfall/site`, done 2026-11-26. Every path below is relative to `landfall/site` unless it starts with `landfall/` or the repo root. Line numbers are from the files as read on that date. `.env.local` and `.env.netlify.local` were not opened, so the live values of any setting (which supplier mode, whether `STAYS_LIVE` is set) are not confirmed here; only the code paths are.

Legend for "Safe for an automated caller": **Yes** = read-only or idempotent, no personal data; **Care** = works, but needs a stated guard; **No** = should not be called by an assistant as it stands.

## 0. Shape of the code in one screen

| Layer | Where | Notes |
|---|---|---|
| API routes | `app/api/**/route.ts` (34 route files), plus `app/auth/confirm/route.ts` | All wrapped in `route()` (`server/http.ts:53-77`): `{ data }` or `{ errors: [{ code, status }] }`, never cached |
| Server logic | `server/**` (every file imports `server-only`) | The functions an assistant's tools would call directly |
| Supplier interface | `server/supply/types.ts:58-103` | `FlightSupplier` and `StaySupplier`; two implementations: `server/supply/duffel.ts`, `server/supply/simulated.ts`; chosen by `supplyMode()` (`server/env.ts:82-88`) |
| View models | `lib/travel/*.ts` (isomorphic) | `Offer`, `Fare`, `FareRules`, `Hotel`, `RatePlan`, `Booking` |
| Database | `supabase/migrations/*.sql` (4 files), types in `server/db/types.ts` | Supabase Postgres, RLS on every table |
| Docs | `docs/BACKEND.md`, `docs/SETUP.md`, `README.md` | Match the code on the points checked below |

Cross-cutting rules that any caller meets (`server/http.ts`):
- **CSRF**: every non-GET must be same-origin (`Origin` or `Sec-Fetch-Site`), lines 42-49 and 61. Webhooks and cron opt out with `{ csrf: false }`.
- **Rate limits**: fixed window in Postgres, keyed by IP hash unless a subject is given, lines 144-158. If the limiter fails the request goes through.
- **Visitor key**: search caches are keyed by the `lf_vid` httpOnly cookie set in `proxy.ts:21-27`, falling back to the IP, lines 106-110.
- **Body cap**: 64 KB JSON, zod validated, lines 113-138.
- **Errors**: only public codes reach the caller; supplier errors are mapped at lines 96-100.

A tool that calls the server functions directly (not over HTTP) skips CSRF, rate limits and the visitor key. A tool that calls the routes over HTTP from the server shares one IP and one visitor key across all customers unless it forwards them.

## A. Booking capabilities that exist today

### A1. Flights: search to order

| Capability | Route | Server function | Inputs | Outputs | Auth or ownership | Safe for an automated caller |
|---|---|---|---|---|---|---|
| Airport and city suggestions | `GET /api/places?q=&type=airport\|city` (`app/api/places/route.ts:27-62`) | `duffelPlaces()` (`server/supply/duffel.ts:482`), or the built-in lists in `lib/data/places.ts` | `q` 2 to 60 chars | Up to 12 `{ code, name, city, country, type, lat, lng }` | None. 60 per minute | Yes |
| Flight search (one Duffel offer request) | `GET /api/flights/search?from&to&depart&return&adults&children&infants&cabin` (`app/api/flights/search/route.ts:12-18`) | `searchFlights(search, visitor, { fresh? })` (`server/flights.ts:23-33`); Duffel call at `server/supply/duffel.ts:362-401` | `FlightSearch` (`lib/travel/flights.ts:23`); parsed and clamped by `parseFlightSearch` (lines 45-66): IATA codes, depart from today to 330 days ahead, 1 to 9 travelers, infants no more than adults | `{ searchId, searchedAt, expiresAt, supplier, offers: Offer[], dict }`. An `Offer` is one itinerary with up to four fares (`light`, `classic`, `flex`, `top`), each fare its own supplier offer id and total in minor units | None. 20 per minute per IP | Care: each fresh search is a billable Duffel offer request, and results must not be shared between customers (see F) |
| Offer detail | No API route. Pages call the function | `getItinerary(offerId)` (`server/flights.ts:37-40`), reading the stored search (`server/cache.ts:64-74`) | Any fare's offer id | `{ offer, search, stored, fareIndex }` or null | None | Yes (reads the cache, no supplier call) |
| Fare rules (bags, change, refund, seat, cabin) | None of its own: carried on each fare as `fare.rules` | Built in `fareRules()` (`server/supply/duffel.ts:187-203`); shape in `lib/travel/rules.ts:51-68`; wording helpers at lines 147-200 | n/a | `FareRules`: `bags` per leg and traveler type, `change`, `refund`, `seat`, optional `legChange`, `priority`, `onboard`, `rulesUrl`, and `sample: 'demo'\|'test'` when not live | n/a | Yes. Unknown values stay `unknown`; the helpers never invent a fee |
| Price and availability recheck | `POST /api/flights/offers/:id/check { fare }` (`app/api/flights/offers/[id]/check/route.ts`) | `checkFare(offerId, fare)` (`server/flights.ts:42-51`) -> `quoteOffer` (`duffel.ts:403-420`) | Offer id, fare tier | `{ status: 'ok'\|'up'\|'down'\|'sold_out'\|'expired', total?, delta?, offerId? }` | None. 30 per minute | Yes |
| Extra bag prices | `GET /api/flights/offers/:id/extras[?fare=]` (`app/api/flights/offers/[id]/extras/route.ts`) | `fareExtras()` (`server/flights.ts:58-74`) -> `extras()` (`duffel.ts:469-477`), cached 10 minutes in memory | Offer id, optional fare | `{ fares: { light: ExtraBag[] \| null, ... } }` (`ExtraBag` at `lib/travel/rules.ts:38-44`) | None. 30 per minute | Yes, as information only |
| Refresh after expiry | `POST /api/flights/offers/:id/refresh` (`app/api/flights/offers/[id]/refresh/route.ts`) | `refreshItinerary()` (`server/flights.ts:77-82`): a fresh search, matched by `offer.key` | Offer id | `{ offer }` or 409 `no_longer_available` | None. Shares the `flight-search` limit | Care: a new offer request each time |
| Traveler details | No route for the form. Draft lives in the browser's `sessionStorage` (`lib/store.ts`, key `landfall:drafts:v2`) | Validated at checkout: `flightTraveler` (`server/bookings/schemas.ts:32-49`) and party checks (`server/bookings/checkout.ts:135-158`) | title, given, family, bornOn, gender, type, optional passport `{ number \| fromAccount, country, expiresOn }` | 422 `travelers_invalid { problems }` or `travelers_mismatch { expected }` | n/a | Care: passport numbers and dates of birth are sensitive; today they pass only through `POST /api/checkout` and are sealed (AES-256-GCM) until booked |
| Start checkout (creates the booking row and the payment) | `POST /api/checkout` (`app/api/checkout/route.ts`) | `startCheckout(input, user, ctx)` (`server/bookings/checkout.ts:50-86`) | `checkoutInput` (`schemas.ts:51-72`): `kind`, `checkoutKey` (16 to 64 chars, one booking per key), `offerId`, `fare`, `expectedTotal`, `contact { email, phone E.164 }`, `travelers[1..9]` | `{ bookingId, reference, clientSecret, total, currency, guestKey?, status }`; or 409 `price_changed { before, after }`, `sold_out`, `offer_expired`, `currency_unsupported`; 503 `payments_unavailable` | Anyone. Signed in: the booking gets `user_id`. Signed out: a guest key is returned (only its hash is stored). 20 per 10 minutes | Care: creates a real record and a payment intent. Needs an explicit customer confirmation of the exact total first |
| Payment (Stripe) | No server route takes card data. The browser confirms the PaymentIntent with Stripe's Payment Element (`components/booking/PaymentElement.tsx`, `components/flights/Checkout.tsx:349-361`) | `createAuthorization()` (`server/payments/stripe.ts:27-43`): manual capture, cards only | Card fields go from the browser to Stripe | Card authorised (a hold), not charged | Stripe | No: an assistant cannot pay on the server. Card entry has to stay in Stripe's fields |
| Payment (test card, current path) | `POST /api/checkout/:id/test-pay { guestKey? }` (`app/api/checkout/[id]/test-pay/route.ts`) | `authorizeTest(bookingId)` (`server/payments/test.ts:72-84`) | Booking id | `{ authorized }`; 404 when `testPayments()` is false or the supplier is live | Owner, admin or guest key (`server/bookings/access.ts:16-25`) | Care: only exists while Stripe has no keys and the Duffel token is a test one (`server/env.ts:97`) |
| Create the order (book and capture) | `POST /api/checkout/:id/complete { guestKey? }` (`app/api/checkout/[id]/complete/route.ts`) | `fulfil(bookingId, 'client')` (`server/bookings/fulfil.ts:79-165`) -> `createOrder` (`duffel.ts:422-453`): `type: 'instant'`, paid from the Duffel balance, `metadata.booking_id` | Booking id | `{ status: 'confirmed'\|'processing'\|'awaiting_payment'\|'failed', reference, code? }` | Owner, admin or guest key. 30 per 10 minutes | Care: irreversible in live mode. Idempotent by design (one claim per booking) |
| Checkout status (poll) | `GET /api/checkout/:id?key=` (`app/api/checkout/[id]/route.ts`) | `outcomeOf()` (`fulfil.ts:56-61`) | Booking id | Same shape as above | Owner, admin or guest key | Yes |

Not present for flights (verified by search across `app`, `components`, `lib`, `server`, `netlify`):
- **Seat selection**: no seat map call, no seat choice in the order. Seats are described only (`lib/travel/rules.ts:187-200`).
- **Buying bags or other extras**: prices are shown, nothing is sent with the order (`createOrder` sends no `services`). The site says so: `EXTRAS_NOTE` at `lib/travel/rules.ts:208`.
- **Holds or pay-later orders**: every order is `type: 'instant'` (`duffel.ts:440`). The only "hold" is the card authorisation.
- **Multi-city**: a search is one slice or a return pair (`duffel.ts:368-369`), `max_connections: 1` (line 374).
- **Loyalty numbers on the order**: stored in the account (`server/accounts.ts:219-225`) but not sent to Duffel.

### A2. After booking

| Capability | Route | Server function | Inputs | Outputs | Auth or ownership | Safe for an automated caller |
|---|---|---|---|---|---|---|
| My bookings | `GET /api/bookings` (`app/api/bookings/route.ts`) | `listMine(user)` (`server/bookings/view.ts:94-108`), read with the user's own session so RLS applies | Session | `Booking[]` (`lib/travel/bookings.ts:31-64`), statuses `processing`, `confirmed`, `cancelled` only, max 200 | Signed in | Yes, for that user only |
| One booking | `GET /api/bookings/:ref?key=` (`app/api/bookings/[ref]/route.ts`) | `viewable(ref, user, guestKey)` (`view.ts:111-120`) | 6-char reference | `{ booking }`: itinerary, travelers, fare rules as booked, card brand and last 4, e-tickets, status, `testMode` | Owner, admin, or guest key; anything else is 404. 60 per minute | Yes, with the same ownership check |
| Guest finds a booking | `POST /api/bookings/find { reference, email }` (`app/api/bookings/find/route.ts`) | `lookupBooking()` (`server/bookings/lookup.ts:33-49`) | Reference and the booking's contact email | `{ found, reference, access: 'guest', key }`, or `'owner'`, or `'sign-in'`; otherwise 404 `booking_not_found` | Reference plus email, compared as keyed hashes in constant time. 10 per 15 minutes per visitor, 10 per hour per reference | Care: this is the only guest identity check. It returns a guest key, which grants full view of that booking |
| Cancellation quote | None | None | | | | |
| Cancellation confirm | None | None | | | | |
| Change dates or flights | None | None | | | | |
| Refund | None issued by code | Only recorded: Stripe `charge.refunded` updates `payments.amount_refunded` and status (`server/webhooks.ts:90-99`) | | | | |
| Admin list and detail | `GET /api/admin/bookings`, `GET /api/admin/bookings/:ref` (`app/api/admin/bookings/**`) | Direct queries with the service role | Filters `status`, `kind`, `q`, `review=1`, `limit` | Bookings; detail adds payments, events, emails | `requireAdmin()` (`server/auth.ts:49-53`) | No for a customer-facing assistant. Read-only; there are no admin write routes and no admin pages |

What the site tells customers today about changes and cancellations:
- "Contact us to cancel" links to `/contact?ref=<ref>&topic=cancel` (`components/account/Bookings.tsx:53`, 388, 563-591). Comment at line 13-14 and 450: Phase 1 has no self-serve cancellation.
- `docs/BACKEND.md:234` says the same and names self-serve cancellation as a follow-up.
- `FlightBooking.refund` is always `null` (`server/bookings/view.ts:69`). A refund amount is shown only for a stay cancelled inside its free window (`Bookings.tsx:540-543`).

Webhooks received and what they update (`server/webhooks.ts`):

| Provider and event | Lines | Effect |
|---|---|---|
| Stripe `payment_intent.amount_capturable_updated`, `payment_intent.canceled` | 77-82 | Runs `fulfil(bookingId, 'webhook')` (books if the browser did not, or ends an unpaid checkout) |
| Stripe `payment_intent.payment_failed` | 83-89 | Stores `failure_code`, `decline_code`; adds a `payment_failed` event |
| Stripe `charge.refunded` | 90-99 | `payments.amount_refunded` (only grows), status `refunded` or `partially_refunded`. Booking status is not touched, no email |
| Duffel `order.created` | 165-169 | Nudges a booking still `processing` |
| Duffel `stays.booking.created` | 170-183 | Confirms a stay that answered "pending", captures payment; flags `needs_review` if the hold was already released |
| Duffel `stays.booking_creation_failed` | 184-191 | Fails the booking and releases the hold |
| Duffel `order.airline_initiated_change_detected` | 192-200 | Sets `summary.changed = true`, adds an `airline_change` event, sends the "changed" email. **It does not fetch the new times**: the stored `slices` stay as booked |
| Duffel `air.order.changed` | 201-205 | Fetches e-tickets again |
| Duffel `order_cancellation.confirmed`, `stays.booking.cancelled` | 206-219 | Booking `cancelled`, `cancelled_at` set, "cancelled" email. No refund is created by this code |

- Signature checks: Stripe SDK (`server/payments/stripe.ts:80-83`); Duffel HMAC-SHA256 of `t.body`, max age 4 days (`server/webhooks.ts:107-139`).
- Each event is stored and processed once (`webhook_events`, lines 45-70).
- Scheduled job `GET /api/cron/reconcile` (Bearer `CRON_SECRET`), every 5 minutes: completes or expires checkouts, retries stuck bookings, settles holds, fetches late e-tickets, resends failed emails, sends reminders, purges caches (`server/bookings/reconcile.ts:50-153`).

### A3. Stays

| Capability | Route | Server function | Inputs | Outputs | Auth | Safe for an automated caller |
|---|---|---|---|---|---|---|
| Search | `GET /api/hotels/search?place&checkin&checkout&adults&children&ages&rooms` (`app/api/hotels/search/route.ts`) | `searchStays()` (`server/stays.ts:20-24`) -> `duffel.ts:619-638` (search by coordinates, 10 or 20 km) | `StaySearch` (`lib/travel/hotels.ts:60`); limits 16 guests, 8 rooms, 99 nights (lines 66-70) | `{ results: StayCard[] }` (hotel plus cheapest total and nightly) | None. 20 per minute | Yes |
| Hotel page and all rates | No API route. Page only (`app/hotels/[hotel]/page.tsx:41-53`) | `getHotel(id, search, searchResultId)` (`server/stays.ts:31-42`); stores each rate in `stay_rates` for 30 minutes | Hotel id, optional dated search | `{ hotel, similar }` with `rooms[].plans[]` (`RatePlan`, `lib/travel/hotels.ts:19-33`: total, tax, `refundable`, `freeCancelUntil`, `cancelSteps`, `conditions`, `payAtHotel`) | None | Yes |
| One stored rate | No API route | `getRate(rateId)` (`server/stays.ts:44-48`) | Rate id | Rate snapshot or null when expired | None | Yes |
| Quote (price recheck) | Inside checkout only | `staySupplier().quote(rate)` (`duffel.ts:693-704`), called from `prepareStay` (`server/bookings/checkout.ts:192-228`) | Rate snapshot | Quote id, total, tax, pay-at-hotel amount | n/a | Care: no retry on this call |
| Book | Same two checkout routes as flights | `bookStay()` (`fulfil.ts:221-241`) -> `duffel.ts:706-722` | `stayCheckout` (`schemas.ts:61-70`): hotelId, rateId, expectedTotal, contact, guests[1..8], requests | Same outcome shape; a Duffel 202 leaves the booking `processing` with `supplier_pending` | Owner, admin or guest key | Care, as for flights |
| Cancel a stay | None | None | | | | |

Behaviour while Duffel Stays is not enabled:
- The switch is `staysOpen()`: true on the simulated catalogue, or when `STAYS_LIVE === 'true'` (`server/env.ts:104`). `STAYS_LIVE` is read straight from `process.env`; it is not in the zod schema and not in `.env.example`.
- `/hotels` results: with `open` false the page shows "soon" at once and makes no search call (`components/hotels/Results.tsx:252-253`).
- `/hotels/<id>`: returns the "Stays are coming soon" card without asking the supplier (`app/hotels/[hotel]/page.tsx:42-45`; card in `components/hotels/Unavailable.tsx:45-52`, with a "Search flights to <city>" link that carries the dates).
- The API route does **not** check `staysOpen()`. It calls Duffel; a 401 or 403 becomes `SupplyError('unavailable', { reason: 'access_denied' })` (`duffel.ts:352-355`) and the route answers 503 `stays_not_enabled` (`app/api/hotels/search/route.ts:19-23`).
- Home page hides stay prices and promotions (`app/page.tsx:45-52`); the Help Center shows the "Not yet" body of the stays article (`lib/help/content.ts:274-285`).
- In Duffel test mode a "Duffel test hotels" destination exists (`lib/data/places.ts:58`, test only).
- `docs/SETUP.md:76`: no code change is needed once Duffel enables Stays (but `STAYS_LIVE=true` must be set).

### A4. What does not exist yet (phase two would have to build)

- Any cancel flow: no Duffel `order_cancellations` call, no Stays cancel call, no quote or confirm step, no route.
- Any change flow: no Duffel order change request, offer or confirmation.
- Refund execution: nothing calls Stripe refunds. With the test card there is nothing to refund.
- Reading an airline-initiated change: the flag is set, the new itinerary is not fetched or accepted.
- Seat maps, seat purchase, bag purchase, any post-booking service.
- Hold orders and pay-later.
- An API route for offer detail, hotel detail or a single rate (pages call the functions directly).
- A server-side home for traveler drafts (they live in the browser tab only).
- Any conversation, message or assistant-action table; any audit of actions taken on a customer's behalf other than `booking_events`.
- Admin write actions and admin pages.
- A support ticket system: contact messages are stored and emailed, with no status, thread or reply.

## B. Accounts and identity

How the server knows who is asking:
- Supabase Auth, email and password, session in cookies via `@supabase/ssr` (`server/db/supabase.ts:30-44`).
- `getUser()` verifies the JWT with `getClaims()` and reads the role from `profiles` with the service role, never from token metadata (`server/auth.ts:27-41`). `requireUser()` and `requireAdmin()` at lines 43-53.
- `proxy.ts` refreshes the session, sets `lf_vid`, and redirects signed-out visitors from `/account` and `/bookings/<ref>` to `/login?next=` (lines 18, 48-60). `/bookings` itself is open signed out.
- Browser side: `GET /api/auth/session` through `lib/session.ts`.
- Two database clients: `adminDb()` (secret key, bypasses RLS) and `userDb()` (the visitor's session, RLS applies) (`server/db/supabase.ts:19-44`).

How a guest reaches a booking:
- A guest key = HMAC of the booking id with the app key (`server/crypto.ts:59-61`); only its SHA-256 is stored in `bookings.guest_token_hash`. It is returned by `POST /api/checkout`, carried in the confirmation email link `/confirmation/<ref>?key=` (`server/email/bookings.ts:131`), and returned by "Find your booking" (reference plus email).
- Guest bookings join an account only when the email is proven, and the key is then revoked (`claim_guest_bookings`, `supabase/migrations/20261115120100_operations.sql:173-189`; `server/accounts.ts:61-67`). With Supabase "Confirm email" off, no linking by email happens (`accounts.ts:43-58`).
- An account's booking never hands out a guest key (`server/bookings/lookup.ts:41-44`).

Account routes (all `requireUser()`): `GET/PATCH/DELETE /api/account`, `POST /api/account/password`, `GET/PATCH /api/account/details`, `GET/POST /api/account/travelers`, `PATCH/DELETE /api/account/travelers/:id`, `GET/POST/DELETE /api/saved`, `POST /api/saved/merge`. Auth routes: `POST /api/auth/sign-in`, `sign-up`, `sign-out`, `forgot`, `reset`; `GET /auth/confirm`.

Tables (`supabase/migrations/`):

| Table | File and line | Key columns | Browser access (RLS) |
|---|---|---|---|
| `profiles` | core 43-51 | `id` (= auth user), `first_name`, `last_name`, `phone`, `role` (`customer`\|`admin`) | Own row; may update names and phone only |
| `saved_travelers` | core 97-108 | `user_id`, `title`, `given_name`, `family_name`, `born_on`, `gender`, `passenger_type`. Max 20 per account (`server/accounts.ts:176`). No passport here | Own rows, full control |
| `account_details` | extras 17-23 | `user_id`, `details` jsonb (date of birth, gender, address, emergency contact, nationality, passport country and expiry, seat preference, home airport, loyalty numbers, `comms { reminders, checkin }`), `sensitive_enc` (passport number, KTN, Redress, sealed) | Own row. The API returns only the last characters of identity numbers (`server/accounts.ts:245`, 262-273) |
| `saved_items` | extras 30-38 | `user_id`, `kind` (`flight`\|`stay`\|`destination`), `item_key`, `payload` jsonb (under 4 KB). Max 200 per account. Signed out, saves live in `localStorage` key `lf.saved` and merge at sign-in | Own rows: select, insert, delete |
| `bookings` | core 116-169 | `id`, `reference` (6 chars), `user_id` (nullable), `kind`, `status` (`pending_payment`, `processing`, `confirmed`, `failed`, `cancelled`, `expired`), `supplier`, `live_mode`, `offer_id`, `offer_request_id`, `rate_id`, `quote_id`, `supplier_order_id`, `supplier_reference` (PNR or hotel confirmation), `checkout_key`, `contact_email`, `contact_phone`, `currency`, `total_amount`, `tax_amount`, `supplier_amount`, `summary` jsonb (display snapshot incl. fare rules as booked), `travelers` jsonb (names, type, ticket), `sensitive_enc`, `guest_token_hash`, `needs_review`, `supplier_pending`, `fulfilment_attempts`, `confirmed_at`, `cancelled_at` | Own rows or admin, and only a column subset: no `sensitive_enc`, `guest_token_hash`, `checkout_key`, supplier ids (core 266-273) |
| `payments` | core 185-203, test_payments 12-17 | `booking_id`, `provider` (`stripe`\|`test`), `intent_id`, `status`, `amount`, `amount_refunded`, `card_brand`, `card_last4`, timestamps | With own booking, column subset |
| `travel_documents` | core 211-219 | `booking_id`, `type`, `unique_identifier` (e-ticket number), `passenger_name` | With own booking |
| `booking_events` | core 222-228 | `booking_id`, `type`, `detail` jsonb | Admins only |
| `flight_searches`, `flight_search_offers`, `stay_rates` | operations 14-50 | Search caches | None |
| `webhook_events`, `email_log`, `contact_messages`, `rate_limits` | operations 53-102 | Operations | None |

Notes:
- There is **no reminders table**. Reminders are computed by the job from `bookings` (trip start within 3 days), de-duplicated through `email_log.dedupe_key` (`trip_reminder:<id>`, `checkin_reminder:<id>`), and switched off per account by `account_details.details.comms` (`server/bookings/reconcile.ts:165-211`).
- One order per search is enforced in the database: unique index on `offer_request_id` for `processing` and `confirmed` (core 176-178).
- Service-role functions only: `claim_booking_for_fulfilment`, `claim_guest_bookings`, `payments_to_settle`, `purge_expired`, `rate_limit_hit` (operations 123-242).
- Passenger documents: sealed between checkout and booking, erased when the booking ends either way (`fulfil.ts:95`, 251, 292). Logs redact passport, date of birth, card and token keys and mask emails (`server/log.ts:14-15`).
- Deleting an account keeps its bookings, detached (`user_id` set null).

## C. Support today

| Item | Where | Facts |
|---|---|---|
| Contact form | Page `app/contact/page.tsx`; form `components/account/Pages.tsx:34` on; route `POST /api/contact` (`app/api/contact/route.ts`) | Fields: name, email, topic, reference, message, honeypot `website`. Stored in `contact_messages`, emailed to `SUPPORT_EMAIL` with reply-to the sender. 5 per hour. Prefilled by `?ref=&topic=cancel\|change` (`Pages.tsx:24-27`) and by `?topic=help&article=<slug>` |
| Help Center | Pages `app/help/page.tsx`, `app/help/[topic]/page.tsx`, `app/help/[topic]/[article]/page.tsx`; components `components/help/*` | Content is one typed file: `lib/help/content.ts` (482 lines): 6 topics (lines 41-48), 25 articles (`ARTICLES`, line 50 on) as structured blocks (`p`, `list`, `steps`, `h`, `note`), each with `summary`, `keywords`, `related` |
| Help search | `searchHelp(q, open)` (`lib/help/content.ts:462` on) | Keyword scoring over title, keywords, summary, body. Pure function, usable as a retrieval tool as is |
| Article feedback | `POST /api/help/feedback { article, helpful }` (`app/api/help/feedback/route.ts`) | Logged only, nothing stored |
| Home FAQs | `components/home/HowBooking.tsx:22-41` | 6 flight and 6 stay questions, hard-coded in the component |
| Hotel FAQs | `components/hotels/Faqs.tsx` | Not read in detail |
| Contact facts | `lib/site.ts:9-20` | Phone, email, hours and reply time are **placeholders** (`+1 (555) 010-0199`, `hello@example.com`) |
| Terms, privacy | `app/terms/page.tsx`, `app/privacy/page.tsx` | **Placeholders** awaiting the client's text. Only "Price display" is written (`terms/page.tsx:16-18`) |
| Site copy source | `landfall/content/copy.md` (1,083 lines) | The copy deck the pages and emails were written from |

Email:
- Provider: any SMTP through nodemailer (`server/email/send.ts:24-35`); Resend is the suggested one (`docs/SETUP.md` sections 4 and 4a). Without `SMTP_HOST`, emails are logged to `email_log` and the console, not sent (`send.ts:61-66`).
- Every email is written to `email_log` first; a `dedupe_key` makes it go once (`send.ts:37-54`).
- Templates actually sent by code: `booking_confirmed`, `tickets_issued`, `trip_reminder`, `checkin_reminder`, `booking_changed`, `booking_cancelled` (`server/email/bookings.ts:124-274`) and `contact` (`app/api/contact/route.ts:45`).
- HTML renderer: `components/flights/email.ts` (tables, inline styles, colours written out at lines 21-22).
- `lib/emails.ts:27-183` holds sample content for the preview routes `/emails` and `/emails/<id>`. Three of its samples (`flight-not-completed`, `stay-not-completed`, `password-changed`) have no sender in the server code.
- Account emails (confirm, reset, change email) are sent by Supabase Auth from `supabase/templates/*.html`.

Where policy text lives (an assistant should answer from these, not invent):
- Fare rules per fare and per booking: `FareRules` on the offer and in `bookings.summary.rules`; wording in `lib/travel/rules.ts`: `changeDetail` 154-160, `refundDetail` 168-174, `refundBack` 176-184 (returns null when the amount cannot be worked out), general lines 204-208 (`REFUND_PAID`, `NO_SHOW`, `HOW_TO_CHANGE`, `BEFORE_DEPARTURE`, `EXTRAS_NOTE`).
- Stay cancellation: `RatePlan.cancelSteps`, `freeCancelUntil`, `conditions`; wording in `server/email/bookings.ts:50-59` and `components/booking/StayTerms.tsx`.
- Help articles on changes and refunds: `lib/help/content.ts:230-271`. Each article's `confirm` field lists what the client has not yet approved (for example "usually within 5 to 10 business days", line 258).
- Test-mode wording: see F.

Inconsistencies found in the current copy:
- Home FAQ says "Booked flights can be managed in Trips where the airline allows it" (`components/home/HowBooking.tsx:26`). Trips only offers "Contact us to cancel".
- Help article "The airline changed my flight" says Trips shows the new times (`lib/help/content.ts:267`). The webhook only sets a flag; the stored times are not updated (`server/webhooks.ts:192-199`).
- `supabase/templates/confirmation.html` still says "My bookings"; the site calls it Trips.

## D. Theming today

Where the design values live:

| What | Where | Facts |
|---|---|---|
| Colours, type scale, spacing, radii, shadows, easing, durations, layers | `app/styles/tokens.css` (295 lines), one `:root` block at lines 24-251 | Plain CSS custom properties. Mirror kept at `landfall/design/tokens.css`. Colours 31-73, type 82-132, space 135-147, layout 150-161, radii 164-169, shadows 172-177, motion 180-207 |
| Stylesheets | `app/styles/*.css`, 15 files, about 6,000 lines | Imported once in `app/layout.tsx:17-25`; `help.css`, `trips.css`, `account.css`, `phone.css`, `select.css` are imported by their pages or components |
| Tailwind | None | No Tailwind dependency or config. No CSS-in-JS |
| Fonts | `app/fonts.ts:28-38`, files in `app/fonts/` | Graphik, self-hosted, 400, 500, 600, exposed as `--font-ui`. Stripe's frame loads Host Grotesk separately |
| Icons | `components/chrome/Sprite.tsx` (inline SVG sprite) | Duotone icons take their colours from tokens (`global.css:156-161`). `chat`, `chat-duo`, `headset` icons already exist (lines 48, 52) |
| Second palette | `:root[data-palette="harbour"]` at `tokens.css:261-295` | A full token override block keyed on an attribute of `<html>`. Chosen at **build time** by `NEXT_PUBLIC_PALETTE` (`lib/palette.ts:14`, `tools/run.mjs:35`, repo `netlify.toml:21` fixes `navy`) and written at `app/layout.tsx:67` |
| Dark mode | None | No `prefers-color-scheme` in any stylesheet. Only `app/icon.svg:3` reacts to it. Emails declare `color-scheme: light` |

How the home page is built (`app/page.tsx:54-69`, order: Hero, CompactSearch, Promo, Destinations, Why, Deals, Recommended, PropertyTypes, Benefits, Trending, Browse, Faqs):
- **Hero**: `components/home/Hero.tsx`. Three slides hard-coded in the component with photo key, city, fare and alt text (lines 34-42); headline and subline hard-coded (lines 49-58). Scrim in `app/styles/global.css:521-524` from `--c-scrim-rgb`. Focal points per slide in `global.css:514-516`. The first slide is preloaded by name in `app/page.tsx:56`.
- **Promo banner**: `components/home/Promo.tsx`. One navy band (`app/styles/home.css:312`, chip at 314). Chip, headline, line and fine print are strings in the component (lines 70-98) filled with figures computed from demo deals (`homeData().promo`, `lib/mock/home.ts`).
- **Deal banners and cards, Recommended, Trending, Browse**: `components/home/Deals.tsx`, `Recommended.tsx`, `Explore.tsx`; data from `lib/mock/home.ts` and `lib/data/destinations.ts`. All demo figures (`README.md:64`).
- **Pre-footer band and footer**: `components/chrome/Footer.tsx`.
- Flights and Hotels modes share the page (`components/home/Mode.tsx`).

Images:
- Served from `public/images/<topic>/` (hero 15 files, home 120, hotels 170, destinations 27, types 24, pages 24, stays 20, benefits 12, auth 10, help 5, why 5, **promo 0**). Credits in `public/images/credits.md`.
- Originals in `assets-src/<topic>/`. `tools/images.py` (Python with Pillow) crops them, writes WebP widths plus a JPEG fallback, and writes `lib/images.manifest.json`.
- `components/ui/Photo.tsx` reads the manifest and **throws** for a key that is not in it (line 45). Supplier photos are plain https URLs.
- A palette-level photo filter exists: `--fx-grade` (`tokens.css:55`, harbour value at 277).

Config, feature flags, scheduled content:
- Flags are environment driven, in `server/env.ts:75-104`: `supplyMode()`, `staysOpen()`, `testPayments()`, `paymentsMode()`, `stripeConfigured()`, `smtpConfigured()`. `NEXT_PUBLIC_SUPPLY` is fixed at build time (`next.config.ts:15-16, 52`).
- `<html>` already carries per-request attributes set on the server: `data-palette`, `data-stays`, `data-money` (`app/layout.tsx:67`). No CSS reads `data-stays` today (comment at line 63).
- `RootLayout` awaits `cookies()` and `headers()` on every request (`app/layout.tsx:59`), so pages are rendered per request (inference from that call; not tested).
- There is **no** CMS, no content table, no date-based switch, no seasonal or campaign mechanism. The only date-driven content is the demo data's "next month" name (`lib/mock/home.ts:208-232`). The only scheduler is the booking reconcile job.

Places a seasonal layer would need to touch (the few that matter):
1. `app/styles/tokens.css`: a new override block, in the same form as the harbour block.
2. `app/layout.tsx:67`: one more attribute on `<html>`, decided on the server by date.
3. `components/home/Hero.tsx:34-58`: slides and copy are constants in the component.
4. `components/home/Promo.tsx:70-98` and `app/styles/home.css:311-336`: the banner's copy and colours.
5. `lib/mock/home.ts` or its replacement: deals content, if a season brings its own offers.
6. `tools/images.py`, `assets-src/`, `lib/images.manifest.json`: any new photo must go through the pipeline before a component can name it.
7. A new small config module (none exists) for the date ranges.

What would make it hard:
- **Brand rule against warm colours**: `tokens.css:25-30` states blue and cyan only, "No orange, terracotta, amber, gold or yellow anywhere", with red reserved for errors. `tools/colours.js` audits the code for warm hues. Christmas red or autumn tones conflict with this rule as written.
- **Contrast is measured per token**: every colour in `tokens.css` carries its WCAG ratio in a comment. A seasonal colour needs the same measuring, on white, shade, tint, navy and band.
- **Token-only overrides were not enough for harbour**: component-level palette exceptions exist at `app/styles/global.css:158, 215, 249` and `app/styles/flights.css:173`.
- **Colours written out in code**, outside the tokens: `components/account/TripsArt.tsx:14-16` (17 hex values), `components/booking/PaymentElement.tsx:29-30` (Stripe appearance), `components/flights/email.ts:21-22` (emails), `app/layout.tsx:40` (`THEME_COLOR`; its harbour value `#173B4F` already differs from `--c-theme` `#0A4D68` at `tokens.css:276`), `app/icon.svg:3`, `supabase/templates/*.html`, and several `#fff` literals (`home.css:113`, `parts.css:13, 34`, `hotels.css:23, 186, 196, 437-447`).
- **Hero photos are baked into the component** and the first is preloaded by name; photo focal points live in CSS by slide class.
- **Time zone**: server code mixes UTC dates (`toISOString`, for reminders) and server-local dates (`todayIso()` in `lib/travel/flights.ts:34-37`). A date switch needs one stated zone.
- **Build-time values**: `NEXT_PUBLIC_*` values are baked into the build, so a date switch must not use that route.
- Shadows and scrims do follow tokens (`--c-scrim-rgb`), which helps: most overlays would follow a token change.

## E. AI, chat, assistant: what is there now

- **Nothing.** No AI SDK or chat dependency in `package.json`; no route, component, table or environment variable for an assistant (searched `app`, `components`, `lib`, `server`, `netlify`, `tools`, `docs`, `supabase` for anthropic, openai, chatbot, langchain, ai-sdk, gemini, llm, assistant, chat, copilot).
- Only matches: `supabase/config.toml:102` (`openai_api_key`, the Supabase CLI's default Studio setting, not app code); the `chat` icons in the sprite; the sentence "We never ask for card details by phone, email or chat" (`app/help/page.tsx:91`, `lib/help/content.ts:406`).
- Browser security headers that affect an assistant (`next.config.ts:18-42`): `connect-src 'self'` plus Stripe only, so the browser can reach only this site's own routes; `script-src` this site plus Stripe; `Permissions-Policy` has `microphone=()` and `camera=()`, so voice input is blocked as configured.
- Host limit: Netlify ends a request at 60 seconds (`docs/BACKEND.md:207`, `FUNCTION_TIME_LIMIT_SECONDS`, `server/env.ts:47`).

Dependency versions (`package.json`, same as installed in `node_modules`):

| Package | Version |
|---|---|
| next | 16.4.6 (`^16.4.6`) |
| react, react-dom | 19.3.1 |
| @supabase/supabase-js | 2.118.0 |
| @supabase/ssr | 0.12.7 |
| stripe | 23.1.0 |
| @stripe/stripe-js | 10.2.0 |
| @stripe/react-stripe-js | 7.0.1 |
| zod | 4.6.7 |
| nodemailer | 10.3.1 |
| server-only | 0.0.1 |
| typescript (dev) | 7.0.2 (`^7.0.2`) |
| supabase CLI (dev) | 2.122.0 |

No Duffel SDK: a small fetch wrapper is used (`server/duffel/client.ts`, reason at lines 3-5). Node 22 on Netlify (repo `netlify.toml:20`). `package.json` has no test script and no test runner among its dependencies.

Environment variable names the code reads (names only): `APP_URL`, `APP_CURRENCY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `SUPABASE_DB_URL`, `DUFFEL_ACCESS_TOKEN`, `DUFFEL_WEBHOOK_SECRET`, `SUPPLY_MODE`, `STAYS_LIVE`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `TEST_PAYMENTS`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`, `SUPPORT_EMAIL`, `DATA_ENCRYPTION_KEY`, `CRON_SECRET`, `PRICE_MARKUP_PERCENT`, `PRICE_MARKUP_FIXED_CENTS`, `FUNCTION_TIME_LIMIT_SECONDS`, `NEXT_PUBLIC_PALETTE`, `NEXT_PUBLIC_SUPPLY`, `NEXT_DIST_DIR`, `SITE_URL`, `LOG_LEVEL`, `NODE_ENV`, `URL` (Netlify).

## F. Constraints an assistant must respect

Duffel timeouts and retries (`server/duffel/client.ts`):
- Default timeout 30 s; 3 attempts only when the call is marked `retry: true`; retried on 429 (after `ratelimit-reset`), 503, 504 and network failures (lines 64-65, 90-93).
- **Order and booking creation are never retried** (`duffel.ts:446`, 715). A 500, 502, 504 or timeout on a write is "ambiguous": it may have booked (line 96).
- Per-call settings: search 45 s with `supplier_timeout` 20000 (`duffel.ts:373-375`); offer quote 30 s; extras 15 s; places 8 s; stays search, rates and quote 45 s; order and stay booking `supplierBookingTimeoutMs()` = min(130 s, host limit minus 20 s), which is 40 s on Netlify (`server/env.ts:113`).
- No idempotency key on Duffel orders: a retry first looks the order up by offer id and `metadata.booking_id` (`duffel.ts:457-461`, `fulfil.ts:196-219`). Stays bookings are found by scanning recent bookings (`duffel.ts:724-735`).
- An unclear answer leaves the booking `processing`; the browser polls up to 40 times, 3 s apart (`components/flights/Checkout.tsx:286-289`); the job retries, and after 5 attempts parks it as `needs_review` (`reconcile.ts:80-92`).
- A hotel request that answered "pending" is never sent again (`fulfil.ts:224-229`).

One order per offer request:
- Unique index on `bookings.offer_request_id` for `processing` and `confirmed` (core migration 176-178). A second checkout on the same search fails at the claim with `sold_out` and its hold is released (`fulfil.ts:122-127`).
- A search is reused only for the same visitor, for 5 minutes, while offers have 10 minutes left (`server/cache.ts:22-23, 39-47`). The reuse check does not look at whether that search was already booked; `searchFlights(..., { fresh: true })` forces a new offer request.
- Offers expire after about 30 minutes; checkout refuses an expired one (`checkout.ts:131`).
- Live Duffel search is limited to about 10 per minute by default and counted against a look-to-book ratio (`docs/BACKEND.md:191`; comment in `server/cache.ts:6-7`).
- The travelers sent must be exactly the party searched, in order adults, children, infants (`checkout.ts:135-137`). Ages are checked against the travel dates (lines 145-151); passports are required when `offer.passport` is true and must outlast the trip (152-155). Names: Latin letters, 40 characters for given plus family (`schemas.ts:17-18, 49`). Phone in E.164.

Price handling:
- The server sets the price. The caller sends `expectedTotal`; if the supplier's current price differs, nothing is created and 409 `price_changed { before, after }` comes back (`checkout.ts:163`, 202). The page then shows the new total and the customer must accept it before paying (`Checkout.tsx:266`, 367-374).
- Markup is applied in one place (`server/pricing.ts:12-16`), both values default to 0.
- One currency: `APP_CURRENCY` (default USD). Offers in another currency are dropped at search (`duffel.ts:387-388`) and refused at checkout (`checkout.ts:164`). Other currencies shown on the site are display approximations only (`server/fx.ts:1-6`; `app/terms/page.tsx:18`).
- All amounts are integers in minor units.

Payment:
- Real money only with a live supplier and test money only with a test or simulated one: checked at checkout (`checkout.ts:62-66`) and again before booking (`fulfil.ts:107-113`).
- The booking is saved before the payment is captured; a refusal releases the hold; nothing is charged for a failed booking (`fulfil.ts` header, 168-179, 291-296).
- Card data never reaches this server in Stripe mode. An assistant cannot complete a Stripe payment by itself.
- **Test-card path (the one in use while Stripe has no keys)**: `testPayments()` is true when Stripe keys are absent, the Duffel token is not live, and `TEST_PAYMENTS` is not `off` (`server/env.ts:97`). Checkout then shows a test card; `POST /api/checkout/:id/test-pay` authorises with no card; receipts read "Test card ending 4242" (`server/payments/test.ts:23`). It turns off as soon as Stripe keys are set. With neither, checkout answers 503 `payments_unavailable`.
- One checkout attempt has one `checkoutKey`; a repeat returns the same booking and payment (`checkout.ts:55-56, 98-111`).

Test-mode notices already on the site (an assistant should say the same):
- Results pages: "Test mode" or "Demo mode: these flights are sample data, not real schedules or prices. Nothing you book here is real or charged." (`components/ui/SupplyNote.tsx:18-28`). Hidden only on a live Duffel token.
- Fare rules: "Test mode: these rules come from the supplier's test system..." (`components/flights/FareRules.tsx:49-50`), driven by `FareRules.sample`.
- Checkout: "Test mode. Card payments aren't connected yet..." (`components/booking/PaymentElement.tsx:86`), "Test mode: no card is charged." (`Checkout.tsx:496`).
- Confirmation, Trips and every booking email: "Test booking..." when `booking.testMode` is true, which is `!live_mode` (`server/bookings/view.ts:56`; `server/email/bookings.ts:36`).
- Duffel test mode returns only "Duffel Airways" (ZZ) on any route; LHR to STN changes price, LGW to STN fails for balance, LHR to LGW fails the order (`docs/SETUP.md:69-72`).

Other limits:
- Home page deals, "usual" prices and hero fares are demo figures (`README.md:64`, `lib/mock/home.ts` header, `Hero.tsx:33-41`). They are not live quotes.
- Contact details, terms and privacy are placeholders (section C).
- Rate limits per IP: flight search 20 per minute; fare check 30 per minute; stay search 20 per minute; checkout 20 per 10 minutes; complete 30 per 10 minutes; booking view 60 per minute; find booking 10 per 15 minutes and 10 per hour per reference; contact 5 per hour; sign-in 30 per IP and 8 per email per 15 minutes.
- The site is `noindex` while on placeholders (`app/layout.tsx:46`).
- "Landfall" is a working name (`lib/site.ts:1-8`).
