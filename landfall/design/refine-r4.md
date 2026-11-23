# Landfall: refinement spec, round 4
Art Director, 2026-11-21. A refinement of the built site (landfall/site), not a new design. The concepts come from Expedia, Booking.com and Priceline (landfall/references/r4-expedia.md, r4-booking.md, r4-priceline.md and the 2026-11-11 files in references/deconstruct/). The design stays Landfall's: the navy and teal palette with its roles (teal acts, navy speaks), the water photography, the landfall line, the Crook L logo, Newsreader for marketing headlines and the plain voice of content/copy.md.

Varun's decisions of 2026-11-21 are final and are not reopened here: a paid typeface with a free stand-in; a currency picker that shows prices at the day's rate (approximate) and always charges US dollars; the hero slideshow kept without its play and pause button; "Stays" for every visible "Hotels"; Stays search not live yet.

Read with: design/design-spec.md (the base system), design/round3-spec.md (inner pages), design/choices.md, app/styles/tokens.css. Where this file and those disagree, this file wins for the parts it covers.

No code was changed and no prototype was built for this round. The critic has not seen it. Screens of today's site used for this spec were taken at http://localhost:3003 (1440 and 390) and are not saved in the project.

---

## 0. Decisions at a glance

| Area | Decision |
|---|---|
| Header | Transparent at the top of every page. Over the home photo: light text. Elsewhere: ink text, no shadow. Solid white with a soft shadow once scrolled past 8px. Still fixed, still hides on scroll down. |
| Nav hover | No box, no fill. The landfall line (2px, ink with a teal end) grows under the text. |
| Shop travel | Opens on hover (120ms intent, 300ms close) and on click or keyboard. Two product rows (Flights, Stays), a divider, four links. |
| Currency | Header trigger reads `USD $  United States` (no flag, no dot). A picker dialog with 18 currencies. Prices shown at the European Central Bank rate, marked approximate; checkout always charges US dollars and says so. |
| Search card | Flights and Stays tabs inside the card, at its top, over a hairline, the selected one carrying the landfall line (Expedia's concept). Same card in the compact search on inner pages. |
| Icons | One open set: Lucide (ISC), from `lucide-static@1.70.0`, stroke 1.75 on a 24 grid, round caps and joins. |
| Type | Paid: **Graphik** by Commercial Type (Regular, Medium, Semibold; web licence). Stand-in now: **Host Grotesk** through next/font/google. Newsreader stays for marketing headlines only. |
| Hero | Slideshow kept; button removed; holds while the pointer is on the caption or the search card and while focus is in the hero; stops after two rounds; never runs with reduced motion. |
| Wording | "Stays" everywhere a visitor reads the product name. URLs stay /hotels. |
| Booking flow | A quiet header on travelers, guests and checkout; "You won't be charged yet" under every step before payment. |

---

## 1. Concept

Landfall keeps its idea (see the place first, the way you see it arriving from the water) and borrows the plumbing that makes the big three feel safe to pay on. From Expedia it takes the search card that holds its own product tabs and the rule that the serif is for selling, never for doing; from Booking.com, direction-aware flight icons in one thin monoline set and the habit of saying in plain words which currency you pay in; from Priceline, a sliding tab underline and fields with a small label over the value. Each borrowed part is drawn in Landfall's own hand: the selection mark is the landfall line (a hairline ending in a short teal segment, already in the wordmark, the legs and the totals), the header stays out of the photo's way until you move, and money is always told twice when it matters: what it looks like in your currency, and what you will actually be charged.

## 2. Source map

| Area | Concept from | Technique taken | What stays Landfall's |
|---|---|---|---|
| Header states | Varun (none of the three references is transparent: all are static and solid) | Fixed header, transparent at rest, solid after a small threshold | The 66px strip, logo, hide on scroll down (Kasa), the photo scrim behind it |
| Nav hover | Booking.com's own non-box pattern (its date-picker tabs use a 2px underline) | An underline instead of a tinted box | The underline is the landfall line, the same one the current page already carries |
| Shop travel | Expedia | One trigger, a plain list panel about 360 wide, product rows with 24px glyphs, a divider, text rows | Hover intent (Varun), Landfall's six destinations and copy, the landing dot for the current product |
| Currency | Booking.com (picker as a dialog, suggested group, honest note), Expedia ("Total (USD)" at checkout) | A modal list with a note, a pinned current pick, one sentence of currency truth wherever a currency appears | Code plus symbol plus region on the trigger (Varun), a search field, 18 currencies, the ECB as the named source |
| Search card | Expedia (tabs inside the card over a hairline, full-width underline), Priceline (one sliding underline, label over value) | Tabs as the card's first row; one indicator that slides; 12px label over a 16px value with a leading icon | Two products only, the landfall line as the indicator, the card's radius 16 and its panels that grow from the card |
| Field icons | Booking.com | Takeoff icon on From, landing icon on To, swap between them | Lucide drawings, Landfall colours |
| Icons | Booking.com (1.5 on a 24 grid, round ends), Expedia (outlined glyphs) | One monoline set across the site | Stroke 1.75, colours from the role tokens |
| Type | Expedia (serif only for marketing moments; one sans with 400/500 for all product UI) | A sans for every task, the serif for selling and celebrating | Newsreader as the serif, Graphik as the sans (not Expedia's faces) |
| Booking flow | Expedia and Priceline (minimal checkout header, "not charged yet"), Booking.com (3-step bar, "won't be charged yet") | Quiet header in the flow, reassurance under each pre-payment button, trust facts at Pay | Landfall's step line, its facts only (Stripe, taxes included, email reference) |

## 3. Tokens: new and changed

Work package 1 adds all of these to `landfall/site/app/styles/tokens.css` (and the mirror `landfall/design/tokens.css`) in one block at the end of the first `:root`, so every other package can use them from day one. Harbour inherits them unchanged.

```css
/* ---- Round 4 (design/refine-r4.md) ---- */
--t-page: clamp(2.6rem, 2.38rem + .57vw, 3.2rem);    /* 26 to 32: product page titles, sans 600 */
--t-section: clamp(2rem, 1.85rem + .38vw, 2.4rem);   /* 20 to 24: product section titles, sans 600 */
--t-dialog: 2rem;          /* dialog, sheet and panel titles, sans 600 */
--t-tab: 1.6rem;           /* search card tabs */
--tr-page: -.015em;        /* page titles and booking totals */
--tr-tight: -.01em;        /* sans at 20px and up */
--tr-label: .01em;         /* 12px field labels */
--icon-stroke: 1.75;       /* Lucide line on the 24 grid: 1.46px at 20, 1.75px at 24 */
--icon-stroke-sm: 2;       /* at 16px, so the line never drops under 1.3px */
--h-searchtabs: 5.6rem;    /* tab row inside the search card (5.2rem at 640 and below) */
--w-shop: 36rem;           /* Shop travel panel */
--w-picker: 72rem;         /* currency dialog at 1025 and up */
--sh-header: 0 1px 0 var(--c-line), 0 8px 24px -16px rgba(18, 24, 57, .18);  /* solid header */
--d-header: 200ms;         /* transparent to solid */
--d-line-in: 240ms;        /* nav line grows (with --ease-reveal) */
--d-line-out: 160ms;       /* nav line shrinks (with --ease-in) */
--d-hover-open: 120ms;     /* Shop travel hover intent */
--d-hover-close: 300ms;    /* Shop travel leave delay */
--d-tabline: 320ms;        /* search tab indicator slide (with --ease-reveal) */
--z-header-open: 120;      /* header while a dropdown is open: above the compact bar (110) */
```

Changed in place:
- `--f-ui` and `--f-display` keep their names; global.css maps them to `var(--font-ui)` and `var(--font-display)` (section 9.3).
- `--fw-strong` stays 600 and becomes the heaviest weight on the site. Every `font-weight: 700` goes to 600 (global.css `.o-footer__phone`, `.o-footer__email`; hotels.css `.x-contact__phone`, `.x-contact__email`), so only three weights are licensed.
- `--h-tabs` (tabs over the photo) is deleted by work package 4 once the hero tabs are gone.

Contrast of the new pairs (WCAG 2.x, values from tokens.css comments): unselected tab and region text #4D5478 on white 7.4:1; selected tab and labels #121839 on white 17.3:1; the tab indicator's ink part against white 17.3:1 (non-text, needs 3:1); currency row text on the selected tint #E6F6F8 15.6:1 (ink) and 6.6:1 (muted).

---

## 4. Header

### 4.1 States

| State | When | Ground | Text and icons | Logo | Sign in |
|---|---|---|---|---|---|
| A. Top, over photo | scrollY at or under the threshold and a `[data-hero-photo]` sits under the header (home only today) | transparent, no shadow, no blur | `--c-on-photo` | ink `--c-on-photo`, land `--c-accent-bright` | ghost pill: 1px inset ring in `--c-on-photo` |
| B. Top, on a page | scrollY at or under the threshold, no photo under the header (every other page) | transparent, no shadow | `--c-ink` | navy, land teal | action fill (teal, ink label) |
| C. Solid | scrollY over the threshold | `--c-surface` | `--c-ink` | navy, land teal | action fill |
| D. Hidden | unchanged: scrolling down past 120px | translateY(-100%), 400ms `--ease-settle` | | | |

- Threshold: becomes solid when `scrollY > 8`; returns to transparent only when `scrollY <= 2` (the 6px gap stops flicker on trackpad and iOS bounce). Run it in the existing scroll job in Header.tsx and once on mount, so a page restored mid-scroll paints solid.
- Transition between A or B and C: `background-color`, `color`, `box-shadow` over `--d-header` (200ms) `--ease-std`. The header returns from D always in state C.
- Solid shadow: `--sh-header` (a 1px hairline plus a soft 24px fall). On inner pages with the docked compact search, the header's own shadow is off and the white strip behind the bar (`.o-header::after`) carries the surface fill and `--sh-header`, so one shadow sits under the bar. At the top of those pages the strip is transparent too.
- Removed: the frosted state (white 10% plus 6px blur), the rule that turned the header solid below 1025 once the hero tabs faded, and the cover checks for `.o-hero__pause` and `.o-hero__tabs` (both are gone; `.o-hero__caption` stays in the cover list).
- Text on the photo in state A: the hero scrim's top fade stays as is. Removing the frost can only raise contrast (the frost lightened the ground). The developer re-measures the header items on all three photos at 390, 1024 and 1440 with the text hidden (2nd percentile behind each item at least 4.5:1; the last measure was 7.4:1 or more).

### 4.2 Layout

- 1440 (1025 and up): height 66 (`--h-nav`); inner padding 0 32. Logo at left; the Shop travel trigger 40px to its right. Right cluster, 4px gaps: currency trigger, Support, Trips, Sign in. Each text item is a 44px tall box, padding 0 10px, 15/500, line-height 1. Sign in: pill 40 tall, padding 0 20, 8px left margin, 15/600.
- 1025 to 1279: the currency trigger drops the region and reads `USD $` (the region stays in its accessible name).
- Below 1025: logo, account icon (44), menu icon (44), side padding 16. Currency moves into the menu sheet (section 5.5).

### 4.3 Hover without a box (what replaces the highlight)

- Remove every hover and open-state background on header items: `.o-header__link:hover`, `.o-header__icon:hover`, the photo variants, and the tint on the open Shop travel trigger.
- Replacement for text items (Shop travel, currency, Support, Trips): the landfall line grows under the text.
  - `::after`: absolute, left 10px, right 10px, bottom 9px, height 2px, radius 1px, `background: linear-gradient(90deg, currentColor 0 72%, var(--wm-land) 72% 100%)`.
  - Rest: `transform: scaleX(0)`, `transform-origin: 0 50%`, transition `transform var(--d-line-out) var(--ease-in)`.
  - Hover (only inside `@media (hover: hover) and (any-pointer: fine)`), `[aria-expanded="true"]` and `:focus-visible`: `scaleX(1)` with `var(--d-line-in) var(--ease-reveal)`.
  - Current page (`aria-current="page"`): `scaleX(1)` at rest, no transition on load.
  - Text colour and weight never change on hover, so nothing shifts.
  - On the photo the line is `--c-on-photo` with a `--c-accent-bright` end (that is what `currentColor` and `--wm-land` already give in state A).
- Icon buttons (below 1025): no fill. Hover colour `--c-navy` on light, `--c-accent-bright` on the photo, 150ms.
- The Sign in pill is a button, not a nav item: filled pill hover stays `--c-action-hover` (no breathing, as today); the ghost pill on the photo thickens its ring to 2px on hover instead of filling.
- Keyboard focus keeps a visible 2px ring (outline, radius 8, the ink halo on the photo). A focus ring is not a hover box and is never removed.

### 4.4 Booking-flow header (from Expedia and Priceline checkout)

Routes: `/flights/[offer]/passengers`, `/hotels/[hotel]/guests`, `/checkout`, `/checkout/return`.
- Shows: the logo (links home); at right a 16px `lock` icon and "Secure booking" (14/500, `--c-muted`, plain text, 7.4:1), then Support, then Sign in or the account name.
- Hides: Shop travel, the currency trigger, Trips, the menu icon. Below 1025: logo, lock plus "Secure booking" at 13/500, a 44px `help` icon button named "Support", the account icon.
- Same transparent and solid states as every page.

### 4.5 Layering fix (found today)

On inner pages the docked compact search (z 110) paints over the open Shop travel panel (header z 100): the first row of the panel is hidden under the bar (seen on /hotels?place=lisbon at 1440). While any header dropdown is open, the header takes `z-index: var(--z-header-open)` (120). It drops back when the dropdown closes.

### 4.6 Accessibility and reduced motion

- `<header>` landmark, `<nav aria-label="Main">`, skip link first (unchanged). State changes never move focus. Focus entering a hidden header brings it back (unchanged).
- Reduced motion: state changes and hide/show at 1ms (existing rule); the nav line appears at full width with no scale animation.

---

## 5. Shop travel menu

### 5.1 Content

Products (rows with a sub-line):
1. Flights, "Every fare with taxes and fees included", icon `plane`, link `/` (sets the Flights tab; on home it switches the page in place, as today).
2. Stays, "The whole stay priced up front", icon `bed`, link `/?mode=hotels`.

Divider.

Links (one line each): Trending destinations (`pin`, `/#destinations`); Browse by property type (`building`, `/?mode=hotels#property-types`); Deals (`deal`, `/#deals`); Popular searches (`search`, `/#popular`).

### 5.2 Layout at 1025 and up

- Panel: width `--w-shop` (360), left edge on the trigger's left edge, top 6px under the trigger (about 4px above the header's bottom edge, Expedia's overlap). White, 1px `--c-line`, radius 16, `--sh-panel`, padding 8px 0.
- Product rows: 64 tall, padding 0 20, grid `24px 1fr`, gap 16, centred. Icon 24 in `--c-ink`. Label 16/600 ink; sub-line 14/400 `--c-muted`, line-height 1.35, 2px under the label.
- Divider: 1px `--c-line`, margin 8px 20px.
- Link rows: 44 tall, padding 0 20, the same 24px icon column holding a 20px icon in `--c-muted`, label 15/500 ink.
- The 40px tinted icon tiles of today go away (Expedia's plain glyphs read more professional and keep the panel calm).

### 5.3 Opening and closing

- Pointer (only `(hover: hover) and (pointer: fine)`): entering the trigger starts a `--d-hover-open` (120ms) timer; leaving before it fires cancels it. Opening by hover never moves focus.
- Leaving: leaving the trigger and the panel starts a `--d-hover-close` (300ms) timer; coming back cancels it. A transparent 8px bridge (`::after` on the open wrapper, full width, under the trigger) covers the gap so the pointer can travel to the panel.
- Click on the trigger: closed, it opens and pins; open by hover, it pins (it does not close, so hover then click never flickers shut); open by click or key, it closes.
- A pinned panel closes on: a click outside, Escape, choosing a link, a route change, another header dropdown opening, a second click on the trigger.
- Touch (`hover: none`): click only.
- Keyboard: Enter or Space toggles and pins. ArrowDown opens and focuses the first link, ArrowUp the last. Inside: ArrowDown and ArrowUp move (wrapping), Home and End jump. Escape closes and returns focus to the trigger. Tabbing out of the panel closes it.
- One header dropdown open at a time (Shop travel, account).

### 5.4 States and motion

- Trigger while open: the landfall line at full width (section 4.3), chevron (16px) turned 180 degrees over 150ms.
- Row hover and focus: label underline (1px, offset 4px), icon to `--c-navy`. No fill.
- Current product (Flights or Stays, when it is the home mode or the page is /flights or /hotels): `aria-current="page"` and a 6px `--c-accent` dot 8px after the label (the logo's landing dot). Not a tint.
- Focus-visible: 2px `--c-focus` outline, offset -2px, radius 8.
- In: opacity 0 to 1, translateY(-4px) to 0, scale .98 to 1, 180ms `--ease-reveal` (the existing `drop-in`). Out: opacity to 0 over 120ms `--ease-in`, then unmount. Reduced motion: opacity only (the existing `drop-fade`), out at 1ms.

### 5.5 Below 1025: the menu sheet

- Group "Shop travel": Flights and Stays as 56px rows (24px icon, 18/500 label, 14 muted sub-line), then the four links as 48px rows with 20px icons. No hover fill; label underline on hover.
- Groups "Trips" and "Support" unchanged.
- New last group "Settings": the currency row (section 6.3). It replaces the "Prices in US dollars (USD)" note.

### 5.6 Accessibility

Disclosure pattern, not an ARIA menu: a `button` with `aria-expanded` and `aria-controls`, the panel a list of links. Accessible names are label plus sub-line (default text). Contrast: label 17.3:1, sub-line 7.4:1.

---

## 6. Currency

### 6.1 The rule

Prices are shown in the visitor's chosen currency, converted at the day's European Central Bank rate and marked approximate. Checkout always charges US dollars and says so in words. Money already paid (confirmation, Trips, emails, admin) is always shown in US dollars. Sorting, filtering and every server calculation stay in US cents; conversion happens only at the moment a number is printed.

### 6.2 The trigger

- Text: code and symbol in 15/500, 8px gap, region in 15/400, 6px gap, a 16px `chev-d`. Examples: `USD $  United States`, `EUR €  Euro area`, `GBP £  United Kingdom`, `JPY ¥  Japan`.
- Colours: code and symbol in the header's text colour; region in `--c-muted` in states B and C, `--c-on-photo` in state A (weight carries the difference there).
- No flag (flags name countries, not currencies, and Windows draws flag emoji as letters) and no middle dot (anti-slop: dot-separated strings; weight and colour do the separating).
- 1025 to 1279: `USD $` plus chevron. Below 1025: in the menu sheet.
- Accessible name: "Currency: US dollar, United States. Change currency". `aria-haspopup="dialog"`.
- Hover: the landfall line, like every header item.

### 6.3 The picker

Built on components/ui/Dialog.tsx: a centred dialog at 1025 and up, the full-screen sheet below.

- Width `--w-picker` (720) at 1025 and up; max-height `calc(100dvh - 6.4rem)`; body scrolls.
- Title: "Choose your currency" (sans 20/600, section 9.4).
- Note under the title, 14/400 `--c-muted`, max 56ch: "Prices are converted at today's exchange rate, so they're approximate. You always pay in US dollars."
- Rates line, 13/400 `--c-muted`: "Rates from the European Central Bank, Fri, Nov 20" (the date the rates were published, not today's date).
- Search field: 48 tall, radius 8, 1px `--c-field`, `search` icon 20 muted at 14px, placeholder "Search by currency or country". Filters by code, currency name, region and symbol as you type. A polite live region says the count ("6 currencies"). No match: "No currency matches "xyz". Prices can be shown in 18 currencies."
- Groups, each with a 14/600 ink heading 12px above its grid:
  - "Suggested": the current pick first, then US dollar (when it is not the pick), then the visitor's own currency when the host tells us their country and that currency is in the list (on Netlify the `x-nf-geo` request header; not verified, see section 20). Never switch currency automatically.
  - "All currencies": the 18 in section 6.4, by region name A to Z.
- Grid: 3 columns at 1025 and up (gap 8), 2 columns from 641 to 1024, 1 column at 640 and below.
- Option: a `button` with `aria-pressed`.
  - 641 and up: 64 tall, padding 12 16, radius 8. Line 1: code 15/600 ink, 6px, symbol 15/500 ink ("EUR €"). Line 2: region 14/400 `--c-muted` ("Euro area").
  - 640 and below: one line, 56 tall: code and symbol in an 88px column (16/600), region 16/400 ink, the check at the right.
  - Selected: `--c-tint` fill, 1.5px inset ring `--c-action`, a 20px `check` (circle-check) in `--c-navy` at the right, `aria-pressed="true"`.
  - Hover: code turns `--c-navy`, region underlined (1px, offset 3px). No fill.
  - Focus-visible: 2px `--c-focus` outline, offset 2px.
- Choosing: the dialog closes, the cookie is written, every client price re-renders at once, `router.refresh()` re-renders server parts, focus returns to the trigger, and a toast says "Prices now shown in euros. You pay in US dollars." (for USD: "Prices now shown in US dollars.").
- Escape or the close button: no change, focus returns to the trigger.
- The same picker opens from the menu sheet row and the footer button.
- Menu sheet row (below 1025): a 64px `button`: "Currency" 14/500 muted over `USD $  United States` 18/500 ink, 20px `chev-r` muted at the right.

### 6.4 The 18 currencies

Symbol is the local symbol shown in the picker and on the trigger. Price prefix is what prints in front of amounts (section 6.5).

| Code | Symbol | Region | Currency name (for notes and screen readers) | Price prefix | Rate source |
|---|---|---|---|---|---|
| USD | $ | United States | US dollars | $ (US$ when another currency is chosen) | base |
| EUR | € | Euro area | euros | € | ECB |
| GBP | £ | United Kingdom | pounds sterling | £ | ECB |
| CAD | $ | Canada | Canadian dollars | CA$ | ECB |
| AUD | $ | Australia | Australian dollars | A$ | ECB |
| NZD | $ | New Zealand | New Zealand dollars | NZ$ | ECB |
| CHF | Fr. | Switzerland | Swiss francs | CHF + space | ECB |
| JPY | ¥ | Japan | Japanese yen | ¥ | ECB |
| SGD | $ | Singapore | Singapore dollars | S$ | ECB |
| HKD | $ | Hong Kong | Hong Kong dollars | HK$ | ECB |
| INR | ₹ | India | Indian rupees | ₹ | ECB |
| AED | د.إ (in `<bdi lang="ar">`) | United Arab Emirates | UAE dirhams | AED + space | fixed USD peg 3.6725 |
| ZAR | R | South Africa | South African rand | R | ECB |
| MXN | $ | Mexico | Mexican pesos | MX$ | ECB |
| BRL | R$ | Brazil | Brazilian reais | R$ | ECB |
| SEK | kr | Sweden | Swedish kronor | SEK + space | ECB |
| NOK | kr | Norway | Norwegian kroner | NOK + space | ECB |
| DKK | kr | Denmark | Danish kroner | DKK + space | ECB |

The list covers Landfall's origin (London) and destination markets (Lisbon, Rome, New York, Mexico City, Tokyo, Cape Town) and the 15 codes already allowed by `APP_CURRENCY` in server/env.ts, plus JPY, HKD and BRL.

### 6.5 Printing amounts

- Display currency USD (the default): exactly as today. `$1,284.60` where a price is final, `$412` in "from" prices.
- Any other currency:
  - Converted amounts are whole units, never cents (they are approximate): `round(usdCents / 100 * perUsd)`. JPY is whole anyway.
  - Prefix from the table, en-US grouping for every currency (`€1,190`, `CHF 1,140`, `¥64,000`, `SEK 13,600`). The site is English, so separators never change.
  - Marked approximate in one of two ways:
    - A standalone figure (price columns, totals, filter values, sort chips): a leading `≈` and a thin space: `≈ €1,190`. Screen readers hear "about €1,190" (`<span aria-hidden="true">≈ </span><span class="sr-only">about </span>€1,190`).
    - Inside a sentence or label: the word "about": "Return from about €380", "London to Lisbon, return from about €380", "about €68 below this route's usual fare".
  - Every US dollar amount on a screen that also shows another currency prints `US$` (`US$1,284.60`), never a bare `$`.
- Accessible strings (aria-labels) use the words: "about €1,190", "US$1,284.60".

### 6.6 What never converts

The checkout total and Pay button, Stripe, the confirmation's paid line, Trips and booking detail amounts, receipts, emails (always `US$`), admin pages, refunds. Duffel offers and Stripe charges are untouched.

### 6.7 The "charged in US dollars" wording (exact strings)

| Where | When | Text |
|---|---|---|
| Picker note | always | "Prices are converted at today's exchange rate, so they're approximate. You always pay in US dollars." |
| Flight and stay results, under the H1 meta line, above the test-mode note, in the `.a-supplynote` style with an `info` icon | another currency | "Prices in euros are approximate, converted at today's rate. You pay in US dollars." followed by a text button "Show US dollars" (switches to USD) |
| Price block in summaries (flight details, travelers, stay detail rooms summary, guests) and the 390 price bar, a line under the total, 14/500 ink, tabular | another currency | "You pay US$1,284.60" |
| Checkout, total row | another currency | label "Total in US dollars", value "US$1,284.60" (28/600) |
| Checkout, under the total, 14/400 muted | another currency | "About €1,190 at today's rate. Your card is charged in US dollars, and your bank converts it and may add a fee." |
| Checkout, total row | USD | label "Total", value "$1,284.60" (as today) |
| Pay button | another currency / USD | "Pay US$1,284.60" / "Pay $1,284.60" |
| Under the Pay button, 13/500 muted, `lock` icon 14 | always | "Charged in US dollars by card through Stripe." |
| Confirmation and booking detail, the paid line | another currency / USD | "Paid US$1,284.60, charged in US dollars" / "Paid $1,284.60" |
| Emails | always | amounts as `US$1,284.60` |
| Footer price disclosure, added sentence | always | "Prices in other currencies are converted at the European Central Bank's daily rate and are approximate. You always pay in US dollars." |

"euros" in the strings above is the currency name from section 6.4.

### 6.8 Plumbing (work package 2)

- **lib/currency.ts** (pure, client and server): the 18 entries (code, symbol, prefix, region, name, peg), `parseCurrency(value)` (anything unknown gives USD), `convert(usdCents, perUsd)` (whole units), `formatDisplay(usdCents, cur)` (string with `≈`), `formatLabel(usdCents, cur)` ("about ..."), `formatUsd(usdCents, { showCountry })` (`$` or `US$`, cents kept). The existing `money()` and `dollars()` in lib/format.ts stay as the USD formatters and gain the `US$` option.
- **server/fx.ts**: `getRates()` returns `{ date, perUsd: Record<code, number>, source: 'ECB' }`.
  - Source: the ECB daily reference rates, `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml` (euro based; published around 16:00 CET on working days). `perUsd[X] = eur[X] / eur.USD`; `perUsd.EUR = 1 / eur.USD`; `perUsd.AED = 3.6725` (the dirham's fixed peg; the ECB does not publish AED).
  - `fetch` with `{ next: { revalidate: 21600 } }` (6 hours) and a 4s timeout. On failure: the last good rates in memory (server/cache.ts), then `lib/data/fx-fallback.json` (a committed snapshot with its date).
  - Staleness: rates older than 7 days are not used for display; the site shows US dollars and the picker says "Other currencies are unavailable right now" with every option but USD disabled. Log it (server/log.ts).
  - Server fetches are not covered by the browser CSP, so next.config.ts does not change.
- **Cookie** `currency`: the ISO code, `Path=/; Max-Age=31536000; SameSite=Lax`, plus `Secure` in production. Written in the browser when a currency is chosen. Read on the server in app/layout.tsx with `cookies()`. Never read by checkout, payment or booking code: charges come from the offer's US cents only.
- **components/chrome/Currency.tsx** (client): `CurrencyProvider` (context: code, perUsd, rate date, setter that writes the cookie, updates state and calls `router.refresh()`); `useMoney()` returning `show(cents)`, `label(cents)`, `usd(cents)`, `isUsd`, `name`; `<Money cents />` (renders the screen-reader form of section 6.5); `CurrencyButton` with variants `header`, `row` (menu sheet), `footer`; the picker dialog; `CurrencyNote` (the results line, renders nothing for USD).
- **app/layout.tsx**: reads the cookie and, when it is not USD, the rates; wraps the app in `CurrencyProvider` with `{ code, perUsd, date }`.
- **Wiring**: every component that prints a price uses `useMoney()` or `<Money />` (list in work package 2). Mock data in lib/mock/home.ts returns numbers, not "$412" strings; the hero caption builds its text from numbers (work package 4).
- **Stripe Payment Element**: unchanged amounts (USD).

### 6.9 Accessibility

The trigger has a full spoken name; the dialog is labelled by its title and traps focus; options are buttons with `aria-pressed`; the count is announced while filtering; the toast is polite; `≈` is never the only cue (screen readers hear "about"; sighted readers get the page note). The Arabic symbol is wrapped in `<bdi lang="ar">` so it never reorders the line.

---

## 7. The search card with product tabs

Replaces the Flights and Hotels tabs that float over the hero photo, and the card without tabs on inner pages. One component (components/search/SearchCard.tsx) draws both variants (`hero` on home and the 404, `drop` from the compact bar).

### 7.1 Anatomy at 1025 and up

```
card: 1000 wide (--w-card), radius 16, 1px rgba(ink, .16), --sh-panel, white
  tab row: 56 tall (--h-searchtabs), padding 0 12, hairline 1px --c-line under it
    [plane] Flights   [bed] Stays            (left aligned; nothing on the right)
    the landfall line sits on the hairline under the selected tab
  form row: padding 8
    [takeoff] From | (swap) | [landing] To | [calendar] Dates | [users] Travelers   [Search flights]
    fields 56 tall, the Search button 56 tall inside the card's right end
```

Total card height about 129 (56 + 1 + 8 + 56 + 8).

### 7.2 Tabs

- `role="tablist"` (name "What to search") inside the card; two `role="tab"` buttons.
- Each tab: 56 tall, padding 0 16, inline-flex, 10px gap, icon 24 (`plane`, `bed`), label 16 (`--t-tab`).
- Unselected: label 500 `--c-muted`, icon `--c-muted`.
- Selected: label 600 `--c-ink`, icon `--c-navy`. Reserve the 600 width on both states (a hidden bold copy of the label in `::after` with `content: attr(data-label)`, height 0, `visibility: hidden`) so switching never shifts the row.
- Indicator: one element per card, `.m-search__tabline`, 2px tall, sitting on the hairline (`bottom: -1px`), as wide as the selected tab (full tab width, padding included), `background: linear-gradient(90deg, var(--c-ink) 0 72%, var(--c-accent) 72% 100%)`. It slides between tabs: `transform: translateX(x)` and `width`, `--d-tabline` (320ms) `--ease-reveal` (Priceline's technique, Landfall's line). Same colours for both tabs (critic ruling: one active-tab colour).
- Hover (pointer fine): label and icon to `--c-ink`, 150ms. No fill, no box.
- Focus-visible: 2px `--c-focus` outline, offset -4px (inside the tab), radius 8.
- Keyboard: roving tabindex; ArrowLeft and ArrowRight move and select (automatic activation, as today); Home and End. Ids come from `useId()` so the hero card and a dropped card never share ids. Each form is a `role="tabpanel"` labelled by its tab.
- On home, choosing a tab still switches the whole page in place (round 3, A0): the card calls `setSearch({ tab })` as the hero tabs did.

### 7.3 Fields (Booking.com and Priceline anatomy in Landfall's card)

- Field: 56 tall, padding 0 16, grid `24px 1fr`, gap 12, centred. Leading icon 24 in `--c-muted`. Text column: label 12/500 `--c-muted`, tracking `--tr-label`, over the value 16/500 `--c-ink`; an empty value is 16/400 `--c-muted`.
- Flights: From (`takeoff`), To (`land`), Dates (`calendar`), Travelers (`users`). Stays: Destination (`pin`), Check in and out (`calendar`), Guests and rooms (`users`).
- Hover: label to `--c-ink`, icon to `--c-navy`, 150ms. No fill (both references show no change on field hover).
- Open (`aria-expanded="true"`): `--c-tint` fill and a 1px `--c-navy` inset ring (unchanged; Expedia's active segment).
- Invalid: label `--c-error` (unchanged).
- Dividers: 1px `--c-line`, 40px tall, between fields (unchanged). Swap: the 36px round button straddling the From and To divider (unchanged), `swap` icon 20.
- Search button: 56 tall, radius 12 (`--r-inner`, the search-surface rule), padding 0 24, action fill, 15/600, a 20px `search` icon before the label: "Search flights" or "Search stays".
- Values never truncate at 1440 with the short date format ("Dec 10 to Dec 17"); check again after the font swap.

### 7.4 641 to 1024

Card max 720. Tab row as at 1440. Fields in 2 columns as bordered cells (unchanged), the leading icon at 20. Search full width under the fields, 56 tall.

### 7.5 390 (640 and below)

- Card width `100% - 32`, radius 16, docked 32px over the photo's lower edge on home (unchanged).
- Tab row 52 tall: two tabs, each `flex: 1`, content centred, icon 20, label 16. The indicator spans the whole selected half.
- Fields stacked, each 56 tall, icon 20 at 16px from the edge, text at 48px, hairlines between. Swap at the right between From and To, arrows turned to point up and down (unchanged).
- Search: full width, 52 tall, radius 12, inside the card with an 8px inset.
- First-screen rule (choices.md 2a, ruling 3): on 390 x 844 the Search button must end at or above 844. The floating tabs pill (about 56 with its gap) is gone and the tab row (53) is added, so the card ends about where it does today (821). If it does not fit, take the difference out of the hero's top padding (`calc(var(--h-nav) + 2.8rem)`) first, then the gap above the caption chip.
- Panels open as full-screen sheets (unchanged).

### 7.6 The compact search on inner pages and on home

- The bar keeps its size (860 x 52 at 1025 and up, the 52px pill below).
- The route segment's leading icon becomes the product icon (`plane` or `bed`) in `--c-navy`, so the bar always says what it is searching. All segment icons go to 20px.
- Segment hover: icon to `--c-navy`, value underlined (1px, offset 4px). No fill.
- Opening a segment drops the full card in place at 1025 and up, and opens the "Your search" sheet below (unchanged), and the card now carries its tab row, so a visitor can switch Flights and Stays from any page. Switching inside the drop only changes the form; Search goes to the other product's results. Closing without searching restores the page's own search and tab (reseed from the page's props).
- 390 pill: the product icon (20, navy) left of the route and date line.
- Home: the bar still appears after the hero card has gone and its segments scroll back to the hero card.

### 7.7 Motion and reduced motion

Indicator slide 320ms `--ease-reveal`; the form swap keeps the existing `data-modeanim` rise; reduced motion: the indicator jumps (1ms), no rise.

---

## 8. Icons

### 8.1 The set

**Lucide**, ISC licence. Source: npm `lucide-static@1.70.0` (published 2026-11-06; the `icons/*.svg` files), the same files as the `lucide-icons/lucide` GitHub repository at that version. Path data is copied into the sprite; no runtime package is added. The licence text goes to `landfall/site/licenses/lucide.txt` (copied from the package's LICENSE), and the header comment of Sprite.tsx names the set, version and licence. No file from Expedia, Booking.com or Priceline is used.

Why Lucide:
- Booking.com's icons measure 1.5 units on a 24 grid with round caps and joins; Lucide is drawn the same way and the Booking deconstruction names it the closest set.
- It has the direction-aware pair both references use for flights (`plane-takeoff`, `plane-landing`, each over a ground line), a top-view plane at 45 degrees like the plane on Expedia's menu and Priceline's tabs, and a front-view double bed like Booking's Stays mark.
- It is stroke-based like today's sprite, so `<use>` and the `.a-svg` rule keep working.
- Material Symbols (Expedia's match) draws the plane as a solid silhouette (the look Varun called unprofessional), and Phosphor's bed is a side view with outlines drawn as fills.
- The Overwing build uses its own drawn sprite, not Lucide, so the two designs still share no icons.

### 8.2 Drawing rules

- Each symbol: `<symbol id="i-NAME" viewBox="0 0 24 24">` holding the Lucide file's child elements unchanged.
- `.a-svg { fill: none; stroke: currentColor; stroke-width: var(--icon-stroke); stroke-linecap: round; stroke-linejoin: round; }` and `.a-svg.-sm { stroke-width: var(--icon-stroke-sm); }`. Sizes stay 16 (`sm`), 20 (default) and 24 (`lg`). The line renders at 1.33px at 16, 1.46px at 20 and 1.75px at 24: between Booking.com (1.5 at 24) and Expedia (about 2 at 24).
- One colour per icon from `currentColor`. No duotone, no illustration tier (one set across the site, Booking's rule; Landfall's selection mark is the landfall line, not coloured art).
- Icons stay decorative (`aria-hidden`); the control carries the name (unchanged Icon.tsx rule).

### 8.3 Sprite map

Ids stay the same so components only change where a new id is needed.

| Sprite id | Lucide icon | Used for |
|---|---|---|
| search | search | search buttons, Popular searches, finders |
| swap | arrow-left-right | swap From and To (CSS turns it 90 degrees when stacked) |
| plane | plane | Flights tab, Shop travel, airport rows, flight path, confirmation |
| takeoff (new) | plane-takeoff | From field |
| land | plane-landing | To field, arrival lines |
| bed | bed-double | Stays tab, Shop travel, room beds |
| building (new) | hotel | Browse by property type |
| deal (new) | badge-percent | Deals |
| help (new) | circle-help | Support icon button in the booking-flow header below 1025 |
| pin | map-pin | Destination field, Trending destinations, city rows |
| calendar | calendar-days | Dates fields and segments |
| user | user | account icon |
| users | users | Travelers, Guests and rooms |
| menu | menu | menu button |
| close | x | close buttons |
| arrow | arrow-right | button arrows, Fly here, Stay here |
| arrow-l | arrow-left | Back to results |
| chev-l, chev-r, chev-d, chev-u | chevron-left, chevron-right, chevron-down, chevron-up | carousels, rows, triggers |
| minus, plus | minus, plus | steppers |
| check | circle-check | selected options, inclusions |
| tick | check | plain ticks |
| alert | triangle-alert | warnings |
| info | info | notes |
| error | octagon-alert | errors |
| filter | sliders-horizontal | Filters |
| sort | arrow-down-wide-narrow | Sort |
| copy | copy | copy reference |
| download | download | documents |
| eye, eye-off | eye, eye-off | show password |
| lock | lock | secure booking, Pay notes |
| mail | mail | email |
| phone | phone | phone |
| clock | clock | times, held price |
| bag | briefcase | cabin bag |
| suitcase | luggage | checked bag |
| seat | armchair | seat choice |
| refund | undo-2 | refunds |
| change | arrow-up-down | changes |
| wifi | wifi | amenity |
| coffee | coffee | breakfast |
| gym | dumbbell | amenity |
| pool | waves-ladder | amenity |
| spa | flower-2 | amenity |
| glass | martini | bar |
| parking | square-parking | amenity |
| snow | snowflake | air conditioning |
| paw | paw-print | pets |
| access | accessibility | accessibility |
| map | map | map |
| star | star | stars, ratings |
| card | credit-card | payment |
| doc | file-text | documents, terms |
| ticket | ticket | e-tickets |
| signout | log-out | sign out |
| edit | pencil | edit |
| trash | trash-2 | delete |
| grid | layout-grid | gallery grid |
| expand | maximize | open the gallery |
| globe | globe | region |
| door | door-open | check-in |
| baby | baby | infants |
| moon, sunrise, sun, sunset | moon, sunrise, sun, sunset | time-of-day filters |
| pause, play | removed | the hero button is gone and nothing else uses them |

All names were checked against the 1.70.0 package (2,322 icons).

### 8.4 Placement rules

- The plane points up and to the right. The flight-path plane (components/ui/FlightPath.tsx) rides its route with `offset-rotate: auto 45deg` so it points along the route; check the reduced-motion still too.
- From always takes off, To always lands (Booking.com's direction rule), on the card, in sheets and in summaries.
- The product icons (`plane`, `bed`) mean Flights and Stays everywhere: tabs, Shop travel, compact bar, recent searches, Trips cards.

---

## 9. Type

### 9.1 The paid face

**Graphik**, by Commercial Type (designed by Christian Schwartz). A grotesk with round, open forms, built for screens and long product lists, and the sans in Commercial Type's own pairing with a news serif, which is the job Newsreader does here.
- Styles: Regular (400), Medium (500), Semibold (600), roman only. No italics (no italics anywhere on the site), no Bold (700 is retired, section 3).
- Licence to buy: Commercial Type's **web licence** for those three styles, self-hosted WOFF2, at the tier for the production site's monthly pageviews, bought in the client's company name. Desktop licences only for people who design with it. Check the current tiers and terms on the foundry's site before buying.
- Before buying: try the foundry's trial fonts in the site and confirm the web files carry tabular lining figures (`tnum`, `lnum`, used on every price and time) and the `≈` sign (section 6.5).
- Not chosen: Expedia's Centra No2 (it would read as Expedia), Booking.com's Blue Sans (proprietary, not for sale), Overwing's Calibre and Geist, Acrylic Pros' Matter (another studio client), Söhne (now read as the face of AI chat products), Inter and system stacks (anti-slop).

### 9.2 The free stand-in

**Host Grotesk** (Google Fonts, SIL Open Font License) through `next/font/google`, variable weight, latin subset, `display: 'swap'`, default fallback adjustment. The same class as Graphik (grotesk, round forms, large x-height), close in width and colour, with tabular figures. It is not a clone: line breaks can move by a few pixels at the swap (section 9.6). Checked in a rendered specimen next to Albert Sans, Hanken Grotesk, Golos Text, Public Sans, Onest, Figtree, Instrument Sans, Mona Sans and Schibsted Grotesk: Host Grotesk was the closest to Graphik's colour with clean tabular prices (Schibsted's and Onest's tabular figures spaced out badly).

### 9.3 Swapping in one place

app/fonts.ts is the only file that names a family.

```ts
// now
import { Host_Grotesk } from 'next/font/google';
import localFont from 'next/font/local';
export const ui = Host_Grotesk({ subsets: ['latin'], variable: '--font-ui', display: 'swap', fallback: ['Helvetica Neue', 'Arial', 'sans-serif'] });
export const display = localFont({ src: [{ path: './fonts/newsreader-latin-var.woff2', weight: '300 600', style: 'normal' }], variable: '--font-display', display: 'swap', fallback: ['Iowan Old Style', 'Georgia', 'serif'], preload: true });

// once the Graphik licence is bought (files in app/fonts/, licence PDF beside them)
export const ui = localFont({ src: [
  { path: './fonts/graphik-regular.woff2', weight: '400', style: 'normal' },
  { path: './fonts/graphik-medium.woff2', weight: '500', style: 'normal' },
  { path: './fonts/graphik-semibold.woff2', weight: '600', style: 'normal' }
], variable: '--font-ui', display: 'swap', fallback: ['Helvetica Neue', 'Arial', 'sans-serif'], adjustFontFallback: 'Arial' });
```

- app/layout.tsx uses `${display.variable} ${ui.variable}` and never names a family.
- global.css maps `--f-ui: var(--font-ui), "Helvetica Neue", Arial, sans-serif;` and `--f-display: var(--font-display), "Iowan Old Style", Georgia, serif;`.
- Delete `app/fonts/albert-sans-latin-var.woff2` and `OFL-albertsans.txt`.
- The Stripe Payment Element (components/booking/PaymentElement.tsx) loads the face inside its iframe: now the Elements option `fonts: [{ cssSrc: 'https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600&display=swap' }]` with the appearance variable `fontFamily: '"Host Grotesk", "Helvetica Neue", Arial, sans-serif'` (Stripe fetches the font itself, so the site's CSP does not change); after the purchase a custom font entry pointing at the self-hosted Graphik files (copy the three WOFF2 files to `public/fonts/` for that, if the licence allows serving them to Stripe's frame; ask the foundry).
- Emails (components/flights/email.ts) use `'Helvetica Neue', Helvetica, Arial, sans-serif` for the UI text (mail apps do not load web fonts).

### 9.4 Which face does which job (Expedia's split)

- Newsreader 400, optical size 72, upright: **selling and celebrating only**. The home hero headline, home section headings, destination city names, the pre-footer title, About and Contact headings, the confirmation headline ("You're going to Lisbon"), the 404 headline, and the wordmark (unchanged).
- The sans: **every task**. Product page titles and their section titles on results, flight and stay detail, travelers, guests, checkout, sign in and register, Trips, profile, booking detail and the legal pages; every dialog, sheet and panel title; everything else.
- This replaces choices.md 2a's "Newsreader on H1, H2 and destination city names" for product pages.

### 9.5 Scale

| Role | Size 390 to 1440 | Weight | Line height | Tracking | Class or token |
|---|---|---|---|---|---|
| Product page title (H1) | 26 to 32 | 600 | 1.2 | -0.015em | `.t-page`, `--t-page` |
| Product section title (H2) | 20 to 24 | 600 | 1.25 | -0.01em | `.t-section`, `--t-section` |
| Dialog, sheet, panel title | 20 | 600 | 1.3 | -0.01em | `--t-dialog` |
| Sub-section (H3) | 20 | 600 | 1.3 | -0.01em | `.t-h3` (weight changes from 500) |
| Card title (stay, room, trip) | 18 | 600 | 1.35 | 0 | `.t-title` (weight changes from 500) |
| Search tab | 16 | 500, selected 600 | 1 | 0 | `--t-tab` |
| Field value | 16 | 500 | 1.3 | 0 | unchanged |
| Field label | 12 | 500 | 1.3 | +0.01em | `--t-label`, `--tr-label` |
| Nav | 15 | 500 | 1 | 0 | `--t-nav` |
| Body | 16 | 400 | 1.5 | 0 | unchanged |
| Small and meta | 14 | 400 | 1.45 | 0 | unchanged |
| Button | 15 | 600 | 1.1 | 0 | unchanged |
| Price total | 22 | 600, tabular | 1.2 | -0.01em | `--t-total` |
| Booking total | 28 | 600, tabular | 1.15 | -0.015em | `--t-total-lg` |
| Booking reference | 28 to 36 | 600, tabular | 1.1 | +0.06em | unchanged |
| Hero (serif) | 40 to 60 | 400 | 1.12 | -0.005em | unchanged |
| Marketing H2 (serif) | 26 to 36 | 400 | 1.2 | -0.005em | unchanged |
| City (serif) | 22 to 26 | 400 | 1.2 | -0.005em | unchanged |
| Footer phone / email | 26 / 18 | 600 (was 700) | | | |

New classes in global.css (work package 1):
`.t-page { font-family: var(--f-ui); font-size: var(--t-page); line-height: 1.2; font-weight: var(--fw-strong); letter-spacing: var(--tr-page); text-wrap: balance; }`
`.t-section { font-family: var(--f-ui); font-size: var(--t-section); line-height: 1.25; font-weight: var(--fw-strong); letter-spacing: var(--tr-tight); text-wrap: balance; }`
`.m-dialog__title` and `.m-panel__title` move from Newsreader 24/400 to `--f-ui` 20/600, `--tr-tight`.

### 9.6 Checks after any font swap

At 1025, 1280, 1440 and 390: the header on one line; compact segment values truncating no more than today; search field values not truncating; price columns aligned (tabular); no button label wrapping; the hero headline rows unchanged (Newsreader is not swapped).

---

## 10. Hero

- **Keep**: three water photos, the 900ms crossfade every 6.5s, the settle zoom from 1.06 to 1, the scroll zoom to 1.125, the scrim, the caption with Fly here or Stay here, the word reveal.
- **Remove**: the play and pause button (`.o-hero__pause`, its markup, styles, load-sequence entries and cover checks) and the `pause` and `play` icons.
- **Hold** (replaces the paused state): the slideshow holds while any of these is true:
  - the pointer is over the caption (`.o-hero__caption`) or over the search card (`[data-hero-card]`), so the fare never changes under a visitor's pointer and the photo does not change while they search. Not the whole photo: at 1440 the hero fills the screen, so holding on any hover would almost never let it run.
  - focus is anywhere inside the hero (`focusin`, and `focusout` to an element outside it), so keyboard users who reach the card stop it;
  - a search panel or sheet is open (the existing `searching` state);
  - the tab is hidden (unchanged).
- While held: the timer is cleared and the settle zoom pauses (`.o-hero.is-held .o-hero__slide img { animation-play-state: paused; }`). On release: a fresh full 6.5s before the next photo. The scroll zoom is driven by the visitor's own scrolling and keeps working while held.
- **Ends**: after two full rounds (6 changes, about 40s) the slideshow stops on the Lisbon photo for good (`ROUNDS = 2` in Hero.tsx, one constant to change).
- **Reduced motion**: the first photo only, no timer, no crossfade, no settle zoom, no scroll zoom, no word reveal. Listen for the media query changing while the page is open and stop at once.
- **Layout**: the tabs over the photo are gone (section 7). 1440: the card starts 32px under the subline. 390: the caption chip takes the full width (`max-width: calc(100% - 2 * var(--gutter))`) since nothing sits beside it now.
- **Copy**: Flights mode subline "Flights and stays, with taxes and fees in every price". Stays mode title "Wake up somewhere new" (unchanged), subline "Hotels, apartments and more, with the whole stay priced up front". Caption: "Stays in Lisbon from about €140 a night" style through `useMoney()` (section 6.5).
- **Accessibility**: only the current slide is exposed (others `aria-hidden`, empty alt); the caption is not a live region (unchanged). The hold rules are a mitigation, not a full control: see section 16, conflict 6.

---

## 11. "Stays" wording rules

The product is "Stays". "Hotel" is kept only where it means a hotel building or the property type.

| Before | After |
|---|---|
| Hotels (tab, Shop travel, menu sheet, footer heading, Trips filters) | Stays |
| Search hotels (button and accessible names) | Search stays |
| Hotels in Lisbon (results title, compact bar, recent searches, footer links group) | Stays in Lisbon |
| Flights and hotels (site title, meta description, hero subline, terms description) | Flights and stays |
| Hotel questions (FAQs, footer) | Questions about stays |
| Other hotels in Lisbon | Other stays in Lisbon |
| Your hotel booking, hotel booking confirmed (Trips, confirmation, emails) | Your stay, stay booked ("Your stay in Lisbon is booked") |
| N hotels (results count) | N stays |
| Hotels in Lisbon from $186 a night (hero caption) | Stays in Lisbon from $186 a night |

Keep "hotel":
- As a property type next to others: "Hotels, apartments, resorts and more", the property-type filter option "Hotel", the property-type tiles.
- For one property whose type is hotel: "the hotel's check-in time", "Ask the hotel". In templates that serve every property type, say "the property", never "the hotel" by default.
- Inside a property's own name.

Never change: URLs (`/hotels`, `/hotels/[hotel]`, `/hotels/[hotel]/guests`), `?mode=hotels`, the `#hotels` hash, `/api/hotels/*`, code identifiers (`tab: 'hotels'`, types, CSS classes `h-*`), database fields, cookie names, log and event names, supplier terms in server logs.

Grammar: "stay" is the noun for the product and the booking; "Stays" takes a capital only as a label or at the start of a sentence; avoid "stay" twice in one line ("The whole stay priced up front" is fine; "Stays with the whole stay..." is not). Accessible names, `sr-only` text and page titles follow the same rules. landfall/content/copy.md is updated in the same pass and stays the source of truth.

---

## 12. Site-wide refinements (prioritized)

The work package that owns each item is in brackets.

**P1: money and trust**
1. Currency everywhere (section 6) [WP2].
2. "You won't be charged yet" (13/500 `--c-muted`, `lock` icon 14, centred under full-width buttons, left-aligned under inline buttons, 8px gap): under Continue on flight details, Continue on travelers, Select on stay rooms, Continue on guests (Booking.com and Expedia) [WP6].
3. The quiet booking-flow header (section 4.4) [WP3].
4. Product headings to the sans (section 9.4): replace `t-display t-h1` with `t-page` and `t-display t-h2` with `t-section` in the task pages: components/account/Auth.tsx, Bookings.tsx (keep the serif on the next-trip city, `.b-next__title`), Pages.tsx, Profile.tsx; components/booking/CheckoutReturn.tsx, Extras.tsx; components/flights/Checkout.tsx, Details.tsx, Passengers.tsx, Results.tsx, Confirmation.tsx (its H2s only; the H1 stays serif); components/hotels/Detail.tsx, Guests.tsx, parts.tsx, Results.tsx; app/checkout/page.tsx, app/terms/page.tsx, app/privacy/page.tsx [WP6].
5. Checkout trust row under the Pay area: three facts in a row at 1025 and up (stacked at 390), each a 20px icon plus 14/500 text: `lock` "Card details go straight to Stripe"; `check` "Every total includes taxes and fees"; `mail` "Your booking reference arrives by email". Facts only, no badges [WP6].

**P2: results, detail, confirmation**
6. Steps line (components/booking/Steps.tsx): a done step shows a 14px `tick` in `--c-navy` before its label; labels unchanged; shown on flight details, travelers, guests and checkout [WP6].
7. Flight results: filter group headings 16/600 sans; bag row icons from the new set (`bag`, `suitcase`, `change`); the currency note (WP2) above the test-mode note; cards keep "border only" hover (no lift, Booking's calm) [WP6].
8. Flight details: "Your flights" and fare sections as `t-section`; the summary card adds "You pay US$..." when another currency is chosen (WP2) and the not-charged line (item 2) [WP6].
9. Stays results and detail: "Stays in Lisbon" as `t-page`; the "Add dates to see stays" panel title as `t-section`; room cards end with the price block, "Select" and the not-charged line; section titles `t-section` [WP6].
10. Confirmation: the serif headline stays (celebration); section titles `t-section`; the paid line per section 6.7; "What happens next" rows use the new icons (`mail`, `ticket`, `plane` for flights; `mail`, `door`, `clock` for stays) [WP6].

**P3: account, footer, legal**
11. Account: H1s `t-page`; Upcoming and Past keep the text tabs with the landfall line (no boxes); status chips unchanged; the sign-in and register pages use `t-page` titles [WP6].
12. Footer: "Stays in" heading and links, "Questions about stays"; a currency button (footer variant, on-dark colours, underline on hover) at the start of the trust row; phone and email at 600; the added disclosure sentence (section 6.7) [WP6].
13. Terms and Privacy titles `t-page`; About and Contact stay serif [WP6].
14. One hover rule across the site [WP3 header and menus, WP4 search, WP6 footer and account]: text links and menu rows never get a hover box; colour, underline or the landfall line carry hover. Choices in a set keep a quiet tint or ring because the whole tile is the target: place-list options (they also show the keyboard-active option), calendar days (ring), chips, steppers, the selected currency. Buttons keep their own hover.

---

## 13. Motion and reduced motion (all new motion in one place)

| What | Duration and easing | Reduced motion |
|---|---|---|
| Header transparent to solid | 200ms `--ease-std` (background, colour, shadow) | 1ms |
| Header hide and show | 400ms `--ease-settle` (unchanged) | 1ms |
| Nav line grow / shrink | 240ms `--ease-reveal` / 160ms `--ease-in` | shown at full width, no scale |
| Shop travel open / close | 180ms `--ease-reveal` in / 120ms `--ease-in` out, after 120ms hover intent and a 300ms leave delay | opacity only |
| Search tab indicator | 320ms `--ease-reveal` slide | jump |
| Currency dialog | the Dialog's existing open and close | the Dialog's existing reduced rule |
| Hero | unchanged timings, holds as section 10, ends after two rounds | first photo, nothing moves |

## 14. 390 summary

- Header: transparent at the top (white icons on the home photo), solid after 8px; logo, account and menu icons; currency in the menu sheet.
- Menu sheet: Shop travel group with icons, Trips, Support, Settings with the currency row.
- Hero: headline, subline, the full-width caption chip, the card with its 50/50 tab row docked over the photo, Search inside the first 844px.
- Inner pages: the compact pill with the product icon; the "Your search" sheet with the tab row.
- Currency picker: a full-screen sheet, one-line rows, search at the top.
- Booking flow: quiet header with lock, "Secure booking", Support icon and account.
- No horizontal scroll at 390, tap targets 44 or more.

---

## 15. Anti-slop check

- Breadcrumbs: none added.
- Heading left, body right: not used.
- Italic or serif accent words: none; the serif is only ever a whole headline.
- Generic typography: Graphik (paid) with Host Grotesk standing in; not Inter, Roboto, Arial or a system stack; no italic serif accent face. See conflict 7.
- Purple gradients, three icon cards: none.
- AI attribution: none in code, comments or meta.
- The AI eyebrow: none (the picker group headings are list headings, not section eyebrows).
- Full-stop headlines: none.
- Em dashes: none in this spec or in any string it introduces.
- Generic AI phrases: none.
- Dot-separated strings and numbered labels: the currency trigger uses weight and colour, not a middle dot.
- Off-brand accent CTA with glow: none; buttons keep the action roles with no glow.
- Invented logo: the real Crook L logo stays.
- Giant outlined footer wordmark: none.
- Robot chat icon: none.
- Placeholder labels: none.

## 16. Conflicts resolved

1. **Transparent header**: none of the three references does it (all static and solid). Varun's call; built on Landfall's own fixed Kasa header.
2. **Hover box**: Booking.com's and Priceline's nav hovers are exactly the box Varun dislikes. Replaced with Booking.com's own non-box pattern (the underline in its date picker), drawn as the landfall line.
3. **Shop travel on hover**: Expedia's opens on click (hover unverified); Booking.com and Priceline have no product dropdown. Varun's call; the 120ms and 300ms intent delays are common practice, not measured on a reference.
4. **Currency trigger**: Expedia shows code plus flag, Booking.com code only. Varun asked for the sign and the country; his example used a middle dot, which anti-slop lists as a tell, so the parts are separated by weight and colour. Flags left out.
5. **Charge currency**: Booking.com may charge in another currency per reservation; Landfall always charges US dollars (Varun). Paid amounts never convert.
6. **Hero without a pause control**: WCAG 2.2.2 asks for a way to pause motion that starts by itself and lasts more than 5 seconds. Varun removed the button (final). Mitigations: hold on caption and card hover and on any focus in the hero, hold while searching, stop for good after two rounds, nothing moves with reduced motion. The art-direct list of non-tradeables (visible focus, skip link, 4.5:1, a reduced-motion switch) is kept. Residual risk recorded, not reopened.
7. **Typeface not from a reference**: anti-slop asks for type from the reference or the brand. Expedia's faces are custom or would make Landfall read as Expedia, Booking.com's is proprietary, Priceline's is free. The reference's technique is taken (one product sans, serif only for marketing) and Varun asked the Art Director to choose a paid face in that class.
8. **Serif on product pages**: choices.md 2a put Newsreader on every H1 and H2. Expedia's split wins on product pages (primary reference rule for type system in this round, and it reads more like a booking tool); the serif keeps the selling and celebrating moments.
9. **Icon language**: the Chief Officer's 2026-11-11 note 3 asked for Landfall's own drawn icons (1.25 line, square caps, mitre joins). Varun's request for professional icons like Expedia's and Booking.com's outranks it. Distinctness from Overwing holds (Overwing has its own sprite).
10. **Expedia's illustrated tab icons** (three-tone art with a yellow spark): not rebuilt. One icon set site-wide; the landfall line is the selection mark.
11. **Field hover tint** (Kasa, today): removed for search fields and segments to match both references and Varun's dislike of hover boxes; the open-field tint stays (Expedia's active segment).

---

## 17. Work packages

Owners edit only the files listed for their package. Where two packages must touch one file, the file is split by block and the order is set by the dependencies. The working tree already has uncommitted edits in app/page.tsx, global.css, home.css, Footer.tsx, Header.tsx, Destinations.tsx and Explore.tsx: build on them, never revert them. Each package re-reads a shared file right before editing it.

### WP1. Foundation: type, icons, tokens
- Files: `landfall/site/app/fonts.ts`; `landfall/site/app/layout.tsx` (the fonts import and `<html>` class only); `landfall/site/app/styles/tokens.css` and `landfall/design/tokens.css` (the r4 token block, section 3); `landfall/site/app/styles/global.css` (only: the font mapping block, the Type block with `.t-page` and `.t-section` and the `.t-h3`/`.t-title` weights, the Icons block `.a-svg`, `.a-route__plane` offset-rotate, `.m-dialog__title`, `.o-footer__phone` and `.o-footer__email` weights); `landfall/site/app/styles/hotels.css` (`.x-contact__phone`, `.x-contact__email` weights); `landfall/site/components/chrome/Sprite.tsx`; `landfall/site/components/ui/Icon.tsx` (comment only); `landfall/site/components/booking/PaymentElement.tsx` (font); `landfall/site/components/flights/email.ts` (font stack); new `landfall/site/licenses/lucide.txt`; delete `landfall/site/app/fonts/albert-sans-latin-var.woff2` and `OFL-albertsans.txt`.
- Work: sections 3, 8 and 9. Host Grotesk through next/font/google; the sprite redrawn from lucide-static 1.70.0 with the new ids (`takeoff`, `building`, `deal`, `help`) and without `pause` and `play` (keep those two until WP4 removes the hero button, then delete); `.a-svg` round caps and joins with the stroke tokens.
- Done when: every page renders in Host Grotesk with no console warnings; every sprite id in section 8.3 resolves; the flight path plane points along its route; no 700 weight left in the CSS; Lighthouse shows no layout shift from the font.
- Depends on: nothing. Goes first (small).

### WP2. Multi-currency plumbing
- Files: new `landfall/site/lib/currency.ts`, `landfall/site/server/fx.ts`, `landfall/site/lib/data/fx-fallback.json`, `landfall/site/components/chrome/Currency.tsx`, `landfall/site/app/styles/currency.css`; edited `landfall/site/app/layout.tsx` (provider and the currency.css import), `landfall/site/lib/format.ts`, `landfall/site/lib/mock/home.ts` (numbers instead of "$" strings), `landfall/site/components/ui/Price.tsx`, `PriceBar.tsx`, `SaveLine.tsx`, `SupplyNote.tsx` (if the note reuses it), `landfall/site/components/booking/PriceTable.tsx` (formatter passed in), `Extras.tsx`, `landfall/site/components/flights/Results.tsx`, `parts.tsx`, `Details.tsx`, `Passengers.tsx`, `Checkout.tsx`, `Confirmation.tsx`, `landfall/site/components/hotels/Results.tsx`, `parts.tsx`, `Detail.tsx`, `Guests.tsx`, `landfall/site/components/home/Deals.tsx`, `Destinations.tsx`, `Recommended.tsx`, `Explore.tsx`, `landfall/site/components/account/Bookings.tsx`, `landfall/site/server/email/bookings.ts`, `landfall/site/lib/emails.ts` (amount formats only).
- Work: section 6 end to end: rates (ECB plus the AED peg, revalidate 6 hours, fallback snapshot, 7-day staleness rule), the `currency` cookie, `CurrencyProvider`, `useMoney()`, `<Money />`, `CurrencyButton` (header, row, footer variants), the picker, `CurrencyNote`, every price wired, the checkout and confirmation wording of section 6.7. Deliver `Currency.tsx` with a working `CurrencyButton` first, so WP3 can place it.
- Done when: choosing EUR changes every price on home, results, detail, travelers and guests to whole euros with `≈` or "about"; checkout shows "Total in US dollars", "Pay US$..." and the charged line; Stripe still receives the USD amount; confirmation, Trips and emails show US dollars; an ECB outage falls back without an error page; the cookie survives a reload; USD display is byte-for-byte today's formatting.
- Depends on: nothing for the library and component (can run beside WP1); uses WP1 tokens for styling.

### WP3. Header and navigation
- Files: `landfall/site/components/chrome/Header.tsx`; `landfall/site/app/styles/global.css` (only the Header block, the header dropdowns block, the account menu block and the menu sheet block, and the `.o-header` and `.o-menu` entries in the reduced-motion rule).
- Work: section 4 (states, threshold, shadow, layout, nav hover line, booking-flow header, the z-index fix), section 5 (Shop travel content, layout, hover intent, click, keyboard, menu sheet), placing WP2's `CurrencyButton` in the header and its `row` variant in the menu sheet's Settings group; "Stays" wording inside Header.tsx; the hover rule of section 12 item 14 for header, dropdowns, account menu and menu sheet.
- Done when: at scrollY 0 the header is transparent on every page (light on the home photo, ink elsewhere) and solid with `--sh-header` from 9px; no hover box anywhere in the header; Shop travel opens after 120ms hover, stays open across the gap, pins on click, works with keyboard alone, and is never covered by the compact bar; header text on the photo measures 4.5:1 or more on all three photos at 390, 1024 and 1440.
- Depends on: WP1 (icons, tokens), WP2 (`CurrencyButton`).

### WP4. Search card, compact search and hero
- Files: `landfall/site/components/search/SearchCard.tsx`, `CompactSearch.tsx`, `store.ts` (visible labels only); `landfall/site/components/home/Hero.tsx`; `landfall/site/app/styles/global.css` (only the Pinned compact search block, the Hero block, the Search card block, the Panels block including `.m-panel__title`, and their reduced-motion entries); `landfall/site/app/styles/home.css` (remove `.o-hero__tabs` and `.o-hero__tabline` rules).
- Work: section 7 (tab row inside the card for both variants, sliding indicator, field anatomy with leading icons and takeoff and landing, 641 to 1024 and 390 layouts, compact bar product icon and the drop with tabs), section 10 (remove the button, hold rules, two rounds, reduced motion, caption full width at 390, copy), "Stays" wording in these files, and the hero caption prices through `useMoney()` (last step, after WP2). Then tell WP1's owner (or do it) to drop `pause` and `play` from the sprite.
- Done when: Flights and Stays switch inside the card on home, the 404 and every inner-page drop; the indicator slides and holds one colour; Search ends at or above 844 on 390 x 844; the hero holds on caption or card hover and on focus, stops after two rounds, and never moves with reduced motion; no element left from the old tabs or the pause button.
- Depends on: WP1; WP2 only for the caption prices.

### WP5. "Stays" wording
- Files: `landfall/site/app/layout.tsx` and `landfall/site/app/page.tsx` (metadata strings only); `landfall/site/app/hotels/page.tsx`, `landfall/site/app/hotels/[hotel]/page.tsx`, `landfall/site/app/hotels/[hotel]/guests/page.tsx`, `landfall/site/app/about/page.tsx`, `landfall/site/app/terms/page.tsx`, `landfall/site/app/checkout/page.tsx`, `landfall/site/app/emails/page.tsx`, `landfall/site/app/emails/[id]/page.tsx`; `landfall/site/components/hotels/Results.tsx`, `Detail.tsx`, `parts.tsx`, `Guests.tsx`, `Faqs.tsx`; `landfall/site/components/home/Mode.tsx`, `Deals.tsx`, `Destinations.tsx`, `Explore.tsx`, `Recommended.tsx`, `HowBooking.tsx`, `HowTo.tsx`; `landfall/site/components/booking/Extras.tsx`, `CheckoutReturn.tsx`; `landfall/site/components/flights/Checkout.tsx`, `Confirmation.tsx`; `landfall/site/components/account/Bookings.tsx`; `landfall/site/lib/mock/home.ts`, `landfall/site/lib/recent.ts`, `landfall/site/lib/text.ts`, `landfall/site/lib/emails.ts`, `landfall/site/server/email/bookings.ts`, `landfall/site/server/bookings/view.ts`; `landfall/content/copy.md`.
- Not in this package: Header.tsx (WP3), the search components and Hero.tsx (WP4), Footer.tsx (WP6).
- Work: section 11 in every visible string, accessible name, `sr-only` text, page title and email; copy.md updated to match.
- Done when: a text search of rendered pages and email previews finds "hotel" only where section 11 allows it; no URL, id or code name changed.
- Depends on: WP2 (shares price component files; run after it).

### WP6. Site-wide refinements
- Files: `landfall/site/components/chrome/Footer.tsx`; `landfall/site/components/booking/Steps.tsx`; `landfall/site/app/styles/global.css` (only the Pre-footer and Footer blocks and the shared price block additions); `landfall/site/app/styles/flights.css`, `hotels.css`, `booking.css`; heading and refinement edits in `landfall/site/components/account/Auth.tsx`, `Bookings.tsx`, `Pages.tsx`, `Profile.tsx`, `landfall/site/components/booking/CheckoutReturn.tsx`, `Extras.tsx`, `landfall/site/components/flights/Checkout.tsx`, `Confirmation.tsx`, `Details.tsx`, `Passengers.tsx`, `Results.tsx`, `landfall/site/components/hotels/Detail.tsx`, `Guests.tsx`, `parts.tsx`, `Results.tsx`, `landfall/site/app/checkout/page.tsx`, `landfall/site/app/terms/page.tsx`, `landfall/site/app/privacy/page.tsx`.
- Work: section 12 items 2 and 4 to 13, and item 14 for the footer and account pages; Footer.tsx's "Stays" wording and the footer `CurrencyButton`.
- Done when: every task page title is the sans at 26 to 32/600 and every marketing headline is still Newsreader; "You won't be charged yet" sits under all four pre-payment buttons; the checkout trust row shows three true facts; the footer carries the currency button and the disclosure sentence; nothing in the footer or account pages has a hover box.
- Depends on: WP1, WP2, WP3 (booking-flow header), WP5 (shared files, run last).

Order: WP1, then WP2 and WP4 side by side, WP3 once WP2's `CurrencyButton` exists, WP5 after WP2, WP6 last. After WP4 and again after WP6: run the critic on home (1440 and 390, top and scrolled), flight results, flight details, checkout and the currency picker, with reduced motion on and off.

---

## 18. Verification checklist (for the critic and Varun)

- Header: transparent at 0 on home, results, detail, checkout, login, 404; solid from 9px; returns to transparent at 2px or less; the light text never shows over white (critic ruling: header state switching wrongly).
- No hover box on any header item, Shop travel row, menu row, footer link, search tab, search field or compact segment.
- Shop travel: hover, click, touch and keyboard paths as section 5.3; never under the compact bar.
- Currency: 18 options, search works, choosing updates prices without a reload, `≈` and "about" read correctly, checkout in US dollars with the exact strings of section 6.7.
- Search card: tabs inside the card at 1440, 1024 and 390; the drop on inner pages has the same tabs; takeoff and landing icons on From and To.
- Icons: every sprite id resolves; no old square-cap icon left; the plane points along the flight path.
- Type: Host Grotesk everywhere except the serif moments of section 9.4; three weights only.
- Hero: no button; holds on caption or card hover and on focus; ends after two rounds; still with reduced motion.
- Wording: "Stays" per section 11.
- 390: no horizontal scroll; Search inside the first screen on home.

## 19. Decisions for Varun

1. Buy the Graphik web licence (Regular, Medium, Semibold) from Commercial Type in the client's name, at their pageview tier. Optional second purchase from the same foundry: a paid serif (Lyon Display) to replace Newsreader in the headlines. Newsreader already stands in for it, so it is a one-line swap later. Yes or no?
2. The hero slideshow stops after two rounds (about 40 seconds) and rests on Lisbon, as a partial answer to the missing pause control. Keep that, or let it rotate for as long as the page is open?
3. The quiet header on travelers, guests and checkout hides Shop travel, currency and Trips. Keep it, or show the full header through the whole flow?
4. Are the 18 currencies right? Candidates left out: CNY, KRW, THB, PLN, TRY. And the picker only suggests the visitor's local currency (it never switches by itself). Do you want an automatic first-visit switch instead?
5. Emails and Trips always show US$ amounts (what was charged), even for a visitor who browsed in euros. Agree?

## 20. What I could not check or had to guess

- Graphik's current web licence tiers, prices and whether its web files carry `tnum`, `lnum` and `≈`: not fetched; checked by the trial fonts step in section 9.1.
- Whether serving Graphik to Stripe's iframe is allowed by the licence: ask the foundry.
- The Netlify geo header name for the "Suggested" currency: not verified; skip the suggestion if it is not there.
- Host Grotesk's `≈` glyph: not checked; a missing glyph falls back to the system face.
- Expedia live: blocked on 2026-11-21 (bot check); its menu hover, current states and currency picker were never seen.
- Lucide in place on the site: only checked in a rendered specimen next to type candidates (stroke 1.5 and 1.75 at 16, 20 and 24), not in the real header, card or results.
- Stays results and room prices: Stays search is not live, so priced stay cards were not seen today.
- Signed-in account pages, touch devices, Safari and Firefox: not seen.
- The ECB file's exact publish time and holiday gaps: the 7-day staleness rule covers long weekends.
