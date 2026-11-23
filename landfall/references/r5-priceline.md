# Deconstruction: Priceline (https://www.priceline.com)
Scope: round 5, narrow pass on palette, promo and deal blocks, value propositions, header details, help center and photography. Measured: 2026-11-21. Live pages could not be loaded in this pass (see the access log), so every value below comes from pixel measurements on today's earlier captures (r4, 1440x900 and 390x844, same homepage design) and the 2026-11-11 captures (results, checkout), cross-checked against the computed styles recorded in those two files.

Builds on `travel-booking/references/deconstruct/priceline.md` (2026-11-11) and `landfall/references/r4-priceline.md` (2026-11-21, morning). Anything those files measured is referenced, not repeated. Screens: `landfall/references/r5/priceline/`. Values are evidence, not for reuse. No code, images, text or font files were saved; marketing copy is described, not quoted. Only UI labels (button verbs, tab names) are named.

## Access log (read first)

1. Homepage at 1440, one plain load: HTTP 403 with the HUMAN (PerimeterX) "Press & Hold" check (`blocked-home-1440.png`). I stopped there for the homepage and did not retry with another browser identity, so **no 390 load either**.
2. Help center: `help.priceline.com` answers 301 to `www.priceline.com/penny?askPrompt=...` (the AI assistant page with a prefilled booking-help prompt), which answered 403 with the same check (`blocked-help-1440.png`). Stopped.
3. No further page loads. Nothing was pressed, typed or submitted.

What this means: every number here is **measured from screenshots** (pixel sampling and edge detection, exact at 1x) or **taken from computed styles recorded earlier today and on 2026-11-11**. Computed values I could not re-read today (font sizes inside the promo tiles, shadows, radii of new blocks) are marked "est." and should be treated as estimates. The `from-r4-*` and `from-r3-*` files in the screens folder are crops of those earlier captures, made for this pass.

## 1. Palette (which color does which job)

Priceline runs **one blue hue in five lightness steps** (all at oklch hue 252 to 259) plus three functional colors. There is **no teal and no cyan anywhere** in the product UI. That is the most direct answer to Varun's "blue, teal, cyan" note: the polish comes from one disciplined hue family, not from several blues.

Conversions below were done in Chromium from the oklch/lab tokens recorded in the earlier passes, then confirmed against pixels in the screenshots.

### Blue family
| Role | Value | Where it appears |
|---|---|---|
| Action blue | oklch(0.5538 0.2189 259.4) = **rgb(0,104,239)** | Every primary button (Find Your Hotel, Send Link, Send me deals), campaign "Learn more" and "Book now" pills, the sliding tab underline, all text links, field and menu icons, utility pill text, back-to-top button, the hero's big blue blob, the "express" half of the deal wordmark. Sampled flat rgb(0,104,239) on all of them. |
| Blue pressed / hover text | **rgb(0,68,153)** | Utility pill text on hover; the "deal" half of the deal wordmark. |
| Pale blue tint | **rgb(232,242,255)** (primary-3) | Tab hover fill, the 48px circles behind trust and help icons, the hero's pale second blob, the cross-sell promo cards in the results rail. |
| Heading navy | oklch(0.3753 0.1415 258.42) = **rgb(0,60,138)** | Section headings such as the weekly deals heading; regular (undiscounted) nightly price on results cards. |
| Hero navy | oklch(0.3195 0.118 257.95) = **rgb(0,47,109)** | Home H1 only. |
| Ink navy | oklch(0.208 0.0622 252) = **rgb(0,24,51)** | Body ink: nav links, field values, trust tile titles, menu rows, the "Great for groups" ribbon, the struck original price digits; and as a **ground**: the campaign strip above the header and the campaign band. |
| Footer base | **rgb(0,24,50)** | Bottom footer band. |

