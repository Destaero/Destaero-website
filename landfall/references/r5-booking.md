# Deconstruction: Booking.com (https://www.booking.com)
Scope: round 5 narrow pass on (1) the "Why Booking.com?" value block, (2) merchandising rows and promo banners, (3) header spacing and currency trigger, (4) the palette by job, (5) the Help Center, (6) photography. Measured: 2026-11-21, at 1440 (desktop Chromium 1440x900) and 390m (phone emulation: iPhone user agent, touch, 3x scale, so 390m PNGs are 1170px wide).

Builds on `references/deconstruct/booking-com.md` (2026-11-11: layout, colors, results, detail, footer) and `landfall/references/r4-booking.md` (2026-11-21: header states, pills, currency picker, search card, icons, type). Nothing here repeats them except where a number is needed to answer Varun's round-4 feedback.

Conditions: headless Playwright passed Booking's silent challenge on every load (7 home loads, 6 help loads); no captcha, no block. Session geolocated to India, so destination rows are Indian cities and the flag is India's. Currency forced to USD. **Booking serves different home layouts per load (A/B):** three variants were seen at 1440 (one with Trending destinations, Explore India and Trip planner; one with Offers and "Get inspired"; one shorter). Sections below say which load they came from. Nothing booked, no search submitted, no sign-in. No code, images, copy or font files saved; text quoted below is only to identify what was measured.

Screenshots in `landfall/references/r5/booking/`:
home-1440-full, home-390m-full, sec-1440-why-booking-com, sec-1440-offers, sec-1440-get-inspired-for-your-next-tri, sec-1440-looking-for-a-ski-trip (and sec-1440-themed-ski), sec-1440-looking-for-a-beach-trip, sec-1440-browse-by-property-type, sec-1440-trending, sec-1440-explore-country, sec-1440-trip-planner, sec-1440-stay-at-our-top-unique-propert, sec-1440-deals-weekend, sec-1440-travel-more-spend-less, sec-1440-popular-with-travelers-from-in, sec-1440-up-to-50-off-stays-this-black- (hero), hover-1440-{trending-tile, property-type-card, deal-card}-{default, hover}, sec-390m-why-booking, sec-390m-find-your-next-stay, sec-390m-offers-promotions-deals-and-sp, sec-390m-explore-india, sec-390m-quick-and-easy-trip-planner, sec-390m-deals-for-the-weekend, sec-390m-travel-more-spend-less, sec-390m-popular-with-travelers-from-in, help-1440-{top, full, topic, article}, help-390m-{top, full, topic, article}.
Note: home-390m-full shows the fixed bottom tab bar once, mid-page (lesson 10); the per-section 390m shots have it hidden.

## Layout

- Home column stays 1108px (x 166 to 1274) at 1440. Every merchandising row is H2 + optional subline + content, with **32px between one section's last pixel and the next H2** (for example why-us ends y 903, next H2 y 935). No coloured bands between sections on desktop; white all the way to the grey footer.
- Section head: H2 24/700/32 near-black, subline 16/400/24 muted grey, then 16px to the content row (ski row: H2 y 1902, cards y 1978).
- Four card widths do all the work on desktop: **265** (4-up: 4x265 + 3x16 = 1108), **546** (2-up: 2x546 + 16), **357** (3-up, trending bottom row) and **171** (6-up: 6x171 + 5x16.4). Gutter is always 16px.
- **At 390m every section becomes a white panel on a grey page** (page ground rgb(245,245,245); panel white with a 1px rgb(231,231,231) border, full bleed, about 16px grey between panels, 16px inner padding). Rows turn into one-line carousels with the next card peeking. H2 drops to 20/700/28.

## Type (with the licence of each family)

Unchanged from r4: headings "Avenir Next" (commercial, not served, so Windows and Android see the system font), everything else the system stack (free), Blue Sans (proprietary) unloaded on home. New numbers from this pass:

