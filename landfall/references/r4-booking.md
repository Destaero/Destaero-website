# Deconstruction: Booking.com (https://www.booking.com)
Scope: round 4 narrow pass on header states, product nav, currency picker, search card, icons, type and trust details. Measured: 2026-11-21, at 1440 (desktop Chromium, 1440x900), 390 (desktop window, 390x844) and 390m (phone emulation: iPhone user agent, touch, 2x scale, so 390m PNGs are 780px wide).

Builds on `references/deconstruct/booking-com.md` (2026-11-11), which already covers layout, colors, results, detail, guest form, footer and the mobile results site. Nothing here repeats it unless it changed.

Conditions: headless Playwright passed Booking's silent JS challenge on every load; no captcha, no block. The session was geolocated to India (flag shows India; suggested currencies and destinations follow it). Currency forced with `selected_currency=USD`. Booking was running A/B variants during the session: the last two product pills read "Activities / Transfers" on some loads and "Attractions / Airport taxis" on others. One search was run (Lisbon stays, 10 to 13 Dec 2026, 2 adults); nothing was booked, no sign in. No code, images, copy or font files were saved; icon geometry was measured in page memory only.

Screenshots, all in `landfall/references/r4/booking/`:
home-1440-top, home-1440-scrolled-600, nav-1440-default, nav-1440-hover-flights, nav-1440-hover-usd, nav-1440-hover-usd-150ms, nav-1440-hover-help, nav-1440-hover-list, nav-1440-hover-signin, nav-1440-focus-usd, nav-1024-hover-list (pointer left over "List your property", so it doubles as a hover example at 1024), currency-1440-modal, currency-1440-row-hover, language-1440-modal, search-1440-stays-default, search-1440-stays-field-hover, search-1440-stays-destination-open, search-1440-stays-dates-open, search-1440-stays-occupancy-open, flights-1440-top, icons-flights-search-row, icons-4x-nav-pills, icons-4x-search-fields (4x device scale, for stroke reading), results-1440-first, results-1440-card-default, results-1440-card-hover, home-390-top, home-390m-top, menu-390-open, menu-390m-open, currency-390-sheet, currency-390m-sheet, flights-390m-top.

## 1. Header

**Background at the top versus scrolled: never transparent.**
- The header is a solid navy band, rgb(0,59,149), on every page measured (Stays home, Flights home, results). `position: static`, no z-index. Scrolled to 80, 200, 600 and 1500px, it simply scrolls away (header top = -scrollY), and no fixed or sticky bar replaces it (no element over 300px wide was fixed or sticky in the top 200px). No transition, no threshold, no blur. Same at 390 and 390m.
- It never sits over a photo. On Stays home the campaign hero starts below the header at y 124 (a dark navy promo band with an illustration, not a full-bleed photograph, this week). On Flights home the hero is a plain navy band. On 390m there is no hero image at all above the search; the campaign moves below the search as a rounded card.
- Takeaway for Varun's transparent header: Booking does not do it, so there is no Booking technique to copy. What Booking does do that matters: the hero's color continues the header's color (navy into dark navy), so header and hero read as one block and the search frame sits on the seam below both. A transparent header over Landfall's photo would get the same "one block" effect.
- 390m only: a fixed bottom tab bar (Search, Saved, Sign in; 24px-ish outline icons over 12px labels, active item in action blue) was visible in the screenshots. Seen, not measured.

**Height and rows.**
- 1440 and 1024: 124px, two rows. Row 1 (y 12 to 60): logo (144x24 SVG wordmark at x 182) left; right group USD, language flag, help "?", "List your property", Register, Sign in. Row 2 (y 68 to 112): six product pills.
- Below 1024 (seen at 768 and 390): 116px. Row 1 becomes logo 96x16, an account icon button 48x48 (red notification dot) and a Menu (hamburger) button 48x48. Currency, language, help and list-your-property all move into the Menu sheet. Product pills stay as row 2 and scroll sideways (scrollWidth 748 in 736 at 768; 6 pills run off-screen at 390). The switch happens between 768 and 1024; 1024 still shows the full desktop header (nav-1024-hover-list).

