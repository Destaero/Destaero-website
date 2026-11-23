# Landfall round 5: photo audit and replacement shortlist

Art Director's photo editor, 2026-11-21. Research only: nothing was downloaded into the site and no code was edited.

**Brief (Varun, 2026-11-21):** "Ensure the complete website has really good, real images." He wants it to look like Expedia, Booking.com and Priceline, and to rate at least 9.3. The new blocks he asked for also need photos: promo banners such as "bundle and save" or "30% off", a "Why Landfall" block, a help center and property types.

**Method**
- Every route was opened at 1440x900 and 390x844 on http://localhost:3003 with Playwright (desktop Chromium, DPR 1, scrollbar hidden, page scrolled top to bottom first). Signed-out and signed-in (demo account) pages were both covered, 54 page loads in all.
- Full-page shots, with crops and contact sheets, are in `landfall/references/r5/photos/`. `inventory.json` there lists every `<img>`: source, served width, rendered size, section.
- I read the components that render `Photo`: Hero, Destinations, Explore, Deals, Rail, Recommended, HowTo (built but not mounted), Auth, Pages, Bookings, flights parts, Confirmation, Results, hotels Detail, Results, Unavailable and Guests, plus Footer. I also read `lib/data/destinations.ts`, `lib/mock/home.ts` and `lib/mock/hotel-photos.ts`.
- Unsplash candidates came from Unsplash search pages, filtered to free licence and landscape. Original pixel sizes come from the Unsplash image CDN's metadata. **Every shortlisted photo's own page was opened on 2026-11-21.** Each said "Free to use under the Unsplash License" and showed no Unsplash+ mark. Every id was also checked against Overwing's credits (`travel-booking/site/public/images/credits.md`) and Landfall's credits.

**What I could not check**
- Stay detail, rooms, guests and stay checkout: Duffel Stays answers 503/403 on this server. I scored the 34 hotel stand-in photos from their files, not in place.
- Trips with real bookings (the demo account is empty), the confirmation photo strip (`/confirmation/K7MQ2D` rendered no photo) and the flights no-results panel photo.
- Retina sharpness: I ran DPR 1 only, so the retina notes below are computed from srcset widths.
- A real phone: the 390 runs were desktop Chromium.
- The New York card in "Recommended for you" (flights mode, 1440) was blank in the capture. The `<img>` is in the DOM, so this is probably lazy-load timing in the capture. Recheck it.

---

## 1. Key findings

1. **Too dark, too moody for Expedia's look.** Of the five large Trending cards, two are night shots (New York, Tokyo) and one is dusk (Rome). The stays deal banner is Tokyo at night. The flights deal banner, Trips empty state and Contact are dusk silhouettes. Expedia, Booking.com and Priceline lead with bright daytime photos: blue sky, turquoise water, white sand, sunlit rooms. The site's grade (`--fx-grade: saturate(.94) contrast(1.04) brightness(.98)`) dulls them further. For a bright set, use `none` or a very light lift.
2. **The same 34 photos fill about 130 image slots on the home page.** Counting the hidden tab panes, the Tokyo night bridge appears 12 times. It sits in Trending, a deal banner, both rails, Routes, Popular and the 48px tiles. Rome Tiber appears 11 times, Paris and Singapore 9 each, Lisbon, New York, Barcelona and Amsterdam 8 each. In flights mode at 1440, Rome and Tokyo each show 3 to 4 times on one screen-scroll. Expedia never repeats a photo on its home page.
3. **Stay cards show the city, not the stay.**
   - Since the round-3 critic ruling, catalogue hotels lead with their city's water photo (`homeHotel()` in `lib/mock/home.ts`). So "Mar Blava Resort" is a public beach, "Hotel Ahuehuete" is a Xochimilco party boat, "Palazzo Lucerna" is a bridge and "Hotel Kasumi Otemachi" is a black night skyline.
   - The "Stays people are booking" tiles have the same fault: three Singapore hotels share the Marina Bay photo.
   - On Booking.com and Expedia, a stay card always shows the property. This is the biggest photo fault for a "Stays" brand.
4. **Property types use weak or off-subject photos.**
   - Boutique hotels: a fountain with potted flowers.
   - Apartments: a dark green marble kitchen island.
   - Resorts: a public city beach in Barcelona.
   - Hotels: a shadowed ornate facade.
   - There is no villa photo, a type Expedia shows.