### Neutrals
| Role | Value | Where |
|---|---|---|
| Page and card ground | white (nav bar rgb(254,254,254)) | Whole page; the home page has no tinted section bands except the footer. |
| Footer ground | **rgb(247,247,247)** | Main footer band. |
| Results search band | **rgb(230,233,236)** | Grey band under the header on results. |
| Hover fill | **rgb(237,240,243)** | Nav link hover pill, utility pill hover, menu row hover. |
| Theme pill | **rgb(230,233,236)** fill, near-black text | Grey type badges on results (Apartment, Luxury). |
| Label slate | oklch(0.5029 0.0597 249.09) = **rgb(73,103,133)** | Field labels, "Total" and taxes lines, app block body text. |
| Footnote slate | **rgb(79,111,143)** | The fees line under the search button. |
| Hairlines | rgb(224,229,234) pill and card hairline (0.8px); field border token rgb(192,202,213) (renders as about rgb(217,223,230) at 0.8px); nav bottom line drawn as a shadow, renders rgb(205,210,216); card edges about rgb(214,214,214) to rgb(225,225,225). | |
| Black | **rgb(0,0,0)** | Some section headings (the destination tiles heading) and the deal card titles. Priceline mixes pure black and navy headings on the same page; that inconsistency is not worth copying. |

### Functional colors
| Job | Value | Where |
|---|---|---|
| **Savings and booking = green** | oklch(0.6394 0.2175 142.5) = **rgb(0,170,0)** | Discounted nightly price (32/700), the "Off" amount, the VIP-only discount line, "You pay today" at checkout, the bundle strip icon, and every booking button on results and detail (Choose your room, Book). Search buttons stay blue; anything that commits money or shows money saved is green. |
| Bundle tint | **rgb(208,241,172)** | Pale lime fill of the Bundle + Save strip in the search card. |
| Strike-through | digits rgb(0,24,51), 12/700, line **rgb(204,0,0)** | The original price above a discounted price: navy text with a **red strike line**, which looks slightly tilted, rising to the right (est. from pixels, not verified in CSS). `from-r3-results-deal-price-1440.png`. |
| Review score | **rgb(240,111,32)** chip, white 14/700 numeral | Score chips on results, detail, checkout. |
| Popularity | fill **rgb(254,242,231)**, text orange-brown (about rgb(196,100,41), antialiased sample) | "Top Booked" pill. |
| Scarcity | fill **rgb(251,235,235)**, deep red text | "few rooms left" line on results. |
| Membership | VIP coin badge (blue circle, yellow-green lettering) | Header Sign In pill, VIP lines. |

### Campaign colors (promo art only)
- Campaign grounds are ink navy rgb(0,24,51). Tile art uses gradients from **saturated purple (about rgb(120,34,144))** or **vivid blue (about rgb(18,74,217))** at the top into near-black navy (about rgb(10,6,16)) mid-tile, under a photo cut-out at the bottom.
- Deal card product badges: an iridescent circle, purple (about rgb(60,25,77)) through blue (about rgb(14,113,180)) to near black, with a white line icon.
- The purple only appears inside campaign art and those badge circles, never in UI controls.

## 2. Promo and deal blocks

Order on the home page today (1440): campaign strip, header, hero (H1, search card, campaign art right), **campaign band**, **deals row**, **destination tiles on sale**, **app block plus My Trips and Help Center cards**, **email offer**, **partner promo row**, **trust tiles**, display ad, SEO city grid, footer. See `from-r4-*` crops.

### 2a. Campaign strip (above the header)
- Full-bleed, 52px at 1440 (86px at 390, 3 centered lines), ground rgb(0,24,51), white 14/500 text with a bold lead-in label, an underlined link at the end. One message, centered.

### 2b. Campaign band ("percent off" block): `from-r4-campaign-band-1440.png`, `from-r4-campaign-band-390.png`
- Container: x 112 to 1328 (1216 wide), **532 tall**, ground rgb(0,24,51), large radius (about 24 est.). Sits directly under the hero.
- Left column (x 112 to 409, about 297 wide): campaign wordmark art (chrome-effect lettering, an image), a 16/700 white subline, and a **pill button 198x40**, fill rgb(0,104,239), white 14/700 label, fully round.
- Right: **3 portrait tiles**, each **295x500**, 8px apart, inset 15 to 16px from the band's top and bottom and 18px from its right edge; tile radius about 16 (est.).
- Tile anatomy, top to bottom: a gradient ground (purple or blue into near-black); a centered **percentage headline** in white, about 32/700 (est.), with a product line under it about 22/500 (est.); one tile adds a 2-line 14/500 benefit line; the lower half is a **photo cut-out** (a lit street at night, swimmers underwater, a coastal town behind a credit card) that bleeds into the gradient with no hard edge; a **"Book now" pill bottom left, 87x32**, rgb(0,104,239), white 12/700, inset 16px from the tile's left and bottom.
- Discount language is always "Save up to N%" plus the product, or "Save N%" plus a member condition. No strike-through prices in this block, no countdown timer.
- 390: the band keeps its navy ground and radius; the wordmark, subline and a full-width pill stack centered on top; the tiles become a **sideways row**, each about 288 wide, the next one peeking at the right edge.
- Whether the tile headlines are live text or baked into the images was not verified (the DOM could not be read today).