**Nav items at rest, hover, current (computed, plus image pairs).**
- Header text buttons (USD, flag, ?, List your property): 48px tall, padding 8px 12px, 16/500/24 white, radius 4px, transparent at rest.
- Hover: a `::before` layer fills the button's box with white at opacity 0.1, radius 4px; transition `background-color 0.12s cubic-bezier(0.2,0,0.4,0.8)`. So Booking's hover is exactly the "box around it" Varun dislikes (nav-1440-hover-usd, -help, -list). No underline, no color change on the text.
- Delayed tooltips on icon-ish buttons: hovering USD shows a dark tooltip "Select your currency" under the button (14px white on near-black, small radius). It was absent at 340ms, at 60% opacity at about 510ms and fully in at about 655ms, so roughly a 400 to 450ms delay then a ~150 to 200ms fade. Language and help have their own tooltips.
- Register / Sign in: white buttons, 36px tall, padding 4px 12px, 14/500 action blue rgb(0,108,228), radius 4px. Hover shows a faint pale-blue tint in the image (nav-1440-hover-signin); computed styles on the element did not change, so it lives on a pseudo-element (not measured).
- Product pills: 44px tall, padding 11px 16px, 14/500/20 white, 20px icon then 8px gap then label, radius 9999px, 1px transparent border. Hover: the same `::before` white 0.1 fill, pill-shaped (nav-1440-hover-flights). Current (`aria-current="page"`): 1px solid white border plus the same 0.1 white fill; weight stays 500. Transition on border-color and background-color 0.12s.
- Focus (keyboard): 2px solid outline in action blue rgb(0,108,228), outline-offset -4px, drawn inside the button (nav-1440-focus-usd). On navy this blue is low contrast; worth doing better.

## 2. Product menu ("Shop travel" equivalent)

- **Booking has no product dropdown.** Its product switch is the always-visible pill row (Stays, Flights, Flight + Hotel, Car rental, Activities or Attractions, Transfers or Airport taxis). Each pill is a plain link to a separate page; no hover-open panel, no delay, no animation, no keyboard menu pattern. There is no "More" overflow at any width tested; below 1024 the row scrolls sideways instead of collapsing.
- The closest thing to a menu panel is the 390 Menu sheet (menu-390m-open): a full-screen white sheet, close X top right, H1 "More" (about 24px bold), then rows of icon 24px outline + label 16/400, about 56px per row: currency row (code "USD" in the icon slot, then "U.S. Dollar"), language row (round flag in the icon slot, then "English (US)"), app download (phone only), loyalty, list your property; then grouped sections with 16/700 headings: Help and support (2), Inspiration (2), Settings and legal (8). Product links are not in it (they stay in the pill row).
- Elsewhere, Booking uses an underline tab for "current" inside panels rather than a box: the date picker's "Calendar / I'm flexible" tabs have a full-width 2px action-blue underline under the active tab with action-blue text, and grey text on the other (search-1440-stays-dates-open). This is a ready pattern for Landfall's "no box on hover" request.

## 3. Currency, region, language

**Where and what the trigger shows.**
- 1440: first item of the right group, left of the language flag. The trigger shows the **three-letter code only** ("USD", 16/500 white), no symbol, no flag, no country. Accessible name: "Prices in U.S. Dollar USD". Language is a separate trigger showing only a round flag (24px), accessible name "Language: English (US)". Note the flag tracks the visitor's country, not the language: English (US) showed India's flag for an India session.
- 390: inside the Menu sheet as the first row, "USD" in the icon column then the full name.

**Where the symbol and country do appear: on prices.** Every price on results prints as **"US$185"**, "+US$26 taxes and fees", budget filter "US$10 to US$300+". So the currency sign carries a country prefix ("US$", not "$") wherever money is shown. This is the clearest Booking precedent for Varun's "USD with the sign and the country": keep the trigger short and put "US$" on every price.