| Use | Size / weight / line height | Colour |
|---|---|---|
| Campaign hero kicker | 20/400/28 (Avenir stack) | white |
| Campaign hero H1 text | 48/700/62 (the H1 element reports 24/700/32; the visible span inside is 48) | white |
| Campaign hero subline | 24/400/32 | white |
| Hero CTA | 16/600/24, action-blue fill, radius 4 | white |
| Section H2 | 24/700/32 desktop, 20/700/28 phone | rgb(26,26,26) |
| Section subline | 16/400/24 | rgb(89,89,89) |
| Value-prop title | 16/700/24 | rgb(26,26,26) |
| Value-prop line | 14/400/20 | rgb(26,26,26) (not muted) |
| Photo-tile city name (on image) | 24/700/32 Avenir stack | white, no text-shadow |
| Photo-tile country (on image) | 16/400/24 | white |
| Card title under photo | 16/700/24 | rgb(26,26,26) |
| Card meta (regions, property count, distance) | 14/400/20 | rgb(89,89,89) |
| Property-card type kicker | 12/400/18 | muted |
| Property-card location | 12/500/18 (10/500/16 on phone) | muted |
| Offer banner kicker | 12/400/18 | dark |
| Offer banner title | 20/700/28 Avenir stack (16/700/24 on phone) | dark |
| Theme chips | 14/500/20 | dark; active action blue |
| Help H1 | 32/700/40 desktop, 20/700/28 phone | dark |
| Help H2 | 20/700/28 | dark |
| Help list rows | 14/400/20 | dark |

## Color system (computed, counted on one full 1440 home load)

Values are evidence of how the jobs are split, not a palette to reuse.

