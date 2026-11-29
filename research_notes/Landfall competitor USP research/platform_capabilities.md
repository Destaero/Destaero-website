# Platform capabilities: what a small booking site on Duffel + Stripe can really deliver (late 2026)

Research date: 24 Nov 2026. "Retrieved" means the page was read on that date. Where a page shows no date of its own, that is said. Pages marked "search snippet" were seen only as a search-result excerpt, not read in full, and are weaker evidence. The web-search budget ran out part-way through the add-on partner work, so some partners (named in the Gaps lists) were checked only by reading their public pages directly, or not at all.

Reading guide for the report writer: each capability line says what the traveller gets, what provides it, the limits, and the cost where published. "Needs approval" means Duffel, Stripe or the partner must switch it on for the account.

---

## 1. Duffel Flights: which traveller-facing features does the API support, and with what limits?

### Takeaway
Almost everything a large OTA shows (seat maps and paid seats, extra bags, hold-and-pay-later, self-service changes and cancellations with refund quotes, airline credits, loyalty numbers, fare brands and conditions, CO2 per offer, itemised taxes) is exposed by the API, but every one of them is "not available for all airlines", and Duffel publishes no per-airline capability matrix. Cancel For Any Reason looks withdrawn or dormant: its docs guide and product page now return 404. Split-ticket itineraries and card payments need Duffel to enable them.

### Cited Findings