**The picker (1440): a centred modal, not a dropdown** (currency-1440-modal).
- White dialog 960px wide (x 240 to 1200), top 24px, rounded top corners, scrolls inside; page behind dimmed with a dark overlay. Close X (24px) top right. Escape closes it.
- H1 "Select your currency" 20/700 (Avenir Next stack). Under it a two-line 14/400 muted note saying, in substance: prices are converted to and shown in the selected currency where applicable; the currency you actually pay in may differ by reservation; a service fee may apply.
- Two groups with 14/700 headings: "Suggested for you" (6, from geo: AUD, CAD, EUR, INR, GBP, SGD) and "All currencies" (52). The selected currency (USD) is pinned first in "All currencies"; second is a special row "Property's Currency" whose code line shows "€$£".
- Layout: flex-wrap grid, 4 columns at 1440 (rows 222px wide, 16px gap, 936px content width).
- Row anatomy: 64px tall, padding 12px, radius 4px; line 1 currency name 14/400 dark (rgb(26,26,26)), line 2 ISO code 14/400 muted rgb(89,89,89). No symbol, no flag, no country.
- Row hover: background rgba(26,26,26,0.06), radius 4 (currency-1440-row-hover).
- Selected row: background rgba(0,108,228,0.06), both lines in action blue, a blue check icon at the right, `aria-current="true"`.
- **No search field**, no region grouping (alphabetical by name).
- Language picker uses the identical modal: 4 columns, each row a 24px round flag + language name in its own script, "Suggested for you" (5) then "All languages", selected row tinted with a check (language-1440-modal).

**The picker at 390 / 390m:** a full-screen sheet with the same title and note at 16px. Rows are one line, 390 wide x 52 tall: code muted in a fixed left column (about 48px), then the name in dark; selected row tinted pale blue, full bleed, check at right (currency-390m-sheet). Suggested list differs slightly between sessions (one showed INR, EUR, AED, GBP, CNY).

**What it says about the currency you are charged in:** the picker note above, and (from the 2026-11-11 pass) the hotel detail shows "Prices converted to [currency]" with an info icon, and the guest form's price summary repeats the total in the property's own currency plus a conversion and card-fee note. The selection is display only; charge currency can differ.

## 4. The search card

**Product tabs are not on the card.** Booking puts the product switch in the header pill row and each pill loads a different page with its own card. There are no Stays / Flights tabs inside or on top of the search card on any page (desktop or phone). For the Expedia-style "tabs on the card" concept, Booking contributes field anatomy, not tabs.

**Stays card (1440)** (search-1440-stays-default).
- Frame: one 1108x59 strip, background yellow rgb(255,183,0), padding 4px, radius 8px; the yellow shows as a 4px frame and as 4px gaps between white field cells (radius 4). Sits on the hero's bottom edge (top at y 518).
- Cells, left to right: destination 378 wide, dates 297, occupancy 297, Search button 116x51.
- Field anatomy (same for all three): 24px outline icon in muted grey rgb(89,89,89) at the left (8px from the cell edge), then a stacked label and value: label 12/400/14 muted ("Enter destination", "Select dates", "Select occupancy"), value 14/500/20 dark ("Where are you going?" as placeholder, "Check-in date" and "Check-out date" separated by a long dash, "2 adults · 0 children · 1 room"). Occupancy has a 16px chevron at the right.
- Hover on a cell: no visible change (search-1440-stays-field-hover). Focus on destination: no ring on the cell; a 430x318 suggestions popover opens under it.
- Destination popover: white, radius 8, shadow; 14/700 heading "Trending destinations", rows 55px: 24px map-pin outline icon, city 14/700, country 12/400, 1px dividers (search-1440-stays-destination-open).
- Dates popover: tabs "Calendar / I'm flexible" with a blue 2px underline on the active tab, two months side by side, weekday headers 14/400 muted, today in blue bold, past days grey. (Stays has "I'm flexible"; the 2026-11-11 pass found none on Flights.)
- Occupancy popover: rows Adults / Children / Rooms, each with a bordered stepper 126x42 (minus, value, plus in action blue, minus grey when at minimum); then toggles "Traveling for work?" and "Traveling with pets?" with a help line.
- Button: action blue rgb(0,108,228), "Search" 20/500/28 white, radius 4.
- Under the card: checkboxes "I'm traveling for work" and "Add flights to my search" (14/400).
- On results, the same card is pinned under the header filled in, with a clear (X) in the destination (results-1440-first).