### 2c. Deals row ("Deals this week"): `from-r4-deals-row-1440.png`
- Heading 32/700/40 navy rgb(0,60,138), then **3 cards 388 wide, 12px gaps** (x 112, 512, 912), no card border or shadow: the card is the photo plus text.
- Photo **388x217** (about 16:9), radius about 16. A **75px round product badge** sits on the photo at about 22px from its top-left corner: iridescent purple-blue fill, white outlined product icon (car, ship, tickets), same line style as the search tab icons.
- Text stack under the photo: kicker 12/500 (product name, slate-black), title 20/700 black carrying the offer ("VIPs save up to N%", "Extra N% off" style), body 14/500 up to 2 lines, then a 14/500 blue text link (Learn more or Book now). No buttons, no prices.
- 390: cards become a sideways row, about 330 wide, the next card peeking.

### 2d. Destination tiles on sale: `from-r4-destination-tiles-1440.png`
- Heading 32/700/40 black. A row of square photo tiles **188x188, 12px gaps**, radius about 16, place name 14/700 black, region 14/500 slate under it. 6.5 tiles visible at 1440; a 40px round white chevron button at the right edge scrolls the row. No prices or percentages on the tiles.

### 2e. Email offer and member pitch: `from-r4-email-band-partner-promos-1440.png`
- Today this is a **plain white band** (it was a navy band on 2026-11-11): a 26 to 28/700 navy dollar-off headline left, 14/500 body, an underlined text link; right, a 48px email field (mail icon, radius 16, hairline) and a "Send me deals" blue button with radius 16.
- First-load **email modal** (seen in r4 captures, not re-seen): 640x560, left panel solid action blue with a huge white "10% OFF" style numeral art, right panel white with logo, headline, body, email field, blue Sign Up button, blue "No Thanks" text link, close X.

### 2f. Partner promo row
- Same card anatomy as 2c without the kicker and without the round badge: 388-wide photo cards, 20/700 black title (2 lines allowed), 14/500 body, blue text link. Partner logos are **inside the photos** (a theme park logo, a credit card, a military travel badge), so the card template stays plain.

### 2g. Deals on results and checkout (from 2026-11-11 captures, not re-seen): `from-r3-results-deal-price-1440.png`, `from-r3-results-badges-1440.png`, `from-r3-checkout-price-summary-1440.png`
- Right-aligned price column, top to bottom: the two-tone **deal wordmark** (lowercase, blue plus dark blue, small TM) on opaque-deal cards; the **"N Off" amount** in green 16/700; the **struck original** 12/700 navy with a red line; the **new price 32/700 green**; "Total" and "Includes taxes & fees" 12/500 slate; a green 32px pill button.
- Member nudge instead of a discount: VIP coin top right, a green 16/700 two-line pitch, a small blue "Get deal" link, then the regular price in navy rgb(0,60,138).
- Badge row above the hotel name: grey theme pill, peach "Top Booked" pill (both about 20 tall, radius about 10, 12/500); navy "Great for groups" ribbon hanging off the card's top-right corner; scarcity line on pale red.
- Checkout: green "You pay today" row, then "Local tax, Due at property" in slate, then the bold total with the decimals set small and raised. Under the summary, a one-line currency note: prices are in the session currency and include the taxes and fees Priceline charges, with "taxes and fees" as an underlined link.

## 3. Value propositions and trust blocks: `from-r4-trust-tiles-1440.png`, `from-r4-trust-tiles-390.png`, `from-r4-app-help-cards-1440.png`