| Job | Value | Where |
|---|---|---|
| Brand ground | navy rgb(0,59,149) (#003B95) | header band, score badges (27 on one page), help header |
| Action | blue rgb(0,108,228) (#006CE4) | search button, hero CTA, offer CTA, "Sign in" in banners, active chip text and 1px border, help active tab and its 2px underline, text links (no underline at rest) |
| Action tint | rgba(0,108,228,0.06) | active theme chip fill, selected currency row |
| Search frame / rating | yellow rgb(255,183,0) (#FFB700) | search frame (76 counted elements are the frame's gap cells), star icons (14px) |
| Text primary | rgb(26,26,26) (#1A1A1A) | 211 text nodes; body, titles, value-prop lines |
| Text secondary | rgb(89,89,89) (#595959) | 97 text nodes; sublines, meta, labels; also a grey deal badge fill |
| Text on photo / on brand | white | hero, tile names |
| Deal positive | green rgb(0,130,52) (#008234) | "Late Escape Deal" badge fill (white 12/400 text, padding 1px 4px, radius 4) |
| Deal price / urgency | red rgb(212,17,30) (#D4111E) | struck "was" price, 14/400 line-through, 12 per row |
| Quiet ground | rgb(245,245,245) (#F5F5F5) | value-prop cards, footer, 390m page ground |
| Border | rgb(231,231,231) (#E7E7E7), 1px | value-prop cards, offer and loyalty banners, help panels and list dividers, 390m panels |
| Field border | rgb(134,134,134) 1px | flight fields only |
| Elevation | `0 2px 8px rgba(26,26,26,0.16)` | property and deal cards, carousel arrows, wishlist hearts (59 elements); the only shadow on the page |

What the split says: **two blues with separate jobs** (navy = brand surfaces and badges, never clickable; bright blue = everything you can press or that is selected) and **one hot accent used for one job** (yellow = search, plus stars). Green and red appear only on prices and deal tags. There is no teal, no cyan, no gradient anywhere except the black scrim on photos. The calm comes from about 90% of the page being near-black or grey text on white.
Leak worth not copying: card anchors keep the browser default link colour rgb(0,0,238) (51 nodes); it never shows because inner elements set their own colour.

## Motion

- **Cards do not react to hover at all.** Default and hover image pairs for a trending tile, a property-type card and a deal card are pixel-identical (0 changed pixels); no lift, no zoom, no shadow change, no underline. Only the cursor changes. Card anchors declare `transition: all` but nothing changes.
- Carousels scroll on arrow click (easing not measured). No load or scroll animation on any merchandising row.

## Interactions

- Carousel arrows: 36x36 white circles, radius 50%, the shared shadow, sitting 16px outside the column (x 150 and x 1254). On 390m the arrow stays visible over the peeking card.
- Theme chips (Trip planner, Get inspired): pills 44 tall, padding 11px 16px, radius 9999, 4px apart. Active = 1px action-blue border + blue text (+ 6% blue tint); others have a transparent 1px border so nothing shifts on select. "More" with an up-down chevron collects overflow chips at 1440. On 390m the chips scroll sideways.
- Wishlist heart: 36x36 white circle, top right of the photo, 8px in, same shadow.

## Section anatomy

### 1. "Why Booking.com?" value block (all three desktop loads; phone too)
- **Placement: first block under the search**, 32px below the search's checkbox row (H2 at y 645, search bottom about y 600). It is the first thing after the search, before any deals.
- **1440:** H2 alone (no subline), then **4 cards in one row**, 265x210 each, 16px gaps. Card: ground rgb(245,245,245), 1px rgb(231,231,231) border, radius 8, padding 16, no shadow, not clickable.
- Card anatomy, top to bottom: a **64x64 colour illustration** (raster, drawn at roughly 2x to 3x and scaled down with `object-fit: scale-down`, so each sits at its natural aspect inside the 64 box), about 24px space, title 16/700/24 (one or two lines, 25 to 45 characters), body 14/400/20 in full-strength text colour (one or two lines, 25 to 45 characters). Left aligned.
- **Illustration style:** loose hand-drawn spot illustrations with grainy texture, in the brand's blue plus warm yellow and orange accents, one object each (a checked calendar with a pencil, a thumbs-up with a check badge, a desk globe with a flag, a support agent with a headset). Not line icons, not 3D, no background shapes.
- **Copy pattern:** each title is one concrete promise with a number where possible (pay later plus free cancellation; a review count; a property count; 24/7 support). The body line is one supporting fact. No CTA.
- **390m:** no H2; 3 items (the reviews item is dropped) as **full-width list rows** in a white panel: illustration 64x64 at the left (x 17), title 16/700/24 and line 14/400/20 to the right, row padding 16, rows 97 to 110 tall, 1px dividers.

### 2a. Offers banner ("Offers", one load)
- H2 + subline. One **horizontal banner card** 1108 wide, about 155 tall: white, 1px rgb(231,231,231) border, radius 8, padding about 16; left stack: kicker 12/400 (deal name), title 20/700/28 (a percentage-off promise, about 33 characters), one condition line 14/400 with book-by and stay dates (about 100 characters), CTA "Search deals" (action blue, 36 tall, padding 4px 12px, radius 4, 14/500 white). Right: a **104x104 square photo, radius 4**. No price.
- 390m: the same banner in a white panel; photo 64x64; title 16/700.

### 2b. Loyalty banner ("Travel more, spend less", every load)
- Same banner shell as Offers (1108 wide, 1px border, radius 8), with a 16/700 title, one 14/400 line, a filled blue "Sign in" button plus a text-only blue "Register" link side by side, and an **89x104 spot illustration** (gift box) at the right. Pattern: illustration-led banner, not photo-led.

### 2c. Campaign hero ("Up to 50% off", every load)
- Full-bleed 1440x434 campaign image (dark navy art with a product render), not a photograph of a place. Left stack inside the 1108 column: kicker with an end date, 48px headline (two lines), 24px subline with a book-by date, one blue CTA. The search frame overlaps the hero's bottom edge.
- 390m: the hero moves **below** the search as a rounded dark card (radius about 8, inset 16) with its own short CTA.

### 2d. Deals row ("Deals for the weekend")
- H2 + subline that names the exact dates. Carousel of property cards 265 wide, 406 tall, 4 visible: photo 265x212, white card with the shared shadow, radius 8, padding 8 below the photo. Data order: small loyalty tag (navy), name 16/700 (two lines max, ellipsis), location 12/500 muted, score square (navy, 24x24, white 12/400 number, three corners 4.4 rounded, bottom-left square) + score word 12/400 + review count, optional green deal badge, then a bottom-right price line: "2 nights" 12 muted, struck red was-price 14, current price bold. Prices print as "US$68".
- 390m: cards 197 wide, photo 197x158, 2 visible plus a peek.

### 3. Photo-tile rows
**Trending destinations (one load):** H2 + subline naming the audience ("for travelers from [country]"). **2 large tiles over 3 smaller ones**: top 546x274 (about 2:1), bottom 357x270 (about 4:3), 16px gaps, radius 8, 1px white border (invisible on white; it keeps the corner clean against the photo). Name 24/700 white, top-left, 16px in, with a **24x24 rectangular country flag image right after the name** (8px gap, square corners). A full-tile black scrim, `linear-gradient(0deg, rgba(0,0,0,.44) 0%, ... rgba(0,0,0,.78) 100%)`, darkest at the **top** where the label sits. No price, no count, no CTA; the whole tile is the link.

**Get inspired for your next trip (other load):** H2, theme chips row, then 2 large tiles 546x273 over 4 square tiles 265x265, radius 8. Labels at bottom-left: city 24/700 white over country 16/400 white, with a bottom scrim. 6 tiles per theme.

**Explore [country]:** 6-up carousel (10 cards), photo 171x137 (5:4), radius 8 on the wrapper, title 16/700 below, property count 14/400 muted ("3,645 properties"). 390m: 128x103.

**Quick and easy trip planner:** H2 + subline, 7 theme chips, then the same 171x137 card with "415 km away" as the meta line (distance from the visitor).

**Themed trip rows ("Looking for a ski trip?", "...beach trip?"):** 4-up carousel of 265x212 photos (5:4), radius 8, title 16/700, then a 14/400 muted line listing 3 sub-areas separated by bullets plus "and more" (up to 66 characters, wraps to 2 lines). 7 to 9 cards.

**Browse by property type:** 4-up carousel, 265x212 photos (5:4), radius 8, label only (16/700, one word: Hotels, Apartments, Resorts, Villas). No subline, no counts on this load (the 2026-11-11 pass saw counts). Photos are **interiors or exteriors of real properties** in daylight.

**Stay at our top unique properties:** property cards like the deals row but no price: type kicker + yellow stars + a small yellow "thumbs" icon, name, location, score.

### 4. Link directory ("Popular with travelers from [country]")
Underline-free tab pills (active: 1px blue border pill), then a 5-column grid of 12/400 links, 25 visible plus "Show more" with a plus icon. Unchanged from 2026-11-11.

### 5. Header (for Varun's spacing and size notes)
- Row 1 at 1440 (y 12 to 60): logo 144x24 at x 182; right group of 48px-tall text buttons with padding 8px 12px and **8px between buttons**, so text-to-text spacing is 32px: USD (55 wide), language flag (48), help (48), "List your property" (154), then Register (76x36) and Sign in (68x36) as white buttons 7 to 8px apart. Nav text is **16/500** for the four text buttons and **14/500** for Register, Sign in and the product pills.
- Row 2: pills 44 tall, padding 11px 16px, **4px apart**, so label-to-label spacing is 36px including the 20px icon and 8px icon gap.
- **Currency trigger: code only, "USD", no flag, no symbol.** The flag beside it is the **language** trigger: a 24x24 round flag image. So the "USD plus flag" look Varun saw is two separate buttons side by side, code then flag, 8px apart. The footer repeats the pair the other way round (round flag, then "USD", about 36px apart) as two 48px buttons. Prices on cards always carry the country prefix "US$".
- Help Center header (secure subdomain): one 72px row, no product pills; "List your property" becomes a 1px white outlined button. 390m: a plain navy bar with a centred "Help Center" title and no logo.
- 390m home: fixed bottom tab bar now measured: `nav`, position fixed, bottom 0, 390x60, white, shadow `0 0 12px rgb(206,206,206)`, 3 items (Search, Saved, Sign in) each a 24x24 icon over a 10/400/16 label; active item in action blue.

### 6. Help Center (header help icon, "Customer support")
Reached at `secure.booking.com/help`. Three levels, all on one centred 1072px column (x 184 to 1256).
- **Home:** text breadcrumb (12/400), then a **"Stay safe online" notice** (1072x94, white, 1px border, radius 8, padding 8, an orange-brown circled "i" icon, bold title, 2-line warning that the company never asks for payment details by phone, email or chat, collapse chevron). H1 32/700/40 + 16/400 muted subline (24/7). **Contact panel** (1px border, radius 8, padding 16): two side-by-side options, each a 24px line icon (chat bubbles, phone) + 16/700 title + 14/400 muted line; under them a full-width 48px action-blue "Sign in" button and a centred 16/500 blue text link "Continue without an account".
- **FAQ block:** H2 20/700, then one bordered panel (radius 8): a **tab bar of 7 products, each a 20px line icon stacked over a 14/500 label**, tab 76 tall; active tab in action blue with a **2px action-blue underline** (`::after`, bottom -1px); then **10 topic rows** (Cancellations, Payment, Booking details, ...) as full-width links: 52px tall, padding 16px 24px, 14/400 dark, 1px dividers, right chevron. Flights tab and others swap the topic list in place.
- **Topic page** (`/help/faqs_list/<id>/<slug>`): breadcrumb (Help Center link in blue > Frequently asked questions), H1 = topic name 32/700, then a bordered list (radius 4) of **5 question rows** with chevrons, then H2 "More help" with 2 rows (sign in for help with a booking; help with something else).
- **Article page** (`/help/faq/<id>/<key>`): same breadcrumb, H1 = the question 32/700/40, answer as plain 14/400/20 paragraphs at **max 700px wide**, then the same "More help" panel. **No search field anywhere, no "was this helpful?" vote, no related articles, no contact form, no images.**
- 390m: same order and components at full width (16px gutters); H1 20/700; product tabs scroll sideways inside the panel and clip mid-word at the edge; footer columns become accordions (14/500 headings).

### 7. Photography
- **Destination photos are documentary, not glossy:** real street scenes with crowds, signage, overcast or golden-hour light, horizon often low. Source sizes are small: 600x600 for trending tiles shown at up to 546x274, 600x300 for wide tiles, 170x136 for 171x137 cards, 800x534 for themed rows shown at 265x212, 263x210 for property types. So photos are shown at about 1x on desktop and look soft on retina; quality comes from subject and light, not resolution.
- Treatment: `object-fit: cover`, radius 8 on the wrapper (the img itself is 0), no filters, no duotone, no overlays except the black scrim on tiles that carry text. Text on photos is always white bold with the scrim, never a text-shadow.
- Ratios in use: 2:1 (large tiles), 4:3 (trending bottom row), 1:1 (inspired small tiles, offer thumb), 5:4 (all under-photo cards).
- Property-type and property cards use property-supplied photos (bright interiors, pools), which are visibly more saturated than the destination set.

## Signature techniques (rebuildable from scratch)

1. **Value block as the first row after search.** Four equal cards (grey #F5F5F5 ground, 1px light border, radius 8, padding 16, no shadow, not links), each a 64px colour spot illustration, a 16/700 promise with a number in it and a 14/400 one-line proof; on phones a bordered list of rows with the illustration at the left. For Landfall: commission one illustration set in Landfall's palette (or a consistent 64px illustrated mark), and write four concrete promises (for example price shown is the price you pay, flights and stays in one trip, free cancellation where offered, real help). Not three icon cards (anti-slop); four, with illustrations.
2. **Banner card for every promo.** One shell (full column width, white, 1px border, radius 8, 16 padding) carries offers, loyalty and seasonal deals: small kicker, 20/700 headline with a percentage, a condition line with real dates, one blue CTA, a small square photo or spot illustration on the right. The "30% off" message lives here and in the campaign hero, never as a floating badge.
3. **Photo tiles with a full-height scrim and a flag.** 2-over-3 (or 2-over-4) mosaic, radius 8, an 8-stop black gradient from 0.44 to 0.78 alpha, white 24/700 name top-left with a 24px flag after it; the tile itself is the link and does not animate.
4. **Two blues, one hot accent, two deal colours.** Navy for brand surfaces and score badges; a brighter action blue for every pressable and selected thing (plus a 6% tint for selected grounds); yellow only for the search frame and stars; green for deal tags; red for struck prices. Everything else is near-black and one grey on white. For Landfall: pick one deep brand colour and one action colour with a clear lightness gap, and drop decorative teal and cyan.
5. **A three-level help center with no search.** Home (safety notice, contact panel, product-tabbed topic list), topic (question list), article (H1 question, 700px answer, "More help"). Rows are 52px with chevrons and hairline dividers inside one bordered panel. Landfall can beat it by adding a search field and a "was this helpful?" vote.

## Not measured

- Home layout varies by load (A/B). The Trending destinations, Explore, Trip planner measurements come from one load; Offers and "Get inspired" from another. A load with all of them together was never seen, so the exact section order is per variant.
- The Why Booking.com card titles count 4 at 1440 and 3 at 390m; whether the phone always drops the reviews item was seen on one phone load only.
- Property-type card count: the DOM held 24 label nodes (possibly duplicated for the carousel); the number of distinct types was not verified. Counts per type did not show on this load.
- Carousel scroll easing and arrow timing; keyboard behaviour of the help tabs; theme chip transition.
- Help: "Continue without an account" and "Sign in" were not followed (contact flow); the phone tab overflow was seen, not measured for scroll snapping. Other product tabs on the help home were not opened.
- Photography resolution on retina: inferred from natural image sizes, not viewed on a 2x screen.
- Avenir Next headings as Apple users see them: this Windows machine renders the system fallback.
- Expedia's flag-plus-currency trigger and its palette are outside this file; see the Expedia deconstruction for those.