**Seat maps and paid seat selection**
- The Seat Maps API returns one seat map per segment for an offer: cabins (class, deck, aisles), rows, seat designators, exit rows, lavatories, galleys, wing position, and per-seat disclosures. Each seat lists `available_services` with a price per passenger; some seats are free, some paid. — [Duffel docs: Adding Seats](https://duffel.com/docs/guides/adding-seats) (retrieved 2026-11-24)
- Seat selection "isn't currently available for all airlines", and even supporting airlines may not offer it on every offer (for example codeshare-operated flights). The API then returns an empty list, which the site must handle. The guide uses American Airlines as its example. — [Duffel docs: Adding Seats](https://duffel.com/docs/guides/adding-seats)
- Seats and paid bags were launched airline by airline: a changelog entry names United Airlines, and says the features had "recently launched with easyJet, Lufthansa, and Jetstar" (entry date not captured; search snippet). — [Duffel changelog: seats, bags and changes with United](https://changelog.duffel.com/announcements/you-can-now-book-seats-and-extra-bags-and-change-flights-with-united-airlines)
- Duffel's public airline list shows per-airline capability icons (search, refresh, seat, star, checked bag) but does not define them in the text read, and has no columns for holds, changes or loyalty. — [Duffel: Airlines](https://duffel.com/flights/airlines) (retrieved 2026-11-24)

**Extra bags and other ancillaries**
- "The only available service currently supported is baggages" on the bags guide; seats are covered by the separate seats guide. Services are added in the create-order request (`services` list) and are tied to offer, segment and passenger. Offers can be fetched with `return_available_services=true`. — [Duffel docs: Adding Extra Bags](https://duffel.com/docs/guides/adding-extra-bags) (retrieved 2026-11-24)
- Bag booking "is not available for all airlines yet"; the guide recommends British Airways offers for testing. The guide describes adding services at order creation only; it does not describe adding bags to an existing order. — [Duffel docs: Adding Extra Bags](https://duffel.com/docs/guides/adding-extra-bags)
- Cost to the site: $2.00 per paid ancillary, on top of the airline's price. — [Duffel pricing](https://duffel.com/pricing) (retrieved 2026-11-24)

**Hold orders and pay later**
- An offer can be held when `payment_requirements.requires_instant_payment` is `false`. The site creates an order of type `hold` with no payment and pays before `payment_required_by`; if it does not, the airline releases the space. — [Duffel docs: Holding Orders and Paying Later](https://duffel.com/docs/guides/holding-orders-and-paying-later) (retrieved 2026-11-24)
- Price guarantee: if `price_guarantee_expires_at` is not null, the airline holds the price until that time. If it is null, only the seat is held and the price can change before payment. After the guarantee expires the order stays payable until `payment_required_by`, possibly at a new price. — [Duffel docs: Holding Orders and Paying Later](https://duffel.com/docs/guides/holding-orders-and-paying-later)
- Airlines: hold is "not yet available for all airlines". All American Airlines (and Duffel Airways test) offers are eligible. A March 2023 changelog entry says hold orders are "available on over 200 airlines", naming Delta, JetBlue, Turkish Airlines, Alaska Airlines and Norwegian. — [Duffel docs](https://duffel.com/docs/guides/holding-orders-and-paying-later); [Duffel changelog, 8 Mar 2023](https://changelog.duffel.com/announcements/hold-order-pay-later-support-expanded-across-200-airlines)
- Limits: schedule changes are not notified until a held order is paid (paying then returns a `schedule_changed` error); paying at a stale price returns `price_changed`; price history is not available. Services on a hold order are fixed at creation and cannot be changed later. — [Duffel docs: Holding Orders](https://duffel.com/docs/guides/holding-orders-and-paying-later); [Duffel docs: Getting an accurate price before booking](https://duffel.com/docs/guides/getting-an-accurate-price-before-booking)
- Hold length and whether price or only space is guaranteed vary by airline and are given per offer; no published table of hold windows by airline was found. — [Duffel docs: Holding Orders](https://duffel.com/docs/guides/holding-orders-and-paying-later)

**Order changes (self-service date or route changes)**
- An order can be changed through the API only if `change` is in its `available_actions`. Changes work per slice: remove a slice and search for a replacement by origin, destination, date and cabin. Four steps: create change request, review change offers, create pending change, confirm. — [Duffel docs: Changing an Order](https://duffel.com/docs/guides/changing-an-order) (retrieved 2026-11-24)
- Each change offer shows `change_total_amount` (fare difference, can be negative), `penalty_total_amount` (airline penalty), `refund_to`, and an `expires_at`. — [Duffel docs: Changing an Order](https://duffel.com/docs/guides/changing-an-order)
- Coverage: a changelog entry says "You can now change flights on hundreds of airlines through the Duffel API and Dashboard" (date not captured; search snippet). — [Duffel changelog](https://changelog.duffel.com/)
- Split-ticket bookings create one order per slice, so each is changed and refunded separately under its own airline's rules. — [Duffel docs: Selling split-ticket itineraries](https://duffel.com/docs/guides/selling-split-ticket-itineraries)

**Cancellations and refund quotes**
- Flow: if `cancel` is in `available_actions`, create an Order Cancellation to get an unconfirmed quote (refund amount, currency, `refund_to`, `expires_at`), then confirm it. Only the latest quote can be confirmed. — [Duffel docs: Cancelling an Order](https://duffel.com/docs/guides/cancelling-an-order) (retrieved 2026-11-24)
- `refund_to` is `original_form_of_payment` or `airline_credits`. Airlines "occasionally" refund as credits. If the order cannot be cancelled by API, a quote can be requested in the Duffel dashboard and Duffel staff process it. — [Duffel docs: Cancelling an Order](https://duffel.com/docs/guides/cancelling-an-order)
- For a merchant paying from Duffel Balance, the "original form of payment" is the Duffel Balance, so the site must refund its own customer through its own processor (search snippet of help centre). — [Duffel help: How do I cancel a customer's flight](https://help.duffel.com/hc/en-gb/articles/360019692039-How-do-I-cancel-a-customer-s-flight)

**Airline-initiated changes (schedule changes)**
- Webhook `order.airline_initiated_change_detected` fires when Duffel detects an airline schedule change. Every change is recorded and can be listed per order, with "added" and "removed" slices (search snippet of API reference). — [Duffel API: Airline-Initiated Changes](https://duffel.com/docs/api/airline-initiated-changes); [Duffel docs: Receiving Webhooks](https://duffel.com/docs/guides/receiving-webhooks)
- Under Managed Content Duffel can accept changes for the merchant; the update endpoint exists only for cases Duffel cannot accept on the merchant's behalf (orders on the merchant's own IATA number) (search snippet). — [Duffel API: Airline-Initiated Changes](https://duffel.com/docs/api/airline-initiated-changes)
- A June 2022 Duffel blog post said changes could be accepted immediately from "more than twenty airlines", changes or cancellations automated with one airline, and notifications received from "hundreds more". — [Duffel blog, June 2022](https://duffel.com/blog/manage-flight-changes-in-minutes-with-new-order-management-features)
- A help-centre article (undated; returned HTTP 403 to direct fetch, read as search snippet) lists 24 airlines with automatic acceptance and says passenger-initiated change or cancellation after an airline-initiated change is integrated for British Airways only. — [Duffel help article 6097546432530](https://help.duffel.com/hc/en-gb/articles/6097546432530)
- Multiple webhooks per account, each subscribed to chosen events, are supported since 11 Nov 2026. — [Duffel changelog](https://changelog.duffel.com/)

**Airline credits**
- When a cancellation yields a credit, Duffel creates an Airline Credit record and sends `air.airline_credit.created`; later `air.airline_credit.spent` and `air.airline_credit.invalidated`. Credits can be listed and filtered by customer `user_id`. — [Duffel docs: Using Airline Credits](https://duffel.com/docs/guides/using-airline-credits) (retrieved 2026-11-24)
- Credits can pay for all or part of a new booking: pass credit IDs (or a passenger `user_id`) in the offer request, offers list `available_airline_credit_ids`, price with the offer price endpoint, then pay. — [Duffel docs: Using Airline Credits](https://duffel.com/docs/guides/using-airline-credits)
- Limits: name on the credit must match the passenger; expiry is set by the airline (typically about 12 months, travel must be complete by then); most airlines allow one credit per passenger; NDC credits often cannot pay for GDS orders; residual value may be forfeited or reissued depending on airline; some airlines charge penalties on basic-economy credits. The guide's examples are US carriers (United, Delta, Alaska, American, Southwest, JetBlue); no full airline list. — [Duffel docs: Using Airline Credits](https://duffel.com/docs/guides/using-airline-credits)

**Loyalty programme numbers and loyalty fares**
- Frequent-flyer numbers go in `loyalty_programme_accounts` per passenger (airline IATA code plus account number, with the traveller's name), either at search or by updating the offer passenger. Returned offers "include any available benefits, such as discounted fares, extra baggage, or preferential seat selection". — [Duffel docs: Adding loyalty programme accounts](https://duffel.com/docs/guides/adding-loyalty-programme-accounts) (retrieved 2026-11-24)
- Fare discounts appear only through the update-passenger flow, and the offer must be re-fetched because the price may change. The guide lists no supported airlines. — [Duffel docs: Adding loyalty programme accounts](https://duffel.com/docs/guides/adding-loyalty-programme-accounts)
- A changelog entry added an airline loyalty-programme lookup and Conditions of Carriage URLs (date not captured; search snippet). — [Duffel changelog](https://changelog.duffel.com/)

**Private, negotiated and corporate fares**
- The API accepts `private_fares` (`corporate_code`, `tour_code`) and passenger `fare_type` (for example student or tour-operator fares). This works "if you have fares filed with airlines"; that is, the seller needs its own deal with the airline. No airline list. — [Duffel docs: Accessing private fares](https://duffel.com/docs/guides/accessing-private-fares) (retrieved 2026-11-24)

**Content: NDC and direct connections, GDS, low-cost carriers**
- Duffel's public airline list, as read on 2026-11-24, showed 141 airlines: 29 under "Direct Connect" and 112 under "Travelport". Direct Connect: Aegean, Air Canada, Air France, American, Austrian, British Airways, Brussels Airlines, Copa, easyJet, Emirates, Eurowings Discover, Hawaiian, Iberia, Iberia Express, Jetstar, KLM, LATAM, LEVEL, Lufthansa, Olympic Air, Qantas, SAS ("coming soon"), Scoot, Singapore Airlines, Swiss, Transavia, United, Volaris, Vueling. — [Duffel: Airlines](https://duffel.com/flights/airlines)
- Low-cost carriers on that list: easyJet, Jetstar, Scoot, Transavia, Vueling, Volaris, LEVEL, Iberia Express (direct); Frontier, JetBlue, Norwegian, Pegasus, flydubai, WestJet (via Travelport). Not found on the list: Ryanair, Wizz Air, Southwest, Spirit, Allegiant, Delta, IndiGo, AirAsia, Air India, Jet2, Flair, Breeze, Avelo, Air Arabia, Cebu Pacific, SpiceJet. — [Duffel: Airlines](https://duffel.com/flights/airlines)
- This conflicts with Duffel marketing ("300+ airlines including 30+ Direct Connects"; "500+ airlines" at the April 2026 Cars launch) and with Delta being named as a hold-order airline in 2023. — [Duffel blog, BA NDC](https://duffel.com/blog/best-flight-booking-experience-british-airways-ndc); [Duffel blog: Introducing Duffel Cars](https://duffel.com/blog/introducing-duffel-cars); [Duffel changelog, 8 Mar 2023](https://changelog.duffel.com/announcements/hold-order-pay-later-support-expanded-across-200-airlines)

**Multi-city, split tickets, fare brands, conditions, stops, taxes, CO2**
- Multi-city is supported through multiple slices; in multi-step search, multi-city needs more than one selected partial offer ID (search snippet). — [Duffel API: Partial Offer Requests](https://duffel.com/docs/api/partial-offer-requests)
- Split-ticket itineraries (since 14 May 2026): a round trip or multi-slice trip built from independent one-way offers, often on different airlines. Needs Duffel support to enable; request with `include_split_ticket: true` and `view=itineraries`. Creates one order, one booking reference and one payment per slice, and the site must handle partial success. — [Duffel docs: Selling split-ticket itineraries](https://duffel.com/docs/guides/selling-split-ticket-itineraries); [Duffel changelog](https://changelog.duffel.com/)
- Fare brands: since 12 May 2026 offer requests accept a `view` parameter that returns results grouped by itinerary and fare brand; orders carry `fare_brand_name`. — [Duffel changelog](https://changelog.duffel.com/); [Duffel docs: Choosing your search response format](https://duffel.com/docs/guides/choosing-your-search-response-format)
- Conditions: offers and orders return `change_before_departure` and `refund_before_departure`, each with `allowed` and, when known, `penalty_amount` and `penalty_currency`. Refund conditions exist only at the whole-offer level; slice-level conditions cover changes only. `null` means Duffel has no data, not that the action is free or impossible. Not all airlines are covered. — [Duffel docs: Displaying offer and order conditions](https://duffel.com/docs/guides/offer-and-order-conditions) (retrieved 2026-11-24)
- Stops: offers include data on stops (changelog, date not captured; search snippet). — [Duffel changelog](https://changelog.duffel.com/)
- Taxes: since 28 Sep 2026 offers and orders include a tax breakdown itemised by tax code. — [Duffel changelog](https://changelog.duffel.com/)
- Carbon: every offer carries `total_emissions_kg`, "the total CO₂ emissions for the offer in kilograms" (announced 12 Oct 2019). The method and data source are not stated. — [Duffel changelog, 12 Oct 2019](https://changelog.duffel.com/announcements/we-now-include-information-about-carbon-emissions-with-every-offer-returned-from-the-api-)

**Faster search: batch offer requests, streaming, multi-step search**
- Batch offer requests are long-polling resources that return offers as each airline responds, instead of waiting for the full set. A batch expires after one minute; polling stops when `remaining_batches` is 0; offers stay retrievable by offer request ID (search snippet of API reference). — [Duffel API: Batch Offer Requests](https://duffel.com/docs/api/v2/batch-offer-requests)
- HTTP streaming is supported on `POST /air/offer_requests` and `GET /air/batch_offer_requests` (search snippet). — [Duffel changelog](https://changelog.duffel.com/)
- Partial offer requests support a multi-step flow (pick outbound, then see matching returns). Duffel recommends it because it means "processing a lot fewer offers", but describes partial offers as a concept it is "still experimenting with"; a partial offer cannot be booked directly (search snippets). — [Duffel API: Partial Offer Requests](https://duffel.com/docs/api/partial-offer-requests); [Duffel docs: Search best practices](https://www.duffel.com/docs/guides/search-best-practices)

**Price change handling**
- `POST /air/offers/{id}/actions/price` prices an offer for an intended payment method. `total_amount` includes intended services but excludes any airline card surcharge; the charge amount and currency can differ by payment method. Card records expire after 25 minutes. — [Duffel docs: Getting an accurate price before booking](https://duffel.com/docs/guides/getting-an-accurate-price-before-booking) (retrieved 2026-11-24)
- Duffel recommends fetching seat maps before re-fetching the offer so price changes are not missed. — [Duffel docs: Ancillaries component](https://duffel.com/docs/guides/ancillaries-component)

**Cancel For Any Reason (CFAR)**
- Launched March 2023 as an add-on inside "Duffel Protection": the traveller can cancel up to 24 hours before first departure and get a refund; Duffel "handles all claim management"; sellers earn a profit share on unclaimed CFAR. Access was by request. No refund percentage or price was published. — [Duffel blog, March 2023](https://duffel.com/blog/introducing-duffels-first-protection-product-cancel-for-any-reason)
- The traveller terms (still live) describe a "partial refund of the cost of your flight", excluding add-ons and the CFAR fee; CFAR must be bought at booking for all passengers and segments; claims go to the merchant, not the airline; airline cancellations and force majeure are excluded; governed by the law of England and Wales. — [Duffel CFAR terms and conditions](https://duffel.com/cfar_terms_and_conditions) (retrieved 2026-11-24)
- A beta docs guide said the service was "only available by request during the beta phase", with no API method to claim (claims by help centre or email, refund to Duffel Balance) (search snippet). On 2026-11-24 that guide URL and the product page both returned HTTP 404, and the current docs sidebar under "Book" lists only holds, bags, seats and accurate pricing. The ancillaries component guide lists only bags and seats. — [Duffel docs: Adding cancel for any reason (404)](https://duffel.com/docs/guides/adding-cancel-for-any-reason); [Duffel: Protection (404)](https://duffel.com/protection); [Duffel docs: Adding Extra Bags (sidebar)](https://duffel.com/docs/guides/adding-extra-bags); [Duffel docs: Ancillaries component](https://duffel.com/docs/guides/ancillaries-component)

### Inferences
- A per-airline promise ("pick your seat on every flight", "hold any fare for 48 hours") is not deliverable. A conditional promise is: show the feature when the offer supports it and say plainly when it does not. Because the API reports support per offer (`requires_instant_payment`, empty seat maps, `available_actions`, null conditions), honest per-offer labelling is itself a buildable feature.
- Self-service change and cancel with a visible fee and refund amount before the traveller commits is fully supported by the quote-then-confirm design. Most small OTAs push this to email or phone, so this is a realistic differentiator for the airlines that support it.
- The 141-airline public list is probably incomplete or filtered compared with the 300+/500+ claims (Delta is missing from the list yet named as a hold airline). Do not base any coverage claim on either number without testing live searches.
- Ryanair, Wizz Air and Southwest are probably not bookable through Duffel. A "we search every airline" claim would be false.
- CFAR should be treated as unavailable until Duffel confirms otherwise. A site that wants flexible-cancellation cover should plan on a partner (Koala, HTS, Cover Genius) or on clearly surfacing refundable fare brands.
- Hold orders plus a held Stripe authorisation could give a "lock this fare while you decide" feature only on fares with a price guarantee, and only within the card authorisation window (about 7 days; see section 4).

### Gaps
- No published per-airline matrix for seats, bags, holds, changes, cancellations or loyalty. The help-centre articles that may contain one return HTTP 403 to automated reading.
- Typical hold durations by airline are not published.
- Whether bags or seats can be added after booking through the API: the guides read describe adding at order creation only. Not confirmed either way.
- Current CFAR status, refund percentage and price: not published; pages removed. Needs a direct question to Duffel.
- `total_emissions_kg` methodology is not stated.
- Dates for several changelog items (stops, loyalty lookup, "hundreds of airlines" changes, streaming) were not captured because the search budget ran out.

---

## 2. Duffel Stays: inventory, rates, loyalty, payment, cancellation, commercial model

### Takeaway
Stays gives a search, rates, quote, booking flow over "millions of properties", with refundable and non-refundable rates, a cancellation timeline, board types, photos, negotiated rates, pay-at-property filtering and hotel loyalty numbers. Access must be requested, the supply sources are not named, loyalty point earning is best-effort, and the site's earnings are an unpublished profit share.

### Cited Findings
- Flow: search by coordinates and radius (or accommodation IDs), fetch all rates for a result, create a quote to confirm price and availability, then book. — [Duffel docs: Getting Started with Stays](https://duffel.com/docs/guides/getting-started-with-stays) (retrieved 2026-11-24)
- Access: needs "access to Duffel Stays" requested through the contact form. — [Duffel docs: Getting Started with Stays](https://duffel.com/docs/guides/getting-started-with-stays)
- Inventory size: "millions of properties worldwide". Chain logos shown: Shangri-La, JW Marriott, Marriott, Westin, Hilton. No wholesaler or OTA sources are named. — [Duffel: Stays](https://duffel.com/stays) (retrieved 2026-11-24)
- A trade report on Duffel's partnership with Katanox described access to live inventory from 1.6 million hotel properties (date not captured; search snippet). Duffel's own April 2026 figure was about 1.6 million properties. — [The Paypers](https://thepaypers.com/payments/news/duffel-and-katanox-partner-to-combine-hotel-bookings-and-payments); [Duffel blog: Introducing Duffel Cars](https://duffel.com/blog/introducing-duffel-cars)
- Rates are distinguished by cancellation policy, board type, payment method, loyalty programme, price, rate code and benefits (breakfast, property credit, upgrade). When the same rate comes from several sources, Duffel keeps only the cheapest by default. — [Duffel API: Stays key concepts](https://duffel.com/docs/api/overview/stays-key-concepts) (retrieved 2026-11-24)
- A changelog entry lets the seller see the source of an accommodation rate (date not captured; search snippet). — [Duffel changelog](https://changelog.duffel.com/announcements/you-can-now-see-the-source-of-an-accommodation-rate-via-duffel-stays)
- Cancellation: rates are fully refundable, partially refundable or non-refundable, with a cancellation timeline showing which terms apply at each point before check-in. — [Duffel API: Stays key concepts](https://duffel.com/docs/api/overview/stays-key-concepts)
- Content: accommodation has location, photos, descriptions, amenities; rooms have name, bed configuration, photos. Review scores were not described on the pages read. — [Duffel API: Stays key concepts](https://duffel.com/docs/api/overview/stays-key-concepts)
- Pay now versus pay at property: since 14 Apr 2026 search results can be filtered by whether payment is collected at booking or at the property. Since 14 Oct 2026 bookings return the deposit amount. Since 29 Apr 2026 rates carry the supplier's rate name. — [Duffel changelog](https://changelog.duffel.com/) (retrieved 2026-11-24)
- Balance payments work only for rates paid at checkout; "guarantee-only" rates cannot be paid from balance. — [Duffel docs: Collecting and making payments](https://duffel.com/docs/guides/collecting-and-making-payments) (retrieved 2026-11-24)
- Hotel loyalty: if a rate has `supported_loyalty_programme`, the booking can carry `loyalty_programme_account_number`. Not every rate at a hotel supports it. Some rates are member-only (`loyalty_programme_required: true`). — [Duffel docs: Booking with Loyalty](https://duffel.com/docs/guides/booking-with-loyalty); [Duffel API: Accommodation loyalty programmes](https://duffel.com/docs/api/v2/accommodation-loyalty-programmes)
- The account number is "relayed to the hotel on a best-effort basis, it is at the hotel's discretion to honour the loyalty programme" (search snippet of API reference). — [Duffel API: Bookings](https://duffel.com/docs/api/v2/bookings)
- Programme references seen in the API reference: `my_6`, `jumeirah_one`, `global_hotel_alliance_discovery`, `duffel_hotel_group_rewards` (the last is test data). The live list comes from `GET /stays/loyalty_programmes` (search snippet). — [Duffel API: Accommodation loyalty programmes](https://duffel.com/docs/api/v2/accommodation-loyalty-programmes)
- Negotiated rates: the seller loads a rate access code through `/stays/negotiated_rates` after the hotel's revenue team loads the rate in its own system; since 3 Jun 2026 a negotiated rate can be scoped to a hotel chain. — [Duffel docs: Negotiated Rates](https://duffel.com/docs/guides/negotiated-rates); [Duffel changelog](https://changelog.duffel.com/)
- Commercial model: "Get paid with a profit-share on every accommodation booking", available from the first booking; no percentage is published. The provider pays commission on completed stays (completed at guest checkout) and Duffel shares it. — [Duffel: Stays](https://duffel.com/stays); [Duffel pricing](https://duffel.com/pricing)
- Key collection instructions may be included when a property has no front desk. — [Duffel docs: Getting Started with Stays](https://duffel.com/docs/guides/getting-started-with-stays)

### Inferences
- "Earn your hotel points when you book with us" cannot be promised outright. It can be offered as "add your loyalty number where the rate supports it", with the best-effort caveat.
- The programme list seen does not include Marriott Bonvoy, Hilton Honors or IHG. Unless the live endpoint shows more, big-chain point earning is probably not available.
- Negotiated rates need the site's own deal with each hotel or chain, so they are not a day-one feature for a new site.
- A clear cancellation timeline ("free cancellation until 14:00 on 3 March, then 1 night charged") is buildable from the data and is a good clarity feature.
- Because earnings are an unpublished profit share and the lowest rate across sources is chosen by Duffel, the site has less pricing control on hotels than on flights.

### Gaps
- Supply sources (which bedbanks, OTAs or direct chains) are not named publicly.
- Whether review scores and star ratings are returned, and from where, was not confirmed on the pages read.
- Profit-share percentage and payout timing: not public ("contact sales").
- Whether the site can mark up Stays rates, and any rate-parity rules, were not found.
- The live loyalty-programme list could not be read without an enabled account.

---

## 3. Duffel pricing and business model in 2026

### Takeaway
Pay-as-you-go with no upfront or monthly fee: $3 per flight order, 1% of order value for Managed Content, $2 per paid ancillary, a 1500:1 search-to-book allowance, 2% FX, and an unpublished profit share on Stays. No IATA accreditation is needed. The site collects money itself (for example through Stripe) and pays Duffel from a pre-funded balance; paying suppliers directly with the customer's card needs approval and forbids markup. No official Duffel AI assistant or MCP server was found.

### Cited Findings
- Plans: "Pay as you go" with zero upfront cost and email support; "Enterprise" with bespoke pricing. — [Duffel pricing](https://duffel.com/pricing) (retrieved 2026-11-24)
- Flights fees, billed monthly: $3.00 per confirmed order; Managed Content 1% of total order value; $2.00 per paid ancillary; excess search fee $0.005 per search above a 1500:1 search-to-book ratio (example: 10 orders allow 15,000 free searches; 25,000 searches would cost $50). — [Duffel pricing](https://duffel.com/pricing)
- FX: 2% on the exchange rate when currency conversion is needed. — [Duffel pricing](https://duffel.com/pricing)
- Stays: profit share on completed stays, no figures. — [Duffel pricing](https://duffel.com/pricing)
- Managed Content gives access to Duffel's IATA accreditation with no extra forms or upfront capital; Enterprise can use its own IATA. — [Duffel pricing](https://duffel.com/pricing)
- Two payment methods toward suppliers, usable separately but "not for the same transaction":
  - Cash (Duffel Balance): the merchant pre-funds a balance by bank transfer and Duffel debits it per booking; the merchant collects from its customers itself.
  - Card (Duffel Cards): the customer's or company's card is passed to the airline or hotel, which is merchant of record; Duffel "does not take part in the movement of funds"; the merchant is contractually liable for chargebacks and fraud; card payments must match the supplier's exact price, so no markup or discount; "requires approval to access".
  — [Duffel docs: Collecting and making payments](https://duffel.com/docs/guides/collecting-and-making-payments); [Duffel: choosing a payment method](https://duffel.com/payments) (retrieved 2026-11-24)
- Duffel Cards flow: `DuffelCardForm` component captures the card (Duffel is PCI DSS Level 1), a 3D Secure session is created, then the order is created with the session ID; works for hold orders, order changes and Stays. Approval required. — [Duffel docs: Collecting customer card payments](https://duffel.com/docs/guides/collecting-customer-card-payments) (retrieved 2026-11-24)
- Some airlines add a card surcharge (Jetstar is named), which the supplier often treats as non-refundable. — [Duffel: choosing a payment method](https://duffel.com/payments); [Duffel docs: Getting an accurate price](https://duffel.com/docs/guides/getting-an-accurate-price-before-booking)
- Duffel Payments (Duffel collecting card payments from travellers for the merchant): an undated help article gives a flat rate per successful card transaction, for example 2.9% domestic and 3.9% international for US and rest-of-world merchants; card fees are not refunded on refunds; it worked only with Managed Content and in supported countries (search snippets; help page returns 403). The current pricing page does not mention Duffel Payments. — [Duffel help: How does Duffel Payments pricing work](https://help.duffel.com/hc/en-gb/articles/4408072905362-How-does-Duffel-Payments-pricing-work); [Duffel pricing](https://duffel.com/pricing)
- Markup: the seller sets its own margin; the ancillaries component supports a fixed amount and/or percentage markup per bag or seat, or a custom price formatter (including showing prices in loyalty points). Markup changes only the displayed price; the site must charge accordingly. — [Duffel docs: Margin and markups](https://duffel.com/docs/guides/margin-and-markups); [Duffel docs: Ancillaries component](https://duffel.com/docs/guides/ancillaries-component)
- Components: `@duffel/components` (React), a `<duffel-ancillaries>` custom element, or a CDN script provide a prebuilt bags and seat-map UI that can be styled to the brand. No cost is stated. A separate card form component handles 3D Secure. React Native components were split into standalone packages on 12 May 2026. — [Duffel docs: Ancillaries component](https://duffel.com/docs/guides/ancillaries-component); [Duffel changelog](https://changelog.duffel.com/)
- Duffel Links: a Duffel-hosted, brandable search-and-book page for flights (with ancillaries and markup) and stays; one session per booking visit, expiring after 24 hours; the merchant still sends its own confirmation. Requires the organisation to be in a country Duffel Payments supports. Pricing is not on the guide. — [Duffel docs: Duffel Links](https://duffel.com/docs/guides/duffel-links) (retrieved 2026-11-24)
- A February 2023 help article priced Links at $99/month (search snippet; may be out of date). — [Duffel help: How much will it cost to use Duffel Links](https://help.duffel.com/hc/en-gb/articles/10093030907026-How-much-will-it-cost-to-use-Duffel-Links)
- Cars: Duffel Cars launched in late April 2026 with 40 providers at 40,000+ locations through the same API (from the earlier research file, read 2026-11-12). Since 19 Nov 2026 car rates carry an expiry time. — [Duffel blog: Introducing Duffel Cars](https://duffel.com/blog/introducing-duffel-cars); [Duffel changelog](https://changelog.duffel.com/)
- AI and MCP: no official Duffel MCP server was found. A connector vendor states Duffel "doesn't offer an MCP server purpose built for its platform"; community servers exist and say they are not affiliated with Duffel. — [Merge: Duffel connector](https://www.merge.dev/connectors/duffel); [Glama: Duffel MCP Server (community)](https://glama.ai/mcp/servers/c7j7k9w2xj)
- Duffel powers holiday search and booking in Meta's "Muse" AI agent and Robinhood Travel (from the earlier research file). — [Duffel blog](https://duffel.com/blog/millions-of-users-can-now-use-duffel-to-search-book-and-manage-holidays-on-muse-the-new-personal-ai-agent-from-meta); [Finextra](https://www.finextra.com/pressarticle/111185/robinhood-taps-duffel-to-power-travel-platform)

### Inferences
- Worked cost for a $400 Managed Content ticket paid from balance: $3 + $4 (1%) = $7 to Duffel, plus $2 per paid bag or seat, plus the site's own card processing on Stripe. This is an estimate from the published rates, not a quote.
- The site's existing design (Stripe authorise, book from Duffel Balance, then capture) is the model Duffel calls "Cash". It keeps markup freedom and makes the site merchant of record, so refunds, chargebacks and fraud sit with the site.
- Price alerts and fare calendars that re-run searches consume the 1500:1 allowance. At low booking volume, each 1,000 extra searches costs about $5. A site with 20 bookings a month gets 30,000 free searches; hourly checks on 100 saved routes would use about 72,000 a month and cost roughly $210 extra. Alert frequency must be budgeted.
- An AI trip assistant is buildable by the site itself on top of the API (others have done it), but it is not a Duffel product the site can switch on.
- Car hire can come from Duffel rather than a separate CarTrawler deal.

### Gaps
- Stays profit-share rate: not public.
- Current status and price of Duffel Payments and Duffel Links: the pricing page is silent, help pages are blocked, and the older help article conflicts in scope with today's docs. Ask Duffel.
- The earlier research found an older help article quoting 0.5% for the content fee against 1% on the pricing page; the pricing page still says 1% today.
- Minimum balance top-up, top-up timing and supported top-up currencies were not found.
- Whether any "Duffel Assistant" product exists: none found; absence of evidence only.

---

## 4. Stripe: wallets, Link, buy now pay later, currencies, 3D Secure, auth windows, fraud, chargebacks

### Takeaway
Stripe can add Apple Pay, Google Pay, Link, local-currency display and risk tools with little work, but two things limit it for a flight seller. First, Stripe lists "travel reservation services and clubs" as a restricted business that needs approval, and "commercial airlines" as prohibited. Second, buy now pay later is weak for travel: Affirm on Stripe prohibits the OTA merchant category outright, Afterpay restricts hotels, and Klarna treats airlines and ticketing as needing extra review. Card authorisations last about 7 days, which bounds any "hold now, pay later" design.

### Cited Findings

**Is the business allowed at all**
- Stripe's restricted-business list puts "Travel reservation services and clubs" under restricted (needs additional approval), and "Commercial airlines and cruises", cross-border charter airlines and timeshare services under prohibited. Hotels are restricted only in Thailand. — [Stripe: Prohibited and restricted businesses](https://stripe.com/legal/restricted-businesses) (retrieved 2026-11-24)
- Stripe's support FAQ and blog list travel reservation services, airlines and airline tickets as financially risky categories (search snippets). — [Stripe support: Prohibited and restricted businesses FAQ](https://support.stripe.com/express/questions/prohibited-and-restricted-businesses-list-faqs); [Stripe blog: Why some businesses aren't allowed](https://stripe.com/blog/why-some-businesses-arent-allowed)

**Wallets and Link**
- The Express Checkout Element shows one-click buttons for Link, Apple Pay, Google Pay, PayPal, Klarna and Amazon Pay. The `card` payment method type enables Apple Pay and Google Pay; Link needs `link` plus `card`. Wallets need HTTPS and a registered domain in test and live mode (search snippet of docs). — [Stripe docs: Express Checkout Element](https://docs.stripe.com/elements/express-checkout-element)
- On the pricing page served to this research (Stripe India), wallets are covered by the card rate and Link shows no separate fee. — [Stripe pricing](https://stripe.com/pricing) (retrieved 2026-11-24; the site served its India page)

**Authorise now, capture later**
- Online card authorisations: Visa 7 days for customer-initiated payments (5 days for merchant-initiated; exact window 4 days 18 hours), Mastercard, American Express and Discover 7 days. If not captured in time the funds are released and the payment is cancelled. — [Stripe docs: Place a hold on a payment method](https://docs.stripe.com/payments/place-a-hold-on-a-payment-method) (retrieved 2026-11-24)
- Extended authorisations can lengthen the hold for eligible online card payments; Japan-based accounts can hold JPY payments 30 days. — [Stripe docs: Place a hold](https://docs.stripe.com/payments/place-a-hold-on-a-payment-method); [Stripe docs: Extended authorisation](https://docs.stripe.com/payments/extended-authorization)
- Partial capture releases the rest; most payments allow only one capture. Some issuers' statements do not distinguish a hold from a charge, "which can sometimes confuse customers". — [Stripe docs: Place a hold](https://docs.stripe.com/payments/place-a-hold-on-a-payment-method)
- Other methods with manual capture: Klarna (capture by midnight of the 28th day), Affirm (30 days), Afterpay (13 days), PayPal (10 days, auto-extended to 20), Cash App Pay (7 days). — [Stripe docs: Place a hold](https://docs.stripe.com/payments/place-a-hold-on-a-payment-method)
- "Automatic delayed capture" (Stripe captures about 6 hours before expiry, or after a set delay) is in private preview. — [Stripe docs: Place a hold](https://docs.stripe.com/payments/place-a-hold-on-a-payment-method)

**Buy now, pay later**
- Affirm on Stripe: merchant category 4761 "OTA and Travel Package" is prohibited; 4723 is prohibited; a lodging code (9754) is prohibited. Business locations are US and Canada (UK in private preview); domestic transactions only; amounts $35 to $30,000; B2C only. — [Stripe docs: Affirm payments](https://docs.stripe.com/payments/affirm) (retrieved 2026-11-24)
- Afterpay/Clearpay on Stripe: 4411 cruise lines and 5962 direct-marketing travel are prohibited; 7011 hotels and 7012 timeshares are restricted (extra information needed). Travel agencies (4722) and airlines are not on the page's list. Business locations AU, CA, GB, NZ, US; domestic only in general availability; pay-in-4 caps of USD 2,000, GBP 1,200, AUD 4,000. — [Stripe docs: Afterpay and Clearpay payments](https://docs.stripe.com/payments/afterpay-clearpay) (retrieved 2026-11-24)
- Klarna on Stripe: business locations are 30 European countries plus AU, CA, NZ and US; customers in 23 countries; cross-border only within EEA, UK and Switzerland, otherwise domestic. Klarna pays the merchant upfront and "takes loss liability" if the customer does not repay; refunds up to 180 days. Stripe's Klarna rules page bans charities, political organisations and B2B (search snippet). — [Stripe docs: Klarna payments](https://docs.stripe.com/payments/klarna); [Stripe docs: Klarna compliance](https://docs.stripe.com/payments/klarna/compliance)
- Klarna's own restricted list (as published for other acquirers) includes "airlines & cruise lines" and ticketing platforms as categories subject to additional due diligence, not an outright ban (search snippet; acquirer-specific page). — [Klarna docs: Prohibited and restricted businesses](https://docs.klarna.com/acquirer/nuvei/resources/legal-and-compliance/policies-and-term-of-service/prohibited-and-restricted-businesses/)
- None of Klarna, Affirm or Afterpay lists India as a business location. — [Stripe docs: Klarna](https://docs.stripe.com/payments/klarna); [Stripe docs: Affirm](https://docs.stripe.com/payments/affirm); [Stripe docs: Afterpay](https://docs.stripe.com/payments/afterpay-clearpay)

**Currencies and Adaptive Pricing**
- Adaptive Pricing shows prices in the customer's local currency (presentable in 150 countries). The business pays 0% extra; the customer pays a 2 to 4% conversion fee built into the rate; the business receives its own currency. Refunds go back at the original rate. — [Stripe support: Adaptive Pricing](https://support.stripe.com/questions/adaptive-pricing) (retrieved 2026-11-24)
- Works with Checkout, Payment Links (always on), hosted invoices, and Elements with Checkout Sessions. It is not supported on the Payment Intents API and not for Indian businesses; the rate is guaranteed for 24 hours (search snippets of docs). — [Stripe docs: Adaptive Pricing](https://docs.stripe.com/payments/custom/localize-prices/adaptive-pricing)
- On Stripe India's pricing page: domestic cards 2%; international cards 3% (Amex 3.5%); international cards with USD or other non-INR presentment 4.3%; plus 2% when currency conversion is needed. — [Stripe pricing](https://stripe.com/pricing) (India page as served)

**3D Secure, Radar, disputes**
- The Express Checkout Element handles 3D Secure; Radar Plus and Pro include "Adaptive 3D Secure", custom rules, allow and block lists and manual review; Radar Standard does not. — [Stripe docs: Express Checkout Element comparison](https://docs.stripe.com/elements/express-checkout-element/comparison); [Stripe Radar pricing](https://stripe.com/radar/pricing) (India page as served)
- Radar tiers on the page served: Lite (bundled with Payments), Standard ₹5.00, Plus ₹6.60, Pro ₹8.50 per screened transaction. A secondary guide gives the US equivalents as from $0.05 per screened transaction. Legacy accounts move to the new pricing from 22 Jan 2027 (search snippet). — [Stripe Radar pricing](https://stripe.com/radar/pricing); [Stripe support: Updates to Radar pricing (January 2027)](https://support.stripe.com/questions/updates-to-radar-pricing-(january-2027))
- Stripe says Radar blocked more than $3 billion of suspected fraud among travel and leisure merchants in a year, and gives a hotel example where requiring authentication when the reservation name did not match the card name cut fraudulent disputes 90% (search snippet). — [Stripe blog: fraud attempts among travel and leisure businesses](https://stripe.com/blog/analyzing-rising-fraud-attempts-among-travel-and-leisure-businesses-on-stripe)
- Disputes on the page served: ₹1,000 per dispute received; Smart Disputes charges 30% of the disputed amount on disputes won and nothing on those lost. — [Stripe pricing](https://stripe.com/pricing) (India page as served)
- Chargeback Protection (launched at 0.4% per transaction) does not appear on the current Radar page read; a November 2026 secondary source also could not find it on Stripe's pricing or Radar pages. — [Stripe: Radar chargeback protection URL](https://stripe.com/radar/chargeback-protection); [Stripe newsroom: Chargeback Protection launch](https://stripe.com/newsroom/news/chargeback-protection)

### Inferences
- The first feasibility question is account approval, not features: an independent flight and hotel reseller is a "travel reservation service" and needs Stripe's sign-off. Expect possible reserves or delayed payouts; the public pages give no terms.
- "Pay in instalments" is a risky USP. Affirm is closed to OTAs on Stripe; Afterpay may accept a travel agency but restricts hotels and caps amounts well below many long-haul fares; Klarna is the most plausible but needs review and is unavailable to merchants outside its country list. If the Stripe account is Indian, none of the three is available.
- Apple Pay, Google Pay and Link are safe to promise: they ride on card rails, support authorise-then-capture, and add no listed fee.
- Local-currency display through Adaptive Pricing needs Checkout Sessions. If the site uses the Payment Intents API with manual capture, it would have to change integration, and Indian accounts cannot use it at all. The alternative is the site's own multi-currency price list, where the site bears FX.
- The 7-day card window means a Duffel hold longer than about 6 days cannot be backed by a single card authorisation; the site would need to save the card and charge at ticketing, or take a deposit.
- There is no chargeback insurance to lean on. Smart Disputes only automates evidence, and its 30% fee applies to won disputes. 3D Secure (for liability shift) plus Radar rules are the realistic defence.

### Gaps
- Stripe's actual approval criteria, reserve terms and payout delays for travel reservation businesses are not published.
- US, UK and EU card rates were not captured because the pricing page served its India version.
- Whether Stripe India currently onboards new businesses, and on what terms, was not checked.
- Extended-authorisation eligibility by merchant category (whether travel agencies qualify) was not read.
- Current official status of Chargeback Protection: not confirmed by Stripe either way.
- Stripe's own Klarna compliance page was seen only as a snippet.

---

## 5. Add-on partners a small site can plug in (API or affiliate)

### Takeaway
The extras split into three practical tiers. Self-serve today: Viator (affiliate plus free API), AirHelp (affiliate), Holafly (affiliate), aviationstack and FlightAware (paid data), Google Travel Impact Model (free), Frankfurter (free), Open-Meteo (paid for commercial use). Apply and get approved: Airalo Partner API, Sherpa, GetYourGuide, Mozio. Sales-led contracts with no public terms, usually built for bigger partners: Cover Genius, Qover, HTS (Hopper), Koala, Blink Parametric, CarTrawler, Collinson and DragonPass, CHOOOSE, SQUAKE, Thrust Carbon, Cirium, OAG, SeatMaps.

### Cited Findings

**Travel insurance**
- Cover Genius XCover: REST API (quote, then booking), HMAC auth, sandbox, Python and PHP SDKs, and "XCover Elements" front-end offers. Credentials come from an assigned integration manager; go-live needs end-to-end testing and sign-off by a Cover Genius compliance manager. No public eligibility thresholds or commission terms. — [Cover Genius partner docs](https://partner-docs.covergenius.com/offers/guides/integration-checklist); [XCover API reference](https://xcover-api-docs.covergenius.com/) (search snippets)
- Qover: API-first embedded insurance (quote, bind, policy, claims), with travel as one of five lines; licensed in 32 European countries and FCA-authorised in the UK; test key at docs.qover.com; named clients are large (Revolut, bunq, Qonto, BMW). No minimums or prices stated. — [Qover](https://www.qover.com/) (retrieved 2026-11-24)
- Other API providers named in trade guides (Allianz, AIG, battleface, Faye, VisitorsCoverage, Vertical Insure) were not verified here. — [AltexSoft: travel insurance APIs](https://altexsoft.com/blog/travel-insurance-api)

**Flight delay, disruption and flexibility products**
- Koala (part of CarTrawler; broker GOLAO SAS, Paris, ORIAS 19001275): Cancel For Any Reason, Change For Any Reason, Interrupt For Any Reason, automated flight-disruption compensation, luggage protection, instalment "pay protection", travel assistance. Integration by API; targets OTAs among others; launch "in weeks, not months". Logos include Omio, TUI, Volotea, Rail Europe. No pricing or minimums stated. — [Koala](https://www.hikoala.co/) (retrieved 2026-11-24)
- HTS (Hopper Technology Solutions): CFAR, delay and disruption assistance, and a Lodging API, sold to airlines, banks and travel platforms (Porter launched Delay Assistance on 5 May 2026; Wizz Air, Serko, RBC, Cloudbeds are partners). A third-party review says there is "no public developer portal, sandbox, or OpenAPI spec; every integration is a signed commercial partnership". — [HTS newsroom, Aug 2026](https://hts.hopper.com/news/summer-2026-platform-update); [Hospitality Net, Oct 2026](https://www.hospitalitynet.org/news/4135133/hts-hopper-technology-solutions-and-serkoai-bring-novel-fintech-and-lodging-api-to-corporate-travel); [Supergood API report card](https://supergood.ai/api-report-card/hopper) (search snippets)
- Blink Parametric: a single API to embed real-time flight-delay cover that pays cash or an airport lounge pass when a delay trigger is hit. Its named partners are insurers, brokers and assistance firms (Getcover, AwayCare, Mapfre, Blue Cross, TuGo), not small OTAs. — [ITIJ: Blink Parametric flight disruption cover](https://www.itij.com/latest/news/blink-parametric-launches-flight-disruption-cover); [Insurance Times](https://www.insurancetimes.co.uk/news/blink-parametric-teams-up-with-travel-insurtech/1440928.article) (search snippets)

**Compensation claims**
- AirHelp affiliate programme: 15% commission on AirHelp's fee for each successful claim and 20% on AirHelp+ memberships; 30-day cookie; also reachable through Travelpayouts. A separate partner programme for agents exists; no public API was found. Third-party directories quote other rates (13.5%, 21%). — [AirHelp affiliate programme](https://www.airhelp.com/en/affiliate/); [AirHelp affiliate FAQs](https://airhelp.com/en/affiliate-faqs); [Travelpayouts: AirHelp](https://travelpayouts.com/en/offers/airhelp-affiliate-program) (search snippets)

**Visa and entry requirements**
- Sherpa: travel requirements (visa, passport, transit, health) by API or embeddable widget, plus eVisa applications as an ancillary. Partners (airlines, OTAs, tour operators, booking platforms) get "a share of the application fee", reported monthly; integration ranges "from a lightweight JavaScript snippet to a full API"; pricing "depends on the product mix". — [Sherpa partner page](https://www.joinsherpa.com/affiliate-program/apply) (retrieved 2026-11-24)
- Other Sherpa pages quote a 30% affiliate commission and a $500 minimum before withdrawal, and say the affiliate programme gives the eVisa web app but not the Travel Requirements product (search snippets; the pages conflict). — [Sherpa affiliate join page](https://joinsherpa.com/affiliate-program/join); [Sherpa docs: eVisa application widget](https://joinsherpa.readme.io/docs/application-widget)

**eSIM**
- Airalo Partner API: REST API with sandbox and production, SDKs for Node.js, PHP and Python, a WooCommerce plugin, eSIMs for 200+ destinations, 6,500+ partners. Entry is "Get started" or "Contact sales"; no prices on the page. — [Airalo partner integrations](https://partners.airalo.com/solutions/integrations) (retrieved 2026-11-24)
- Airalo resellers buy at net price and set their own margin, but must sell at or above Airalo's minimum selling price (search snippet). — [Airalo partner blog](https://blog.partners.airalo.com/blog/what-is-airalo-partner-platform)
- Holafly affiliate programme: 10% commission on each sale made with the affiliate's discount coupon; API or white-label "subject to approval by the Holafly team" (search snippets). — [Holafly affiliate programme](https://affiliates.holafly.com/en/affiliate-program); [Holafly partners](https://esim.holafly.com/esim-partners/)

**Airport lounges**
- Collinson's LoungeKey Pass is a one-time digital voucher for 1,500+ lounges, positioned for brands and card issuers; no public API terms. — [Collinson: LoungeKey Pass](https://www.collinsongroup.com/airport-and-travel-enhancement/loungekey-pass) (search snippet)
- Smaller resellers offer lounge passes to agencies: airport.online (B2B API, 1,800+ lounges, sandbox, "request a demo") and LoungePair ("free to set up, pay per pass", API on request for enterprise). — [airport.online lounge API](https://airport.online/en/lounge-api); [LoungePair for business](https://loungepair.com/business) (search snippets)

**Transfers and car hire**
- Mozio: REST/JSON API, white label or widget for airport transfers; partners earn a commission or set a markup, with no sign-up fee. Third-party figures for the rate conflict (5 to 10% in one guide; about 25% in an older article). — [Mozio partner pages](https://transfers.th.edreams.com/online-travel-marketplaces); [AltexSoft: transfer integrations](https://www.altexsoft.com/blog/travel/how-to-integrate-airport-transfer-and-shuttle-functionality-into-hotel-and-flight-booking-systems/) (search snippets)
- CarTrawler: B2B car rental and ground transport for airlines and large travel brands; "Become a partner" only, pricing on request; a third-party review calls its model heavy for small businesses. — [CarTrawler](https://corporate.cartrawler.com/en-gb/); [FitGap review](https://us.fitgap.com/products/021445/cartrawler) (search snippets)
- Duffel Cars (40 providers) is available through the existing Duffel account (see section 3). — [Duffel blog: Introducing Duffel Cars](https://duffel.com/blog/introducing-duffel-cars)

**Activities**
- Viator: 300,000+ experiences in 2,500 destinations. Sign-up is free and API access is free. Basic Access is granted immediately; Full Access and Full + Booking Access "require meeting basic qualifications" and certification. Basic and Full send the traveller to viator.com (commission on bookings within 30 days); Full + Booking lets the booking happen on the partner's site using a Viator payment solution. The commission is called "standard" with no percentage on the page. — [Viator partner resources: affiliate](https://partnerresources.viator.com/travel-commerce/affiliate/) (retrieved 2026-11-24); [Viator Partner API docs](https://docs.viator.com/partner-api/)
- GetYourGuide: partner API over 75,000+ activities; affiliate commission quoted as 10% on GetYourGuide's own page, 7% base on Awin (US, 30-day cookie) and 5% on Tradedoubler (search snippets; sources conflict). — [GetYourGuide partner API spec](https://context7.com/getyourguide/partner-api-spec); [Awin: GetYourGuide](https://ui.awin.com/merchant-profile/18925?pid=51861)

**Flight status and tracking data**
- FlightAware AeroAPI: Personal tier (no minimum, up to $5 free a month) is for "personal or academic purposes only". Standard is $100/month minimum and allows business and B2C use, with alerts. Premium is $1,000/month minimum and adds Foresight predicted arrival times. Per result set: flight status $0.005, position $0.010, track $0.012; push alert delivery to a callback URL $0.020 each; alert management free. — [FlightAware AeroAPI](https://www.flightaware.com/commercial/aeroapi/) (retrieved 2026-11-24)
- aviationstack: Free 100 requests/month, non-commercial only. Basic $49.99/month (10,000 requests), Professional $149.99 (50,000), Business $499.99 (250,000), all with commercial use, real-time and historical flights. — [aviationstack pricing](https://aviationstack.com/pricing) (retrieved 2026-11-24)
- Cirium and OAG: custom quotes; Cirium offers a 30-day trial and usage-based commercial plan; OAG has a free trial (secondary comparison). — [Geekflare: flight data APIs 2026](https://geekflare.com/dev/flight-data-api/); [Cirium developer centre](https://developer.flightstats.com/getting-started/) (search snippets)

**Carbon data, offsets and sustainable fuel**
- Google Travel Impact Model API: public and "free of charge" with an API key; `computeFlightEmissions` gives per-passenger estimates by cabin for flights departing in the next 11 months, plus typical route emissions and a contrail-impact bucket; data under CC BY-SA 4.0. — [Google: Travel Impact Model API](https://developers.google.com/travel/impact-model); [computeFlightEmissions reference](https://developers.google.com/travel/impact-model/docs/reference/rest/v1/flights/computeFlightEmissions) (search snippets)
- CHOOOSE: API to calculate footprints and sell offsets or sustainable aviation fuel in the checkout; live with Norwegian and Finnair for Business; no pricing found. — [SkyNRG: SAF for travel companies](https://skynrg.com/creating-demand/saf-for-travel-companies); [Springwise on CHOOOSE](https://springwise.com/climate-change/climate-tool-connects-digital-checkouts-to-carbon-offsetting) (search snippets)
- SQUAKE: "carbon infrastructure for travel and logistics", aimed at travel management companies, corporates and carriers; developer hub at docs.squake.earth; no public pricing. — [SQUAKE](https://www.squake.earth/) (retrieved 2026-11-24)
- Thrust Carbon: emissions calculator (assured to ISO 14083:2023), booking-time nudges and an Emissions API, aimed at corporate travel programmes; no prices. — [Thrust Carbon](https://thrustcarbon.com/) (retrieved 2026-11-24)

**Seat quality and aircraft information**
- SeatMaps (Quicket): seat-map data and graphics covering 94% of commercial fleets, with a React library; pricing negotiated on volume and contract length. — [SeatMaps for business](https://seatmaps.com/for-business) (search snippet)
- AeroLOPA offers its cabin data as a versioned API with an OpenAPI spec; no public price or licence terms. — [AeroLOPA partners](https://www.aerolopa.com/partners) (search snippet)
- Aviation Edge sells a seat-configuration API with seat pitch, width, layout and amenities. — [Aviation Edge: seat configuration API](https://aviation-edge.com/airplane-seat-configuration-api/) (search snippet)

**Weather and currency**
- Open-Meteo: the free API is for non-commercial use only (10,000 calls/day). Commercial plans are fixed monthly subscriptions (Standard 1M calls/month, Professional 5M); prices are not on the page read. Data is CC BY 4.0 and attribution is required. — [Open-Meteo pricing](https://open-meteo.com/en/pricing) (retrieved 2026-11-24)
- Frankfurter: free, open-source exchange-rate API with no key; reference rates from 112 central banks and official sources, 219 currencies, mostly daily updates; commercial use permitted; "reference rates, not live market quotes". — [Frankfurter](https://frankfurter.dev/) (retrieved 2026-11-24)

### Inferences
- Quickest real add-ons for a new site: Viator activities (free API, bookable on-site at the top tier), an eSIM offer (Holafly affiliate now, Airalo API after approval), AirHelp links in disruption emails, Sherpa's widget for entry rules, and Google's emissions API. None needs volume.
- Flight status alerts are a paid feature: FlightAware Standard is at least $100 a month before usage, and aviationstack $49.99 a month. Free tiers forbid commercial use. A cheaper base layer is Duffel's own schedule-change webhook, which costs nothing but covers schedule changes only, not day-of-travel delays or gates.
- Insurance and "flex" products (Cover Genius, Koala, HTS, Qover) are regulated and contract-led. Insurance distribution also needs the right licence or an appointed-representative arrangement in each market. These are medium-term, not launch features. Koala's CFAR and change-for-any-reason are the closest replacement for Duffel's missing CFAR.
- Lounge access is reachable through small resellers (LoungePair, airport.online) rather than Collinson or DragonPass directly.
- Seat-quality scoring (pitch, width, "avoid this seat") needs licensed data; scraping AeroLOPA or similar would breach terms. Duffel's own seat map already gives layout, exit rows and wing position for free where the airline supports it.
- Carbon display is free and credible if it uses Google's model per flight; selling offsets or fuel needs a contract with CHOOOSE or SQUAKE.

### Gaps
- Not researched because the search budget ran out: battleface, Faye and Allianz Partners partner terms (battleface's partner page returned 403); Setoo/Pattern; DragonPass and Priority Pass developer terms; OAG and Cirium entry pricing; fare-prediction and fare-history data sources (for example Travelpayouts' data API); airport-guide data sources.
- GetYourGuide's partner page could not be read (content did not load); its API access criteria and current commission are unconfirmed.
- Viator's commission percentage is not on the page read (8% is commonly quoted but unverified here).
- Airalo wholesale prices and minimum selling prices; Mozio's current commission; Sherpa's actual revenue share: not public or conflicting.
- Insurance licensing requirements per market for a site that embeds cover were not researched.

---

## 6. Features the site can build with no partner at all

### Takeaway
Most "clarity" features need only data the site already receives from Duffel plus free platform tools: price alerts on saved searches, a plain-language fare-rule explainer, an all-in price with bags, itemised taxes, CO2 per option, wallet passes, calendar files, rich Gmail confirmations and shareable trips. The real costs are Duffel's search-to-book ratio for alerts, and the Apple and Google issuer set-up for wallet passes.

### Cited Findings
- Price alerts by re-running searches: searches are free up to 1,500 per booking, then $0.005 each. — [Duffel pricing](https://duffel.com/pricing)
- Fare-rule explainer: offers and orders expose change and refund permission with penalty amount and currency, at offer and slice level, and fare brand names; `null` means unknown. — [Duffel docs: Displaying offer and order conditions](https://duffel.com/docs/guides/offer-and-order-conditions); [Duffel changelog](https://changelog.duffel.com/)
- Total price with bags included: offers can return available paid services (`return_available_services=true`), and included baggage sits on the passenger, so both can be combined into one figure where the airline supports bag sales. — [Duffel docs: Adding Extra Bags](https://duffel.com/docs/guides/adding-extra-bags)
- Tax transparency: itemised tax breakdown by tax code on offers and orders since 28 Sep 2026. — [Duffel changelog](https://changelog.duffel.com/)
- CO2 per option: `total_emissions_kg` on every offer; Google's free Travel Impact Model API can add per-cabin estimates and contrail impact. — [Duffel changelog, 12 Oct 2019](https://changelog.duffel.com/announcements/we-now-include-information-about-carbon-emissions-with-every-offer-returned-from-the-api-); [Google: Travel Impact Model API](https://developers.google.com/travel/impact-model)
- Schedule-change alerts: the `order.airline_initiated_change_detected` webhook lets the site email or text the traveller when the airline moves a flight. — [Duffel docs: Receiving Webhooks](https://duffel.com/docs/guides/receiving-webhooks)
- Credit wallet in the account: airline credits can be listed per customer and applied to new searches automatically. — [Duffel docs: Using Airline Credits](https://duffel.com/docs/guides/using-airline-credits)
- Apple Wallet passes: passes must be signed with an Apple-issued certificate tied to an Apple Developer account; styles include Boarding Pass, Event Ticket and Generic; passes can be distributed by email or on the web without an app; updates arrive by push notification; barcodes QR, Aztec, PDF417. If the certificate expires, new passes and updates stop. — [Apple Developer: Wallet, get started](https://developer.apple.com/wallet/get-started/) (retrieved 2026-11-24)
- Google Wallet passes: needs a Google Wallet API issuer account; the REST API creates "Add to Google Wallet" links for web, email and SMS; the Generic pass type suits "reservation confirmations". Issuer accounts start in demo mode and need publishing access approval before public use; boarding passes use a FlightClass (search snippet). Passes holding personal data may need the pre-approved "Generic Private" type. — [Google Wallet: Generic passes](https://developers.google.com/wallet/generic) (retrieved 2026-11-24); [Google Wallet: Boarding passes](https://developers.google.com/wallet/tickets/boarding-passes)
- Rich Gmail confirmations: `FlightReservation` markup in the confirmation email lets Google show flight details and a check-in button (`checkinUrl`), with modify and cancel links. Required: reservation number and status, passenger name, flight number, airline, airports and times. — [Google: FlightReservation email markup](https://developers.google.com/workspace/gmail/markup/reference/flight-reservation) (retrieved 2026-11-24)
- Currency display: Frankfurter provides free reference rates with commercial use allowed. — [Frankfurter](https://frankfurter.dev/)
- Destination weather: Open-Meteo requires a paid plan for commercial use. — [Open-Meteo pricing](https://open-meteo.com/en/pricing)

### Inferences
- Buildable with no outside dependency and no source needed beyond the site's own stack: calendar file (.ics) export of an itinerary, shareable read-only trip links, group or shared trip planning (shared saved trips, voting, split passenger entry), and a document checklist driven by route and passport nationality (the checklist content itself needs a data source such as Sherpa to be reliable for visas).
- A wallet pass issued by the site is an itinerary or reservation pass, not an airline boarding pass. Real boarding passes with a scannable barcode come only from the airline after check-in. The pass should be labelled as a trip pass to avoid misleading travellers. Apple's and Google's boarding-pass styles are designed for carriers; the Generic or Event style is the safer choice.
- Wallet passes can be updated by push when Duffel's schedule-change webhook fires, giving "your pass updates itself when the airline changes your flight" at no partner cost.
- Price alerts are the one no-partner feature with a running cost. Sensible limits: check saved searches once or twice a day, cap alerts per account, and stop after the travel date.
- A fare-rule explainer must show "not stated by the airline" when conditions are null, or it will mislead.
- "Total price with bags" works only for airlines where Duffel returns bag services; for others the site can show included allowance but not the add-on price.
- Gmail markup may require sender registration with Google before it is shown to all users; the reference page read does not describe that step.

### Gaps
- Apple Developer Program membership and its fee, and the Pass Type ID step, are not stated on the page read (the search budget ran out before this was verified).
- Whether Google will approve an issuer account for a non-airline agent issuing flight-style passes was not confirmed.
- Gmail markup registration and sender-quality requirements were not read.
- No source was found (or sought, after the budget ran out) for free airport-guide data.