**Flights card (1440)** (flights-1440-top, icons-flights-search-row).
- Same yellow frame but two rows: row 1 is a white strip of options: radios Round-trip / One-way / Multi-city (14/400, blue filled radio for the selected), "Cabin class: Economy" with a chevron (a select), checkbox "Direct flights only". Row 2: fields 48px tall, each a white box with 1px rgb(134,134,134) border, radius 4: Leaving from 251 (prefilled "LKO" bold + airport name, truncated with ellipsis), a 36x48 swap button with a blue left-right arrows icon, Going to 251, Travel dates 250 (prefilled one week about a month out, "Sat, Dec 26 to Sat, Jan 2, 2027" (shown with a dash)), Travelers 150, Explore button 110 (16/500).
- Icons are 20px here (24 on Stays). **Leaving from uses a plane taking off; Going to uses a plane landing.** Dates use the dotted calendar, travelers the person outline.
- So switching product changes: the icon set per field, field count (3 to 4 plus swap), the options row (trip type, cabin, direct only) and the button label (Search to Explore).

**At 390m** (home-390m-top, flights-390m-top).
- Stays: H1 "Find your next stay" about 24/700 plus a subline sit above the card on a light grey ground. The yellow frame wraps a vertical stack: each field a full-width 350x50 white cell, 24px icon at left, 12/400 label over 16/400 value; full-width Search button 350x48. Dates prefill tonight to tomorrow.
- Flights: radios sit above the frame (not inside it). Inside: Leaving from and Going to stacked at 306 wide with the swap button (44x44, up-down arrows, blue) in a column at the right spanning both; Travel dates and Travelers full width (cabin folds into Travelers: "1 traveler, Economy"); a "Direct flights only" switch row; Explore full width.
- At a 390 desktop window, Stays keeps the dark hero above and the same vertical stack (home-390-top).

## 5. Icons

**Style, measured.** All UI icons are single-path SVGs on a 24x24 viewBox, drawn as filled outlines (no `stroke` attribute; the outline is a filled ring). Rasterised in page memory at 20x and measured by run length, every icon's line is **1.5 units on the 24 grid** (pills, search fields, help, bed, plane, calendar, person; one at 1.6). Rendered sizes: 20px in nav pills and flight fields (so 1.25px lines), 24px in Stays fields (1.5px lines), 16px for chevrons and checkbox ticks. Line ends and joins are rounded; corners on rectangles (bed, calendar) are softly rounded, about 1 to 2 units. Monoline, open, no fills, no duotone. Color comes from `fill: currentColor`: white in the navy header, muted grey rgb(89,89,89) in fields, action blue on the swap arrows and checks.

**Shapes** (icons-4x-nav-pills, icons-4x-search-fields):
- Stays / bed: front view. Rectangular headboard with a small pillow rectangle, a mattress box below, two short legs.
- Flights: plane seen from above, nose pointing right, swept wings and small tailplane, slight upward tilt.
- Flight fields: separate takeoff (nose up, ascending) and landing (nose down) planes.
- Flight + Hotel: a globe with a small suitcase overlapping its lower right.
- Car: front three-quarter outline. Activities: Ferris wheel. Taxi: a "TAXI" roof sign over a car, or a car with a person.
- Calendar: rounded rectangle, two binding tabs, a 3x2 grid of dots.
- Person (travelers, occupancy): open head circle over an arc for shoulders, no closed body.
- Location pin (destination popover): teardrop with a hollow circle.
- Search (390m bottom bar): magnifier, circle plus short handle at 45 degrees.
- Arrows: swap is a pair of opposed arrows (left-right on desktop, up-down on phone); chevrons are thin open V's.
- Help: question mark in a circle. Heart (wishlist): outline heart in a white 36px circle.