### 3a. Trust tiles (Priceline's "why book with us")
- No heading. **4 tiles in one row, 292 wide, 84 tall, 16px gaps** (x 112, 420, 728, 1036).
- Tile anatomy: a **48px pale blue circle rgb(232,242,255)** with a 24px **outlined** icon in action blue (badge-check, car, price tag, question mark in a circle; Material Symbols Rounded style, unfilled), 14px from the tile's left; a 14/700 navy title; a 14/500 body **clamped to 2 lines with an ellipsis**.
- The two topics that link somewhere (deals, help) are **white cards** with a hairline and a soft bottom-heavy shadow (est. `0 2px 4px rgba(0,0,0,.2)`), radius about 16, and a black arrow at the right. The two that do not link (flexible bookings, bundles) have **no card at all**: same layout, flat on the page. The card is the affordance.
- Topics: free cancellation, bundle hotel plus car, deals with confidence, help 24/7.
- 390: the 4 tiles become a 2-row sideways row of about 200-wide tiles, titles wrapping and bodies truncated after a word or two. It reads poorly; not worth copying.

### 3b. App block and service cards
- App block: 791x212 white, hairline plus soft shadow, radius 24; title 20/700, 14/500 body, phone field with a country-code mask and a "Send Link" blue button (radius 16, 48 tall), and a QR code on a pale blue tile with a 12/500 caption.
- To its right, **2 link cards 409x84, 16px apart**: My Trips and Help Center. Same tile anatomy as 3a (48px pale blue circle, outlined blue icon, 14/700 title, 2-line 14/500 body, arrow right), with the card treatment. These double as the home page's help entry.

### 3c. Fees promise in the search card
- Hairline, then one centered 14/500 slate line under the button saying hotel prices include fees. Each product tab has its own line.

## 4. Header, search card and fields (short; r4 measured these in full)

- Header: static, 66px white bar under the 52px campaign strip. 6 product links **14/500/16, tracking +0.5px, ink navy**, pill boxes 40 tall with 12px padding and about 8px gaps (so about 32px of visual space between labels); hover is a grey pill rgb(237,240,243). Right: 5 white pills 40 tall, 0.8px hairline rgb(224,229,234), **12/500 blue text**. See r4 section 1.
- **Currency/region trigger**: on the US home page there is **no currency control**. The flag pill (50x40, a 24x16 US flag with small rounded corners, no text) opens a language list only. A currency pill appears on results and detail (19 currencies); its trigger format and picker were never captured. Priceline is not a model for Varun's "USD with a flag" ask; use the Expedia and Booking files.
- **Product tabs in the search card**: 5 tabs, **left-aligned** inside the 804-wide card (not centered), 48 tall, 32px outlined illustration icon plus 14/500 label, 4px blue underline that slides (200ms). At 390 they switch to icon over label and fill the card width evenly, which reads as centered. Priceline does not center its tabs at desktop.
- **Fields**: 48 tall, radius 16, 0.8px border, 24px blue icon at 16px inset, a 12/500 slate label over a 16/500 navy value. Button 48 tall, radius 16, 16/700. Card padding 16, row gap 12 to 16. These are already compact; Landfall's ask to shrink the fields lands close to these numbers.

## 5. Help center

- What could be verified (r4 capture `r4/priceline/help-1440-open.png`): the header **Help** pill opens a white panel (about 264 wide content, radius about 24): a 20/700 title, **2 text rows** (Frequently Asked Questions, Find My Trip) at 14/500 navy, 44 tall, and one full-width blue pill button for travel support and contact. Three choices, no search.
- `help.priceline.com` redirects to the **AI assistant page with a prefilled "help with an existing booking" prompt**. Priceline's help is AI-first: the old help host no longer lands on an article index.
- Other help entry points seen earlier: the Help Center card on the home page (24/7 line), the Help 24/7 trust tile, "Help/Travel Support" in the 390 menu, Find My Trip as a header pill.
- **Not verified** (blocked): the FAQ page itself, its search, categories, article template and contact options. For a help article system, use the Booking and Expedia files instead.

## 6. Photography