5. **The hero slideshow has one dull slide and one weak one.**
   - Cape Town's original carries a crushed teal Instagram grade. Under the hero scrim it reads grey-blue, and it is the slide most people see at the 1440 capture.
   - New York's harbour shot is two-thirds water with a thin skyline strip.
   - Lisbon is fine.
6. **Several slots have no image where the references have one:**
   - Support / help center (Support goes to Contact; there is no help page yet).
   - The "Why Landfall" or benefit block: How booking works is a row of icons only.
   - Promo banners ("bundle and save", "30% off"): only the per-city deal banners exist.
   - A Villas property type.
   - Checkout (no trip thumbnail) and About (one banner for a long page).

   The three promo photos already cut (`promo/*`) are mounted nowhere except the Trips empty state. `HowTo.tsx` is no longer on the home page.
7. **Resolution: nothing is upscaled at DPR 1, with one exception.** The "Stays are coming soon" photo renders 934x525 at 1440 but declares `sizes="(min-width: 1025px) 680px"`, so the browser picks the 800 file (about 1.17x upscale). On retina, the hero (2400 max at 1440 plus the 1.125 scroll zoom) and the About banner (1600 max at 1248) will be soft. New picks below are all 3000px or wider, so cut derivatives up to 2400 (hero 3200).
8. **The house rule "the city where it meets the water" is now hurting.** It forced night river shots for Tokyo, a boat for Mexico City and a stormy bay for Miami. Relax it as listed in section 4.

---

## 2. Slot inventory, most important first

Scores run from 1 (replace now) to 5 (premium). They weigh sharpness at the rendered size, light, composition, whether a premium travel brand would use the photo, and fit to the subject. Sizes are rendered CSS px at 1440 / 390. "Served" is the WebP width the browser chose at DPR 1.