**Closest open set.** Weight decides the match, and Booking's is a thin 1.5 on 24 with round caps:
1. **Lucide at `strokeWidth={1.5}`** (ISC licence, free) is the closest overall: round caps and joins, 24 grid, and it has the same shapes Booking uses, including a front-view bed (`bed-single`, `bed-double`), `plane-takeoff` and `plane-landing` for the two flight fields, `calendar-days` (dot grid), `user`, `map-pin`, `search`, `arrow-left-right` / `arrow-up-down`, `chevron-down`, `heart`, `circle-help`. Lucide's default is 2, which looks heavier than Booking; set 1.5.
2. **Phosphor Regular** (MIT) has exactly the same 1.5 weight by default and very similar rounding (`AirplaneTakeoff`, `AirplaneLanding`, `CalendarDots`, `User`, `MapPin`, `MagnifyingGlass`, `ArrowsLeftRight`); its `Bed` is a side view, so it matches Booking's bed less well.
3. Tabler at stroke 1.5 is also close (`plane-departure`, `plane-arrival`, `calendar`, `user`, `map-pin`). Material Symbols Rounded is chunkier at matching sizes and its filled-outline geometry is more geometric than Booking's; it fits Expedia better than Booking.
Use one set only across the site.

## 6. Type

| Use | Family (licence) | Size / weight / line height |
|---|---|---|
| Body and all UI | System stack `BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, ...` (free, nothing downloaded; Segoe UI on Windows, SF on Apple) | base 14/400/20 |
| Headings, card titles, modal titles | `"Avenir Next", BlinkMacSystemFont, ...` (Avenir Next is **commercial**, Monotype; not served as a web font, so only Apple devices that have it see it; everyone else gets the system font) | hero H1 48/700/62 on desktop home (measured 2026-11-11), section H2 24/700/32, modal H1 20/700, result card title 20/700 in action blue |
| Declared house face | **Blue Sans** (Booking's own, **proprietary**, not licensable). Three weights (400, 700, 800) declared; status "unloaded" on the homepage (used deeper in, e.g. flight prices) | |
| Header nav buttons | system | 16/500/24 |
| Product pills | system | 14/500/20 |
| Register / Sign in | system | 14/500/20 |
| Field labels | system | 12/400/14 muted |
| Field values | system | 14/500/20 (16/400 on 390m) |
| Search button | system | 20/500/28 (Flights "Explore" 16/500) |
| Currency rows | system | 14/400 name, 14/400 muted code; group headings 14/700 |
| Results price | system | 20/500 ("US$185"), struck original 14 red, taxes line 12 muted |
| Card meta | system | 12 to 14/400 |

No letter-spacing anywhere, no uppercase. Booking pays for a bespoke face and a commercial heading face, but ships neither to most visitors; the premium feel comes from a tight, consistent scale (12 / 14 / 16 / 20 / 24 with 500 for UI and 700 for headings), not from the typeface. A paid face for Landfall would already be a step beyond what most Booking visitors see.

## 7. The experience as a whole: what reads as trustworthy (rebuildable)

1. **Terms on the card, colour coded.** Under the room name: green check + "Free cancellation" (green 14/700), green check + "No prepayment needed" with a dark "pay at the property" tail, then red 14/700 scarcity ("5 left at this price"). Green means safe, red means act. Build: a 3-line terms list with 16px check icons, green rgb(0,130,52) for safe terms, red for urgency, only when the data supports it (results-1440-card-hover).
2. **Price block that explains itself.** Right-aligned stack: "3 nights, 2 adults" 12 muted; red struck original + current price 20/500 with an (i) icon; "+US$26 taxes and fees" 12 muted; full-width blue CTA "See availability" with a chevron. The total is for the stay, taxes on their own line, so nothing surprises later. Flights do the reverse: total incl. taxes, with a "?" popover listing per-traveller lines, discounts in green and the total to the cent.
3. **Score badge as the anchor.** Top right of every card: score word 16/500 ("Very Good"), review count 12 muted, then a 32px navy square badge with the score in white, three corners rounded and one square. A number, a word and a count together read as evidence rather than a claim.
4. **The search stays with you.** On results and detail the card is pinned under the header with every value filled and a clear (X) in the destination; breadcrumb under it; every filter shows a live count. You always know where you are and what you asked for.
5. **Money honesty in the picker and at checkout.** The currency picker says outright that display and charge currency can differ and a fee may apply; the detail page says "Prices converted to [currency]"; the guest form repeats the total in the property's currency and splits included VAT from excluded city tax; the rooms summary says "You won't be charged yet". Build: one sentence of currency truth wherever a currency appears, and a "not charged yet" line next to the final pre-payment button.
6. **A 3-step progress bar into checkout** (Your selection with a check, Your details, Finish booking) with a left summary column: property card, check-in/out dates with times, nights and party, chosen room with a "Change your selection" link, price summary and a "how much will it cost to cancel" timeline (free until a date, fee after). Seen 2026-11-11.
7. **One quiet sign-in page** for both sign in and register: email field, "Continue with email", three single sign-on buttons, a recovery link, terms line, nothing else. Seen 2026-11-11. Signed-in account pages were not seen.
8. **Calm hover, strong focus on content.** Result cards do not move, lift or shadow on hover (card default and hover images identical; computed shadow none both times); only links change. Motion everywhere is 0.12s on colour only. The calm is part of the trust.

## Signature techniques (rebuildable from scratch)

1. **Hover as a 10% tint layer, current as a 1px outline.** A `::before` with `inset:0`, the element's own radius, `background: currentColor`-white at opacity 0.1, transitioned over 0.12s on colour; the current item adds a 1px white border. For Landfall, keep the timing and the inset-layer method but swap the box for Booking's own alternative from its date picker: a 2px underline in the accent under the current item and a text-colour change on hover.
2. **Currency: short trigger, symbol with country on prices, honest picker.** Trigger shows the ISO code; every price prints with a country-prefixed sign ("US$"); picker is a 4-column modal (full-screen list on phone) with "Suggested for you" from region, then all currencies alphabetically, selected pinned first with tint and check, plus a one-sentence note that display and charge currency can differ. Landfall can improve on it with a search field and the symbol in each row.
3. **Label-over-value fields with a leading icon.** 24px muted monoline icon, 12px muted label above a 14 to 16px medium value, all inside a white cell with a 4px radius; the frame colour shows through 4px gaps between cells. The field reads the same on desktop (row) and phone (stack).
4. **Direction-aware flight icons.** Takeoff plane on the origin field, landing plane on the destination field, swap arrows between them that rotate from left-right (row) to up-down (stack).
5. **One thin icon weight everywhere.** 1.5 on a 24 grid, round ends, rendered at 20 in nav and 24 in fields, coloured by `currentColor`. Lucide at stroke 1.5 reproduces it.

## Not measured

- Transparent header behaviour: not applicable; Booking's header is always solid and static. Nothing to measure on scroll threshold or transition.
- A "Shop travel" style hover dropdown: Booking has none, so hover-open and close delays, panel animation and menu keyboard behaviour could not be measured on this site.
- Register / Sign in hover tint: seen in the image, lives on a pseudo-element, values not read.
- Tooltip exact delay and easing: inferred from polling at about 40 to 170ms steps (about 400 to 450ms delay, about 150 to 200ms fade); not read from CSS.
- 390m bottom tab bar: seen in screenshots only; my fixed-element scan did not report it, so its position mode and sizes are not verified.
- The lower part of the 1440 currency list (rows after Macanese Pataca) was not captured; the in-modal scroll attempt did not move the list. Counts come from the DOM (6 suggested, 52 in all currencies).
- Currency picker keyboard navigation beyond Escape (arrow keys, focus trap) was not tested. Whether the pinned "U.S. Dollar" row moves when another currency is chosen was not tested (choosing would change the session).
- Icon matches to Lucide, Phosphor and Tabler are by measured weight and described shape; I did not render those sets side by side with Booking's in this pass.
- Avenir Next headings as Apple users see them: this Windows machine renders the system fallback.
- Hotel detail, guest form and sign-in page were not revisited; items 5 to 7 in section 7 rely on the 2026-11-11 captures in `references/deconstruct/booking-com/`. Signed-in account pages remain unseen.
- 390m results after this pass's search were not captured (covered on 2026-11-11).
