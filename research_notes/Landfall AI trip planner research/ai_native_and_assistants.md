# AI-native travel products and travel booking inside general AI assistants (state as of 26 November 2026)

Source labels used on every finding:
- [P] = primary company page that I opened and read (company site, help page, press release, connector listing). Company claims on these pages are company-reported.
- [T] = trade press or other third-party page that I opened and read. Many Skift pages are paywalled, so only the visible part was read.
- [S] = search result snippet only. The page was not opened, or it refused the fetch (PhocusWire, TravelDailyNews, Business Traveller, Phocuswright, Sabre investor site, Mastercard newsroom and Business Wire all returned 403; McKinsey timed out; Afar returned empty; Outside redirected to a login). Treat [S] items as leads to verify.
- "Older" = dated before 2025.
- Lower-tier outlets (TravelersToday, Crypto Briefing, LetsDataScience, Perplexity AI Magazine, eesel.ai) are flagged where used.

Search budget: 40 web searches used (39 ran, 1 was blocked before sending because the query contained a company executive's name; it was rerun without the name).

## 1. For each product: what does it do end to end, live prices, in-chat payment, changes and cancellations, merchant and support?

### Takeaway
By late 2026 a handful of products really do take payment inside the conversation for flights (Meta's Muse via Duffel, Booking Holdings' Lola via Duffel, Mindtrip via Sabre and PayPal, Navan Edge, Otto, Instinct), but almost every travel "app" or "connector" inside ChatGPT, Claude and Gemini still stops at search and hands the traveler to a website to pay. After-booking servicing is the thin part everywhere: it is either routed to a human desk (Duffel's 24/7 team, Navan's agents, Otto's partner travel management company, Expedia support) or explicitly not supported in the chat (Expedia inside Muse, Booking.com's connector).

### Cited Findings

Quick map (details and sources in the bullets below):

| Product | Live prices | Pay in chat | Change or cancel in chat | Merchant / support |
|---|---|---|---|---|
| Meta Muse (flights) | Yes, Duffel | Yes, Stripe Link one-time card, user must approve | Reported to flow through the Duffel integration | Merchant of record not disclosed; Duffel 24/7 human support |
| Meta Muse (Expedia hotels) | Yes | Yes, pay-now rates only | No (Expedia says not supported) | Expedia is merchant of record and handles support |
| Instinct | Yes (errors reported) | Yes, Stripe Link one-time card | Says it books and rebooks | User is "buyer of record"; disputes are with the merchant |
| Lola (Booking Holdings) | Yes | Yes, flights with seats and bags | Not documented | Not documented; Ten Group human concierge by tier |
| Vayo (Booking Holdings) | Yes | Private beta; books by operating websites plus some APIs | Monitors and flags; hotels: prompts user to rebook | Not documented |
| Mindtrip Flights | Yes, Sabre | Yes, PayPal | Not documented | Not documented |
| Navan Edge | Yes | Yes, personal card | Yes, with explicit confirmation | Navan; 24/7 human agents in same thread |
| Otto | Yes | Yes | Rebooks; cancel tool exists | Unnamed partner travel management company, 1-800 line |
| ChatGPT travel apps | Yes (accuracy varies) | No, hand off to site | No | The brand's own site |
| Claude connectors (Booking.com, Expedia, lastminute.com, Kiwi.com) | Yes | No, link out | No | The brand's own site |
| Google AI Mode hotels | Yes | Yes, "Continue on Google", Google Pay | Not documented | Hotel or online travel agency is merchant of record and handles service |
| Layla, Trip Planner AI, Wonderplan, GuideGeek | Partly | Mostly link out | No | Partner sites |

Meta Muse (general personal agent, launched in the US around 8 to 9 September 2026)
- Duffel says "From today, users of Muse in the US ... can now search, book and manage holidays", with live inventory from "500+ airlines", management "handling cancellations and disruptions", and "24/7 support, giving users access to travel experts whenever they need human help". The post does not name the merchant of record or describe the payment flow, and does not explicitly mention changes. [P] - [Duffel blog](https://duffel.com/blog/millions-of-users-can-now-use-duffel-to-search-book-and-manage-holidays-on-muse-the-new-personal-ai-agent-from-meta)
- Skift's test found two separate paths with "no unified path": flights through a direct Duffel connection, hotels through a browser that shops Expedia and Hotels.com "the way a person would". Flight payment runs through a virtual card via Stripe. Muse tends to re-search repeatedly when a budget is not met. [T] - [Skift, 9 Sep 2026](https://skift.com/2026/09/09/meta-says-its-muse-agent-books-travel-heres-what-that-actually-means/)
- Lower-tier outlet: payments use Stripe's Link wallet, with a single-use virtual card limited to the approved amount where the business does not accept Link; Muse requires explicit approval before any purchase; "Changes, cancellations, and disruption management all flow through the same integration"; Duffel can be merchant of record or the airline can, and "Meta's launch materials do not specify which configuration Muse uses"; no Muse-specific support exists for hotels booked through the browser path; US only, 18 and over; free tier plus plans at $20 and $100 per month. [T] - [TravelersToday, 11 Sep 2026](https://www.travelerstoday.com/articles/60971/20260911/meta-muse-books-flights-through-500-airlines-hotels-are-different-story.htm)
- Expedia hotel booking inside Muse went live in the US in early November 2026. Expedia: the integration "covers natural-language search and booking, but not cancellations or rebooking"; "Because Expedia is the merchant of record, changes can be made through Expedia's customer support". Payment runs through Stripe Link. In Skift's limited test Muse could book only pay-now rates; pay-at-property listings needed the browser. [T] - [Skift, 9 Nov 2026](https://skift.com/2026/11/09/expedia-goes-live-on-muse-but-its-ai-wins-are-inside-its-own-apps/)
- Lower-tier outlet: Muse had more than 2.5 million downloads by 22 September 2026. [T] - [Crypto Briefing](https://cryptobriefing.com/meta-muse-expedia-ai-travel-bookings/)

Instinct (general agent you text, invite-only)
- Works over SMS, WhatsApp and voice; handles booking, rebooking, applying airline credits, fare-drop monitoring, seating families together. Skift says most rival agents "stop short at the final booking step". Problems: quoted incorrect hotel rates, skips standard confirmation steps, revised its terms after criticism. Skift did not establish whether it books by supplier connection or by operating websites. [T] - [Skift, 4 Sep 2026](https://skift.com/2026/09/04/a-viral-ai-bot-just-showed-travel-what-frictionless-actually-means/)
- Lower-tier review: purchases use a one-time Stripe Link card for an approved amount; "You are the buyer of record. Disputes are between you and the merchant"; terms say Instinct is not responsible for unintended actions; reported failures include changing a user's seat during check-in and worse cart checkouts. [T] - [eesel.ai review, edited 24 Nov 2026](https://www.eesel.ai/blog/instinct-ai-review)

Lola (Booking Holdings, launched 29 September 2026)
- Wholly owned by Booking Holdings, founded by Kayak's co-founders, built on a separate stack; meant to take a traveler "from an open-ended idea to a booked trip in one chat"; sells supply from Booking.com, Priceline, Agoda and partners (OpenTable, SeatGeek, GetYourGuide, FareHarbor, Nuitée, Ten Group and others); tiers are Free, Plus $5 a month, VIP $25 a month with 12-month commitments; subscriptions replace commissions (Lola passes the commission back); "Humans stay in the chat" through Ten Group concierge, metered by tier. Merchant of record, change and cancel handling are not covered in the visible text. [T] - [Skift, 29 Sep 2026](https://skift.com/2026/09/29/kayak-co-founders-launch-lola-booking-holdings-new-ai-assistant-exclusive/)
- Lola connects by direct connection to GetYourGuide, Viator and Hertz and to the distributors Duffel and Nuitée. [T] - [Skift, 18 Nov 2026](https://skift.com/2026/11/18/lola-ceo-steve-hafner-on-metas-muse-the-more-they-scale-the-more-money-they-will-lose/)
- Lola added flight search and booking "without leaving the Lola interface" in early November 2026, including seat selection and bags. [S] - [PhocusWire](https://www.phocuswire.com/news/startups/bookings-lola-gets-flight-booking-capabilities-100-million-dollar-planned-investment)

Vayo (Booking Holdings, Seattle, private beta from 14 October 2026)
- Connects to the user's inbox, reads travel confirmations, monitors for price drops and changes, flags knock-on effects of a delay. On one Alaska Airlines fare drop it captured the difference as a credit; "For hotels, it currently prompts users to rebook". Free during beta, no settled business model. [T] - [GeekWire](https://geekwire.com/2026/booking-holdings-unveils-ai-travel-startup-vayo-based-in-seattle-with-a-planned-100m-investment)
- From 17 November 2026 "it can book flights and hotels by navigating brands' websites"; direct connections cover Booking.com, OpenTable and SeatGeek; "where suppliers don't permit agent bookings, Vayo hands the checkout back for the traveler to finish". Still private beta; no volumes disclosed. [T] - [Skift, 17 Nov 2026](https://skift.com/2026/11/17/booking-holdings-ai-agent-vayo-can-now-reserve-flights-and-hotels/)
- General availability expected in the first half of 2027. [S] - [search summary of Vayo coverage](https://www.phocuswire.com/news/startups/booking-holdings-launches-vayo-for-leisure-travel-planning)

Mindtrip
- Mindtrip Flights launched 6 May 2026 with checkout inside the chat: Sabre supplies live inventory and booking, Mindtrip runs the conversation, PayPal handles payment. Hotels to follow. Skift: "Mindtrip Flights is the first product that has to prove it." Merchant of record, in-chat changes and support are not covered. [T] - [Skift, 6 May 2026](https://skift.com/2026/05/06/sabre-mindtrip-paypal-launch-agentic-ai-travel-booking/)
- "Stays" (conversational hotel discovery and price-drop alerts) added July 2026. [S] - [Dealroom profile](https://dealroom.co/companies/mindtrip/)

Navan Edge and Ava (business travel)
- Company blog: Edge books flights, hotels and restaurants in one chat thread with "no redirects to external websites"; "When Navan Edge shows a flight at a certain price, that seat exists and that price is bookable in the same conversation"; "It will always ask for your explicit confirmation before booking, changing, or canceling anything"; "24/7 human travel experts join the same chat thread with full context"; free, "no subscription, no corporate account required"; travelers pay with personal cards; inventory includes "systems only available to licensed travel platforms" (not named). [P] - [Navan blog](https://navan.com/blog/edge/what-is-ai-travel-agent)
- Edge was unveiled around 2 March 2026 (Bloomberg headline calls it an AI "executive assistant"). Ava is the virtual agent in Navan's core platform; Navan reports 54% of support requests resolved with AI and a satisfaction score of 78. [S] - [Bloomberg](https://www.bloomberg.com/news/articles/2026-03-02/travel-booking-platform-navan-unveils-ai-executive-assistant), [Navan Intelligence](https://navan.com/intelligence)

Otto (business travelers without a corporate travel programme)
- Company site: books and manages flights, hotels and cars, applies loyalty numbers, "rebooks when plans change", works from Outlook and Google calendars, does not plan vacations; free for one year; a partner travel management company (unnamed) and a 1-800 number provide human help; available on web, iOS, Android and inside Claude, ChatGPT, Slack, Teams, WhatsApp and email. [P] - [ottotheagent.com](https://www.ottotheagent.com/)
- Otto's Claude connector (added June 2026, 14 tools) includes book_flight, book_hotel, get_bookings and cancel_booking. The listing says you can "exchange or cancel a flight or hotel", but no exchange tool is listed. Sign-in required. This is the only travel connector I found in Claude's directory that books inside Claude. [P] - [Claude connector listing](https://claude.com/marketplace/connectors/otto-travel)

BizTrip AI, Soar, Odessia
- BizTrip AI: corporate travel agent, San Francisco, partnership with Sabre, planning inside Slack, Teams and iMessage. [S] - [Business Wire, 2 Feb 2026](https://www.businesswire.com/news/home/20260202904313/en), [PhocusWire](https://www.phocuswire.com/news/technology/biztrip-ai-adds-trip-planning-in-slack-teams-and-imessage)
- Soar (New York): reads your email, works over iMessage including group chats, handles check-ins, visa guidance and rebooking; launched 2026 after a year in beta. A separately reported "Soar AI" announced on 26 July 2026 what it called the first interface for agents to find and book flights "at market rates with no extra fees"; I could not confirm they are the same company. [S] - [PhocusWire](https://www.phocuswire.com/interviews/startups/startup-stage-soar), [RuntimeWire](https://runtimewire.com/article/soar-ai-launches-mcp-interface-for-no-fee-flight-booking)
- Odessia: text-based concierge with IATA accreditation and hotel perks, required Gmail access; launched 14 October 2026; bought and shut by OpenAI on 10 November 2026. Existing reservations stay valid because they are "held directly by the airline or hotel". Lower-tier outlet. [T] - [TravelersToday](https://www.travelerstoday.com/articles/61254/20261112/openai-buys-odessia-shuts-it-down-ai-travel-agent-closes-27-days-after-launch.htm)

Itinerary-first planners
- Layla (Berlin, founded 2023): "uses conversational AI to help travelers plan and book trips with live pricing"; acquired by Expedia Group, disclosed 31 July 2026. [T] - [Skift, 31 Jul 2026](https://skift.com/?p=832052)
- Trip Planner AI: builds itineraries, claims to compare "real-time prices for flights and hotels", then you "book directly with trusted platforms" (Skyscanner, Booking.com, GetYourGuide, Viator); no in-app payment; the site hands travelers to Layla.ai. [P] - [tripplanner.ai](https://tripplanner.ai/)
- Wonderplan: free itinerary generator with accommodation recommendations and PDF export; its page says nothing about live prices, booking or payment. [P] - [wonderplan.ai](https://wonderplan.ai/)
- GuideGeek (Matador Network): chat on WhatsApp, Instagram and Messenger; the site claims "Book everything in one conversation" but names no booking partner or payment method; sells "GuideGeek for Brands" to destinations. [P] - [guidegeek.com](https://guidegeek.com/)

Travel apps and connectors inside general assistants
- ChatGPT: Booking.com and Expedia apps launched 6 October 2025; the user clicks through to the partner site to finish. [S] - [Skift, 6 Oct 2025](https://skift.com/2025/10/06/expedia-booking-chatgpt-apps-openai/), [Expedia newsroom](https://www.expedia.com/newsroom/smart-trip-planning-new-expedia-app-in-chatgpt-to-plan-your-trip)
- Radisson (28 July 2026) and Motel 6 apps in ChatGPT both send the user to the brand site to pay; Radisson says in-chat booking comes later. [T] - [The Next Web](https://thenextweb.com/news/radisson-motel-6-chatgpt-apps-agentic-commerce-hotels)
- Trade analysis, July 2026: travel launches built on the Model Context Protocol are "primarily discovery experiences"; "The handoff to traditional systems happens the moment actual money or contractual commitment is involved." [T] - [OAG](https://www.oag.com/builders/protocol-reshaping-ai-talks-travellers)
- Claude, Booking.com connector: search only. "Bookings and payments do not happen inside Claude"; it cannot manage or modify reservations. [P] - [Booking.com developers](https://developers.booking.com/mcp/booking-connector/about)
- Claude, lastminute.com connector: flights, hotels and packages with real-time prices; each result carries a link and "the final booking is completed on the lastminute.com website". [P] - [lastminute.com technology](https://technology.lastminute.com/mcp)
- Claude, Kiwi.com connector (added November 2025): one tool, search-flight; no sign-in. [P] - [Claude connector listing](https://claude.com/marketplace/connectors/kiwi-com)
- Claude, Expedia connector: flights and hotels, US users only, links to Expedia to book. [S] - [Claude connector listing](https://claude.com/marketplace/connectors/expedia)
- Claude, DirectBooker connector (added February 2026): hotel search with direct rates; booking completes on the hotel's own site. [P] - [Claude connector listing](https://claude.com/marketplace/connectors/directbooker)
- Google AI Mode: hotel booking launched 27 August 2026 in the US in English ("Continue on Google"), with Booking.com, Expedia, Hilton, Marriott, IHG and others; the hotel or platform is merchant of record and handles service. On flights Google said "We're still actively thinking about and looking at flight booking for the future." [S] - [Skift, 27 Aug 2026](https://skift.com/2026/08/27/googles-agentic-hotel-booking-tool-comes-to-ai-mode/), [Google blog](https://blog.google/products-and-platforms/products/search/book-travel-ai-mode/)
- Google's hotel tool settles through Google Pay and passes the merchant only name, payment, occupancy and property; "The conversation stays with Google". [T] - [Skift, 19 Oct 2026](https://skift.com/2026/10/19/ai-travel-booking-who-controls-travel-commerce-stack/)

Incumbent assistants
- Expedia has deprioritised its all-in-one concierge Romie in favour of several specialised agents (from Skift's machine-generated key points, not the article body). [T] - [Skift, 31 Jul 2026](https://skift.com/?p=832052)
- Priceline rebuilt Penny as a multi-agent system (June 2026) so a traveler can "move toward booking" in one conversation; no numbers given. [T] - [Skift, 3 Jun 2026](https://skift.com/2026/06/03/priceline-penny-revamp-multiagent-anthropic-claude/)
- Kayak launched AI Mode in October 2025 and announced 28 AI features in November 2026; as last reported, "Book" still redirected to the traditional checkout. [S] - [TechCrunch](https://techcrunch.com/2025/10/16/kayak-launches-an-ai-mode-for-travel-questions-search-and-bookings/), [Skift](https://skift.com/?p=849507)

Agentic browsers (assistants that operate a website)
- Bain test (March 2026): no tool was reliable; browser agents "stalled on date pickers and fare selectors", looped for 10 to 20 minutes, and were broken by CAPTCHAs, two-factor checks, add-on selection and timeouts; "OTAs dominated AI-agent-mediated transactions". [T] - [Bain](https://www.bain.com/insights/is-the-airline-industry-ready-for-agent-led-bookings/)
- Lower-tier guide (16 August 2026): OpenAI's cloud browser "cannot accept credentials, use password managers, sign in or complete payments" at launch; Google's Gemini in Chrome starts a booking and hands sensitive steps back to the user; Perplexity's Comet can fill forms with user oversight. It also says OpenAI's Atlas browser "was discontinued in August 2026" without citation. [T] - [Perplexity AI Magazine](https://perplexityaimagazine.com/ai-tools/ai-browser-agent-booking-flights-2026/)
- OpenAI's own Atlas page says Atlas "has since been deprecated". [S] - [OpenAI](https://openai.com/index/introducing-chatgpt-atlas/)
- United Airlines (11 November 2026) is restricting "unauthorized, third-party personal AI agents or assistants" on its own channels and indirectly through agencies and aggregators, citing credential sharing, unintended purchases and aviation rules. The visible text does not say whether bookings through a supplier connection such as Duffel are covered. [T] - [Skift, 11 Nov 2026](https://skift.com/2026/11/11/united-airlines-moves-to-block-personal-ai-agents-from-booking-flights/)
- Amazon blocked Meta's Muse and Resy locked out an Instinct user, per GeekWire. [T] - [GeekWire](https://geekwire.com/2026/booking-holdings-unveils-ai-travel-startup-vayo-based-in-seattle-with-a-planned-100m-investment)

### Inferences
- Three booking patterns now exist: (a) a supplier connection plus a wallet (Muse flights, Lola, Mindtrip, Navan, Otto), (b) operating consumer websites in a browser (Muse hotels at launch, Vayo, Instinct in part), (c) search then link out (nearly all ChatGPT and Claude travel apps). Pattern (a) is the only one with a defined support path, and pattern (b) is the one suppliers are starting to block.
- Even where booking works in chat, servicing after the sale is where products go quiet. Expedia's deliberate exclusion of cancellations and rebooking from its Muse integration is the clearest example.
- "Atlas" in the brief most plausibly refers to OpenAI's ChatGPT Atlas browser, which is covered above. I did not find a separate, widely covered AI travel product called Atlas, but I did not spend a dedicated search on it.

### Gaps
- Merchant of record for Muse flights, Lola, Mindtrip Flights and Vayo is not stated on any page I could read. The Sabre press release that might answer it for Mindtrip refused the fetch.
- No hands-on test of changing or cancelling a flight inside Muse was found; the "changes flow through the same integration" claim rests on one lower-tier outlet and Duffel's own wording ("manage").
- Lola's in-chat flight booking details come only from snippets (PhocusWire blocked).
- GuideGeek's "book in one conversation" claim could not be verified against a named supplier.
- Navan Edge supply sources and Otto's partner travel management company are not named.

## 2. Which supply do they use, and which are known Duffel customers?

### Takeaway
Duffel has become the default flight plumbing for the new general agents: it is confirmed behind Meta's Muse and Booking Holdings' Lola, and one study says Instinct too. Sabre is the main rival for AI-native travel startups (Mindtrip, BizTrip), while the online travel agencies supply hotels through their own apps, connectors and affiliate links.

### Cited Findings
- Meta Muse flights run on Duffel (500+ airlines); Duffel says "AI platforms [are] now among its fastest-growing customer segments" and that it has passed a "$1bn in TTV run rate" (company-reported). [P] - [Duffel blog](https://duffel.com/blog/millions-of-users-can-now-use-duffel-to-search-book-and-manage-holidays-on-muse-the-new-personal-ai-agent-from-meta)
- "Duffel, not Amadeus, has the direct relationship with Muse." Duffel's inventory includes direct airline connections, NDC content and traditional inventory from Travelport. Perplexity uses Selfbook for hotels and payments; Nuitée supplies hotels to Grab and Revolut. [T] - [Skift, 8 Nov 2026](https://skift.com/?p=847440)
- Lola connects to Duffel and Nuitée, plus GetYourGuide, Viator and Hertz directly. [T] - [Skift, 18 Nov 2026](https://skift.com/2026/11/18/lola-ceo-steve-hafner-on-metas-muse-the-more-they-scale-the-more-money-they-will-lose/)
- A Propellic study as reported by TradeArabia calls Duffel "the booking API behind both agents' flight reservations" (Muse and Instinct) and says 57% of audited flight scenarios would have gone through Duffel even when users named an airline, 28% direct, 14% through online travel agencies. This is the only source tying Instinct to Duffel. [T] - [TradeArabia, 11 Nov 2026](https://tradearabia.com/News/489581/AI-travel-agents-route-most-flight-bookings-through-third-party-platforms-Propellic-finds)
- Other Duffel customers named: Robinhood (travel for cardholders), and a hotel partnership with Katanox announced 11 November 2026 covering 1.6 million properties, with the hotel as merchant of record. Duffel's co-founder: "It's been staggering, the number of times where the customer arrives at the property and they don't have the booking". [T] - [Skift, 11 Nov 2026](https://skift.com/?p=848215)
- Rippling Travel is powered by Duffel (August 2026). [S] - [The Business Travel Magazine](https://thebusinesstravelmag.com/duffel-partners-with-rippling-to-power-rippling-travel/)
- Duffel has no official server for the Model Context Protocol; third parties (Merge, community projects) offer one covering search, booking, changes and cancellations. [S] - [Merge](https://www.merge.dev/connectors/duffel), [Jentic](https://jentic.com/apis/duffel.com/duffel)
- Duffel's Trustpilot page has 2026 complaints about slow responses to urgent ticketing issues (unverified individual reviews). [S] - [Trustpilot](https://it.trustpilot.com/review/www.duffel.com)
- Sabre: powers Mindtrip Flights (with PayPal for payment). [T] - [Skift, 6 May 2026](https://skift.com/2026/05/06/sabre-mindtrip-paypal-launch-agentic-ai-travel-booking/). Sabre also invested in and partnered with BizTrip AI. [S] - [Business Wire](https://www.businesswire.com/news/home/20260202904313/en)
- Travelport: used with Booked AI in Mastercard's agent payment test. [T] - [Payments Dive, 16 Nov 2026](https://paymentsdive.com/news/mastercard-pilots-ai-travel-purchases/874746)
- Affiliate links: Trip Planner AI lists Skyscanner, Booking.com, GetYourGuide and Viator. [P] - [tripplanner.ai](https://tripplanner.ai/)
- Vayo: its own booking technology, direct connections to Booking.com, OpenTable and SeatGeek, websites for the rest. [T] - [Skift, 17 Nov 2026](https://skift.com/2026/11/17/booking-holdings-ai-agent-vayo-can-now-reserve-flights-and-hotels/)
- Bain: language models reached airline websites directly only about 5% of the time and favoured online travel agencies because their data is "cleaner, more structured, and more agent-readable". [T] - [Bain](https://www.bain.com/insights/is-the-airline-industry-ready-for-agent-led-bookings/)

### Inferences
- A small site already on Duffel has the same flight plumbing as Muse and Lola, including the order change and cancellation functions. The supply is not the moat; the product and servicing built on top are.
- Because Duffel now powers assistants with enormous reach, "we use Duffel" does not differentiate. What the large agents have not shown is dependable, self-serve changes.

### Gaps
- Duffel's customer page returned 404, so I could not list its published customer stories. No Duffel case study of an AI trip planner was found beyond Muse.
- Supply behind Navan Edge, Otto, Soar, Layla and GuideGeek is not named in anything I read.
- Whether United's block reaches Duffel-sourced bookings is unknown.

## 3. Traction and money: funding, users, bookings, and which have shut down or pivoted?

### Takeaway
Money has moved to general agents and incumbent-backed ventures (Instinct at a reported $10 billion valuation, Booking Holdings committing up to $200 million across Lola and Vayo), while independent trip planners stayed small and were absorbed (Layla by Expedia, Odessia by OpenAI). Almost every published traction number is "users" or "trips planned"; real booked volume through AI is still tiny (about 2% of US travelers booked through an AI platform; Booking.com says AI referrals are well under 1% of room nights).

### Cited Findings
Funding and scale
- Instinct: $250 million Series B at a $2.5 billion valuation and $350 million total (early September 2026); then a $1 billion Series C at $10 billion, confirmed by the company; 14 employees. Founder claims more than $1 billion a year in transaction volume, "50% of that is travel alone"; Skift notes the calculation method is not explained. [T] - [Skift, 4 Sep 2026](https://skift.com/2026/09/04/a-viral-ai-bot-just-showed-travel-what-frictionless-actually-means/), [Skift, 28 Sep 2026](https://skift.com/2026/09/28/instincts-app-is-fueled-by-travel-founder-says-its-half-of-volume/)
- Lola: up to $100 million from Booking Holdings, plus up to $100 million for Vayo, for marketing and model costs; 14 employees (about 20 at launch per an earlier Skift piece); no user or booking figures. Its chief says "no AI agent has yet cracked turning discovery into bookings". [T] - [Skift, 18 Nov 2026](https://skift.com/2026/11/18/lola-ceo-steve-hafner-on-metas-muse-the-more-they-scale-the-more-money-they-will-lose/), [Hospitality Net, Phocuswright Conference](https://www.hospitalitynet.org/news/4135583/ai-agents-and-the-battle-for-the-traveler-dominate-day-1-of-the-phocuswright-conference-2026)
- Vayo: the $100 million is "subject to continued advancement of the product and market conditions"; about 20 staff. [T] - [GeekWire](https://geekwire.com/2026/booking-holdings-unveils-ai-travel-startup-vayo-based-in-seattle-with-a-planned-100m-investment)
- Mindtrip: December 2025 round from Capital One Ventures and United Airlines Ventures; total funding $22.5 million per PhocusWire, $19 million per CB Insights (conflict). About 1.5 million monthly users as of May 2026 (secondary source; a user count, not bookings). $12 million round in September 2024 (older). [S] - [PhocusWire](https://www.phocuswire.com/mindtrip-ai-travel-planning-capital-one-ventures-united-airlines-ventures), [CB Insights](https://www.cbinsights.com/company/mindtrip), [WebProNews](https://www.webpronews.com/mindtrips-ai-tackles-the-chaos-of-flight-booking-that-search-engines-ignore), [Skift 2024](https://skift.com/2024/09/17/mindtrip-raises-12-million-in-tough-funding-environment-for-ai-trip-planners/)
- Layla: about €5 million ($5.7 million) total funding; bought by Expedia, terms undisclosed, no traction figures given. [T] - [Skift, 31 Jul 2026](https://skift.com/?p=832052)
- Trip Planner AI: "8M+ trips planned" (company-reported, trips planned not booked). [P] - [tripplanner.ai](https://tripplanner.ai/)
- Otto: $6 million seed led by Madrona, August 2024 (older). [S] - [TechCrunch](https://techcrunch.com/2024/08/22/ex-expedia-execs-startup-using-ai-to-solve-business-travel-gets-backing-from-madrona)
- BizTrip AI: $2.5 million pre-seed in total after a $1.5 million tranche in February 2026, led by RRE Ventures, with Sabre participating. [S] - [Business Wire](https://www.businesswire.com/news/home/20260202904313/en)
- Navan Edge: 4.7 out of 5 from 9K+ reviews (company-reported). [P] - [Navan blog](https://navan.com/blog/edge/what-is-ai-travel-agent)
- Odessia: $6 million seed led by Sequoia (June 2026); "more than $60 million in annualized planned travel", which was projected volume, not completed bookings. Lower-tier outlet. [T] - [TravelersToday](https://www.travelerstoday.com/articles/61254/20261112/openai-buys-odessia-shuts-it-down-ai-travel-agent-closes-27-days-after-launch.htm)

How much is actually booked through AI
- Phocuswright (US, presented 17 November 2026): 52% of travelers used AI to plan a trip in the past year, "only about 2% booked through an AI platform", about 8% when Google's AI Mode is included. Despegar's chief says its AI agent accounts for 8% of sales. [T] - [Hospitality Net](https://www.hospitalitynet.org/news/4135583/ai-agents-and-the-battle-for-the-traveler-dominate-day-1-of-the-phocuswright-conference-2026)
- Booking Holdings: language-model referrals are "significantly less than 1%" of Booking.com room nights; Expedia says it is not yet seeing meaningful traffic from AI. [T] - [Skift, 9 Nov 2026](https://skift.com/2026/11/09/expedia-goes-live-on-muse-but-its-ai-wins-are-inside-its-own-apps/)
- Propellic: 66% of real conversations with Muse and Instinct ended at the research or shortlist stage. [T] - [TradeArabia](https://tradearabia.com/News/489581/AI-travel-agents-route-most-flight-bookings-through-third-party-platforms-Propellic-finds)
- Radisson reports its ChatGPT app converts visits to bookings at about 1.5 times its organic search rate for July to August 2026 (company-reported). [S] - [OpenAI case page](https://openai.com/index/radisson/)

Shutdowns, sales and pivots
- OpenAI stepped back from Instant Checkout in March 2026. Skift: "OpenAI built the checkout tech but couldn't get users to actually buy." [T] - [Skift, 5 Mar 2026](https://skift.com/2026/03/05/openai-chatgpt-checkout-walkback/)
- OpenAI then bought Odessia (10 November 2026) and shut it the same day, 27 days after launch; described as an acqui-hire that also brings IATA accreditation; OpenAI "has not announced a travel product". Lower-tier outlet. [T] - [TravelersToday](https://www.travelerstoday.com/articles/61254/20261112/openai-buys-odessia-shuts-it-down-ai-travel-agent-closes-27-days-after-launch.htm)
- Expedia bought Layla (July 2026); Skift's take questions whether Layla is more advanced than other planners and sees hiring as a benefit. [T] - [Skift, 31 Jul 2026](https://skift.com/?p=832052)
- OpenAI's Atlas browser is deprecated. [S] - [OpenAI](https://openai.com/index/introducing-chatgpt-atlas/)
- Tripnotes, an early ChatGPT-based planner, was sold and shut in December 2023 (older). [S] - [Skift, 2 Jan 2024](https://skift.com/2024/01/02/tripnotes-a-buzzy-chatgpt-based-trip-planner-was-acquired-and-shut-down/)
- The Lola chief on Muse: "The more they scale, the more money they will lose", pointing at model running costs. [T] - [Skift, 18 Nov 2026](https://skift.com/2026/11/18/lola-ceo-steve-hafner-on-metas-muse-the-more-they-scale-the-more-money-they-will-lose/)

### Inferences
- Stand-alone AI trip planners have not shown a business on their own: the pattern is a small raise, a user count, then sale to an incumbent or a pivot to selling software to destinations (Mindtrip, GuideGeek).
- The only large "booked value" number in the market (Instinct's $1 billion) is an unaudited founder claim covering all purchases, not travel bookings alone.
- Subscription-instead-of-commission (Lola) and "free, monetise later" (Vayo, Muse free tier) show that nobody has settled the revenue model for an AI travel agent.

### Gaps
- No product publishes trips booked through its AI. Mindtrip, Lola, Vayo, Muse and Navan Edge give none.
- Mindtrip's 1.5 million monthly users figure is not from a company page I could open.
- I did not find a 2026 list of failed AI trip planners; TechCrunch's "AI graveyard" list was found but not opened.

## 4. What do hands-on reviews say works and fails?

### Takeaway
Planning output is fluent but wrong often enough to matter (more than half of AI trip users hit a bad recommendation in one survey), prices drift from the real site most for hotels, and agents that operate websites still get stuck or misquote. The parts that test well are flight prices from direct connections and simple "cheapest option" picks.

### Cited Findings
- Upgraded Points tested 12 AI booking tools (updated 13 November 2026), checking each result against the brand's site at once: "The airline tools and Seats.aero mostly got it right. The hotel plugins were a mess." Examples: Hyatt's ChatGPT app was 3,000 to 4,000 points low on all 10 hotels; Marriott's returned errors on all 6 attempts; American's tool was $109 off on Cancun and returned Galveston, which has no airline service; Radisson matched 3 of 9 in Amsterdam. Verdict: "great for ideas but can be unreliable for final prices". Where booking was offered, it was a hand-off to the brand's site. [T] - [Upgraded Points](https://upgradedpoints.com/news/testing-ai-travel-tools/)
- Greetwell survey (485 US AI-using travelers, August 2026): 55% hit at least one bad recommendation; 27% got incorrect prices, hours or details; 21% were sent to something fully booked or unavailable; 16% were recommended a place that did not exist; 10% a permanently closed business. [T] - [Stacker](https://stacker.com/stories/travel/survey-ai-hallucinated-travel-destinations-1-6-users)
- Bain (March 2026): browser agents took 5 to 30 minutes before getting stuck on simple steps; airline links generated by a model "consistently failed to prefill traveler details"; tools from online travel agencies mostly "worked as search widgets". [T] - [Bain](https://www.bain.com/insights/is-the-airline-industry-ready-for-agent-led-bookings/)
- Instinct "quoted incorrect hotel rates" and "cuts through standard confirmation safeguards". Skift: "Talking about frictionless booking isn't the same as delivering it." [T] - [Skift, 4 Sep 2026](https://skift.com/2026/09/04/a-viral-ai-bot-just-showed-travel-what-frictionless-actually-means/)
- Muse re-searches repeatedly when a budget is not met, and its first hotel suggestion in Skift's test was based on published prices. [T] - [Skift, 9 Sep 2026](https://skift.com/2026/09/09/meta-says-its-muse-agent-books-travel-heres-what-that-actually-means/)
- Propellic (Muse and Instinct, November 2026): agents chose the lowest displayed price in 88% of "cheapest" requests and honoured explicit requests to book direct; but about half of users stepped in at the approval stage to check baggage allowance, seat selection and cancellation terms and then completed the booking themselves. [T] - [TradeArabia](https://tradearabia.com/News/489581/AI-travel-agents-route-most-flight-bookings-through-third-party-platforms-Propellic-finds)
- Outside tested four free AI trip planners (mid-August 2026): every tool produced made-up content, and Layla was the worst, suggesting a shuttered restaurant in Lahaina. [S] - [Outside](https://www.outsideonline.com/adventure-travel/advice/ai-trip-planning)
- Afar: Google's Gemini agent found a flight, then a plain AI Mode search found one $138 cheaper but only gave a link; agents often stop to ask for permission. Afar's test of GuideGeek found it recommended four activities unrelated to the trip. [S] - [Afar](https://www.afar.com/magazine/what-uniteds-ai-booking-ban-means-for-finding-lower-fares), [Afar app test](https://www.afar.com/magazine/we-tested-ai-travel-planning-apps-here-are-the-3-that-actually-worked)
- A study of ChatGPT itineraries found 90% contained inaccuracies, and 24% recommended a venue that had closed (date of study not confirmed). [S] - [Travolution](https://www.travolution.com/news/marketing/survey-finds-chatgpt-itineraries-to-be-riddled-with-inaccuracies/)
- Layla's Trustpilot score sits around 3.5 to 4 out of 5, with praise for itineraries and complaints about unwanted charges and difficulty unsubscribing (self-selected reviews). [S] - [Trustpilot](https://www.trustpilot.com/review/layla.ai?page=2)
- Navan's blog cites a 2026 "Otherwhere" review of 15 AI travel platforms finding most showed pricing that changed at checkout; I searched for the review and could not find it. [P] - [Navan blog](https://navan.com/blog/edge/what-is-ai-travel-agent)
- HotelPlanner's voice agent: conversion rose from about 1 to 2% to "roughly 14-16% over about a year", and "Around 30% of customers still ask to speak to a person" (company-reported). [T] - [Skift, 17 Sep 2026](https://skift.com/2026/09/17/reservations-ai-travel-booking-technology/)

### Inferences
- Failures cluster in four places: content invented or stale (places, hours), prices that do not match checkout (worst for hotel apps and points), dead-end hand-offs (search then a link with nothing prefilled), and website-operating agents that stall or get blocked.
- A product that shows only prices it can actually ticket (as Navan claims, and as a Duffel offer allows) avoids the most common complaint. Rechecking the price just before payment is the practical fix.
- Travelers want to inspect baggage, seats and cancellation terms before approving. Showing those fare rules inside the approval step addresses the exact point where half of users took over.

### Gaps
- No independent hands-on review of Mindtrip Flights' checkout, Lola's flight booking, or a flight change made through Muse was found.
- The Afar and Outside articles could not be opened, so their details rest on snippets.
- No review measured how often an in-chat booking failed after payment.

## 5. Agentic commerce building blocks in late 2026: which work for travel and what do they require of the merchant?

### Takeaway
The payment method that actually completes travel purchases for agents today is a wallet that issues a one-time virtual card (Stripe Link in Muse and Instinct, PayPal in Mindtrip, Google Pay in Google's hotel booking), which asks nothing new of an airline or seller. The formal protocols (OpenAI and Stripe's Agentic Commerce Protocol, Google's Universal Commerce Protocol and Agent Payments Protocol, Visa and Mastercard agent programmes) are live mainly for retail goods, are on waitlists or pilots for travel, and none had a live flight-booking deployment that I could find.

### Cited Findings
- OpenAI Instant Checkout and the Agentic Commerce Protocol launched in September 2025 with Stripe, for US single-item purchases; travel was not the focus. [S] - [TechCrunch](https://techcrunch.com/2025/09/29/openai-takes-on-google-amazon-with-new-agentic-shopping-system/), [PhocusWire](https://www.phocuswire.com/agentic-payments-openai-stripe-travel-implications)
- On 5 March 2026 OpenAI said: "We're prioritizing making ChatGPT search and product discovery great", with the protocol kept as infrastructure and Instant Checkout moving to apps. Skift: "Buying or booking directly inside ChatGPT has officially become vaporware." [T] - [Skift](https://skift.com/2026/03/05/openai-chatgpt-checkout-walkback/)
- Stripe's Agentic Commerce Suite (announced 11 December 2025): Stripe hosts a protocol endpoint for the merchant's product catalogue, checkout runs on its Checkout Sessions, payment uses Shared Payment Tokens "scoped to a specific seller, bounded by time and amount"; "As the merchant of record, you also retain all control over customer relationships". Waitlist; named merchants are all retail; nothing about services or travel. [P] - [Stripe blog](https://stripe.com/blog/agentic-commerce-suite)
- Stripe docs: Shared Payment Tokens are available in the US, Canada and select European countries; a seller with a custom build must turn the token into credentials and charge it; the suite is US only with a waitlist; interfaces are preview versions. [S] - [Stripe docs](https://docs.stripe.com/agentic-commerce/concepts/shared-payment-tokens), [Stripe docs, custom integration](https://docs.stripe.com/agentic-commerce/sellers/custom)
- Stripe Link in practice: Muse pays with a single-use virtual card limited to the approved amount; Muse is described as the first agent covered by Link's purchase protections; the traveler should check which company name appears on the statement because that entity owes any refund. Lower-tier outlet. [T] - [TravelersToday](https://www.travelerstoday.com/articles/60971/20260911/meta-muse-books-flights-through-500-airlines-hotels-are-different-story.htm)
- Google Universal Commerce Protocol for lodging: "You remain the Merchant of Record"; works with the Agent Payments Protocol, Agent2Agent and the Model Context Protocol; partners join a waitlist and "Detailed onboarding and specs coming soon"; flights are not covered. [P] - [Google for Developers](https://developers.google.com/hotels/ucp)
- Google's live hotel booking in AI Mode "is not yet fully reliant" on that protocol. [S] - [Skift, 27 Aug 2026](https://skift.com/2026/08/27/googles-agentic-hotel-booking-tool-comes-to-ai-mode/)
- Google's Agent Payments Protocol (September 2025) uses cryptographically signed "mandates" recording user intent, is payment-method agnostic, launched with 60+ partners including Mastercard, American Express and PayPal; its showcase example is a trip-booking agent. No airline or travel merchant going live was found. [S] - [TechCrunch](https://techcrunch.com/2025/09/16/google-launches-new-protocol-for-agent-driven-purchases), [Google Cloud blog](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol/)
- Mastercard Agent Pay: a test with Booked AI and Travelport in which an agent searched, reserved and bought a ticket on an unnamed major airline; Mastercard verifies the booking amount against the customer's earlier intent, then swaps card details for a token. Described as a test or pilot. [T] - [Payments Dive, 16 Nov 2026](https://paymentsdive.com/news/mastercard-pilots-ai-travel-purchases/874746)
- Mastercard added trust services on 30 September 2026, including a score for the likelihood that a transaction was started by an agent, rolling out for testing in the US. [S] - [Mastercard](https://www.mastercard.com/us/en/news-and-trends/press/2026/september/new-trust-and-intelligence-services.html)
- Visa Intelligent Commerce: marketing copy describes an agent that bundles flights and hotels and rebooks automatically after disruption; its Connect product was in pilot with select partners as of 8 April 2026; no named airline deployment. [S] - [Visa](https://www.visa.com/en-us/products/intelligent-commerce), [Visa newsroom](https://corporate.visa.com/en/sites/visa-perspectives/newsroom/visa-intelligent-commerce-connect-ai-shopping-for-businesses.html)
- PayPal's agentic commerce services handle payment in Mindtrip Flights, with pay-later offers. [T] - [Skift, 6 May 2026](https://skift.com/2026/05/06/sabre-mindtrip-paypal-launch-agentic-ai-travel-booking/)
- Why travel lags: payment needs card-data compliance, confirmation needs legal agreement, and liability for errors is a risk assistant platforms do not yet absorb. [T] - [OAG](https://www.oag.com/builders/protocol-reshaping-ai-talks-travellers). Accenture: "Payments remain the biggest barrier." [T] - [The Next Web](https://thenextweb.com/news/radisson-motel-6-chatgpt-apps-agentic-commerce-hotels)
- Hotel settlement by virtual card fails often enough that Duffel and Katanox are moving to bank transfer. [T] - [Skift, 11 Nov 2026](https://skift.com/?p=848215)
- United's chief on agents: "I don't want to create another middleman." Delta's chief is "cautious". [T] - [Skift, 11 Nov 2026](https://skift.com/2026/11/11/united-airlines-moves-to-block-personal-ai-agents-from-booking-flights/)

### Inferences
- A site that runs its own assistant on its own pages does not need any of these protocols: the traveler is already on the merchant's site, so an ordinary card checkout shown inside the conversation is enough. The protocols matter only for selling inside someone else's assistant.
- If the site later wants to appear inside outside assistants, the realistic near-term routes are a Claude connector or ChatGPT app that links out (as Kiwi.com and lastminute.com do), or being bookable by wallet-issued virtual cards, which needs no integration beyond accepting cards.
- Every protocol leaves the seller as merchant of record. Refunds, chargebacks and support stay with the seller, so servicing quality is the seller's problem with or without an AI layer.
- Airline policy is a real risk for third-party agents. A seller with a proper agency or supplier relationship is on firmer ground than an agent operating an airline website, though the reach of United's rule to supplier connections is not yet clear.

### Gaps
- No fee schedule or eligibility list for travel sellers was found for Stripe's suite, Google's protocols, Visa or Mastercard.
- Mastercard's and Visa's own pages refused or failed the fetch, so their details come from snippets and Payments Dive.
- I found no statement on whether Instant Checkout inside ChatGPT apps supports travel in November 2026. One snippet says OpenAI completed a single autonomous hotel booking at one property; I could not open the source.

## 6. What do travelers want from travel AI and where do they refuse to trust it? (survey figures, with funder and country)

### Takeaway
Across surveys from sellers, researchers and consultancies the same shape appears: half to three quarters of travelers now use AI to plan, a minority say they would pay inside an assistant, and only about 2 to 20% would let it spend or book without approval. When something goes wrong, most want a person. Figures differ widely with question wording and with who paid, so each is labelled.

### Cited Findings
- Phocuswright (independent travel research firm; US; presented 17 November 2026; sample not given): 52% used AI to plan a trip in the past year; about 2% booked through an AI platform (about 8% with Google's AI Mode); 95% of AI users said AI shaped at least one trip decision; 43% of AI-familiar travelers say they would book inside an AI platform. [T] - [Hospitality Net](https://www.hospitalitynet.org/news/4135583/ai-agents-and-the-battle-for-the-traveler-dominate-day-1-of-the-phocuswright-conference-2026)
- Phocuswright US research, earlier report: 44% would book directly inside an AI service and 40% would let an assistant handle flight and hotel reservations. [S] - [TravelPulse](https://www.travelpulse.com/news/technology/american-travelers-big-behavioral-shift-turning-to-ai-for-trip-planning)
- Expedia Group (an online travel agency with a stake in the answer; fielded by YouGov; 5,700+ adults in the US, UK and India; 10 to 25 March 2026): "66% of people said they wouldn't trust AI to buy or book anything on their behalf"; concerns are loss of control 57%, data privacy 57%, misuse of personal data 56%; 53% are comfortable letting AI suggest options, 42% would use it to monitor prices, 40% to build itineraries. Expedia's page says "Just 8% of travelers rely on AI platforms like ChatGPT and Gemini when planning a trip". [P] - [Expedia Group partner blog](https://partner.expediagroup.com/en-us/resources/blog/ai-trust-gap-why-travelers-continue-to-choose-trusted-brands)
- Skift reports the same survey's 8% differently: "only 8% are comfortable letting it handle bookings". The two readings conflict. [T] - [Skift, 14 Apr 2026](https://skift.com/2026/04/14/expedia-ai-survey-travel-discovery-booking-8-percent/)
- Amadeus (travel technology vendor; US; 1,000 travelers including 500 frequent business travelers, July 2026 per trade coverage): 74% have used AI in planning; 65% are interested in completing booking and payment inside an AI assistant; "Only 20% would allow an AI tool to spend money on their behalf within a set budget without additional approval"; when things go wrong 37% prefer phone support, 25% in-person help, 7% AI bots; 51% want a combination of AI and human expertise. [P] - [Amadeus press release, 3 Aug 2026](https://amadeus.com/en/newsroom/press-releases/tailored-horizons-ai-travel-planning-trust); sample details [S] - [Travel Agent Central](https://www.travelagentcentral.com/your-business/new-amadeus-study-more-us-travelers-use-ai-travel-planning-bookings-trust-must-grow)
- Skift and McKinsey (seventh annual joint study; 1,000 consumers; described elsewhere by Skift as 1,000 US travelers): more than 70% use AI for research and comparison; fewer than 16% are comfortable booking through AI; more than 50% rebook after their first booking, about 40% for a better price and 30% from fear of a wrong choice; 80% enjoy researching. [T] - [Skift, 25 Sep 2026](https://skift.com/2026/09/25/how-travel-search-discovery-and-booking-are-being-rewritten/), [Skift, 19 Oct 2026](https://skift.com/2026/10/19/ai-travel-booking-who-controls-travel-commerce-stack/)
- Skift Research (US): 2% would let an AI agent book entirely on their behalf (March 2026). [S] - [WebProNews](https://www.webpronews.com/travelers-welcome-ai-for-trip-ideas-yet-insist-on-final-say-in-bookings/). A later Skift Research report (October 2026) found 27% comfortable booking with AI, with AI at 21% of touchpoints at inspiration and 6% at booking. [T] - [Skift, 17 Nov 2026](https://skift.com/2026/11/17/booking-holdings-ai-agent-vayo-can-now-reserve-flights-and-hotels/). Skift Research also found 55% would follow an AI tool to a better deal. [T] - [Skift, 19 Oct 2026](https://skift.com/2026/10/19/ai-travel-booking-who-controls-travel-commerce-stack/)
- Greetwell (travel concierge company; 1,000 US adult leisure travelers; August 2026): 53% have tried AI for travel; 34% planned only; 14% researched and booked. Share who do not trust AI to book unsupervised: flights 68%, rental cars 65%, hotels 64%, tours 63%, restaurants 54%. If weather cancels an activity, 65% want a real person to contact for rebooking or a refund. [T] - [Stacker](https://stacker.com/stories/travel/survey-ai-hallucinated-travel-destinations-1-6-users)
- Propellic (travel marketing agency; users of Muse and Instinct; sample not given; November 2026): 36% would let an AI agent pay for a trip; another 36% only under conditions such as refundable bookings or low value. [T] - [TradeArabia](https://tradearabia.com/News/489581/AI-travel-agents-route-most-flight-bookings-through-third-party-platforms-Propellic-finds)
- Accenture (consultancy that also builds these apps; 25,590 people in 16 countries; June 2026): about three quarters would let an agent negotiate a deal or resolve a complaint; 32% would let it decide what to buy; 9% are open to fully autonomous purchasing. [T] - [The Next Web](https://thenextweb.com/news/radisson-motel-6-chatgpt-apps-agentic-commerce-hotels)
- HUMAN Security (security vendor; 2026): 43% comfortable with AI booking personal travel if it asks for final approval before paying; 12% with fully autonomous booking. [S] - [Business Traveller](https://www.businesstraveller.com/news/united-airlines-bans-ai-agents-flight-bookings/)
- Deloitte 2026 travel research, as cited by Stacker: AI use for travel rose from 15% to 25% in a year. [T] - [Stacker](https://stacker.com/stories/travel/survey-ai-hallucinated-travel-destinations-1-6-users)
- Booking.com (online travel agency; 2025 global study, 33 markets): 65% expect autonomous trip planning to become mainstream; only 4% of Canadians fully trust AI. [S] - [Travelweek](https://www.travelweek.ca/?p=183183)
- Industry voices: United "wants a human involved at the point of purchase"; Spotnana's chief says "Too many AI travel agents are focused on the 5% of a journey spent buying". [T] - [Hospitality Net](https://www.hospitalitynet.org/news/4135583/ai-agents-and-the-battle-for-the-traveler-dominate-day-1-of-the-phocuswright-conference-2026)

### Inferences
- The preferred role for AI is "prepare, then ask me": approval before payment roughly triples or quadruples acceptance (43% versus 12% in one survey; 65% interested in paying in an assistant versus 20% allowing unapproved spend in another).
- Trust is lowest for flights (68% will not let AI book unsupervised), which is the reader's core product. An approval step that shows fare rules, bags and change terms matches what travelers say and do.
- The human fallback is not optional: 62% prefer a person by phone or in person when something goes wrong, against 7% who prefer a bot.
- Surveys paid for by online travel agencies (Expedia, Booking.com) stress distrust of booking in AI; those from technology vendors (Amadeus, Accenture) stress openness. The independent behavioural number (about 2% actually booked through AI) is the safest anchor.
- More than half of travelers re-shop after booking. That is demand for post-booking help (price watching, changing), which few products serve well.

### Gaps
- No survey asked directly whether travelers would let an AI change or cancel an existing booking without checking. The closest are "spend within a budget without approval" (20%) and "book entirely on my behalf" (2%).
- Phocuswright's sample size and field dates were not available (its page refused the fetch). The IATA 2026 survey page and McKinsey's chart page could not be opened.
- The 8% figure from Expedia's survey is reported two ways and needs checking against the full report.
- Almost all figures are US. UK and India appear only inside Expedia's pooled sample; no Europe-only or India-only breakdown was found.

## 7. Is there any product that leads with "the AI that actually changes your booking for you"?

### Takeaway
I found none. No consumer leisure product makes changing or cancelling an existing booking by conversation its headline promise. Several products list rebooking as one feature among many, mostly for business travelers or inside general agents, and the largest travel integration (Expedia inside Muse) explicitly leaves cancellations and rebooking out.

### Cited Findings
Products that include change or rebooking as a feature, not the lead message
- Otto (business): "rebooks when plans change" and reacts to shifted meetings or cancelled flights; its headline is being a travel executive assistant. Its Claude connector has cancel_booking but no listed exchange tool. [P] - [ottotheagent.com](https://www.ottotheagent.com/), [Claude connector listing](https://claude.com/marketplace/connectors/otto-travel)
- Navan Edge (business): asks for "explicit confirmation before booking, changing, or canceling anything", backed by human agents; headline is a personal AI travel agent with rewards. [P] - [Navan blog](https://navan.com/blog/edge/what-is-ai-travel-agent)
- Instinct (general agent): booking, rebooking and applying airline credits by text; headline is a do-anything assistant, and travel is one use. [T] - [Skift, 4 Sep 2026](https://skift.com/2026/09/04/a-viral-ai-bot-just-showed-travel-what-frictionless-actually-means/)
- Vayo (private beta): pitched as "built for trips, not tasks"; monitors bookings and flags changes; for hotels it "currently prompts users to rebook" instead of doing it. [T] - [GeekWire](https://geekwire.com/2026/booking-holdings-unveils-ai-travel-startup-vayo-based-in-seattle-with-a-planned-100m-investment)
- Soar: iMessage assistant that checks in, makes changes and gives in-trip support. [S] - [PhocusWire](https://www.phocuswire.com/interviews/startups/startup-stage-soar)
- Muse with Duffel: users can "manage their trip", including "handling cancellations and disruptions", with Duffel's human team behind it; Meta's pitch is planning and booking. [P] - [Duffel blog](https://duffel.com/blog/millions-of-users-can-now-use-duffel-to-search-book-and-manage-holidays-on-muse-the-new-personal-ai-agent-from-meta)

Products that explicitly cannot change a booking
- Expedia inside Muse: "covers natural-language search and booking, but not cancellations or rebooking". [T] - [Skift, 9 Nov 2026](https://skift.com/2026/11/09/expedia-goes-live-on-muse-but-its-ai-wins-are-inside-its-own-apps/)
- Booking.com's Claude connector cannot "manage or modify reservations". [P] - [Booking.com developers](https://developers.booking.com/mcp/booking-connector/about)
- lastminute.com's connector sends booking issues to its normal support page. [P] - [lastminute.com technology](https://technology.lastminute.com/mcp)

Signals that the gap is recognised
- Amadeus, writing about airline support tools: "A conversational agent that can talk fluently about travel but cannot change a booking is a better-worded dead end." [S] - [Amadeus blog](https://amadeus.com/en/blog/articles/amadeus-max-travelers-agentic-ai-airline-support)
- Skift: "somebody still has to find flights, complete bookings, and handle changes." [T] - [Skift, 8 Nov 2026](https://skift.com/?p=847440)
- Booking Holdings' chief argues the durable asset is trust, including "a human to call when a trip goes wrong". [T] - [Skift, 28 Sep 2026](https://skift.com/2026/09/28/instincts-app-is-fueled-by-travel-founder-says-its-half-of-volume/)
- Airlines are building this for their own customers: Delta Concierge surfaces alternative flights after a disruption (August 2026) and American added self-rebooking in its app. [S] - [Executive Traveller](https://www.executivetraveller.com/news/delta-concierge-app), [AltexSoft](https://www.altexsoft.com/travel-industry-news/american-app-update-adds-self-rebooking-during-disruptions/)
- Older precedent: Freebird (2016 to 2018) sold instant rebooking after disruption as its whole product. [S] - [TechCrunch 2018](https://techcrunch.com/2018/10/30/freebird-flies-off-with-8m-to-rescue-passengers-after-flight-cancellations)

How hard I looked
- Two dedicated searches on this exact positioning (assistants that change or cancel a flight in chat; consumer apps that rebook automatically), neither of which surfaced a product leading with it. [S] - results included [Navan](https://navan.com/blog/edge/how-to-use-ai-for-business-travel) and [PhocusWire on Soar](https://www.phocuswire.com/interviews/startups/startup-stage-soar)
- I read the home page, launch coverage or connector listing of each named product (Muse, Instinct, Lola, Vayo, Mindtrip, Navan Edge, Otto, Layla via Skift, Trip Planner AI, Wonderplan, GuideGeek, and the Booking.com, lastminute.com, Kiwi.com, DirectBooker and Otto connectors) and checked what each says about changes.

### Inferences
- The open space is specific: a leisure flight seller whose assistant can show the real change or cancellation options and cost for a booking it sold, take approval, and carry it out, with a person reachable when it cannot. Business-travel products (Otto, Navan Edge) and general agents (Instinct) touch this, but none leads with it for ordinary leisure travelers, and the big online agencies are holding servicing back from assistant channels.
- The claim is defensible for a Duffel seller in particular, because the seller holds the order and can act on it directly, whereas third-party agents are being blocked from acting on airline sites and accounts.
- The risk is equally specific: Muse on Duffel can technically do the same, and Meta could start promoting it. The window is in execution and trust (approval step, clear fees, human backup), not in exclusive technology.
- Demand evidence is indirect but consistent: more than half of travelers re-shop after booking, 65% want a person for rebooking or refunds, and Propellic users stepped in to check cancellation terms before approving.

### Gaps
- Absence of evidence is not proof. Two searches plus product-by-product reading is a reasonable but not exhaustive check; app store listings, non-English markets (for example India's ixigo assistant, which appeared in results but was not examined, and Trip.com's assistant) and airline-owned assistants were not reviewed in depth.
- I could not verify how well any product's change flow works in practice; no hands-on review of an in-chat flight change was found for any of them.
- Soar's capabilities rest on a snippet; if its change handling is strong it is the nearest consumer competitor to this positioning.