| # | Page and component | Photo | Renders at (1440 / 390), served | Score | Notes |
|---|---|---|---|---|---|
| 1 | Home hero slideshow (`Hero.tsx`), slide Cape Town | hero/cape-town-waterfront | 1440x900 / 390x504, 2400 | **2** | Crushed teal matte grade in the original, flat sky. Reads grey under the scrim. The most-seen slide in captures. Replace. |
| 2 | Home hero, slide New York | hero/new-york-harbour | 1440x900 / 390x504, 2400 | **3** | Sharp, but two-thirds empty water with a thin skyline. No hero moment. |
| 3 | Home hero, slide Lisbon (also LCP, footer and login) | hero/lisbon-alfama-river | 1440x900 / 390x504, 2400 | 4 | Bright red roofs, real light. Keep, or swap for a tram shot (section 3a). |
| 4 | Home, Trending destinations, Tokyo (`Destinations.tsx`) | destinations/tokyo-bridge-night | 405x280 / 358x220, 480 | **2** | Black frame, generic lit bridge. Nothing says Tokyo. Also used 12 times on home. |
| 5 | Trending, New York (big card) | destinations/new-york-brooklyn-night | 616x340 / 358x220, 800 | **2** | Night, two blurred heads in the foreground, soft. Also the flight-details summary photo. |
| 6 | Trending, Rome | destinations/rome-tiber-bridge | 405x280 / 358x220, 480 | 3 | Nice dusk long exposure, but a third dark frame in one row. |
| 7 | Trending, Lisbon (big card) | destinations/lisbon-tagus-golden | 616x340 / 358x220, 800 | 4 | Warm, sharp, on-subject. Keep. |
| 8 | Trending, Cape Town | destinations/cape-town-camps-bay | 405x280 / 358x220, 480 | 4 | Strong, though pink sunset. Keep. |
| 9 | Stays deal rail and Recommended (stays), card lead (`Rail.tsx` via `homeHotel()`) | city photos (barcelona-sea, mexico-city-xochimilco, rome-tiber-bridge, tokyo-bridge-night, marrakech-riad-pool, paris-pont-neuf, amsterdam-canal) | 293x220 / 306x230, 480 | **2** | Off-subject: a hotel card showing a beach, a boat or a bridge. Needs property photos (section 3c). |
| 10 | Home, deal banner, stays small (Tokyo) (`Deals.tsx`) | destinations/tokyo-bridge-night | 408x360 / 358x239, 800 | **2** | Almost black under the banner scrim. |
| 11 | Deal banner, flights small (Cape Town) | Cape Town city photo | 408x360 / 358x239, 800 | **2** | Washed out to a blue haze by the gradient. The subject is gone. |
| 12 | Deal banner, flights big (Lisbon) | home/lisbon-cais-sodre | 816x360 / 358x239, 1200 | 3 | Dusk, silhouettes, desaturated. Reads sombre for a deal. |
| 13 | Deal banner, stays big (Lisbon) | hotels/cl-rooftops | 816x360 / 358x239, 1200 | 3 | Overcast rooftops. Fine, not aspirational. |
| 14 | Property types, Boutique hotels (`Explore.tsx` PropertyTypes) | hotels/cl-courtyard | 293x220 / 306x230, 480 | **2** | Fountain and potted flowers look like a garden centre. |
| 15 | Property types, Apartments | hotels/rl-kitchen | 293x220 / 306x230, 480 | **2** | Dark green marble island, no living space. |
| 16 | Property types, Resorts | home/barcelona-sea | in rail, 480 | **2** | A public city beach, not a resort. |
| 17 | Property types, Hotels | hotels/at-facade | 293x220 / 306x230, 480 | 3 | Ornate but shadowed. Fine, not premium. |
| 18 | Property types, Aparthotels | hotels/rl-loft | in rail, 480 | 3 | Moody warm loft. Acceptable. |
| 19 | Property types, Guesthouses | home/marrakech-riad-pool | 293x220 / 306x230, 480 | 4 | Good. Repeated 6 times on home in stays mode. |
| 20 | "Stays people are booking" 48px tiles (`Explore.tsx` Trending) | city photos | 48x48 | **2** | Three Singapore hotels share one photo, and Tokyo is black. Use property thumbs. |
| 21 | Rails, flights deals and Recommended (flights), city photos | see the city table below | 293x220 / 306x230, 480 | 3 avg | Mixed: Paris, Athens, Amsterdam and Copenhagen are good. Miami, Cancún, Rio and Tokyo are weak. |
| 22 | Popular searches cards (`Explore.tsx` Popular) | city photos | 400x225 / 358x179, 480 | 3 | The first six repeat Trending's Lisbon, New York and Tokyo directly above. |
| 23 | Find your way in tiles, 112px (`Explore.tsx` Browse) | city photos | 112x153 | 3 | Fine at the size. Repetition. |
| 24 | Routes people are booking, 48px | city photos | 48x48 | 3 | Fine at the size. |
| 25 | Auth: register (`Auth.tsx`) | hero/cape-town-waterfront | 720x900 / 358x160, 1600 | **2** | The same dull teal Cape Town photo. |
| 26 | Auth: forgot and reset password | hero/new-york-harbour | 720x900 / 358x160, 2400 | **2** | A portrait crop of a 2:1 harbour photo: water and sky with a skyline slice. |
| 27 | Auth: sign in (and Trips signed out) | hero/lisbon-alfama-river | 720x900 / 358x160, 1600 | 4 | Good. |
| 28 | Trips empty state, upcoming (`Bookings.tsx`) | promo/ferry-deck-puget-sound | 520x390 / 356x200, 800 | **2** | Dark ship rail at sunset. Gloomy for "No trips yet". |
| 29 | Trips empty state, past and canceled | pages/harbour-dawn-boats | 520x390 / 356x200, 800 | **2** | Dark dusk harbour with ropes. |
| 30 | Contact photo (`app/contact`) | pages/harbour-dawn-boats | 520x347 / 358x239, 800 | **2** | Same dark photo. Says nothing about help. |
| 31 | About banner (`app/about`) | pages/harbour-first-light | 1248x535 / 358x153, 1600 | 3 | Pretty, but a Scottish fishing harbour unrelated to anything Landfall sells. Soft on retina (1600 for a 1248 slot). |
| 32 | 404 hero (`Pages.tsx`) | pages/quay-colunas | 1440x540 / 390x506, 2000 | 3 | Charming gull. The white cloud sky needs heavy scrims for contrast (round 4 critic). |
| 33 | Stays results empty and "coming soon" (`hotels/Results.tsx`, `Unavailable.tsx`) | the city photo, or quay-colunas | 934x525 / 356x200, **800** | 3 | Photo fine. `sizes` says 680px at 1025+ but the slot renders 934, so it is upscaled at DPR 1. |
| 34 | Flight details and travelers summary card (`flights/parts.tsx`) | destination photo (New York night here) | 342x147 / 308x132, 480 | **2** | Letterbox crop of the night photo with heads. Fixed by replacing the city photo. |
| 35 | Trips "Popular searches from London" cards | Lisbon, Rome and New York destination photos | 262x164 / 356x178, 480 | 3 | Fine once New York and Rome are replaced. |
| 36 | Footer faint photo (`Footer.tsx`) | hero/lisbon-alfama-river at 12% | 1440x1283 / 390x640, 2400 | 3 | Decorative. Fine. |
| 37 | Hotel detail, gallery, rooms, guests (`hotels/Detail.tsx`, `Guests.tsx`) | 34 stand-ins | not reachable (Duffel 503) | 3 avg | See the stand-in table below. Live stays would show Duffel photos. |
| 38 | Confirmation strip (`Confirmation.tsx`) | destination photo | not rendered on /confirmation/K7MQ2D | n/a | Not seen. |
| 39 | Flights no-results panel (`flights/Results.tsx`) | destination photo | not triggered | n/a | Not seen. |
| 40 | Flight results, airline tiles | Duffel airline logos | 40x40 | n/a | Supplier marks, not photography. Fine. |
| 41 | Checkout, Account, Emails, Terms, Privacy | none (only the footer photo) | n/a | n/a | Account, Terms and Privacy are right with no photo, as on Expedia. Checkout could show a trip thumbnail. |

