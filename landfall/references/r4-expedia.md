# Deconstruction: Expedia (https://www.expedia.com)
Scope: round 4 narrow pass on header, product menu, currency selector, search card, icons, type and the trust details of the booking flow. Written 2026-11-21. Measured at 1440 and 390, from captures dated 2026-11-11.

## Read this first: live capture was blocked

- On 2026-11-21 expedia.com answered every automated request with HTTP 429 and a "Bot or Not?" human check. That covered headless Playwright, a visible Playwright window and a server-side fetch. Nothing was bypassed. No computed styles could be read live today.
- Everything below therefore comes from three sources, each labelled where it matters:
  1. **[r3]** Measurements already in `references/deconstruct/expedia.md` (2026-11-11, computed styles, India geo, logged out). They are not repeated here, only cited.
  2. **[px]** New pixel measurements I took today from the 2026-11-11 screenshots (bounding boxes and colours sampled from the PNGs). These are exact for size and colour, but they are not computed CSS. Font sizes inferred from cap height are marked "est".
  3. **[web]** Public sources, stated as such.
- Screenshots: `landfall/references/r4/expedia/`. The `*-from-r3.png` files are copies of the 2026-11-11 captures, renamed for this scope. The `zoom-3x-*.png` files are 3x enlargements of rows in those captures, for choosing an icon set. No site code, icon files, images or font files were saved.

## Layout

### 1. Header

| Measure | 1440 | 390 |
|---|---|---|
| Height | 72px, white (y 50 to 122) [px] | about 56px, white [px] |
| Above it | 50px near-black locale strip #0C0E1C (geo suggestion) [px] | same strip, wraps to 2 lines |
| Bottom edge | 1px hairline/shadow #D0D2D4 at y 122, then the photo starts at y 123 [px]; shadow `rgba(12,14,28,0.08) 0 2px 12px` [r3] | same |
| Over the photo? | **No.** The hero photo starts below the header. Header is solid white at the top of the page. [px] | No photo at all at 390 |
| On scroll | **Static, not sticky.** In the scrolled capture (`search-field-active-popover-1440-from-r3.png`, about 70px down) the header has scrolled up with the page. There is no scrolled state, no threshold and no transition. [px, r3] | Static |
| Content | Logo 126x25 at x 120; "Shop travel" + chevron at x 279; right cluster USD+flag (x 841), List your property (x 935), Support, Trips, inbox icon (20x20 glyph), Sign in (right edge x 1320) [px] | Logo left, one account icon right that opens a combined menu [r3] |

Nav items at rest: 14px est (cap height 10px, word box 13px with descenders) weight 500, navy #191E3B, no box, no underline, no background [px]. Item gap about 32px.
Hover and current states on header items: **not measured**. They were not captured on 2026-11-11 and the site blocked capture today. The one hover-layer value known is on buttons: a `::before` state layer of #0E3672 [r3]. No header item shows a "current" style at rest on the homepage.

What this means for Landfall: Expedia does not make its header transparent over a photo. Varun's transparent-at-top header is his own call, not a pattern copied from Expedia. Priceline or Booking.com may provide that reference.

### 2. "Shop travel" product menu

