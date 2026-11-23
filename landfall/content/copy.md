# Copy: travel-booking, Landfall (working name, a placeholder)
Copywriter, 2026-11-11. Written from logs/redesign-note.txt, brief.md (with "Client feedback, 2026-11-11"), landfall/design/design-spec.md, handover.md and choices.md, the prototype's working copy (landfall/prototype/index.html and global.js), build/handover.md's Copywriter items, and the shared deck content/copy.md. Organized by page, then by section, using Landfall's spec names. This deck wins over any working copy in the spec or the prototype.

## Read this first
- **This deck sits on top of content/copy.md.** "As content/copy.md, X" means: take section X of content/copy.md as written, apply the global swaps below, and change only the lines listed under it. Anything Landfall's spec has that content/copy.md doesn't is written out in full here.
- **Global swaps.** Apply these to every line borrowed from content/copy.md, including lib/mock, lib/text.ts and lib/emails.ts strings:
  1. "Overwing" becomes "Landfall" everywhere: meta titles ("| Landfall"), the copyright strip, email sender name, subjects and bodies.
  2. "Log in" becomes "Sign in", "Log out" becomes "Sign out", "Sign up" becomes "Create an account", and the same in lower case ("log in to save this booking" becomes "sign in to save this booking"; the toast "You've logged out" becomes "You've signed out"). Landfall's header, menu and profile say Sign in and Sign out (spec, Chrome and Account).
  3. "Bookings" as the name of a place becomes "My bookings" ("View in Bookings" becomes "View in My bookings"; "check Bookings or your email first" becomes "check My bookings or your email first"; "Go to Bookings" becomes "Go to My bookings"). Round 4 (2026-11-21, critic fix): the place is now **Trips**, to match the header. The page title is "Your trips"; in sentences it is "Trips" ("stays in Trips"), as a link "Trips" or "Go to your trips"; the error page says "check your trips or your email first". Every "My bookings" below now reads that way.
  4. Date ranges in the search card, the compact bar and the calendar hints keep both months: "Nov 20 to Nov 27", never "Nov 20 to 27" (choices.md 2a, so Dates never truncates). Longer forms ("Fri, Nov 20 to Fri, Nov 27") are unchanged.
  5. The price rule (spec, Price block): the total comes first, the unit price second, and "taxes and fees included" is always there. Any content/copy.md line that leads with the nightly price ("$186 a night, $744 total") turns round: "$744 total", then "$186 per night", then "taxes and fees included".
  6. The expiry line names a clock time: "Price valid until 10:42". The spec's working word "held" stays "valid": Duffel offers aren't held, they expire (content/copy.md, note 5).
  7. **Stays, not Hotels (round 4, design/refine-r4.md section 11).** The product is "Stays" in every visible line, accessible name, sr-only text, page title and email: "Hotels" becomes "Stays", "Search hotels" becomes "Search stays", "Hotels in Lisbon" becomes "Stays in Lisbon", "Flights and hotels" becomes "Flights and stays", "N hotels" becomes "N stays", "Hotel questions" becomes "Questions about stays", "Other hotels in Lisbon" becomes "Similar stays in Lisbon" (the built heading). In lines that serve every property type, "the hotel" becomes "the property" ("paid at the property", "Property confirmation", "Property phone", "date changes depend on the property"), and "hotel time" becomes "local time". "Hotel" stays only as a property type ("Hotels, apartments and more", the filter option "Hotel", "4-star hotel"), for one property whose type is hotel ("Ask the hotel", "The hotel may ask to see ID" on a hotel's own pages) and inside a property's name. URLs (/hotels), ?mode=hotels, #hotels and code names never change. "Stays" takes a capital only as a label or at the start of a sentence; avoid "stay" twice in one line. Section names below that point into content/copy.md ("Results (hotels)", "Hotel detail") are that deck's names and stay as they are.
- **Placeholders.** Landfall is a working name; the wordmark, the phone +1 (555) 010-0199, the email hello@example.com, the market (English, USD, US spelling, 24-hour times), the London origin and every fare, flight, stay and booking are placeholders or mock data, exactly as in content/copy.md. Company details for the footer's trust row are not invented: the row says they will appear before real bookings (see Footer).
- **Landfall's own language.** None of the other design's imagery carries over. Landfall's one idea in words is arriving: the city where it meets the water. It shows in two headlines (hero, pre-footer). Everything a visitor taps or reads to book stays plain.
- **Round 5 (2026-11-22, design/refine-r5.md).** The lines below are updated to the built site in every section except Home (the home sections have their own round 5 owner). What changed across the site:
  1. One face, Graphik, for every line (the wordmark included). Headlines are sentence case at weight 600; no serif, no italics.
  2. Honesty: "Savings lines" compare a price with the usual fare for the same route, or the usual rate for the same room. The usual figures are fixed demo data, so no line may say "over the last 30 days", "lowest we've seen", "sale" or a percentage the data does not produce. No packages, bundles, car hire, membership, points or member prices anywhere.
  3. Support now opens the Help Center (/help): six topics and 25 articles, written as the build behaves today. Each article's open questions for the client sit in its `confirm` field in lib/help/content.ts and never on screen (see Help Center below).
  4. The phone and email always come from lib/site.ts (the approved placeholders).
  5. Copy pass (2026-11-22, Varun's item 11, "better headers, texts across the whole website"): one section-head pattern everywhere (H2, an optional one-line sub-line, an optional right-aligned link), sub-lines that never repeat a word of their heading, buttons of one to three words led by a verb, "Trips" as the one name for the place your bookings live, and "usual" as the one word for the comparison price. No figure, policy or claim changed; only how each is said. Every changed line below says what it was.
- **Style rules held.** Sentence case headlines, no full stops, no italics, no eyebrows. No em dashes or en dashes. Ranges use "to". None of: elevate, seamless, unlock, unleash, nestled, testament, journey, effortless, hassle-free, curated, discover, embark, hidden gems, vibrant, bustling, breathtaking, stunning, peace of mind, at your fingertips. No "best price", "lowest price" or "no booking fee" claims (the last was ruled out by the Chief Officer on 2026-11-11).

---

# Shared chrome (every page)

## Header
Round 5 (refine-r5.md section 5): one row on the content grid, every item 14/500, Sign in as plain text.
- Logo: the Glidepath mark (round 6, design/logo-r6/), then the word "landfall" set in capitals by CSS (Graphik 600, +0.14em). Accessible name: "Landfall, home".
- Left, nav (accessible name "Main"): "Shop travel" opens a dropdown (approved as it is):
  - Flights, "Every fare priced up front" (round 6; was "Every fare with taxes and fees included"); Stays, "The whole stay priced up front".
  - Trending destinations (/#destinations); Browse by property type (/?mode=hotels#property-types); Deals (/#deals); Popular searches (/#popular).
- Right: the currency trigger, a 20x15 flag of the country picked and the code ("USD"; Ireland's flag with "EUR"), no symbol. Accessible name "Currency: US dollar. Change currency", or with the country when it is not the currency's home: "Currency: Euro, Ireland. Change currency". Then Support (/help), Trips, Sign in (plain text, no pill).
- Signed in, Sign in becomes the account menu (round 6): the filled initial, the first name with "Account" under it and a caret, accessible name "Account menu, Maya Okafor". Its menu: "Hi, Maya" and the email; a "Your next trip" card (the route or stay, then the dates, linking to the booking; with none: "Nothing booked yet. Where to next?" and the link "Search flights"; if the trips can't load: "We couldn't check your trips just now." and "Go to Trips"); then Account, Trips, Saved (with the saved count), Travelers, Communications, Help Center; a rule; Sign out.
- Booking steps (travelers, guests, checkout): "Secure booking" with a lock, then Support (390: a question-mark icon, accessible name "Support").
- 390: account icon, accessible name "Sign in or create an account" (signed in: "Your account"); menu icon, accessible name "Menu".

## Currency picker (dialog)
- Title: Choose your currency
- Line: Prices are converted at today’s exchange rate, so they’re approximate. You always pay in US dollars.
- Rates line: Rates from the European Central Bank (Fri, Nov 20) and, for other currencies, from Currency API, an open data project (Sat, Nov 21). (Only the sources in use are named. When an official peg fills a gap: "The UAE dirham is at the official fixed rate to the US dollar.")
- Search label and placeholder: Search by country or currency
- Groups: Suggested (only when the current or the visitor's country is not popular), Popular (the 18 round-4 currencies by their home: Australia, Brazil, Canada, Denmark, Euro area, Hong Kong, India, Japan, Mexico, New Zealand, Norway, Singapore, South Africa, Sweden, Switzerland, United Arab Emirates, United Kingdom, United States), then "All countries and territories (241)", A to Z. While searching: "Results".
- Rows: flag, the country's name, then the currency's name, code and symbol ("Ireland" over "Euro · EUR €"). Spoken: "Ireland, Euro, EUR".
- No match: No country or currency matches “xyz”. Try the country’s name in English, or a currency code such as EUR.
- Rates failed: Other currencies are unavailable right now.

## Menu sheet (below 1025)
- Accessible name: "Menu". Close button: "Close menu".
- Group "Shop travel": Flights, "Every fare priced up front"; Stays, "The whole stay priced up front"; Trending destinations; Browse by property type; Deals; Popular searches.
- Group "Your account" (copy pass; was "Trips"): Your trips, then two full-width pills "Sign in" (blue) and "Create an account" (outline). Signed in (round 6), the group shows what the header's account menu shows: the greeting with the initial and email, the next trip card, then rows with icons for Account, Trips, Saved, Travelers, Communications, Help Center and Sign out.
- Group "Support": Help Center, Contact us, About Landfall (copy pass; was "About us", now the footer's name), Terms and conditions, Privacy policy.
- Group "Settings": the currency row, "Currency" over the flag and "USD, US dollar".

## Skip link
- Skip to content

## Pinned compact search (inner pages, and home after the hero)
- Region name: "Your search".
- Flights segments: route "London to Lisbon"; dates "Nov 20 to Nov 27" (one way: "Nov 20, one way"); party "2 adults, Economy".
- Stays segments: route "Stays in Lisbon"; dates "Nov 20 to Nov 24"; party "2 adults, 1 room".
- Empty segments (before any search): route "Where to?" (stays: "Which city?"); dates "Add dates"; party "1 adult, Economy" (stays: "2 adults, 1 room"). These replace the prototype's "Anywhere to anywhere", "Hotels anywhere" and "Any dates".
- Segment accessible names: "Change route, London to Lisbon"; "Change dates, Friday, November 20 to Friday, November 27"; "Change travelers, 2 adults, Economy".
- Icon button: accessible name "Change search". On the home page, where it scrolls back to the hero card: "Go to the search".
- 390 pill: line 1 (bold) "London to Lisbon"; line 2 "Nov 20 to Nov 27, 2 adults". Stays: "Stays in Lisbon" / "Nov 20 to Nov 24, 2 adults". Accessible name: "Change search: flights, London to Lisbon, Friday, November 20 to Friday, November 27, 2 adults, Economy".

## Toasts and system messages
As content/copy.md, Toasts and system messages, with the Sign in swap:
- You've signed out
- Your session has ended. Sign in again to carry on where you left off.
- New: Booking canceled (used on Booking detail)

## Pre-footer band
- Headline (H2): Where will you land next? (Graphik 600, white)
- Button: Start a search (white pill with a blue label; scrolls to the hero search and opens the first empty field)
- No supporting line. The band's one job is to send people back to the search, and every fact it could repeat is already on the page above it (build/handover.md, "home facts repeated").

## Footer
Row 1
- Phone: +1 (555) 010-0199 (link accessible name "Call +1 (555) 010-0199")
- Email: hello@example.com
- Back to top

Row 2, popular links (disclosures at 390)
- Popular flights: "London to Lisbon" and eleven more routes from London.
- Stays by city (copy pass; was "Stays in"): Lisbon and eleven more cities.

Row 3, link columns (round 5: the Help column points into the Help Center)
- Book: Flights, Stays, Deals (copy pass; was "Deals this week", now the Shop travel name), Trending routes, Browse by property type.
- Your account (copy pass; was "Your trips", which repeated its first link "Trips"): Trips, Profile, Sign in and Create an account (signed out only), Reset your password. Signed in, a "Sign out" button sits under the columns.
- Help: Help Center (/help), Changes and cancellations (/help/changes/change-or-cancel), Payments (/help/payments), Questions about stays (/help/stays), Contact us (/contact). "How booking works" and "Flight questions" are gone: both now live in the Help Center.
- Company: About Landfall.
- Legal: Terms and conditions, Privacy policy, Price display, Cookies.

Row 4, trust row
- Currency button (footer variant): flag, "USD" and "US dollar"; accessible name "Currency: US dollar. Change currency".
- Company line: Company name, registered address and registration number will be shown here before the site takes real bookings.
  - In code, three CLIENT COPY REQUIRED comments mark the legal entity, address and registration number slots. Nothing is shown in their place until the client sends them; no invented entity, address or number, and no visible placeholder label.
- Payments: Card payments by Stripe
- Card marks (images, alt text is the brand name): Visa, Mastercard. Round 5: the Visa mark's letters are set in Graphik 600 like every other line. Both are cards Stripe takes by default; the client's accepted brands are a new question (Questions, 16).

Row 5
- Price note, round 5 (replaces the "over the last 30 days" line, which the data could not support): Prices include taxes and fees and are for all travelers or the whole stay unless a line says per traveler or per night. Savings lines compare a price with the usual fare for the same route, or the usual rate for the same room.
- Currency note: Prices in other currencies are approximate, converted at the day’s rate from the European Central Bank or, for currencies it does not publish, from Currency API. You always pay in US dollars.
- Demo notice: This is a demo build. Landfall is a working name, and the logo, photos, contact details, company details, flights, stays and prices are placeholders. No booking is real and no card is charged.
- Flights-only demo notice: This is a demo build. Landfall is a working name, and the logo, photos, contact details, company details, flights and prices are placeholders. No booking is real and no card is charged.
- Copyright: © 2026 Landfall
- Credit: Created with love by Digital Heroes
- Footer photo (the hero photo at 12%): decorative, alt="".

---

# Home
Meta title: Landfall | Flights and stays, priced up front
Meta description: Search flights and stays, compare every option by the total you’ll pay, and check out by card through Stripe.

## Hero
Round 6 (Varun: a more appealing headline, and no more "taxes and fees in every price", which made the site sound expensive). The titles differ by their first word only, so the mode switch re-runs one word; each fits one row from 768 up and breaks "… somewhere / you’ll love" at 390. The price line says what the visitor gets, the price shown is the price paid, and never names charges. Two short sentences, balanced, so a phone breaks between them. The scrim was re-measured on the new text boxes on all three photos (title 5.2:1 or better against the brightest pixel at 390 and 768, 3.9:1 at 1440 as before, all large text; the subline measures the same as the round-4 stays line, which sat in the same place).
- Headline (H1): Fly somewhere you’ll love
- Subline: Flights and stays, priced up front. Nothing is added at checkout.
- Stays mode: title "Stay somewhere you’ll love", subline "Hotels, apartments and more, with the whole stay priced up front."
- Flights-only subline: The price you see is what you pay. Nothing is added at checkout.
- While stays can't be booked (r5 polish: no "coming soon" in either line): Flights mode "The price you see is what you pay. Nothing is added at checkout."; Stays mode "Hotels, apartments and more, with the whole stay priced up front." No "Soon" tag on the Stays tab, no "Coming soon" tag in Shop travel or the menu, and no line under the stays form. The /hotels and stay-page panels still say "Stays are coming soon" once a visitor searches.
- The price wording, site-wide (round 6): marketing lines say "The price you see is what you pay", "Nothing is added at checkout" or "priced up front". Notes under an actual price stay short and exact: "taxes and fees included". The FAQ "Does the price include taxes and fees?" keeps its question, since that is what people ask.
- Tabs (tablist name "What to search", inside the search card from round 4): Flights, Stays. Flights-only: no tabs.
- No pause button (round 4, refine-r4.md section 10): the photos hold on hover and focus and never move with reduced motion.

### Arrival caption (one per photo, changes with the photo)
| Photo | Place | Fare line | Button |
|---|---|---|---|
| Lisbon | Lisbon | London to Lisbon, return from $412 | Fly here |
| Cape Town | Cape Town | London to Cape Town, return from $1,138 | Fly here |
| New York | New York | London to New York, return from $684 | Fly here |
- "Fly here" accessible name: "Fly here: London to Lisbon, return from $412 for one adult, taxes and fees included". Visible, the fare basis sits in the note under Popular destinations; the accessible name carries it in full because a screen reader may never reach that note.
- After "Fly here" fills To and opens Dates, the status line says: Lisbon added. Now choose your dates.
- 390 chip (one line): "Lisbon, return from $412" with the arrow. Same accessible name as above.
- The caption is not a live region: it must not announce every crossfade.
- When the visitor has searched before, "London" becomes their last origin ("New York to Lisbon, return from", with that route's fare). Until the live app can price that, show the London fare (spec, decision 2 for Varun).

### Search card, flights
- From: label "From", empty value "City or airport", set value "London (LHR)".
- Swap button: accessible name "Swap From and To".
- To: label "To", empty "City or airport", set "Lisbon (LIS)".
- Dates: label "Dates", empty "Add dates", set "Nov 20 to Nov 27"; one way "Nov 20, one way"; across months "Nov 28 to Dec 3".
- Travelers: label "Travelers", value "1 adult, Economy". Examples: "2 adults, Economy"; "2 adults, 1 child, Business"; "3 travelers, Premium" (the cell shortens Premium economy to "Premium"; the panel, results and summary use the full name).
- Button: Search flights

### Search card, stays
- Destination: label "Destination", empty "City or area", set "Lisbon".
- Dates: label "Check in and out", empty "Add dates", set "Nov 20 to Nov 24".
- Guests and rooms: label "Guests and rooms", value "2 adults, 1 room" (with children: "2 adults, 1 child, 1 room").
  - This replaces the prototype's "Rooms and guests" and "1 room, 2 adults", so the field reads the same way as every results line, summary and email ("2 adults, 1 room").
- Button: Search stays

### Field panels and phone sheets
- Close button on every panel and sheet: "Close".
- From panel title: Flying from. To panel title: Flying to. Search box label and placeholder: "City or airport". List heading: Cities and airports. Row: "London Heathrow", second line "London, United Kingdom", code "LHR".
- Destination panel title: Staying in. Search box: "City or area". List heading: Cities. Row: "Lisbon", second line "Portugal".
- No match (both): No places match "Lisbonn". Check the spelling or type a three-letter airport code. (Stays: No cities match "Lisbonn". Check the spelling.)
- Dates panel title: Dates (stays: Check in and out).
  - Flights hints: "Choose your outbound date", then "Now choose your return date, or press Done for a one-way trip", then "Nov 20 to Nov 27, return". One way after Done: "Nov 20, one way".
  - Stays hints: "Choose your check-in date", "Now choose your check-out date", then "Nov 20 to Nov 24, 4 nights".
  - Buttons: Clear, Done. Month arrows: "Previous month", "Next month".
  - Day accessible names: "Friday, November 20, 2026". Picked ends add ", outbound" and ", return" (stays: ", check-in" and ", check-out"); today adds ", today"; past days are disabled and add ", unavailable".
- Travelers panel title: Travelers.
  - Adults, help "12 and over". Children, help "2 to 11". Infants, help "Under 2, on a lap". (See Notes for the Developer, 2: the prototype's "18 and over" and "2 to 17" change to these.)
  - Stepper buttons: "Fewer adults", "More adults", "Fewer children", "More children", "Fewer infants", "More infants".
  - Note under the steppers, always shown: Up to 9 travelers, and one infant per adult.
  - When a limit stops a stepper, the note becomes: "That's 9 travelers, the most you can book at once." or "Each infant travels on an adult's lap, so add an adult first."
  - Cabin class (legend "Cabin class"): Economy, Premium economy, Business, First.
  - Button: Done
- Guests and rooms panel title: Guests and rooms.
  - Adults, help "18 and over". Children, help "0 to 17". Rooms, help "Up to one per adult".
  - Stepper buttons: "Fewer adults", "More adults", "Fewer children", "More children", "Fewer rooms", "More rooms".
  - Limit note: Up to 8 rooms and 16 guests in one search. (The prototype's limits. Developer to check against Duffel Stays.)
  - Button: Done
- Phone sheet footers: Clear, Done.

### Validation (white chip under the card at 1440; at 390 the missing field's sheet opens with the line at its top)
- Choose the city or airport you are flying from.
- Choose where you are flying to.
- Choose a destination different from where you start.
- Choose "Paris" from the list, or type a city or airport code.
- Choose your travel dates.
- Choose the city you want to stay in.
- Choose your check-in and check-out dates.

### Status line on submit (polite live region)
- Searching return flights from London to Lisbon, Nov 20 to Nov 27
- One way: Searching one-way flights from London to Lisbon, Nov 20
- Stays: Searching stays in Lisbon, Nov 20 to Nov 24

### Hero photo alts (only the current photo is exposed; the other two are aria-hidden until they show)
- Lisbon: Lisbon's Alfama roofs running down to the Tagus under a deep blue sky, a cruise ship at the quay
- Cape Town: Table Mountain's flat top above Cape Town's towers and harbour under a deep blue sky
- New York: Lower Manhattan's towers and One World Trade Center across the harbour under a blue sky streaked with cloud
(Round 5: the Cape Town and New York slides are the new daylight photos; alts written from the photos by WP5 and matching Hero.tsx.)

## Popular destinations
(Round 5: on home this is now "Trending destinations"; see "Round 5 home sections" below. The alts here still serve the confirmation strip and Trips.)
- Headline (H2): Return fares from London
  - When the visitor has searched before: "Return fares from New York" (their last origin).
  - Replaces the working "Cities worth the crossing". This one says what the cards are for, which is the client's "clear pricing".
- Note (14px, muted): The lowest return fare we've found for one adult, taxes and fees included. Fares change often.
- Cards (the whole card is one link that fills To and opens Dates):

| City | Fare line | Card accessible name |
|---|---|---|
| Lisbon | Return from $412 | Lisbon, return flights from $412. Search flights to Lisbon. |
| Rome | Return from $389 | Rome, return flights from $389. Search flights to Rome. |
| New York | Return from $684 | New York, return flights from $684. Search flights to New York. |
| Mexico City | Return from $1,046 | Mexico City, return flights from $1,046. Search flights to Mexico City. |
| Tokyo | Return from $1,212 | Tokyo, return flights from $1,212. Search flights to Tokyo. |
| Cape Town | Return from $1,138 | Cape Town, return flights from $1,138. Search flights to Cape Town. |

- Inside the card link the photo is decorative (alt=""): the link's name already says everything. Wherever the same photo appears on its own (confirmation strip, My bookings cards, no-results panel), use these alts, checked against each photo:
  - Lisbon: Lisbon's hillside of pale houses and red roofs falling to the wide Tagus in late golden light
  - Rome: A lit stone bridge with statues over the Tiber at dusk, its lamps reflected in the water
  - New York: Brooklyn Bridge and the lit towers of Lower Manhattan across the East River at night
  - Mexico City: A painted trajinera boat moored on a Xochimilco canal, trees reflected in the still water
  - Tokyo: A lit arched bridge over a Tokyo river at night, office towers behind it
  - Cape Town: Camps Bay's white beach and houses under the Twelve Apostles at sunset
- After a card fills To, the status line says: Lisbon added. Now choose your dates.
- No "See all destinations" link: the mock data holds six cities.

## What happens when you book
(Round 5: removed from home. Its steps live on the Help Center hub and its trust row became "Why book with Landfall?"; see "Round 5 home sections" below.)
Three alternating rows, photo one side, text the other. Facts from the scope only.
- Section headline (H2): What happens when you book

Row 1
- H3: You see the full total first
- Text: Every flight and room shows the total for the whole trip before anything else, with taxes and fees already in it, and the price per traveler or per night under it. Just before you pay, we check that price again with the airline or property, so the total you agree to is the one that's really there.
- Flights-only text: Every flight shows the total for the whole trip before anything else, with taxes and fees already in it, and the price per traveler under it. Just before you pay, we check that price again with the airline, so the total you agree to is the one that's really there.
- Photo alt (a ferry deck, still to source): Passengers at the rail of a ferry deck, a harbour city coming closer across the water

Row 2
- H3: Your card details go to Stripe
- Text: Card payments run through Stripe. You enter your card in Stripe's payment form on our checkout page, so your card number goes to Stripe, not to us. If your card is declined, nothing is charged, and you can try again or use another card on the same page.
- Photo alt (a quay at dusk, still to source): A quiet quay at dusk, moored boats and the first lights coming on along the water

Row 3
- H3: Your trip stays in Trips
- Text: When the booking is confirmed, your booking reference and itinerary come by email. Sign in and Trips keeps every trip, upcoming and past, with the e-ticket numbers the airline issues, on your phone or your computer. If your plans change, contact us with your booking reference.
- Photo alt (a harbour cafe, still to source): A table at a harbour cafe with the water and moored boats behind it

(The three photos aren't sourced yet. Check each alt against the photo the Developer picks and adjust.)

## Round 5 home sections (refine-r5.md section 9; in page order)
Copy pass (2026-11-22, Varun's item 11): every section head below is the one site-wide pattern (components/ui/SectionHead.tsx): the H2, an optional one-line sub-line, and an optional right-aligned link where the section has more. No sub-line repeats a word of its heading; buttons are one to three words, verb first. "Usual" is the one word for the comparison price everywhere (the deal banners and cards said "typical").
Every figure below is computed from lib/mock/home.ts (the demo catalogue's fixed deal and usual fares until the client's deals arrive). Money prints in the chosen currency ("from about €380" inside sentences). On a build where stays can't be booked (staysOpen() false: the live site and 3003 today), Stays mode shows the "coming soon" variants and no stay price.

### Promo banner (under the hero)
- Flights
  - Chip: Flights from London
  - Headline (H2): Up to 21% below the usual fare (the largest whole share below the usual fare across the flight deals)
  - Line: Return flights to 10 cities, with nothing added at checkout (the number of flight deals; round 6, was "..., taxes and fees included")
  - Fine print: Return fares from London for one adult in economy, against each route's usual fare. Prices are checked again before you pay.
  - Button: See deals (to the Deals section, filter set to All; was "See the deals")
- Stays, when stays can be booked
  - Chip: Stays
  - Headline (H2): Up to 20% off the usual nightly rate
  - Line: Weekend, weeknight, long-stay and <next month> rates at 10 stays, with nothing added at checkout (the kinds of lower rate in the deals)
  - Fine print: Against the usual nightly rate for the same room. Per room per night. Prices are checked again before you pay.
  - Button: See deals
- Stays, while stays can't be booked (r5 polish: no "Coming soon" chip or line)
  - Chip: Stays (bed icon)
  - Headline (H2): Start your trip with the flight
  - Line: Every fare you see is the fare you pay.
  - Button: Search flights (switches the page to Flights and opens From)
- Hidden when the best share is under 10% or there are fewer than 3 deals.

### Trending destinations
- Headline (H2): Trending destinations
- Flights sub-line: Where travelers from London are flying. Pick a city, then choose your dates.
- Stays sub-line: Cities travelers search for stays. Pick one, then choose your dates. (Was "Cities travelers are booking stays in", untrue while stays can't be booked.)
- Tiles (Lisbon, New York, Rome, Tokyo, Cape Town): city, country, then "Return from $412" (Flights) or "Stays from $84 a night" (Stays, only when stays can be booked; no third line otherwise).
- Tile name (Flights): "Lisbon, Portugal. Return from $412. Search flights from London to Lisbon."
- Tile name (Stays): "Lisbon, Portugal. Search stays in Lisbon." (with "Stays from $84 a night." before the last sentence when stays can be booked)

### Why book with Landfall?
- Headline (H2): Why book with Landfall?

| # | Flights title | Flights line | Stays title | Stays line |
|---|---|---|---|---|
| 1 | The total, up front | Every fare is the total for everyone on the booking, with nothing added at checkout. | The whole stay, priced | Every rate covers all nights, rooms and guests, with nothing added at checkout. |
| 2 | Checked before you pay | We confirm the fare with the airline just before payment. If it changed, you decide. | Confirmed before you pay | We check the room with the property just before payment. |
| 3 | Charged once it's confirmed | Your card goes to Stripe, and we take the payment only when the airline confirms. | Charged once it's confirmed | Your card goes to Stripe, and we take the payment only when the property confirms. |
| 4 | Help with every booking | Call, email or write to us with your booking reference. Visit the Help Center (link to /help) | same | same |

- Photo: why/wing-over-clouds, decorative (alt "").

### Deals
- Headline (H2), Flights: Deals from London. Stays (when stays can be booked): Stay deals. (Was "Lower prices for your dates" in both modes; the deals are not for the visitor's dates.)
- Sub-line, Flights: Return fares below each route's usual price, for one adult in economy. Prices are checked again before you pay.
- Sub-line, Stays: Rooms below their usual nightly rate, and places you can cancel for free. Prices are checked again before you pay. (The old shared line spoke of stays in Flights mode.)
- Flights banners (the city is the banner's title, so the line no longer repeats it): "Return flights from $412, $74 below this route's usual fare" (Lisbon) and "Return flights from $1,138, $188 below this route's usual fare" (Cape Town); fine print "One adult, economy, taxes and fees included"; button "See flights".
- Stays banners (only when stays can be booked, unchanged wording): "Lisbon stays from $X a night this weekend, $Y below the usual rate"; "Breakfast included at N stays in Tokyo, from $X a night for <dates>"; button "See stays".
- Deal card badge: "21% below usual" (flights), "20% off usual rate" (stays).
- Flight deal card reason: "$58 below this route's usual fare" (was "below the typical fare for this route"); the card's accessible name ends the same way.
- The deal rail shows the flight deals other than the two banner cities, so each of the 10 routes shows once in the section.
- Empty filter: No deals in this group this week. Show all deals
- Stays coming soon (in place of the stay deals; copy pass: worded apart from the stays promo above it): "No stay deals yet" / "Stay deals appear here once stays open. Fare deals from London are ready now." / "Search flights" (photo pages/window-wing-coast, alt ""). The /hotels panels keep "Stays are coming soon" and its line.

### Recommended for you
- Headline (H2): Recommended for you
- Flights sub-line: Somewhere warm from London in the coming weeks. Search once and this row adapts to what you look at.
- Stays sub-line: Places by the water for this winter. Search once and this row adapts to what you look at. (Stays mode only when stays can be booked.)
- Returning visitor: "Clear recent searches" sits at the head's right; "Pick up where you left off", "Because you looked at <city>", "Search again", "From $X when you looked" (unchanged).

### Browse by property type (was "Find the right kind of stay")
- Headline (H2): Browse by property type (the name Shop travel and the footer already use for this link)
- Sub-line: From full-service hotels to apartments with a kitchen
- Sub-line when stays can't be booked: Hotels, resorts, apartments and more, to look at now and book once stays open.
- Tiles, in order: Hotels (Front desk and daily service), Resorts (Pools, beaches and everything on site), Apartments (Space to spread out and your own kitchen), Guesthouses (Home-style stays with a host), Aparthotels (An apartment with hotel service). Photos decorative (alt "").
- Round 6 (Varun: "remove the boutique hotels to increase the card sizes"): no Boutique hotels tile; boutique hotels stay a type in the catalogue and the stay filters. Five tiles in one row from 1025, a wider rail below.

### Before and after you book
- Headline (H2): Before and after you book
- Card 1: Every trip in one place / Bookings, references and e-tickets together, on your phone or computer. / Create an account (signed out) or View your trips (signed in)
- Card 2: Prices in your currency / Show amounts in 145 currencies at today's rate. You always pay in US dollars. / Change currency (the count is computed from the currency list)
- Card 3: Answers in plain words / Changes, refunds, payments and bags, explained in the Help Center. / Get help
- Photos decorative (alt "").

### Routes people are booking / Stays people are booking
- Flights: "Routes people are booking" / "The airlines flying from London to each city, with this week's lowest return fare for one adult" / "Show 6 more routes"
- Stays (only when stays can be booked): "Stays people are booking" / "The most reviewed places this month, priced for 4 nights"

### Popular searches (the region browser, renamed)
- Headline (H2): Popular searches
- Sub-line: Flights and stays from London, by region or by city
- Sub-line when stays can't be booked: Flights from London, by region or by city
- Tabs: By region, By city. Region chips: Europe, Americas, Asia and Pacific, Africa and Middle East.
- Tile links: "Flights from $412", "Stays from $84 a night" (the stay link only when stays can be booked).

### Questions before you book
- Headline (H2): Questions before you book
- Six per mode (flights: taxes, bags, change or cancel, price changed, e-ticket, contact; stays: whole stay, free cancellation, breakfast, check-in, pay now or at the property, contact).
- Changed answer, "Do I pay now or at the property?": You pay now by card through Stripe. Some cities charge a local tourist tax, paid at the property; the property's page says so when they do. (The build shows no deposits.)
- Contact answers: Call, email or write to us with your booking reference: see the contact options (link to /help#contact).
- Link at the head's right (copy pass; was a line under the list): More answers (to /help/flights or /help/stays; accessible name "More answers in the Help Center").

### Removed from home in round 5
- "What happens when you book" / "How booking works" (the steps are on the Help Center hub; the trust row is now the Why panel).
- The Popular searches photo accordion (merged into the region browser above).

## Pre-footer band and footer
See Shared chrome.

---

# Flights

## Searching state
As content/copy.md, Searching state, with these changes:
- Status line (polite live region): Searching flights from London to Lisbon
- After 5 seconds (the spec's timing): Still looking. Some airlines take a few seconds to answer.
- Skeleton rows: hidden from screen readers.

## Results
As content/copy.md, Results, with these changes:
- Meta title, H1, meta line, count: as content/copy.md.
- Sort select, label "Sort by". Options: Best; Cheapest; Fastest; Earliest departure. Descriptions: as content/copy.md, plus "Earliest departure: first outbound flight of the day first".
- No quick chips (Nonstop, Under 6 hours, Morning departures): Landfall's spec has none.
- No price note above the list: every row already says "taxes and fees included", so the note would repeat it.
- Filter column groups: Stops, Airlines, Departure time, Duration, Price, as content/copy.md's Filter column (the spec lists all five).
- 390: chips "Filters" ("Filters, 2" when two are set) and "Sort" ("Sort: Best"). Sheet titles "Filters" and "Sort by". Fixed footer: "Clear all" and "Show 86 flights" (filtered: "Show 24 flights"; none left: "No flights match", disabled).

Result row
- Airline: name beside the logo ("Kittiwake Air"). Codeshare line as content/copy.md ("Operated by Tern Atlantic").
- Leg line: departure "07:05 LHR"; on the landfall line "2h 45m, nonstop" (with a stop: "5h 10m, 1 stop in Madrid"); arrival "09:50 Lisbon". Next day: "+1", accessible text "arrives the next day".
- Price block: "$1,098.60 total" (underlined; opens the breakdown), "$549.30 per traveler", "taxes and fees included".
- Button: Select
- Row accessible name: as content/copy.md, ending "$1,098.60 total for 2 travelers, $549.30 per traveler, taxes and fees included."
- Warnings: as content/copy.md (Change of airport in London; Overnight layover; Long layover).

Round 5 (refine-r5.md 12, items 6 and 16)
- Card price: "$1,098.60 total" (22/600), then "$549.30 per traveler" and "taxes and fees included" (13/400). Button: View fares (accessible name "View fares, Kittiwake Air, $1,098.60 total"). Line over it: "From Basic fare".
- Tags: Best (navy), Cheapest (green), Fastest.
- Filters hide every flight: a 64px plane icon, heading (H2) "No flights match your filters", line "86 flights match your search without them. Try removing one.", button "Clear filters".
- No flights and search failed keep their words (below); they now share the Trips layout: photo on the left from 641 up, title, one line, one or two buttons.

Price breakdown (dialog at 1440, sheet at 390)
- Title: Price breakdown
- Rows: Flights, 2 adults; Taxes and fees; Total. Under the total: "$642.30 per traveler". Values from the offer (demo Classic: $1,068.00, $216.60, $1,284.60).
- Line: This is the price for everyone on the booking. We check it again with the airline before you pay.
- Close: "Close"

Show more flights (build/handover.md item)
- Pill: Show 20 more flights
- When fewer than 20 are left: Show the last 6 flights
- Live region after loading: Showing 40 of 86 flights
- When the list is complete, a line under it: That's all 86 flights.

## No results, search failed, fare changed, offer expired
No flights on the dates
- Heading (H2): No flights on these dates
- Body: as content/copy.md ("We couldn't find flights from London to Lisbon on Fri, Nov 20. Try a day or two either side.")
- Buttons: Change dates; Search nearby dates (searches one day either side of each date)
- Photo above: the destination's photo, alt as Popular destinations.
Filters hide everything: as content/copy.md.
Search failed: as content/copy.md, Searching state, "Search failed" (heading "We couldn't reach the airlines just now", button "Try again"), in Landfall's panel.
Sold out since the search: as content/copy.md.

Fare went up (inline banner above the summary)
- Heading: The price went up by $18.40
- Body: The airline changed the fare after you searched. Your new total for 2 travelers is $1,303.00, taxes and fees included.
- Old total, struck through: $1,284.60. Accessible text: "Was $1,284.60, now $1,303.00".
- Buttons: Continue at $1,303.00; Back to results
- (The spec's working "$24.10 per traveler" and "$1,146.80" are replaced by content/copy.md's mock figures, which the shared backend returns. The banner leads with the total, per the price rule.)

Fare went down: as content/copy.md, with heading "The price went down by $12.00" and the old total struck through.

Offer expired (dialog)
- Title: This price has expired
- Body: Airline prices are only valid for a short time after a search. Refresh to get the current price for this flight.
- Buttons: Refresh the price; Back to results
- After a refresh with the same price, the dialog closes and the summary says: Price confirmed. Valid until 11:12.
- After a refresh with a new price: the fare went up or down banner. If the flight is gone: the sold-out copy.

Expiry line (booking summary)
- Price valid until 10:42
- Under 5 minutes (warn colour): Price valid until 10:42. Less than 5 minutes left.
- Screen reader, announced once at 5 minutes: Your price is valid for 5 more minutes.
- Times are the visitor's local time.

## Flight details and fares
As content/copy.md, Flight details and fares, with these changes:
- Button in the summary: Continue to travelers (390 bar: "Continue").
- Round 5: under the fare conditions ("These rules come from the airline, shown exactly as it sends them."; copy pass, was "The airline sets these rules. We show them exactly as the airline sends them."), a link to the Help Center: How changes and refunds work (/help/changes/change-or-cancel).
- Copy pass, as built on Duffel: the fare table's button reads "Choose Basic" and, once chosen, "Selected" (was "Chosen"); the conditions heading reads "Fare conditions: Basic" (was "Fare conditions, Basic").
- Itinerary rows, layover band, airport change and overnight rows: as content/copy.md. Layovers read "1h 30m in Madrid (MAD). Change planes." (the mock data's figure, not the spec's working "1h 50m").

Choose your fare (H2)
- Intro: as content/copy.md.
- Fare rows are radio choices (no "Choose Light" buttons):
  - Light, "Included in the price"
  - Classic, "+$186.00 total"
  - Flex, "+$414.00 total"
- Radio accessible names: "Light fare, included in the price"; "Classic fare, $186.00 more in total"; "Flex fare, $414.00 more in total".
- Inclusion lines per fare: from content/copy.md's fare table (tick for included, plus for a fee, muted "Not refundable").

Fare conditions (accordion under the fares; text follows the chosen fare, Classic shown)
- Changes: Changes before departure cost $75 per traveler, plus any difference in fare. (Light: the same. Flex: you pay only any difference in fare.)
- Refunds: This fare can't be refunded. (Flex: Refund before departure, minus $50 per traveler.)
- Baggage: Each traveler can bring 1 small bag under the seat, 1 cabin bag up to 10 kg and 1 checked bag up to 23 kg. (Light: 1 small bag under the seat; cabin and checked bags cost extra.)
- Seats: Classic includes a standard seat of your choice, chosen with Kittiwake Air after you book. (Light: the airline assigns your seat at check-in. Flex: any standard seat, chosen with the airline.)
- Note under the accordion: These rules come from the airline, shown exactly as it sends them.

Booking summary (sticky card)
- Title: Your trip
- Lines: London to Lisbon, return; Fri, Nov 20 to Fri, Nov 27; 2 adults, Classic fare
- Total: $1,284.60 (large). Under it: "$642.30 per traveler", "taxes and fees included".
- Link: See price breakdown (opens the Price breakdown dialog above)
- Expiry line: Price valid until 10:42
- Button: Continue to travelers
- 390 bar: "$1,284.60 total" and "for 2 travelers" on the left, "Continue" on the right. The total is a button, accessible name "$1,284.60 total for 2 travelers. See price breakdown".

## Passenger form
As content/copy.md, Passenger form, with these changes:
- Saved travelers, signed in: chips above the first card, label "Saved travelers". Chip: "Daniel Okafor", accessible name "Fill in Daniel Okafor's details". After a tap: toast "Daniel Okafor's details added". This replaces the "Fill in from a saved traveler" select.
- Card titles: "Adult 1, lead traveler"; "Adult 2"; "Child 1"; "Infant 1, on Adult 1's lap".
- Lead traveler only, after the name fields (contact details move here from checkout):
  - Email. Help: We'll send the confirmation and any changes to this booking here.
  - Phone (round 6): a country code button (flag and +code, a searchable list, "Country or code") beside the number. Help: The airline may use it if they need to reach you about your flight. Other travelers' optional phones use the same field with no help line.
- Passport block fields: Passport number; Issuing country (a searchable list); Expiry date (Day, Month, Year).
- Button: Continue to payment. 390 bar: "$1,284.60 total", "for 2 travelers", "Continue".
- Round 7, signed in: Adult 1 starts filled in from the account (the profile name; date of birth, and gender where the account says Woman or Man; the passport's issuing country and expiry from Travel details), never over details already typed. Note at the top of that card: "Filled in from your account. Check it matches the passport." with the text button "Clear" (accessible name "Clear Adult 1’s details").
- Round 7: the first saved-travelers chip is the account holder, "Maya Okafor (you)", accessible name "Fill in your own details, Maya Okafor". After a tap: toast "Your details added".
- Round 7, a passport number saved in the account: the number field becomes the label "Passport number", the line "Ending 1234, saved in your account" (lock icon) and the text button "Use a different passport". The whole number never reaches the browser; the server uses the one saved in the account.

New errors (build/handover.md item), added to content/copy.md's list:
- Choose a title.
- Choose the country that issued the passport.
- No countries match "Portugall". Check the spelling.
- Enter the passport's expiry date.
- Enter an email address like name@example.com.
- Enter a phone number. (Round 6: the code now comes from the list.)
- Check the phone number and the country code. (Round 6: a number too short or too long.)
- Error summary: as content/copy.md ("Check 2 details before you continue"), and it takes focus on submit.

---

# Booking and payment

## Checkout
As content/copy.md, Checkout, with these changes:
- Steps line: Passengers, Payment, Done (stays: Guests, Payment, Done). The current step is visually marked; accessible text "Step 2 of 3, Payment".
- Signed out line: Have an account? Sign in to save this booking to it.
- Contact details (H2), now a recap: "maya.okafor@example.com" and "+1 (555) 010-0142", with the link "Edit" (back to the lead traveler or lead guest). Line under it: We'll send the confirmation and any changes to this booking here. The email and phone fields and their errors move to the passenger and guest forms.
- Pay button: Pay $1,284.60 (stays: Pay $744.00)
- Copy pass: a condition line that already names its amount no longer ends "for a fee" ("Changes: $20.00 plus any fare difference", was "..., for a fee"); a line without an amount keeps it.
- While paying: "This can take a few seconds. Keep this page open." (was "Please keep this page open"). Payments switched off: "Payments aren't available right now" / "Nothing has been charged. Try again in a few minutes."
- Round 5, under "Changes and cancellation" (stays: "Cancellation and changes"), two links on one row: Full conditions; How changes and refunds work (/help/changes/change-or-cancel). Stays: How free cancellation works (/help/stays/free-cancellation).
- Round 4 trust row under Pay, now with blue icons: Card details go straight to Stripe; The total you see is what you pay (round 6; was "Every total includes taxes and fees"); Your booking reference arrives by email. Line above it: Charged in US dollars by card through Stripe.
- Two lines under the button:
  - Card payments by Stripe. Your card number goes to Stripe, not to us.
  - Flights: Your total includes taxes and fees.
  - Stays: Your total includes taxes and fees. A local tourist tax, if the city charges one, is paid at the property.
- Round 7, test mode (Stripe has no keys yet and the supplier is a test one): the test card replaces Stripe's fields. A selected row: a small navy card drawing with "4242", "Test card ending 4242", "Selected for this booking", a blue check. Note under it: "Test mode. Card payments aren’t connected yet, so this booking is paid with a test card. No real money is taken and no real ticket or room is booked." The line above the trust row reads "Test mode: no card is charged." and the first trust item "No card details are needed in test mode". Receipts, booking pages and emails then say "with Test card ending 4242". Once Stripe keys are set, Stripe's fields come back and this block is gone.
- Booking summary: as content/copy.md, laid out by the price rule: total first, then "$642.30 per traveler" (stays "$186 per night, 4 nights"), "taxes and fees included", then the rows behind "See price breakdown". Expiry line: Price valid until 10:42.
- 390 sticky bar: total only, "$1,284.60 total", "for 2 travelers" (no button; Pay stays in the form). Tapping it opens the summary sheet, accessible name "$1,284.60 total for 2 travelers. Show the booking summary". Sheet title: Your trip (hotels: Your stay).

## Payment failed
As content/copy.md, Payment failed. The panel sits at the top of the payment card and takes focus. Round 5: when the card was declined or the payment didn't go through, the panel ends with a link to the Help Center: Why payments fail (/help/payments/payment-didnt-go-through). (The spec's working "No money was taken" stays content/copy.md's "Nothing has been charged.")

## Confirmation
Meta title: You're going to Lisbon | Landfall (noindex). Stays: You're staying at Casa Lanterna | Landfall (noindex).

Flights
- Photo strip: the Lisbon destination photo, alt "Lisbon's hillside of pale houses and red roofs falling to the wide Tagus in late golden light".
- Success chip (round 5: a green pill with a dot): Booking confirmed. While the airline confirms: "Payment held, confirming" (amber). Canceled: "Canceled"; failed: "Not booked" (grey).
- Photo strip when the city has no photo (round 5), alt: An airliner wing seen through a cabin window, white clouds over a turquoise coast below
- H1: You're going to Lisbon
- Reference panel: label "Booking reference", "K7MQ2D", pill "Copy" (after: "Copied")
- Lead line: London to Lisbon, Fri, Nov 20 to Fri, Nov 27, 2 adults.
- Itinerary: as the flight details page.
- Paid (H2): "Paid $1,284.60", "taxes and fees included", "with Visa ending 4242", and the link "See price breakdown".
- Travel documents (H2): as content/copy.md (e-ticket numbers, and the "issuing" line while they come).
- What happens next (H2), four rows:
  - Your confirmation is on its way to maya.okafor@example.com, with your booking reference and itinerary.
  - Your e-ticket numbers stay in Trips, with everything on this page.
  - Check in with Kittiwake Air online before you go, using booking reference K7MQ2D, and bring the passport or ID you entered for each traveler.
  - Need to change something? Contact us with your booking reference.
- Buttons: View booking; Search all stays in Lisbon. Text link: Print. Flights-only: View booking; Print.
- Round 5 as built: View booking (signed in, blue), then two outline pills: Add to calendar; Print or save as PDF. The reference panel's "Copy" is an outline pill too.

Stays
- Photo strip: the Lisbon destination photo (same alt).
- Success chip: Booking confirmed
- H1: You're staying at Casa Lanterna
- Reference: S4T9LW (same panel)
- Lead line, stay card, paid line: as content/copy.md, Confirmation, Hotels (paid line in the price-rule order above).
- What happens next (H2): as content/copy.md's "Before you go" rows, plus first: "Your confirmation is on its way to maya.okafor@example.com."
- Buttons: View booking; Search flights to Lisbon. Text link: Print.

---

# Stays

## Searching state
As content/copy.md, Searching state (hotels). After 5 seconds instead of 4.

## Results
As content/copy.md, Results (hotels), with these changes:
- Card: name; area and star line "Alfama, Lisbon, 4-star hotel"; three amenity chips ("Free wifi", "Breakfast", "Roof terrace"); price block "$744 total" (underlined), "$186 per night", "taxes and fees included"; button "View rooms".
- Review score, only if Duffel sends one (the mock data has none, so the demo shows none): pattern "8.6 out of 10, 412 reviews", figures from Duffel. Never invented.
- Without dates: button "Add dates for prices" in place of the price block, accessible name "Add dates to see prices for Casa Lanterna".
- Price note above the list, shortened: A local tourist tax, where there is one, is paid at the property.
- Map pins show the stay total ("$744"). Pin accessible name: "Casa Lanterna, $744 total for 4 nights".
- 390: map first, chip "Expand map" (expanded: "Show list"). Filters and Sort as chips opening sheets, footer "Show 5 places to stay".
- Photo carousel: as content/copy.md ("Previous photo", "Next photo", "Casa Lanterna, photo 1 of 5").

## Stay detail
As content/copy.md, Hotel detail, with these changes:
- Meta row: "Alfama, Lisbon" (a link that scrolls to Location), "4-star hotel".
- Grid chip and button: counts follow the photos sourced ("+5 photos"; "Open the photo gallery, 10 photos").
- Description: four lines, then "Read more" (dialog "About Casa Lanterna").
- Amenities (H3): first six, then the link "View all 12 amenities" (dialog "Amenities at Casa Lanterna").
- When the stays supplier refuses (Stays not switched on), the page shows one card in place of the hotel (components/hotels/Unavailable.tsx): H1 "Stays are coming soon"; "You can’t book stays on Landfall yet. Flights are open now, and the price you see is what you pay." (round 6; was "..., with taxes and fees in every price."); button "Search flights". Round 5: same words; the card now follows the one empty-state pattern (photo on the left from 641 up, decorative, alt=""). The stay results page shows the same card with an H2. If the stay can't be checked in time: "We couldn’t check this stay just now", "The property didn’t answer in time. Try again in a moment.", button "Try again".
- When the supplier doesn't answer: H1 "We couldn’t check this stay just now"; "The property didn’t answer in time. Try again in a moment."; button "Try again".

Choose a room (H2)
- Chips: "Fri, Nov 20 to Tue, Nov 24"; "2 adults, 1 room"; "Free cancellation"; "Breakfast included".
- Room card: name; beds and guests line ("1 double bed, sleeps 2, courtyard view"); price block "$744 total" (underlined), "$186 per night", "taxes and fees included"; footer link "Room details"; button "Select".
- Scarcity line, only from Duffel's quantity (warn colour): Only 2 left at this price. The mock data sends none, so the demo shows none.
- Struck-through rate: only if Duffel sends one. Accessible text pattern "Was $820, now $744", figures from Duffel.
- Room details dialog: title is the room name; the spec line, the inclusion rows from the mock data, the price block, button "Select this room".
- Without dates: "Add dates for prices".
- Sold out card and "No rooms left" state: as content/copy.md.
- 390 bar, before a room is chosen: "From $744 for 4 nights" and "Choose a room" (scrolls to the rail). After: "$744 total, 4 nights" and "Continue".

Good to know (H2)
- Check-in and check-out cards, and the accordion rows Cancellation, Payment, Children and extra beds, Pets, Accessibility: as content/copy.md, Policies and the mock data. Cancellation is first.

Reviews
- Only if Duffel provides reviews. Heading (H2): What guests say. Not in the demo.

Location (H2)
- Line: Alfama, Lisbon, Portugal
- Getting around (H3): The Baixa and the riverfront are about ten minutes' walk downhill, and the 28 tram stops at the end of the street. The lane outside has steps, so ask the hotel about step-free arrival if you need it.
- Map alt and credit: as content/copy.md.
- Other properties' "Getting around" lines: build them from each property's mock description only (for example Cais Verde Hotel: "Two minutes' walk from the ferries and the train to the coast."). If a description gives no getting-around fact, leave the H3 out.

Similar stays in Lisbon (H2)
- Three cards in the results card pattern: Cais Verde Hotel ($856 total, $214 per night); Pátio Quinze ($632 total, $158 per night); Ribeira Lofts ($684 total, $171 per night).

## Guest form
As content/copy.md, Guest form, with these changes:
- Lead guest fields: Given names; Family name; Email; Phone (help texts and errors as the passenger form's lead traveler; round 6: the phone's help is "The property uses it if they need to reach you." with "property" as the stay's own word, and an empty phone says "Enter a phone number. The property uses it if they need to reach you.").
- Summary: property photo (decorative, alt=""), "Casa Lanterna", "Courtyard Double", "Fri, Nov 20 to Tue, Nov 24, 4 nights", total block "$744 total", "$186 per night", "taxes and fees included", "See price breakdown", and the line "Free cancellation until Nov 17".
- 390 bar: "$744 total", "4 nights", "Continue".

---

# Account

## Create an account, Sign in, Forgot password, Reset password
As content/copy.md, Sign up, Log in, Forgot password and Reset password, with the Sign in swap:
- Create an account: meta title "Create an account | Landfall"; line "Keep your trips, booking references and e-ticket numbers in one place." (copy pass; was "Keep your bookings, ..."); button "Create account"; under the button "Already have an account? Sign in".
- Forgot password, too many requests (copy pass): "Too many reset links requested. Wait an hour, then try again." (was "asked for").
- Sign in: meta title "Sign in | Landfall"; H1 "Sign in"; line (copy pass, new) "See your trips, and fill in saved travelers when you book." (after a reset: "Sign in with your new password."); button "Sign in"; under it "New here? Create an account". Error: "That email and password don't match. Try again or reset your password."
- Password toggle: "Show" / "Hide", accessible names "Show password" / "Hide password".
- Reset done: toast "Password changed", then the sign in page with "Sign in with your new password."
- Split-page photo (the current hero city): decorative, alt="". It sits beside a form and carries no information.
- Optional demo hint, under the Sign in button, only if Varun wants it (build/handover.md item): Demo: any email with a password of 8 or more characters signs you in as Maya Okafor. It is Varun's call.

## Profile
As content/copy.md, Profile, with one addition at the end: a "Sign out" button (the spec lists sign out on this page).
- Round 5 as built: H1 "Your profile". Section list (accessible name "Account sections"; the section in view carries the land dot): Personal details, Saved travelers, Sign-in and security, Email preferences, Delete account. Below 1025 the same five as chips.
- Card buttons are outline pills: Edit; Add a traveler; Change password; Delete account (red label); Sign out.
- Round 6 as built (components/account/Profile.tsx and Details.tsx): meta title "Your account". Side column: greeting "Hi, <first name>", the email, "Member since <Month YYYY>", then "<n> trips booked" (Trips) and "<n> saved" (Trips, Saved). Section list, title then one line: Profile (Name, contact details and address); Travel details (Passport, airport security, seat and loyalty); Travelers (People you book for); Communications (The emails you get from us); Payment methods (How paying works here); Security and settings (Password, sign out, delete account); Help and feedback (Help Center and ways to reach us). Below 1025 the list opens each section, with "Your account" as Back.
- Section lines: Profile "Your details, kept with your account." Travel details "Documents, airport numbers and how you like to fly." Travelers "Save the people you travel with, so their details fill in for you when you book." Communications "Choose which emails you get from us." Payment methods "How you pay for a booking, and why there are no saved cards." Security and settings "Your sign-in, your password and your account." Help and feedback "Answers to common questions, and how to reach a person."
- Blocks: Basic information ("Only your name is needed. The rest is up to you."), Contact ("We fill these in for you when you book."), Emergency contact ("Someone to call if something happens while you travel."), Home address; Travel documents ("Your passport number is stored encrypted. We only ever show its last few characters."), Airport security ("Stored encrypted, like your passport number."), Flight preferences, Loyalty programs ("Membership numbers for the airlines you fly with."). Empty values read "Not provided"; saved identity numbers read "Ending in 1234".
- Gender options: Woman, Man, Non-binary, Prefer to self-describe (then "Your gender"), Prefer not to say; note "Gender here is for your profile only. Tickets use the gender shown on the passport." Seat: Window, Aisle, No preference.
- Communications: "Confirmations, receipts and changes to your bookings are always sent to <email>. You can’t turn these off, because they hold your tickets and references." Reminders ("Your choice. Changes save straight away."): Trip reminders, "An email up to 3 days before your trip, with your booking reference."; Check-in reminders, "An email the day before your flight, when online check-in is usually open." (Round 7: the scheduled job now sends both, and reads these switches first.)
- Payment methods: "No saved cards" / "You pay by card at checkout, through Stripe, our payment provider. Your card number goes straight to Stripe, so Landfall never sees or stores it, and there are no cards to manage here." / "To see what you paid for a trip, open the booking in Your trips." Links: Your trips, How payments work.
- Not built, on purpose: coupons, credits, reviews and reward tiers (the business has none, and the site never shows made-up ones).

## Your trips (was My bookings)
Meta title: Your trips | Landfall (noindex)
- H1: Your trips
- Tabs: Upcoming, Past, Canceled, each with its count in a small grey pill ("Upcoming 0").
- Next trip card:
  - Photo: the destination's photo, decorative (alt=""), because the card names the trip.
  - Title: London to Lisbon
  - Line: Fri, Nov 20 to Fri, Nov 27, 2 adults
  - Countdown: Leaves in 9 days (stays: "Check-in in 9 days"; the day before: "Leaves tomorrow")
  - Reference: Ref K7MQ2D
  - Status chip, button: Confirmed; View booking
- Other rows: as content/copy.md, Dashboard cards, with the button "View booking".
- Status chips: Confirmed; Tickets issued; Pending; Changed by airline; Canceled; Completed. ("Tickets issued" replaces the spec's "Ticketed", which is airline jargon; "Canceled" is US spelling, as content/copy.md note 8.)
- Empty, Upcoming: heading "No trips yet", body "Your next booking shows here, with its reference and travel documents." (copy pass; was "Book a flight or a stay and it will wait for you here."), button "Start a search". Photo (round 5, a packed suitcase): decorative, alt="".
- Empty, Past: heading "No past trips yet", body "Trips move here once they’re over.", button "Start a search". Photo (round 5, a traveler at an airport window): decorative, alt="".
- Empty, Canceled: heading "No canceled bookings", body "Canceled bookings stay here, with their refund details.", button "Start a search" (same photo as Past).
- Under the panel: "Popular searches from London" (three cards: "London to Lisbon", "Pick dates to see fares", link "Search") and "Saved travelers" ("Save the people you travel with and their details fill in at checkout.", link "Manage").
- Signed out: heading "Sign in to see your trips", body "Upcoming and past bookings, with their references and e-ticket numbers, are kept in your account.", buttons "Sign in", "Create an account" (outline).
- Loading: Loading your trips
- Load failed: "We couldn't load your trips" / "Your bookings are safe. Try again in a moment, or find them in your confirmation emails." / Try again

Round 6 as built (components/account/Bookings.tsx, Saved.tsx, FindBooking.tsx, TripsArt.tsx)
- The page is Trips, open signed in or out. Top tabs (accessible name "Trips"): Booked; Saved (with the saved count in the grey pill). Saved lives at /bookings?tab=saved. Booked keeps the tabs above (accessible name "Booked trips").
- Empty Booked: the drawn suitcase on the shore with a boarding pass and a flight line (decorative), with the words above.
- Find your booking (H2), signed out: "Booked without signing in? Use the 6-character reference from your confirmation email." Fields "Booking reference" and "Email you booked with". Button "Find booking" (while looking: "Looking it up"). Errors: "Enter the 6-character booking reference"; "Enter the email you booked with, like name@example.com". Panels: "We couldn’t find that booking" / "Check the reference and the email against your confirmation email; both need to match. Still stuck? Contact us with your reference."; "Too many tries for now" / "For your security, wait a few minutes before trying again, or contact us and we’ll find it for you."; "We couldn’t look it up just now" / "Your booking is safe. Try again in a moment."; "This booking is in a Landfall account" / "Sign in with the account you booked with to see it." (signed in to another account: "It belongs to a different account. Sign out, then sign in with the account you booked with to see it.") with "Sign in".
- Saved: filter chips All, Flights, Stays, Places (a kind shows once something of it is saved; heading "Everything saved", or "Saved flights" and so on). Empty: "No saves yet" / "Tap the heart on a flight, a stay or a city and it waits here, with the price it had when you saved it." / "Start exploring". Loading "Loading your saves"; failed "We couldn’t load your saves" / "They’re safe in your account. Try again in a moment." / "Try again".
- Saved cards: "Price when saved"; past dates "These dates have passed" with "Pick new dates" (flights) or "Choose new dates" (stays); otherwise "Search again" or "See the stay"; places "Search flights to Lisbon" (Flights) and "Search stays in Lisbon" (Stays).
- Signed out, Saved: "Saved on this device only" / "Sign in and they join your account, so you’ll see them on your phone and laptop." (nothing saved yet: "Keep your saves on every device" / "Sign in first and everything you save stays with your account.") with "Sign in" and "Create an account".
- The heart: accessible name "Save Casa Lanterna" (pressed when saved); the pill version reads "Save" or "Saved". Toasts: "Saved to Trips"; "Removed from saved"; signed out, the first save: "Saved on this device. Sign in to keep your saves on every device."; "Your save from this device is now in your account" (several: "3 saves from this device are now in your account"); "This device keeps 60 saves. Sign in to keep more, or remove one first."; "You’ve saved 200 things, the most an account keeps. Remove one to save another."; "You’re signed out. Sign in again to change your saves."; "We couldn’t remove that. Check your connection and try again."

## Booking detail
As content/copy.md, Booking detail, with these changes:
- Sections (H2): Your flights; Travelers; Payment; Travel documents; Manage this booking.
- Payment rows lead with the total: "Paid $1,284.60 with Visa ending 4242 on Nov 3, 2026", "taxes and fees included", then "See price breakdown".
- Travel documents: e-ticket numbers as content/copy.md. Only if Duffel returns a document file for an airline, the row adds a link: "Download e-ticket for Maya Okafor (PDF, 84 KB)". The demo shows numbers only.
- Manage this booking: content/copy.md's "Changes and cancellations" lines, unchanged, under the new heading.
- Not found (copy pass; was the 404's "We couldn't find that page"): H1 "We couldn't find this booking", line "The link may be wrong, or the booking may be on another account. Your trips list every booking you've made while signed in.", button "View your trips".

After a cancel (build/handover.md item)
- Toast: Booking canceled
- Status chip: Canceled
- Banner at the top of the page:
  - Heading: Your booking is canceled
  - Body: Kittiwake Air is refunding $612.00 to your Visa ending 4242. Your bank may take several business days to show it. We've emailed you the details.
  - Stay: Casa Lanterna is refunding $744.00 to your Visa ending 4242. Your bank may take several business days to show it. We've emailed you the details.
  - No refund under the fare rules: This booking is canceled. Under the fare rules, there was no refund.
- New row under Payment: Refund of $612.00 to Visa ending 4242, requested Nov 11, 2026.
- Manage this booking, once canceled: This booking is canceled. If you have a question about it, contact us with your booking reference.

---

# Help Center (round 5, new)
Built by WP4 from design/refine-r5.md section 10. The article text below is generated from lib/help/content.ts, which is the source; edit there and regenerate this list. "(link: /path)" marks an internal link in the text. Lines marked "Client to confirm" are never shown.

## Hub (/help)
- Meta title: Help Center | Landfall. Description: Answers about booking flights and stays, payments, changes, refunds and your trips on Landfall.
- H1: Help Center. Line: Answers about booking, payments, changes and your trips. Search, or pick a topic.
- Search (role search, accessible name "Help Center"): label "Search help" (visually hidden), placeholder "Try refund, e-ticket or currency", button "Search".
- Results: "3 articles for “refund”" (one: "1 article for “refund”"); none: "No articles match “xyz”", "Try another word, or contact us.", then "Popular articles"; link "Clear search".
- Quick cards: "Find your booking", signed in "Your upcoming and past trips, with their references.", signed out "Sign in to see Trips, or use the booking reference in your confirmation email."; "Contact us", "Call, email or send a message with your booking reference."
- Sections (H2, the site's section-head pattern): Browse by topic (copy pass; was "Browse help topics"); Popular articles; How booking works ("From your search to the e-ticket in your inbox", was "From the search to the ticket in your inbox"; "Read the full guide" now sits at the head's right; steps Search, "Pick a route and dates. Every fare shows the total for all travelers."; Choose your fare, "Compare what each fare includes: bags, changes, refunds and seats."; Pay by card, "Your card goes through Stripe. We check the price with the airline just before you pay."; Travel, "Your e-tickets arrive by email and stay in Trips."; link "Read the full guide").
- Safety notice: "We never ask for card details by phone, email or chat", "You pay on the site, through Stripe, and nowhere else. If someone asks for your card details in a call or a message, don’t share them and contact us." (client to confirm)
- Still need help? (H2, id contact): "Have your booking reference ready. It’s in your confirmation email." Rows: Call us (+1 (555) 010-0199, accessible name "Call +1 (555) 010-0199"); Email us (hello@example.com); Send us a message, "Open the form". No support hours until the client gives them.

## Topic and article pages
- Topic page: meta title "<Topic> | Help Center"; breadcrumb (accessible name "Breadcrumb") Help Center, then the topic; H2 "Articles"; aside "Other topics"; "Contact us" panel (accessible name "More help").
- Article page: meta title "<Article title> | Help Center"; breadcrumb Help Center, topic, article; aside "In this topic"; "Related articles".
- Was this article helpful? Buttons Yes and No. Yes: "Thanks for telling us." No: "Sorry this didn’t help. Tell us what you were looking for:", links "Send us a message" (/contact?topic=help&article=<slug>) and "See all contact options" (/help#contact).

## Topics and articles
### Booking flights (/help/flights)
Tile line: Searching, fares, bags and travelers

#### How booking a flight works
- URL: /help/flights/how-to-book-a-flight. Popular article 1 on the hub.
- Summary: From the search to the e-ticket in your inbox, in five steps.
  1. Search. Enter where you're leaving from, where you're going, your dates and who's traveling. Leave the return date empty for a one-way trip.
  2. Compare. Every result shows the total for everyone on the booking, with taxes and fees included. Filter by stops, airlines, bags, departure time, duration and price, and sort by Best, Cheapest or Fastest.
  3. Choose your fare. Each fare lists what it includes: bags, changes, refunds and seats. The airline sets these rules and we show them as the airline sends them.
  4. Add travelers. Enter each traveler's details as they appear on the passport, and an email and phone number for the lead traveler.
  5. Pay by card. Your card goes to Stripe. Just before you pay, we check the price with the airline again.
- Your confirmation and booking reference arrive by email. If you're signed in, the booking is also saved in Trips (link: /bookings).

#### What's included in my fare?
- URL: /help/flights/whats-in-my-fare
- Summary: Each fare lists its bags, change and refund rules and seats before you choose it.
- On the flight's page, every fare shows what comes with it. A tick means it's included in the price. A plus means you can have it for a fee. Anything not included is listed too, for example "Not refundable".
- Under the fares, the fare conditions set out the change, refund, baggage and seat rules for the fare you've picked. The airline sets these rules, and we show them exactly as the airline sends them.
- Each fare shows its own total for everyone on the booking, and the price per traveler, so you can compare before you continue.

#### How much luggage can I take?
- URL: /help/flights/bags
- Summary: It depends on the fare. Each fare lists its cabin and checked bags.
- Bag allowances are set by the airline and depend on the fare. Before you choose, each fare lists the personal item, cabin bag and checked bags it includes, with their weights when the airline gives them.
- To see only flights with bags included, use the Bags filter on the results page.
- Landfall doesn't sell extra bags yet. You may be able to add one with the airline after you book, using your booking reference.
- Client to confirm (never on screen): Bag purchases with the airline after booking ("You may be able to add one with the airline after you book").

#### Booking for children and infants
- URL: /help/flights/children-and-infants
- Summary: How ages work, and why each infant needs an adult.
  - Adults are 12 or older on the day of the first flight.
  - Children are 2 to 11 on the day of the first flight.
  - Infants are under 2 on the day of the last flight, and travel on an adult's lap.
- You can book up to 9 travelers at once, and one infant per adult.
- Enter each traveler's date of birth exactly as it appears on their passport. The form tells you if an age doesn't match the type you chose.

#### Entering names and passport details
- URL: /help/flights/traveler-details
- Summary: Names must match the passport, and the airline may ask for passport details.
  - Enter given names and family name exactly as they appear on the passport, in Latin letters. Spaces, hyphens and apostrophes are fine.
  - Choose the gender shown on the passport. Airlines accept female or male.
  - When the airline asks for passport details, enter the passport number, the country that issued it and its expiry date. The passport must still be valid after your trip.
  - The lead traveler gives an email and a phone number with its country code. We send the confirmation and any changes to this booking there.
- If you're signed in, you can save travelers to fill these details in next time. Manage them in your profile (link: /account).
- Notice: A name that doesn't match the passport can stop someone from boarding. Check every name before you pay.

#### Seats and checking in
- URL: /help/flights/seats-and-check-in
- Summary: Seats are chosen with the airline after you book, and you check in with the airline.
- Landfall doesn't sell seat selection yet. Each fare says whether you can choose a seat with the airline before check-in, or whether the airline assigns one at check-in.
- Check in online with the airline before you go, using your booking reference. Bring the passport or ID you entered for each traveler.
- Your booking reference is in your confirmation email and in Trips (link: /bookings).

### Payments and prices (/help/payments)
Tile line: What's in the price, when you're charged, currencies

#### Does the price include taxes and fees?
- URL: /help/payments/whats-in-the-price. Popular article 2 on the hub.
- Summary: Yes. The total you see is for everyone on the booking, with taxes and fees.
- Yes. Every flight price is the total for all travelers, and every stay price is the total for the whole stay, with taxes and fees included. The price per traveler or per night sits under the total.
- Some cities charge a local tourist tax, paid at the property. The property's page and the checkout say so before you pay.
- Savings lines compare a price with the usual fare for the same route, or the usual rate for the same room.

#### When is my card charged?
- URL: /help/payments/when-am-i-charged. Popular article 3 on the hub.
- Summary: Your bank holds the amount when you pay, and we take it once the airline or property confirms.
- When you select Pay, your bank approves the amount and holds it. It may show as pending in your banking app.
- We take the payment only once the airline or property confirms your booking. Then your confirmation email arrives.
- If they can't confirm, the hold is released and you're not charged. Your bank decides how long a released hold takes to disappear from your app.
- Card payments go through Stripe. We never see or store your full card number.
- Client to confirm (never on screen): The released hold: "If they can't confirm, the hold is released and you're not charged."

#### Which cards can I pay with?
- URL: /help/payments/cards-we-take
- Summary: Major credit and debit cards, through Stripe.
- You can pay with major credit and debit cards, including Visa and Mastercard. Payments go through Stripe.
- Your bank may ask you to confirm the payment, for example in its app or with a code. This security check opens in Stripe's window during checkout.
- Client to confirm (never on screen): The card brands accepted ("including Visa and Mastercard").

#### Seeing prices in another currency
- URL: /help/payments/other-currencies. Popular article 4 on the hub.
- Summary: You can see prices in 145 currencies. You always pay in US dollars.
- Choose your country or currency with the flag button at the top of the page (in the menu on a phone, and at the bottom of every page). Prices are converted at the day's exchange rate, so they're approximate, and marked with ≈ or "about".
- The rates come from the European Central Bank for the currencies it publishes, and from Currency API, a free open data source, for the others. A currency without a reliable rate is not offered, and if the rates can't be read, prices are shown in US dollars.
- You always pay in US dollars. Checkout shows the exact amount in US dollars before you pay. Your bank converts it and may add a fee.
- Amounts you've already paid, in Trips and in emails, are always shown in US dollars.

#### Why did the price change before I paid?
- URL: /help/payments/price-changed
- Summary: Airlines can change fares at any time. We check just before you pay and show any change.
- Airlines can change a fare at any time. Just before payment we check it again. If it changed, you see the new total and choose whether to continue or go back to the results.
- Airline prices are only valid for a short time after a search. The booking summary shows the time a price is valid until. If it expires, refresh the price to get the current one.

#### My payment didn't go through
- URL: /help/payments/payment-didnt-go-through
- Summary: Nothing has been charged. Check the card details, or try another card.
- When a payment doesn't go through, nothing has been charged. The message on the page says why:
  - Your card was declined: check the card details or try another card.
  - Your bank declined it for insufficient funds: try another card.
  - The card has expired: use a card with a later expiry date.
  - Your bank couldn't confirm the payment: the security check didn't finish. Try again, or use another card.
- Notice: If you saw an error after paying, check Trips (link: /bookings) or your email before you try again, so you don't book twice.

### Changes, cancellations and refunds (/help/changes)
Tile line: Changing a booking, refunds and airline changes

#### How do I change or cancel a booking?
- URL: /help/changes/change-or-cancel. Popular article 5 on the hub.
- Summary: Contact us with your booking reference. What's possible depends on the fare or rate rules.
- To change or cancel a booking, contact us with your booking reference. In Trips (link: /bookings), "Contact us to cancel" opens a message with the reference filled in.
- What's possible depends on the rules of your booking. For flights, the airline's fare rules decide whether a change or refund is allowed and what it costs. For stays, the rate's cancellation policy decides: free cancellation until a set date, or non-refundable.
- You'll find the rules on your booking in Trips and in your confirmation email.
- Client to confirm (never on screen): Any Landfall fee for changes or cancellations (none is charged or mentioned today).

#### When will I get my refund?
- URL: /help/changes/refunds. Popular article 6 on the hub.
- Summary: Refunds go back to the card you paid with. Your bank takes a few days to show them.
- A refund goes back to the card you paid with. How much you get back depends on the fare's refund rules or the stay's cancellation policy.
- When a booking is canceled, we email you the details, and your booking in Trips shows the card the refund goes to, with the amount once it is known.
- Banks usually show a refund within 5 to 10 business days.
- Client to confirm (never on screen): Refunds "usually within 5 to 10 business days".

#### The airline changed my flight
- URL: /help/changes/airline-changed-my-flight
- Summary: We email you and show the new times in Trips. Contact us if they don't work for you.
- Airlines sometimes change flight times after you book. When that happens, we email you, and your booking in Trips (link: /bookings) shows a notice at the top with the new times below it.
- If the new times don't work for you, contact us with your booking reference and we'll tell you what the airline allows.

### Stays (/help/stays)
Tile line: Booking a stay, cancellation and check-in

#### Can I book stays on Landfall? (while stays are coming soon)
- URL: /help/stays/booking-stays
- Summary: Not yet. Stays are coming soon; flights are open now.
- Not yet. Stays are coming soon to Landfall. Until they open, stay pages show "Stays are coming soon".
- Flights are open now, and the price you see is what you pay. Search flights (link: /).
- Client to confirm (never on screen): When stays open, switch STAYS_LIVE on.

#### Can I book stays on Landfall? (when stays can be booked)
- URL: /help/stays/booking-stays
- Summary: Yes. Search by city, dates, guests and rooms.
- Yes. Search stays by city, dates, guests and rooms. Results show the total for your whole stay, and each property lists its rooms and rates.
  1. Pick a city and dates.
  2. Compare stays by their total price.
  3. Choose a room and rate: breakfast, free cancellation or pay now.
  4. Add the lead guest's details and pay by card through Stripe.
  5. Your confirmation arrives by email.
- Client to confirm (never on screen): When stays open, switch STAYS_LIVE on.

#### What does a stay's price include?
- URL: /help/stays/stay-prices
- Summary: The total covers every night, room and guest, with taxes and fees.
- A stay's total covers every night, for your rooms and guests, with taxes and fees included. The price per night sits under it.
- Some cities charge a tourist tax. When they do, it's paid at the property, and the property's page says so before you book.

#### What does free cancellation mean?
- URL: /help/stays/free-cancellation. Popular article 7 on the hub.
- Summary: You can cancel without a charge until the date shown on the rate.
- A rate with free cancellation can be canceled without a charge until 23:59 local time on the date shown. Contact us before then with your booking reference and you get the full amount back.
- After that date, the property's cancellation terms apply and the booking can no longer be refunded.
- A non-refundable rate can't be refunded from the moment you book. It's usually the lower price.

#### Check-in, check-out and house rules
- URL: /help/stays/check-in-and-house-rules
- Summary: Times and rules are on each property's page under House rules.
- Check-in and check-out times are on each property's page under House rules, with its rules for children, extra beds, pets and accessibility.
- Bring photo ID. The property may ask to see it, and some ask for a deposit at check-in.
- For early check-in or anything else about your stay, contact us with your booking reference and we'll ask the property.

### Your trips and account (/help/trips)
Tile line: Booking references, e-tickets and your account

#### Finding your booking and its reference
- URL: /help/trips/booking-reference. Popular article 8 on the hub.
- Summary: Your six-character booking reference is in your confirmation email and in Trips.
- Every booking has a reference of six letters and numbers, for example K7MQ2D. It's at the top of your confirmation email.
- If you booked while signed in, Trips (link: /bookings) lists your upcoming, past and canceled bookings with their references, travel documents and payment details.
- If you booked as a guest, keep the confirmation email. Contact us with the reference and the email you booked with for anything about the booking.

#### When will I get my e-tickets?
- URL: /help/trips/e-tickets
- Summary: Usually within a few minutes of paying, by email.
- Usually within a few minutes of paying. The airline issues an e-ticket number for each traveler and we email them to the lead traveler.
- If you're signed in, the numbers are also saved with the booking in Trips (link: /bookings). The airline may ask for them at check-in.
- Can't find the email? Check your spam folder, then contact us with your booking reference.

#### Do I need an account to book?
- URL: /help/trips/do-i-need-an-account
- Summary: No. An account keeps your bookings and travelers in one place.
- No. You can book as a guest. Your confirmation and booking reference come by email.
- With an account, Trips keeps your upcoming and past bookings, their references and e-tickets, and you can save travelers so their details fill in next time. Create an account (link: /register).

#### Password, saved travelers and deleting your account
- URL: /help/trips/manage-your-account
- Summary: Everything about your account is in your profile.
  - Forgot your password? Use "Forgot your password?" on the sign in page (link: /login) and we'll email you a link.
  - Change your password, name, email or phone in your profile (link: /account).
  - Saved travelers: add, edit or remove them in your profile.
  - Email preferences: confirmations, receipts and changes to your bookings are always sent. You choose the rest.
  - Delete your account in your profile. You'll need your current password.
- Deleting your account doesn't cancel bookings you've made.
- Client to confirm (never on screen): What booking data is kept after an account is deleted, and for how long.

### Privacy and security (/help/safety)
Tile line: Card safety and what this browser keeps

#### How is my card kept safe?
- URL: /help/safety/card-safety
- Summary: Card details go straight from your browser to Stripe. We never see your full card number.
- When you pay, your card details go straight from your browser to Stripe, our payment provider. We never see or store your full card number.
- We never ask for card details by phone, email or chat. If someone does, don't share them and contact us.
- Client to confirm (never on screen): "We never ask for card details by phone, email or chat."

#### What Landfall keeps in your browser
- URL: /help/safety/this-browser
- Summary: Your recent searches, your currency and, when you sign in, your session.
  - Recent searches and the trips you looked at are kept in this browser only, so the homepage can show them under Recommended for you. They're never sent to us. Clear them with Clear recent searches on the homepage.
  - Your chosen currency and the country you picked it for are kept in two cookies for a year, so prices stay in that currency.
  - When you sign in, a cookie keeps you signed in.
  - A cookie holds a random number for a year, so your searches aren't mixed up with other people's on the same network. It doesn't say who you are.
  - While you book, the traveler details you type are kept in that browser tab, so a reload doesn't lose them. They're gone when you close the tab.
  - The email preferences you set in your profile are kept in this browser.
- For how we use your details, read the privacy policy (link: /privacy).
- Client to confirm (never on screen): The cookie and browser-storage list against the final cookie policy.

---

# Pages

## About
As content/copy.md, About, with these changes:
- Meta description: Landfall is a place to search, book and keep flights and stays, with every price shown as a full total and card payments by Stripe.
- H1: About Landfall
- Line and flights-only line: as content/copy.md.
- Banner photo (round 5, 21:9), alt: An airliner's wing over green mountain ridges, white clouds in a blue sky above
- Round 5: the four H2s are reading-page heads (t-section). "Talk to us" ends with a new sentence: "Answers to the most common questions are in the Help Center." (link: /help)
- No full-width photo between sections: Landfall's spec has one photo on About. content/copy.md's two other About photos and their alts are not used, which also closes build/handover.md's About photo item.
- Body H2s and text ("What you can book", "How booking works", "Your trips, in one place" (copy pass; was "Your bookings, in one place"), "Talk to us"): as content/copy.md, with one change to the trips section: "With an account, Trips keeps your upcoming and past bookings, their references and the travel documents the airline issues, on your phone or your computer."
- Copy pass: the line under the H1 reads "Search, book and keep your flights and stays in one place." "What you can book" opens, while stays can't be booked (staysOpen() false), with "Flights today, and stays (hotels, apartments and more) once they open on Landfall." and, once they can, "Flights and stays: hotels, apartments and more."

## Contact
As content/copy.md, Contact, with these changes:
- Meta description: Call or email Landfall about a booking, a payment or anything else on the site. Have your booking reference ready.
- Line under the H1 (copy pass): Call or email us about a booking, a payment or anything else. For a trip, have your booking reference ready: it's in your confirmation email.
- Photo (round 5, a hotel lobby): decorative, alt="".
- Round 5, above the form, one link row to the Help Center: "Find answers in the Help Center", under it "Bookings, payments, changes and refunds, in short articles".
- Form heading (H2): Send us a message. Fields: Name; Email; Booking reference (optional), hint "Six letters and numbers, for example K7MQ2D"; Message. Button: Send message (while sending: "Sending").
- From a help article (/contact?topic=help&article=bags): the line "About: the help article “How much luggage can I take?”" above the fields, and the message starts "About the help article: How much luggage can I take?". Sending only that line gives the error "Write a message."
- No support hours. The spec asks for a support hours placeholder; a visible placeholder would break the anti-slop rule and the client hasn't given hours (content/copy.md, question 3). Leave a CLIENT COPY REQUIRED comment.

## Terms and Privacy
Round 5: the Terms page's "Price display" paragraph uses the footer's new price note (no "over the last 30 days"). Privacy's "Cookies and this browser" ends with a new line: "Everything else this browser keeps, and for how long, is listed in the Help Center: What Landfall keeps in your browser." (link: /help/safety/this-browser)

Round 5, item 14: the Terms page's currency line reads "Prices in other currencies are approximate. They are converted at the European Central Bank’s daily reference rate for the currencies it publishes, and at the daily rate from Currency API, a free open data source, for the others. You always pay in US dollars."

As content/copy.md, Terms and Privacy. No "Last updated" line and no contents list until the real text arrives: there is nothing to date or list yet. Once the client's text is in, the contents list is titled "Contents" (a disclosure at 390).

## 404 and error
404: as content/copy.md, with these changes:
- The spec's working "This page has sailed" is not used: it reads as "too late", which is the wrong message for a broken link. H1 stays "We couldn't find that page".
- Line (copy pass; the link below already offers the home page): The link may be broken, or the page may have moved. Start a new search below.
- The search card sits under it; the only link is "Go to the home page".
- Photo (round 5, a wing through a cabin window over a turquoise coast): decorative, alt="".
- The search card is the home card (round 5: centred Flights and Stays tabs, the field bar with a "Search" button; its accessible name stays "Search flights" or "Search stays").
Error (500): "Something went wrong on our side" / "Try again in a moment. If you were paying, check Trips or your email first, so you don't book twice." (copy pass: no "Please") / button "Try again", link "Go to your trips".

## Cookie notice
As content/copy.md, Cookie notice. Not shown in the demo. Round 5 correction: the build does set one first-party cookie (lf_vid, a visitor id kept for a year) and the sign-in session cookies; the Help Center article "What Landfall keeps in your browser" lists them. Whether a notice is needed is a question for the client.

---

# Email
As content/copy.md, Email, with these changes.

Footers (build/handover.md item: password emails asked for a booking reference)
- Booking emails: Questions? Call +1 (555) 010-0199 or email hello@example.com. Include your booking reference.
- Account emails (reset password, password changed): Questions? Call +1 (555) 010-0199 or email hello@example.com.
- Both: the demo notice (Landfall version), then "You're getting this email because of a booking or account on Landfall."

## Flight booking confirmed
- Subject: You're going to Lisbon on Fri, Nov 20
- Preview text: as content/copy.md.
- H1: You're going to Lisbon, Maya
- Reference box, itinerary, travelers, fare: as content/copy.md.
- Paid: Total paid $1,284.60, taxes and fees included, with Visa ending 4242
- Before you fly, button: as content/copy.md.

## Stay booked
- Subject: You're staying at Casa Lanterna, Lisbon, from Fri, Nov 20
- H1: You're staying at Casa Lanterna, Maya
- Paid: Total paid $744.00, taxes and fees included, with Visa ending 4242
- The rest: as content/copy.md.

## E-tickets issued (new; the spec's "ticket issued" event)
- Subject: Your e-tickets for Lisbon are ready: K7MQ2D
- Preview text: Kittiwake Air has issued an e-ticket number for each traveler.
- H1: Your e-tickets are ready
- Body: Kittiwake Air has issued your e-tickets for London to Lisbon on Friday, November 20, 2026. Keep these numbers with your booking reference K7MQ2D. The airline may ask for them at check-in.
- Rows: Maya Okafor, e-ticket 910 2604 118352; Daniel Okafor, e-ticket 910 2604 118353
- Button: View your booking

## Booking not completed (new; the spec's "payment failed" event)
Sent only when a card was authorized but the airline or property couldn't confirm. A plain decline needs no email: the visitor sees it on the page.
- Subject: Your booking to Lisbon wasn't completed
- Preview text: Your card has not been charged.
- H1: Your booking wasn't completed
- Body: We couldn't complete your booking for London to Lisbon on Friday, November 20, 2026, because the airline couldn't confirm the seats. Your card has not been charged. Fares can sell out between search and payment, so search again to see what's available now.
- Stay body: We couldn't complete your booking at Casa Lanterna from Friday, November 20, 2026, because the property couldn't confirm the room. Your card has not been charged. Rooms can sell out between search and payment, so search again to see what's available now.
- Button: Search again
- (Like content/copy.md's failure copy, this assumes the card is charged only after the booking is confirmed: content/copy.md, question 9.)

## Trip reminder (round 7)
Sent once, up to 3 days before a flight or stay starts (not in the first day after booking). Footer reason: "You’re getting this reminder because of a booking on Landfall. With an account, you can turn reminders off under Account, Communications."
- Flight subject and H1: Your trip to Lisbon is in 3 days ("tomorrow" the day before)
- Preview text: Booking reference K7MQ2D. Your flights and what to do before you go.
- Rows: Outbound, Return, Travelers, Airline reference
- Paragraph: Check in online with Kittiwake Air when check-in opens, usually 24 to 48 hours before departure, using airline reference QX7P2L. Bring the passport or ID you entered for each traveler.
- Stay subject and H1: Your stay at Casa Lanterna starts in 3 days. Rows: Check in, Check out, Address, Property confirmation. Paragraph: Bring the ID of the guest the booking is under. The property may ask for a card for incidentals when you arrive.
- Button: View your booking. Test bookings start with the test-booking line.

## Check-in reminder (round 7)
Flights only, sent once the day before departure (or on the day), in place of the trip reminder.
- Subject: Check in for your flight to Lisbon
- Preview text: Your flight leaves Friday, November 20. Online check-in is usually open by now.
- H1: Time to check in for Lisbon
- Body: Online check-in for your flight on Friday, November 20, 2026 is usually open by now. Check in with Kittiwake Air using airline reference QX7P2L, then keep your boarding pass on your phone or print it.
- Rows: Outbound, Travelers. Button: View your booking

## Booking canceled, Flight times changed, Reset your password, Password changed
As content/copy.md, with the Landfall name and the account footer on the two password emails.

---

# Flights-only variants (if the Duffel Stays account is not approved)
- Hero: H1 unchanged ("Fly somewhere you’ll love"); subline "The price you see is what you pay. Nothing is added at checkout."; no tabs.
- Header and menu: no Stays link.
- Popular destinations: unchanged.
- What happens when you book, row 1: the flights-only text above.
- Confirmation: buttons "View booking" and "Print".
- Footer: "Book" column Flights, Destinations; the flights-only demo notice.
- Home meta description: Search flights, compare every option by the total you’ll pay, and check out by card through Stripe.
- Everything else: as content/copy.md, Flights-only variants.

---

# Mock data
As content/copy.md, Mock data set, with these additions:
- Per-traveler figures for the price block: $1,098.60 total is $549.30 per traveler; $1,284.60 is $642.30; $1,303.00 is $651.50.
- Hotel totals for pins and cards: as the content/copy.md hotel table ("Total" column).
- Offer validity example: "Price valid until 10:42"; after a refresh, "11:12".
- Countdown on My bookings: from Wed, Nov 11, 2026, the Lisbon trip "Leaves in 9 days".
- Refund row after the demo cancel: "Refund of $612.00 to Visa ending 4242, requested Nov 11, 2026".
- Hero caption fares: Lisbon $412, Cape Town $1,138, New York $684, from the destination fares.
- Photo files and alts: Home, Hero photo alts and Popular destinations above.

---

# Notes for the Developer
1. **Global swaps.** Sign in for Log in, My bookings for Bookings, Landfall for Overwing, both months in date ranges, total-first price blocks. Plumbing assumption 14 applies: update lib/text.ts, lib/emails.ts and lib/mock/ where they hold these strings.
2. **Passenger ages.** The search panel follows content/copy.md and the shared passenger-form errors: adults 12 and over, children 2 to 11, infants under 2. The prototype's "18 and over" and "2 to 17" change to match. If Duffel's live passenger rules turn out to differ, change the panel help, the form errors and the mock validation together.
3. **Prototype lines that change.** Calendar hint "or Done for one way" becomes "or press Done for a one-way trip"; "Rooms and guests" and "1 room, 2 adults" become "Guests and rooms" and "2 adults, 1 room"; the compact bar's "Anywhere to anywhere", "Hotels anywhere" and "Any dates" become "Where to?", "Which city?" and "Add dates"; the destinations H2 and note change; the status line adds the dates in the "Nov 20 to Nov 27" form.
4. **Contact details move** from checkout to the lead traveler and lead guest cards (the spec puts email and phone on the passenger form). Checkout shows a recap with "Edit".
5. **Fare change figures.** The banner uses the shared backend's figures ($18.40, $1,303.00), not the spec's working $24.10 and $1,146.80.
6. **E-tickets are numbers.** The spec's "download rows with file size" appear only if Duffel returns files (content/copy.md, note 6).
7. **Seats in fare conditions.** The Seats row says seats are chosen with the airline after booking, because seat selection isn't in Phase 1. If the build ever offers it, change the row.
8. **Map pins show the stay total**, by the price rule.
9. **Trust row.** One honest line and three CLIENT COPY REQUIRED comments; no invented entity, address or registration number.
10. **Limits.** "Up to 8 rooms and 16 guests" are the prototype's limits; check them against Duffel Stays before launch.
11. **Spec working copy not used:** "Cities worth the crossing" (says less than the new heading), "This page has sailed" (wrong message), "No money was taken", "Price held", "Ticketed", "Cancelled", "Search nearby dates" kept but defined as one day either side.

---

# Questions for the client
content/copy.md lists the 15 open questions (name and brand, hotels approval, contacts, legal, market, fees, story, cancellations, payment order, accounts, emails, destinations, cookies, suppliers, social). They all still apply; they are not repeated here. Landfall adds these:
16. **Cards.** Which card brands do you accept through Stripe? The footer and checkout show Visa and Mastercard marks as placeholders until you tell us.
17. **Sales lines.** When the supplier sends them, do you want "was" prices struck through and lines like "Only 2 left at this price" shown? They are accurate when shown, but they can read as sales pressure (spec, decision 5).
18. **Hero cities.** Which three cities should open the home page? Lisbon, Cape Town and New York are placeholders, each shown where it meets the water, with a fare from your main departure city (question 5).
19. **Help Center facts (round 5).** The articles describe the build as it behaves today. Please confirm or correct: the card brands you accept; how long a released card hold takes; refunds "usually within 5 to 10 business days"; "we never ask for card details by phone, email or chat"; whether Landfall charges its own fee for changes or cancellations; what booking data is kept after an account is deleted; whether bags can be bought with the airline after booking; the list of what the site keeps in the browser; and your support hours (left out until you give them).
20. **Deals figures (round 5).** The "usual" fares and rates behind every savings line and the home promo are fixed demo figures until your deals content arrives. Which comparison will the real figures use?

---

# What I left out, and why
- **Everything content/copy.md leaves out** stays out: company story, founding year, team, location, support hours, address, WhatsApp, legal text, reviews, ratings, awards, licences, guarantees, price promises, seat choice, packages, deals, loyalty, chat, a welcome email, refund timings.
- **Company details in the trust row:** the client hasn't sent a legal name, address or registration number, so the row says they will appear, and shows nothing invented.
- **Support hours on Contact:** the spec asks for a placeholder; the client gave no hours and a visible placeholder is an anti-slop tell.
- **A "Last updated" date and contents list on the legal pages:** there is no text yet to date or list.
- **A supporting line on the pre-footer band:** every fact it could carry is already on the home page above it.
- **Property review scores, scarcity and "was" prices in the demo:** the mock data has none, and they are never invented. The copy patterns are ready if Duffel sends them.
- **Region pills on Popular destinations and quick chips on flight results:** not in Landfall's spec.

Copy complete.