### City photos (CITY_PHOTOS, rails, tiles, banners)

| Score | Photos |
|---|---|
| 4 | paris-pont-neuf, amsterdam-canal, copenhagen-nyhavn, athens-mikrolimano, barcelona-sea, dubai-marina, los-angeles-pier, reykjavik-harpa, marrakech-riad-pool, lisbon-tagus-golden, cape-town-camps-bay |
| 3 | bangkok-river, buenos-aires-madero, toronto-lake, nairobi-park, rome-tiber-bridge, mexico-city-xochimilco (a boat, not the city), lisbon-cais-sodre, singapore-bay (soft, flat sky), sydney-harbour (flat noon light, small subject) |
| **2** | tokyo-bridge-night, new-york-brooklyn-night, miami-beach (storm sky, choppy grey water), cancun-sea (abstract water, unreadable as a place), rio-sugarloaf (dated teal film cast, haze) |

### Hotel stand-ins (34, scored from files)

| Score | Photos |
|---|---|
| 4 | cl-suite-bridge-view, cl-window-river, hk-skytree-window, hh-rooftop-view, pq-courtyard, lr-double, lr-triple, cv-twin |
| 3 | cv-double, cv-lobby, pq-garden-double, hk-double, hh-loft-king, hh-loft-double, hh-facade, cl-lounge, cl-courtyard-double, rl-loft, rl-street, lr-hilltop, cl-lane, at-facade |
| **2** | at-double and at-twin (dated yellow rooms), cl-bathroom (dim), cl-courtyard-night (orange sodium light), cl-roof-terrace (tilted, chair backs in front), cv-riverfront (a concrete block, used as the Cais Verde lead), pq-twin (dark), rl-stair (dark), rl-kitchen, hk-river-twin (hazy, mostly window frame), cl-courtyard |

---

## 3. Replacement shortlists

All candidates are bright, daytime, editorial, real places, with few or no people.

All checked 2026-11-21 on their own page: "Free to use under the Unsplash License", no Unsplash+ mark, and not in Overwing's credits.

Resolutions are the originals. Unsplash gives no model or property releases.

### 3a. Hero slideshow (slots 1 to 3) and auth pages (slots 25 to 27)
The search card sits over the sky, so each pick has open sky in the top third. Keep the three hero cities, because the captions carry their fares.