- Trigger: text "Shop travel" plus a small chevron, 14px est 500 navy, no box at rest or when open (the open capture shows the trigger unchanged) [px].
- Opens on **click** [r3]. Hover opening, hover delays, close behaviour and keyboard handling are **not verified** (live site blocked).
- Panel [px]: 375px wide (x 262 to 637), white, top edge at y 116 (6px above the header's bottom edge, so it sits over the header line), bottom corners about 16px radius, soft shadow, left edge hairline #F6F6F7.
- Contents [px, r3]:
  - 6 product rows on a 56px pitch: Stays, Flights, Cars, Packages, Things to do, Cruises. Each has a 24px line icon (glyph about 22x20, navy #191E3B) at x 287, i.e. 24px left padding, and a label 14px est 400 navy at x 322 (12px icon-to-label gap).
  - 1px divider #DFE0E4 across the full panel width.
  - 4 text-only rows on about a 50px pitch: Deals, Groups and meetings, a magazine, a loyalty card (the last is out of scope).
- Product names: the accommodation product is called **"Stays"** everywhere (tabs, menu, results segmented control "All stays / Hotels / Homes"). "Hotels" appears only as a sub-filter. This supports Varun's rename. Its icon is a **building** in the menu and a **bed** in the search tabs.
- At 390 there is no separate Shop travel menu. A "Shop travel" row with a search icon sits inside the single account panel (about 366 wide), next to Support and the language, currency and country row [r3, px: `menu-390-from-r3.png`].

### 3. Currency, region and language

- Trigger at 1440 [px, `zoom-3x-header-right.png`]: **"USD", a small grey dot separator, then a US flag** about 20x13 (rectangular, no rounding seen). 14px est 500 navy. It shows **no currency symbol and no country name**. It is the first item of the right cluster.
- At 390 [px]: inside the account panel, one row reading "English · USD · US" plus the flag. Here the country code does appear (as "US").
- The picker itself: **not seen** in either pass. A public Expedia display-settings page names three separate settings, **Region, Language and Currency**, under a "Display settings" heading. It warns that changing region can affect rewards, and says trip information stays on the regional site you booked on [web]. Layout, search, grouping and row format of the picker are unverified.
- What Expedia says about the charged currency [r3]: the hotel checkout price card states "Total (USD)", splits "Pay today" from "Due at property", and gives the at-property amount in local currency (for example EUR 32.00). The flight review rail carries a currency note under the total. One currency is charged and the local amount is only shown for reference.
- For Landfall (Varun asked for "$" plus the country): Expedia's trigger is code plus flag only. A trigger that reads "$ USD · United States" or "US$ · US" with a flag would go one step past Expedia's. Keep Expedia's rule: say which currency is charged at the price total.

### 4. Search card

1440 [px plus r3]:
- Card 1200 wide, white, radius 16, hairline border, overlapping the hero photo. Height 268 on Stays and about 320 on Flights (it grows by the extra row; content below shifts down 52px).
- **Product tabs sit inside the card at the top**, centred as a group. Each tab is 96 wide by 110 tall: an illustration (art about 41x32 inside a 48 box), then the label 14px est 500 below it.
  - Selected tab: label in blue #1668E3 plus a **2px #1668E3 underline the full 96px tab width**, sitting on a full-width hairline that separates the tab row from the form.
  - Unselected tabs: navy label, no underline. Icons stay in colour in both states.
- Fields: one **pill-shaped bar** (full radius, white, soft shadow, inner content 1123x48). Segments are separated by 1px vertical dividers.
  - Each segment: 24px navy line icon, then the value 16px est 400 navy (placeholder grey, for example "Where to?"). No visible label at 1440.
  - **Segment states** [px]: active/open = the segment turns into an inner pill filled **#EFF3F7** (travellers popover open); focus = a **2px blue ring** (about #1668E3) around the segment's inner pill.
  - Search button: **inside the bar's right end**, blue #1668E3 pill 82x48, white "Search" 16/500.
- Switching Stays to Flights [r3, px]: the URL stays `/`. A row of 2 text dropdowns appears above the bar: "Roundtrip" with a small swap glyph and "Economy" with a seat glyph, 14px est 500 navy plus chevron, no box. The bar becomes: leaving from (takeoff icon), a **swap circle** (36px est, hairline outline, blue arrows) straddling the from/to divider, going to (landing icon), dates, travellers, Search. Under the bar the checkbox "add a flight" becomes "add a stay".
- The travellers popover anchors under its segment: 375 wide, radius about 16, stepper rows with circular +/- buttons (minus greyed at minimum), and a blue "Done" pill [r3, px].

390 [px, `header-search-390-from-r3.png`]:
- Tabs become a sideways-scrolling row. Illustrations are about 40x33. The 4th tab is cut off as a scroll cue. The selected tab has the blue label and underline.
- The fields stack as **separate outlined boxes, 342x48**, border about #CDCED4, radius about 8. Destination shows the icon plus placeholder only. Dates and Travelers show a **12px est label above a 16px est value**.
- A full-width blue Search pill 342x48 comes after the checkbox.

### 5. Icons (style, and the open set that matches)

Expedia runs **two icon tiers**:

1. **Product illustrations** on the search tabs only (bed, plane, car, plane with luggage and car, ticket, ship), shown in `zoom-3x-product-tabs.png`.
   - Flat, no outlines, 3 tones of blue: #337197 mid, #94B6CC light and navy #191E3B, plus a **small yellow accent "spark"** (sun, motion ticks, a window light).
   - About 48px, never recoloured on select.
   - The public Expedia brand site describes this rule: minimal lines, flat, no perspective, and add a "spark" when an icon feels unbalanced [web].
2. **UI glyphs** everywhere else: menu, fields, nav, roundtrip, cabin and inbox. See `zoom-3x-shoptravel-icons.png`, `zoom-3x-flight-fields.png`, `zoom-3x-date-traveler-fields.png` and `zoom-3x-stay-fields.png`.
   - Single colour navy #191E3B, **outlined** (unfilled shapes), drawn on a 24px grid. Measured glyphs: pin 16x20, calendar 20x20, person 16x18, takeoff 21x19, menu plane 21x20, menu building 23x19.
   - Stroke about 2px at 24px, matching a regular weight. Corners are small but softened, not hairline-sharp. Terminals are flat.
   - Details: the calendar has a small filled day-square. The person is a hollow circle head over a hollow shoulder arc. The pin is a teardrop with a hollow centre dot. The plane in the menu is a hollow top-view plane at 45 degrees. Takeoff and landing are planes over a ground line. The stays glyph is a hollow multi-storey building with window cells.
   - Small glyphs (roundtrip, seat) drop to about 12 to 14px next to 14px text.

**Closest open set: Material Symbols Outlined** (Google, Apache 2.0), at FILL 0, weight 400, grade 0, optical size 24. The glyphs match almost one to one:
- `flight_takeoff`, `flight_land`, `flight`
- `location_on`, `calendar_today` or `event`, `person`
- `swap_horiz`, `sync_alt`, `airline_seat_recline_normal`
- `apartment` or `domain`, `bed`, `directions_car`, `local_activity`, `directions_boat`
- `chat`, `search`, `arrow_forward`, `expand_more`

Use **Material Symbols Rounded** with the same settings for the same shapes with softer terminals. That is the better choice if Landfall wants "Expedia-grade but ours". The variable font's FILL axis also gives a filled state for selected tabs without a second icon set.
- Phosphor (Regular) is a distant second. It has a thinner 1.5px-feel stroke and its own plane and bed shapes, so it reads lighter and more editorial than Expedia.
- Lucide and Tabler use 2px rounded geometric strokes that are close in weight, but their plane is a side-profile line drawing. They lack a takeoff/landing pair with a ground line, so the flight family would not match.

For the tab illustrations no open set matches. To rebuild the technique: take the Material Symbols shapes, layer a FILL 1 copy in a light brand tint under a FILL 0 copy in the brand's dark ink at 40 to 48px, and add one warm accent dot or tick per icon. That keeps it in Landfall's own colours.

## Type (with the licence of each family)

| Role | Family | Size / weight | Source | Licence |
|---|---|---|---|---|
| Hero line, promo banner titles, sale and value-prop titles | Reckless (custom XPD cut), serif | 36/40 400 hero and banner, 28/32 400 cards | r3 | Commercial; the brand cut is custom to Expedia. The retail Reckless is from the Displaay type foundry. |
| All product UI | Centra No2, system sans fallback | below | r3 | Commercial. Whether the retail family matches Expedia's cut was not verified. |
| Header nav, Shop travel, currency | Centra No2 | 14 est / 500 | px | |
| Shop travel menu rows | Centra No2 | 14 est / 400 | px | |
| Product tab labels | Centra No2 | 14 est / 500 (selected: blue) | px | |
| Field values | Centra No2 | 16 est / 400 | px | |
| Field labels (390 stacked fields) | Centra No2 | 12 est / 400 | px | |
| Trip type and cabin triggers | Centra No2 | 14 est / 500 | px | |
| Section H2 | Centra No2 | 28/32 500 (20 at 390) | r3 | |
| Detail H1 | Centra No2 | 36 / 500 | r3 | |
| Result card name | Centra No2 | 20/24 500 | r3 | |
| Prices | Centra No2 | flight card 20/500; nightly 16/400; total 16/500; fare sheet 28/500 | r3 | |
| Badges, notes | Centra No2 | 12/16 500 badges, 12/16 400 notes | r3 | |
| Buttons | Centra No2 | 16/20 500 | r3 | |

Letter spacing is normal throughout, and there are no uppercase labels [r3]. The technique: one geometric-humanist sans with only 400 and 500 for all product UI, and the serif reserved for marketing lines. The serif never appears in a field, price or button. One public source also lists a brand primary face for H1 on the careers site. It does not apply to expedia.com.

## Color system

Evidence only. Navy #191E3B text and icons; action blue #1668E3 (Search, selected tab, links, focus ring); green #227950 for value; tint #EFF3F7 for the active field segment and soft panels; hairlines #DFE0E4 and #D0D2D4. Tab illustrations add #337197 and #94B6CC plus yellow. [px, r3]

## Motion

Not observable today. From readable stylesheets [r3]: transitions of 0.15 to 0.3s, ease-in or linear, colour and size only. No scroll-linked header, no load choreography. Menu and popover open animations were not timed.

## Interactions

- Shop travel: click to open, anchored panel, 375 wide [r3]. Hover opening is unverified.
- Field segments open anchored popovers. The open segment turns into a tinted inner pill [px].
- At 390 a single account panel holds every header utility, including the language, currency and country row [r3].
- Dialogs write to the URL so Back closes them [r3].

## Section anatomy

- Header: white 72px static bar, logo, text-only product menu trigger, right utilities, no boxes on items. At 390: logo plus one account icon.
- Search card: white radius-16 card overlapping the photo; illustrated product tabs with a full-width underline on the selected tab; one pill bar of icon segments with the Search pill inside it. At 390: scrolling tabs, stacked outlined 48px fields with small labels, full-width Search.

## Experience: what makes it feel trustworthy and premium (rebuildable)

1. **One price stack everywhere** [r3]. Discount badge (green, radius 4, 24 tall), then unit price 16/400 with its qualifier ("nightly", "per traveler"), then strikethrough reference plus total 16/500, then a 12px line "Total with taxes and fees". A red 12px scarcity line goes below when relevant. The qualifier is never left off.
2. **Price-model teaching at first contact** [r3]. On the first visit to stay results, a 480px modal (illustration, one serif statement that prices include taxes and fees, a "Got it" pill and a "Learn more" link) appears once. After that the cards are read correctly.
3. **Price insight banners with a reason** [r3]. A tinted strip with an icon, one bold verdict ("price is typical" or "better than expected") and one line of evidence ("N% lower than the typical fare"), plus a details link. Shown on the flight review page and above room choices.
4. **Choices as price deltas** [r3]. Return flights, fare upgrades, cancellation policy and extras are radio options labelled "+$0", "+$58", "+$22". The total updates in place, so nothing about cost is hidden behind a step.
5. **Commitment reassurance at the button** [r3]. "You will not be charged yet" under every Reserve. A free-cancellation-window card under the review rail. "Reserve now, pay later" sub-lines on rates.
6. **Checkout honesty** [r3]. A minimal header (logo plus Share only). Form left, sticky summary right. The summary shows the room's beds, sleeps and area, the cancellation status as a link, nights times rate with the discount explained, taxes, the local tax due at the property, "Total (USD)", and Pay today versus Due at property with the local-currency amount.
7. **Verified, structured reviews** [r3]. Score as "9.0/10" with a word, a verified-review count, 3 to 4 category scores, an AI summary with mention counts and a disclosure line, and per review the traveller type, stay length, a "Verified review" tag and the property's reply.
8. **Sign-in that asks for little** [r3]. One page for sign in and sign up, with no site header and a centred 448 column. Email first, then a 48px Continue pill, then 3 outline pills for social sign-in, and a consent line.

## Signature techniques (rebuildable from scratch)

1. **Two-tier icons.** Flat 3-tone illustrations with one yellow spark, only on the product tabs (48px). Navy outlined 24px glyphs everywhere else. Rebuild with Material Symbols (Outlined or Rounded, weight 400, opsz 24) for glyphs, and layered FILL 1 tint under FILL 0 ink for the tab art in Landfall colours.
2. **Tabs inside the card, underline across the whole tab.** Icon above a 14/500 label. The selected tab gets a blue label and a 2px underline the full tab width (96px), sitting on a full-width hairline that divides tabs from form. The form below swaps in place with no navigation.
3. **One pill bar with the button inside.** Segments divided by 1px rules, each a 24px icon plus a 16px value. The active segment becomes an inner tinted pill (#EFF3F7 role), focus is a 2px action-colour ring, and the Search pill (48 tall) is nested in the bar's right end. At 390 the bar breaks into stacked 48px outlined boxes with a 12px label over a 16px value.
4. **Quiet chrome.** The header is white, static and text-only. Nav items have no boxes. The product menu is a plain 375px list with 24px glyphs on a 56px row pitch and one divider. All the colour on the first screen comes from the photo, the tab art and one blue button.

## Not measured

- **Everything live on 2026-11-21.** HTTP 429 bot check on headless and visible Playwright and on a server fetch. No computed styles were read today, and no new screenshots of the live site exist.
- **Header hover and current states** (box, underline or colour), header behaviour on other pages, and whether any page uses a transparent header.
- **Shop travel hover opening**, open and close delays, animation and keyboard behaviour (arrow keys, Escape, focus return).
- **The currency and region picker itself** (modal or dropdown, list layout, search, grouping, row format). Its three settings (Region, Language, Currency) come from a public Expedia page, not from seeing the picker.
- **Font sizes marked "est"**: inferred from cap height in screenshots, not computed. Line heights for those rows are unknown.
- **Icon stroke weight** was judged from 1x screenshots enlarged 3x, not from vector files. Glyph sizes are exact to the pixel. Stroke is about 2px, give or take half a pixel.
- **Geo**: the 2026-11-11 session was placed in India. The structure holds, but a US first visit was never seen.
- 390 captures come from desktop Chromium at 390px, not a touch device.