- **Deal and partner cards**: real, editorial-quality lifestyle photos at about 16:9, natural color with warm light (golden hour mountain road, bright tropical beach with a cruise ship, friends on a boat deck). People shown candid, mid-activity, never posed to camera. No overlay, no gradient, no filter on these: text always sits under the photo, never on it.
- **Destination tiles**: square landscape photos, saturated autumn colors (lakes, mountains, forests), horizon low or centered, one clear subject. Radius about 16, no caption on the image.
- **Campaign tiles**: the only place text sits on imagery. Achieved by putting the headline on a **flat gradient ground above the photo** and letting the photo (a cut-out with a soft top edge) fill only the bottom half, so headline contrast never depends on the photo.
- **Hero**: no photo. Campaign art (chrome lettering on a dark purple-blue gradient) inside a large organic blob, with a solid blue blob and a pale blue blob as framing shapes. The 390 hero puts the art under the search card.
- **Results and detail** (2026-11-11): hotel-supplied photos, square crop on cards (240x240), carousels with a counter; quality varies by property. Opaque deals use a generic room illustration-photo labelled as not the actual room.
- Image delivery (sizes, formats, lazy loading) was not measured today.

## Signature techniques (rebuildable from scratch)

1. **One hue, five steps, three functions.** Pick one blue hue and derive: action (mid, saturated), pressed (darker), tint (very pale, for hovers and icon circles), heading navy, ink navy (text and dark grounds). Then add green for "money saved or money committed", orange for ratings and popularity, red only for scarcity and the strike line. No second blue hue, no teal.
2. **Navy campaign band with portrait offer tiles.** A 1216x532 navy rounded band; left a short lockup with one pill; right 3 portrait tiles 295x500 (8px gaps) with a gradient ground on top carrying a white percentage headline, a photo cut-out in the bottom half, and a small blue pill bottom-left. At 390 it becomes a lockup on top and a peeking sideways row.
3. **Photo-first deal cards with a round product badge.** No card chrome: a 16:9 photo with radius 16, a 75px gradient circle with a white line icon on the photo's top-left, then kicker, offer title, 2-line body, text link. Percentages live in the title, never on the photo.
4. **Card only when it links.** Value tiles share one anatomy (48px pale circle, outlined blue icon, bold title, 2-line clamped body). Tiles that navigate get a white card, hairline, soft shadow and an arrow; tiles that only inform stay flat.
5. **Discount price stack.** Right-aligned: deal label, green "N off" amount, small struck original (navy digits, red line), big green price, total and taxes in slate, green action. The original and the saving are always both visible.

## Not measured

- Everything live today: the homepage and the help host both answered 403 with the bot check on the first load. No computed styles were re-read in this pass; values come from earlier computed-style records and pixel measurements on earlier screenshots.
- No 390 measurement in this pass beyond the r4 390 full-page capture.
- Help center: FAQ page, help search, categories, article template, contact options.
- Currency pill and picker (results pages only; never captured in any pass).
- Whether campaign tile headlines are live text or part of the images; exact font sizes inside the tiles, band and card radii, and card shadows (all "est.").
- The tilt of the red strike line (pixels suggest a slight upward angle; CSS not read).
- Member and VIP blocks beyond what the header Sign In panel (r4) and the results VIP nudge (2026-11-11) show; no VIP landing page was opened.
- Image sizes, formats and loading behavior.

## Screens

New in this pass: `blocked-home-1440.png`, `blocked-help-1440.png`.
Crops of earlier captures, made for this pass: `from-r4-campaign-band-1440.png`, `from-r4-campaign-band-390.png`, `from-r4-deals-row-1440.png`, `from-r4-destination-tiles-1440.png`, `from-r4-app-help-cards-1440.png`, `from-r4-email-band-partner-promos-1440.png`, `from-r4-trust-tiles-1440.png`, `from-r4-trust-tiles-390.png` (from `landfall/references/r4/priceline/`, 2026-11-21 morning; the 1440 full-page source has the email modal over the first screen only), `from-r3-results-deal-price-1440.png`, `from-r3-results-badges-1440.png`, `from-r3-checkout-price-summary-1440.png` (from `references/deconstruct/priceline/`, 2026-11-11, priced in INR by geolocation).