| Slot | Photo page | Photographer | Shows | Original |
|---|---|---|---|---|
| Cape Town, first pick | https://unsplash.com/photos/a-beach-with-a-body-of-water-and-mountains-in-the-background-NUDN48Obnfg | Shaun Meintjes | Table Mountain across the bay from Milnerton/Bloubergstrand: white dune beach, blue sky. Water rule kept. | 5228x3486 |
| Cape Town | https://unsplash.com/photos/white-and-brown-buildings-on-brown-mountain-near-body-of-water-during-daytime-F1po0flco3k | Peter Burdon | Table Mountain over the city and harbour, deep blue sky. Hero use is only about 1.3x over 2400. | 3219x2414 |
| Cape Town (or the register page) | https://unsplash.com/photos/green-trees-near-body-of-water-during-daytime-sd2PgusmQLw | Sophie de Klerk | Clifton/Camps Bay coast, turquoise water. Too close to the Trending Camps Bay photo for the same page, so use it on auth. | 4033x3025 |
| New York, first pick | https://unsplash.com/photos/city-skyline-across-body-of-water-during-daytime-ApKGyT9GHzI | Siegfried Poepperl | Lower Manhattan, crisp blue sky, skyline fills the width | 5443x3400 |
| New York (also forgot/reset, vertical crop on One WTC) | https://unsplash.com/photos/new-york-city-skyline-with-one-world-trade-center-_ZEk8iXVWyI | Massimiliano Morosinotto | Lower Manhattan, white clouds, blue sky | 6000x4000 |
| New York | https://unsplash.com/photos/city-skyline-across-body-of-water-during-daytime-umhyDLYKfLM | Ardalan | Lower Manhattan from the Hudson, bright clouds | 4032x3024 |
| Lisbon (optional; the current slide scores 4) | https://unsplash.com/photos/yellow-tram-in-historic-lisbon-street-ljhCEaHYWJ8 | Aayush Gupta | Tram 28 on a sunlit Baixa street with open sky. Drops the water. | 6016x4000 |
| Lisbon | https://unsplash.com/photos/yellow-and-white-tram-on-road-near-white-concrete-building-during-daytime-2N0PVuB0byQ | Paulo Evangelista | Tram 28 head-on, blue tiles, people. Busier; better for a banner than the hero. | 7000x4672 |
| Lisbon | https://unsplash.com/photos/yellow-and-white-tram-on-street-during-daytime-WFVEfQDEnWg | Andreas M | Two trams at a Lisbon corner, warm daylight | 4026x3034 |

### 3b. Trending destinations (slots 4 to 6), rails and the flight summary (slot 34)

| Slot | Photo page | Photographer | Shows | Original |
|---|---|---|---|---|
| Tokyo, first pick | https://unsplash.com/photos/an-aerial-view-of-a-city-with-a-red-tower-4jPVhCAI5kI | A Y | Tokyo Tower from above, blue sky, white clouds, green park | 8160x6120 |
| Tokyo | https://unsplash.com/photos/red-and-white-tower-near-city-buildings-during-daytime-81qWYgmIV_A | Bing Hui Yau | Tokyo Tower at golden hour from Roppongi Hills, clean sky. Also suits the stays Tokyo banner. | 6470x4313 |
| Tokyo | https://unsplash.com/photos/wide-angle-photo-of-city-sBuSz0GyDpw | Shawn Tung | Asakusa street, Skytree, blue sky, taxi and crossing | 6000x4000 |
| New York | use the 3a New York picks: _ZEk8iXVWyI for Trending, umhyDLYKfLM for the rails, ApKGyT9GHzI for the hero | | | |
| Rome, first pick | https://unsplash.com/photos/colosseum-under-white-clouds-during-daytime-CzKI2-nejUk | David Libeert | The Colosseum under white clouds, blue sky | 4896x3264 |
| Rome | https://unsplash.com/photos/colosseum-in-rome-at-golden-hour-7Y015gklIDg | Matteo del Piano | The Colosseum in warm late light, clear sky | 3967x2640 |
| Rome | https://unsplash.com/photos/people-walking-beside-dome-building-grlIoctRp1o | David Edkins | The Forum and Colosseum with umbrella pines from above | 5504x3575 |
| Miami | https://unsplash.com/photos/tropical-street-scene-with-palm-trees-and-buildings-4wNO0xVb6BA | Luise and Nic | Ocean Drive art deco, palms, bright | 7008x4672 |
| Miami | https://unsplash.com/photos/aerial-view-of-miami-beach-coastline-KDS5lCrj_ew | Antonio Cuellar | Miami Beach coastline from the air, turquoise sea | 3000x2000 |
| Cancún | https://unsplash.com/photos/aerial-view-of-people-on-beach-during-daytime-3pWyOGD4Q_I | Fernando Garcia | Hotel Zone beach from the air, turquoise water | 4056x3040 |
| Cancún | https://unsplash.com/photos/a-resort-with-a-pool-and-a-beach-with-palm-trees-MN-fRwQPMp4 | Dana Malave | Resort pool, palms and beach, Cancún | 6000x4000 |
| Cancún (or a promo banner) | https://unsplash.com/photos/brown-beach-umbrellas-on-beach-during-daytime-ELf8M_YWRTY | David Vives | Palapa umbrellas, white sand, Caribbean, Cancún | 3872x2592 |
| Rio | https://unsplash.com/photos/islet-near-city-during-daytime-VtecdSFlXsI | Davi Costa | Sugarloaf and Botafogo bay from Dona Marta, bright | 4032x3024 |
| Rio | https://unsplash.com/photos/aerial-photography-of-cityscape-near-sea-7F65HDP0-E0 | Agustin Diaz Gargiulo | Sugarloaf and the bay at golden hour | 6000x4000 |
| Singapore | https://unsplash.com/photos/merlion-statue-with-singapore-skyline-and-blue-sky-XutfMpjHEqY | Gokul | The Merlion and the CBD skyline, blue sky | 6000x4000 |
| Singapore | https://unsplash.com/photos/marina-bay-sands-singapore-Ds15PXUdpQE | K8 | Marina Bay Sands and the Esplanade, big sky | 4981x3325 |
| Sydney | https://unsplash.com/photos/sydney-opera-house-near-body-of-water-during-daytime-JmuyB_LibRo | Caleb | The Opera House and the Harbour Bridge from above, bright | 5154x2896 |
| Sydney | https://unsplash.com/photos/sydney-opera-house-during-daytime-7Zb7kUyQg1E | Dan Freeman | Circular Quay, the Opera House, ferries, blue water | 4896x3264 |
| Mexico City | https://unsplash.com/photos/aerial-photo-of-dome-building-under-blue-sky-at-daytime-oGRrpBX2ER4 | Carlos Aguilar | The Palacio de Bellas Artes from above | 4032x3024 |
| Mexico City | https://unsplash.com/photos/a-city-street-with-a-monument-in-the-background-KJgoOAxq9ns | Juan Luis Alejos | The Angel of Independence on Reforma, blue sky | 5941x3961 |
| Mexico City | https://unsplash.com/photos/umbrellas-and-lanterns-in-mexico-city-N2hiyUWvuNs | Pyro Jenka | Paper umbrellas and lanterns over a street, colourful | 4032x3024 |

Rejected: the San Miguel de Allende church street that appears in "Mexico City" results. It is not Mexico City.

### 3c. Stays: property types (slots 14 to 18), stay card leads (slots 9, 20) and a new Villas type
Expedia's "stays for every style of travel" row is bright and property-first. Use these as the lead for each type and as stand-in leads for catalogue hotels in place of city water photos.

| Slot | Photo page | Photographer | Shows | Original |
|---|---|---|---|---|
| Resorts, first pick | https://unsplash.com/photos/a-large-swimming-pool-surrounded-by-palm-trees-7oDx6cKf3-8 | Steve Adams | Infinity pool to the sea, white villas, Anguilla. One swimmer, small. | 3261x2160 |
| Resorts | https://unsplash.com/photos/green-palm-trees-near-swimming-pool-during-daytime-qai_Clhyq0s | Fabio Fistarol | A symmetric palm-lined resort pool, Panama | 5758x3839 |
| Resorts (or the bundle banner) | https://unsplash.com/photos/infinity-pool-overlooking-turquoise-sea-KlDS3A6-Lyo | Rosemary Media | An infinity pool edge over turquoise sea | 8192x5464 |
| Hotels, first pick | https://unsplash.com/photos/white-concrete-building-near-green-grass-field-during-daytime-5Re--kAsKco | Axel Bimashanda | A white modern hotel, palms, blue sky | 6000x4000 |
| Hotels | https://unsplash.com/photos/a-large-hotel-building-with-blue-shutters-and-windows-bpvWdfSnt0Q | Rafi Thissen | A grand lakeside hotel facade (Splendide Royal, Lugano) | 4032x2268 |
| Hotels | https://unsplash.com/photos/a-white-building-with-a-sign-that-reads-hotel-oeT_jOdZqfA | Steven Van Elk | A white art deco hotel with a HOTEL sign (Bottleworks Hotel, Indianapolis) | 5254x3503 |
| Boutique hotels, first pick | https://unsplash.com/photos/a-stylish-bedroom-with-a-metal-bed-and-artwork-XWgTzyymwj8 | Lori Payne | A bright boutique bedroom, herringbone floor, art | 4032x3024 |
| Boutique hotels | https://unsplash.com/photos/luxurious-hotel-room-with-balcony-overlooking-trees-IZ8akRW_5BY | Huy Phan | A warm wood room opening onto a balcony and trees | 5320x3661 |
| Boutique hotels or a room lead | https://unsplash.com/photos/a-bedroom-with-a-large-bed-3OBxWoy75yw | Aparna Johri | A calm hotel room, white bed, soft light (Sentosa) | 6000x4000 |
| Apartments, first pick | https://unsplash.com/photos/modern-living-room-with-minimalist-decor-and-large-window-harmkQ-37kk | Raphael (Ajani Kamali Akio) | A white, airy living room with a big window | 5461x3641 |
| Apartments | https://unsplash.com/photos/a-living-room-with-a-large-window-AgK_XAqSbfk | Danilo Rios | A sunlit living room with long shadows and a city view | 5184x3456 |
| Apartments ("your own kitchen") | https://unsplash.com/photos/spacious-living-room-and-kitchen-with-wooden-built-in-shelves-p_9w69xML7o | Clay Banks | An open living room and kitchen in daylight | 3400x2267 |
| Aparthotels / Contact | https://unsplash.com/photos/modern-hotel-lobby-with-lounge-seating-and-reception-desk--l1mdvHjaR4 | Maverick Frame | A bright lobby with lounge and reception desk | 4500x3000 |
| Villas (new type), first pick | https://unsplash.com/photos/white-and-brown-wooden-house-near-swimming-pool-during-daytime-jetnF4Xv4h8 | The Anam | A villa lap pool, palms, loungers (The Anam, Cam Ranh) | 7356x4909 |
| Villas | https://unsplash.com/photos/outdoor-pool-aXq37rUfotU | kilarov | A Bali villa with a pool, tropical garden | 4250x2823 |
| Guesthouses | keep home/marrakech-riad-pool (4) and stop using it in the rails | | | |

Rejected: the bright lobby `zSG-kd-L6vw` is already in Overwing's credits.

**Caution:** `bpvWdfSnt0Q`, `oeT_jOdZqfA` and `jetnF4Xv4h8` show real, named properties. Use them for the property type only, never as the photo of a fictional Landfall hotel such as "Albergo Tre Finestre". That would pass a real business off as another.

### 3d. New blocks Varun asked for: promo banners, "Why Landfall", help center
"Why Landfall" is Expedia's "Travel better" row. Build it as a photo-led row of two or three wide cards, not three icon cards in a row (an anti-slop tell).

| Use | Photo page | Photographer | Shows | Original |
|---|---|---|---|---|
| "Bundle and save" / flights + stays banner, first pick | https://unsplash.com/photos/the-wing-of-an-airplane-flying-above-the-clouds-KvkQ9BAzxWQ | Edwin Petrus | A wing over bright cumulus, deep blue sky, clear space for text | 7654x4307 |
| Flights promo / "Why Landfall: real fares" | https://unsplash.com/photos/the-wing-of-an-airplane-flying-over-a-mountain-range-nw0kV5Vysdw | Zach Camp | A wing over mountains and clouds, bright | 6774x4492 |
| Flights promo / 404 (dark frame helps text contrast) | https://unsplash.com/photos/photo-of-airplane-wing-LaDAwnGqOGo | Jakob Owens | A window frame looking onto a wing over a turquoise coast | 5472x3648 |
| "Up to 30% off stays" banner, first pick | https://unsplash.com/photos/infinity-pool-overlooking-turquoise-sea-KlDS3A6-Lyo | Rosemary Media | (see 3c) a calm upper half for text | 8192x5464 |
| Beach deal banner | https://unsplash.com/photos/an-aerial-view-of-a-beach-with-umbrellas-and-chairs-VKFHp6UQncE | Geio Tischler | Aerial turquoise sea and umbrella rows, Tenerife | 5464x3640 |
| Family / "every style of travel" | https://unsplash.com/photos/man-woman-and-child-holding-hands-on-seashore-SIOdjcYotms | Natalya Zaritskaya | A family from behind walking into surf, Paphos. Faces not shown. | 3861x2574 |
| Help center header, first pick | https://unsplash.com/photos/person-looking-at-airport-flight-board-OO_FQDVGiyA | Preston A Larimer | A bright terminal, a traveller at the departures board (DTW) | 5503x3606 |
| Help center / About | https://unsplash.com/photos/travelers-in-spacious-airport-terminal-RxwIZFnPhgA | Yosuke Ota | A bright, airy terminal with travellers, SFO | 6000x4000 |
| About / Trips past / Contact | https://unsplash.com/photos/a-person-sitting-in-front-of-a-window-looking-out-at-an-airport-6MxF5a6pa0c | Henry Deng | A traveller from behind at a window onto the apron, Hong Kong | 6960x4640 |
| Trips empty, upcoming (slot 28), first pick | https://unsplash.com/photos/clothing-items-and-pair-of-shoes-in-luggage-Nl-SXO4FAHw | Arnel Hasanovic | A pink suitcase being packed on a pale blue ground, cheerful | 7203x4807 |
| Trips empty, upcoming | https://unsplash.com/photos/black-dslr-camera-near-sunglasses-and-bag-GOZxrAlNIt4 | Anete Lusina | Packing flat lay: camera, sunglasses, suitcase | 3231x2150 |

Help article categories (Booking, Changes and cancellations, Payments, Stays, Account) should use the Lucide icon set already on the site, not photos. Expedia and Booking.com both do it this way. Use one photo for the help center header only.

### 3e. Pages (slots 28 to 33)

| Slot | Recommendation |
|---|---|
| Contact | `-l1mdvHjaR4` (lobby with reception desk) or `6MxF5a6pa0c` |
| About | `RxwIZFnPhgA` or `KvkQ9BAzxWQ`, cut at 2400+ so retina stays sharp |
| Trips past/canceled | `6MxF5a6pa0c` |
| 404 | Keep the gull, or `LaDAwnGqOGo` (the dark window surround gives free contrast) |
| Stays coming soon | Keep the photo; fix `sizes` to 940px at 1025 and up |

---

## 4. Where to relax "the city where it meets the water"

- **Relax:**
  - Tokyo (Tokyo Tower or Skytree by day).
  - Rome (the Colosseum by day; Tiber daylight options were weak).
  - Mexico City (Bellas Artes or Reforma; the Xochimilco boat reads as kitsch, not the city).
  - Miami (Ocean Drive art deco beats the stormy bay).
  - Lisbon optional (the tram drops the water).
  - Every stay, property-type and room slot: show the property, never the city's water.
  - Help, About, Contact and Trips: airport, lobby and packing scenes.
- **Keep the water** where it is the best photo anyway: Cape Town, Sydney, Rio, Singapore, New York (harbour skylines), Cancún, Amsterdam, Copenhagen, Athens and Barcelona.

## 5. Set rules for round 5

1. **Daylight first.** At most one dusk or night photo per screen.
2. **No photo twice per page.** Give each section its own pool. Hero, Trending and Popular should not share a city photo on the same page. Rails use a second photo per city, so CITY_PHOTOS needs two per top city: add the shortlists above.
3. **Stay cards lead with a property photo** (an exterior, pool or room), with the city photo second.
4. **Drop or lighten `--fx-grade`** for the new bright set. Use no grade on property photos (already the rule for Duffel photos).
5. **Cut derivatives up to 2400 (hero 3200)**, since every new original is 3000px or wider. Fix the `sizes` mismatch on the stays empty state.
6. **Credit each new photo in `public/images/credits.md`** with the date it was checked: 2026-11-21 for everything above. Re-check if more than a few days pass before download.

Screenshots: `landfall/references/r5/photos/` (`<page>-1440.png`, `<page>-390.png`, `crops/`, `sheets/` for the current photo set, `inventory.json`).
