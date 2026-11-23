# Landfall: refinement spec, round 5
Art Director, 2026-11-21. A refinement of the built site (landfall/site), not a new design. It answers Varun's round-4 feedback (he scores the build 7 out of 10; client approval needs 9.3 to 9.5; the Critic's pass mark this round is 9.3).

Read with: design/refine-r4.md (round 4; still in force where this file is silent), design/design-spec.md, design/round3-spec.md, design/r5-photos.md (the photo audit), references/r5-expedia.md, r5-booking.md, r5-priceline.md, app/styles/tokens.css. Where this file and those disagree, this file wins for the parts it covers.

Seen before writing: http://localhost:3003 (navy palette) at 1440 and 390, home in both modes (top and full page), Contact, 404, About, Trips and stay results; the round-4 critic shots in build/r4-shots/critic/ for results, fare, checkout, Trips and profile. Port 3004 (harbour) was not running today. Three specimens were rendered in the scratchpad (not saved in the project): the new palette with Graphik, Lucide against Phosphor at 20 and 32px, and the 18 flags at 20x15 in a header row. Graphik's font files were inspected with fontTools.

No code was changed. No prototype was built. The Critic has not seen this spec.

---

## 0. Decisions at a glance

| Area | Decision |
|---|---|
| Palette | "Blue water, warm land". Deep navy for type and brand surfaces, one strong action blue (white text, 5.75:1) for everything you can press, a cool grey panel and a blue tint, and one warm accent, terracotta, that marks where you land: the logo dot, the end of every landfall line, arrival dots, promo chips. Teal and cyan are gone. |
| Type | Graphik only, at 400, 500 and 600. Newsreader is deleted everywhere, the wordmark included. Big moments use Graphik 600 with tight tracking. The supplied Medium file is a 115-glyph subset: a stop-gap face fills its missing letters until Varun gets the full file (section 4.2). |
| Header | Expedia's rhythm: 72px tall at 1025 and up, edges on the 1248 content grid, every item 14/500 with 32px between texts, Sign in as plain text. Transparent at the top (round 4) kept. |
| Currency | Trigger reads `[US flag] USD`: a 20x15 SVG flag and the code, no symbol, no region, no chevron. Picker rows lead with a 24x18 flag. Behaviour unchanged (approximate display, US dollar charge). |
| Search card | Flights and Stays tabs centred in the card, a 32px two-tone icon over a 14px label, a sliding action-blue line ending in terracotta. Fields shrink to a 52px bar (12px label over a 15px value, 20px icons) with a 40px "Search" button inside it. Card as wide as the content grid. |
| Icons | Switch from Lucide to Phosphor Icons 2.1.1 (MIT): "bold" for UI glyphs, "duotone" (navy line, action-blue tint) for spot icons in tabs, product rows, the value block and the Help Center. |
| Flags | flag-icons 7.5.0 (MIT), 4x3 SVG files from unpkg into public/flags/, 18 flags. |
| Home | New: a promo banner built from the real deal data, a "Why book with Landfall?" panel, a "Before and after you book" photo band, and portrait property-type tiles. Removed from home: "How booking works" (moves to the Help Center), the Popular searches accordion (merged into the region browser, which takes its name). FAQs trimmed to six with a Help Center link. |
| Help Center | Support opens /help: search, six topics, popular articles, 25 articles with real content, article pages with breadcrumb, related articles, "Was this article helpful?" and contact options; /contact stays as the form. |
| Photography | Daylight set from the audit: new Cape Town and New York hero slides, Tokyo, New York and Rome trending tiles, nine city replacements, property photos for every type and stay card, photos for every new block. No grade on the navy palette. |
| Honesty | Every claim is true of Landfall today. Percentages are computed from the site's own deal data. Stays promotions show only when stays can be booked (`staysOpen()`, section 9.2). |
| Hero slideshow | Keeps rotating (Varun's ruling); holds on hover and focus; still with reduced motion. Unchanged. |

---

## 1. Concept

Landfall keeps its idea, arriving where the city meets the water, and now says it in colour. Water is blue: the action colour, the thing you cross, carried by every button, link, tab and focus ring. Land is terracotta, the colour of the Lisbon roofs in the first hero photo: it appears only where you arrive, the landing dot of the logo, the last stretch of every landfall line, the arrival dot on a flight leg, and the small promo chips that tell you a deal has landed. Navy does all the reading. From Expedia, Landfall borrows the calm (a white page, one cool panel tint, one saturated blue under 1% of the page, a 48 to 56px module rhythm, a quiet header on the content grid, centred product tabs over one field bar, a Help Center as a hub with topics). From Booking.com it borrows the "why book with us" promise block placed high, the banner shell for offers and the three-level help structure. From Priceline, one blue hue in steps, green for money saved, and "card only when it links". Every borrowed concept is drawn in Landfall's own hand: the landfall line, the plane on its dotted route in the promo banner, two-tone icons in Landfall's colours, a photo-led promise panel instead of illustration cards, the route board, and its own words.

## 2. Source map

| Area | Concept from | Technique taken | What stays Landfall's |
|---|---|---|---|
| Palette | Expedia (colour by job), Priceline (one hue in steps) | Navy text, one action blue carrying white text, one cool tint, green for savings, warm accent only on small marks | The terracotta "land" accent tied to the hero photo and the name; Landfall's own hex values |
| Type | Expedia (one sans at 2 weights for product UI) | One family for everything, weight and size do the work | Graphik (Varun's choice), 600 for display, tracking values below |
| Header | Expedia | 72px bar, edges on the content grid, 14/500 items, fixed 32px rhythm, plain Sign in, flag plus code | Transparent at the top (Varun, round 4), the landfall-line hover, Shop travel on hover |
| Currency trigger | Expedia (code plus flag), Booking (round flag beside the code) | A rectangular flag beside the code, no box | Flag first then code, no dot, a 2px radius and a hairline ring on the flag |
| Search card | Expedia (centred tabs, icon over label, one field bar with the button inside), Priceline (label over value at 48px) | Tabs as a centred group, one bordered bar, the button nested at its right end | Two tabs only, the sliding landfall line, two-tone Phosphor icons, labels kept over values, 12px radius search surface |
| Promo banner | Expedia (navy percent-off banner), Booking (banner shell with a condition line) | One navy band under the search with one headline, one line, one pill | Percentages computed from the deal data, the FlightPath plane drawing its route once, the terracotta chip |
| Why block | Booking ("Why Booking.com?" first under search) | Four concrete promises with a picture each | One shade panel led by a photo, two-tone icons, promises Landfall can prove |
| Benefits band | Expedia ("Travel better with...", one CTA per column) | Three short promises with one action each | Photo-led cards, Landfall's real tools (Trips, currencies, Help Center) |
| Property types | Expedia (portrait tiles with a white label on the photo) | 3:4 tiles, label bottom left on a short scrim | Six types from the catalogue only, Landfall's lines |
| Help Center | Expedia (hub, search, topic tiles, helpful vote), Booking (topic and article pages, contact panel, safety notice) | Hub, topic page, article page | Real Landfall policies, the "How booking works" landfall line, full pages instead of a side sheet |

---

## 3. Palette

### 3.1 The navy palette (P-N), new values

All ratios are WCAG 2.x contrast, computed today with the studio's own script (sRGB relative luminance).

| Token | Value | Role |
|---|---|---|
| `--c-ink` | `#111A3E` | All text, headings, icons at rest, the selected tab's label in the account tabs. 16.9:1 on white, 15.5:1 on shade, 15.0:1 on tint |
| `--c-navy` | `#0E2357` | Brand surfaces: the promo banner, score badges, toasts, "Best" badge, the logo's L on light, the product icon in the compact bar. White on it 15.0:1 |
| `--c-band` | `#0B1A42` | The pre-footer and footer band (V10), the hero and dialog scrim colour. White on it 16.9:1. Now a value, no longer `var(--c-ink)` |
| `--c-muted` | `#525A70` | Secondary text, helper lines, placeholders, idle icons. 6.9:1 on white, 6.3:1 on shade, 6.1:1 on tint, 5.9:1 on land tint |
| `--c-action` | `#1A5FD6` | "Harbour blue". Every button fill, links, the selected search tab label and line, picked dates, selected rings, focus ring, checkbox and radio accent. White on it 5.75:1; as text 5.75:1 on white, 5.27:1 on shade, 5.11:1 on tint |
| `--c-on-action` | `#FFFFFF` | Label on action fills (was ink). 5.75:1 |
| `--c-action-hover` | `#134BB0` | Hover fill. White on it 7.9:1 |
| `--c-action-press` | `#0F3F96` | Pressed fill (with the scale .97). White on it 9.7:1 |
| `--c-link` (new) | `var(--c-action)` | Text links on light grounds (was navy) |
| `--c-tint` | `#EBF2FE` | The one interactive tint: selected chips, the open search field, calendar range, the selected currency, sort tab, date strip day, supply and info notes. Ink 15.0:1, action text 5.11:1 |
| `--c-shade` | `#F3F5F9` | Cool grey panels: the "Why" panel, the Recommended band, idle round buttons (steppers, calendar arrows, the menu close), skeletons, place tiles. Ink 15.5:1, muted 6.3:1 |
| `--c-surface` | `#FFFFFF` | Cards, the search card, panels, sheets |
| `--c-ground` | `#FFFFFF` | Page ground |
| `--c-line` | `#DFE3EA` | Hairlines and dividers (decorative) |
| `--c-line-strong` (new; was referenced but never defined) | `#C9D0DB` | Borders that frame without being a control: the search bar, chips at rest, outline cards, the help topic tiles (decorative, 1.6:1) |
| `--c-field` | `#868DA3` | Borders that must read as a control (form inputs, the currency search, the help search): 3.31:1 on white, 3.03:1 on shade |
| `--c-accent` | `#E2572B` | Role renamed "land" (alias `--c-land: var(--c-accent)`): the logo dot on light, the last segment of every landfall line, arrival dots on legs, the issuing dot, the current-product dot in Shop travel, the current step dot. Graphic only, never text: 3.73:1 on white, 4.03:1 on navy (meets 3:1 for graphics) |
| `--c-accent-bright` | `#FF8A5C` | Land on dark and on photos: the logo dot over the hero and in the footer, line ends on dark, the promo chip fill (with ink text 7.3:1). 6.5:1 on navy, 7.3:1 on band |
| `--c-land-deep` (new) | `#A83B16` | Text on the land tint ("Coming soon", "Lower rate" chips on white). 6.4:1 on white, 5.4:1 on land tint |
| `--c-land-tint` (new) | `#FDE9DF` | Promo and "Coming soon" chips on light grounds. Ink 14.4:1 |
| `--c-on-dark` | `#FFFFFF` | Text on navy and band |
| `--c-on-dark-muted` | `#BFCBE6` | Secondary text on navy 9.2:1, on band 10.4:1 |
| `--c-link-on-dark` (new) | `#9FC2FF` | Links, focus rings and toast icons on navy (8.3:1) and band (9.4:1) |
| `--c-on-photo` | `#FDFDFB` | Unchanged |
| `--c-scrim-rgb` | `11, 26, 66` | Scrim and dialog backdrop (the band colour). Was 18, 24, 57 |
| `--c-theme` | `#0E2357` | meta theme-color; `THEME_COLOR.navy` in app/layout.tsx changes with it |
| `--fx-grade` | `none` | The new daylight set is used as photographed (audit rule 4). Harbour keeps its own grade |
| `--c-focus` | `var(--c-action)` | 2px focus ring, 5.75:1 on white; always offset 2 to 3px so it sits on the ground, never on a blue fill |
| `--c-focus-on-dark` | `var(--c-link-on-dark)` | Focus on navy, band and photos (photos keep the ink halo of round 4) |
| `--c-success` | `#1D6B4A` | Unchanged: confirmed, savings text, included ticks. 6.45:1 on white, 5.65:1 on its tint |
| `--c-success-tint` | `#E6F3EC` | Unchanged |
| `--c-save` | `var(--c-success)` | Savings lines |
| `--c-save-fill` (new) | `var(--c-success)` | The "21% below usual" badge on deal photos, white 12/600 text, 6.45:1 |
| `--c-warn` / `--c-warn-tint` | `#8A5A00` / `#FBF0DA` | Unchanged (5.9:1, 5.2:1) |
| `--c-error` / `--c-error-tint` | `#B3261E` / `#FBEAE8` | Unchanged (6.5:1, 5.6:1) |
| `--c-score` | `var(--c-navy)` | Review score badge, white numerals 15.0:1 |
| `--icon-tint` (new) | `var(--c-action)` | The fill layer of duotone icons |
| `--icon-tint-o` (new) | `.2` | Its opacity (.28 on the selected tab is not used: icons do not change on select) |

Removed tokens: `--icon-stroke`, `--icon-stroke-sm` (Phosphor is fill based), `--opsz-display`, `--fw-display`, `--tr-display`, `--f-display` (section 4).

Shadows keep their shapes; their colour moves to the band: `--sh-card: 0 14px 16px -2px rgba(11, 26, 66, .04)`, `--sh-panel: 0 24px 40px -12px rgba(11, 26, 66, .22)`, `--sh-compact: 0 6px 14px rgba(11, 26, 66, .10)`, `--sh-arrow: 0 6px 8px rgba(11, 26, 66, .06)`, `--sh-nav: 0 1px 2px rgba(11, 26, 66, .06)`, `--sh-header: 0 1px 0 var(--c-line), 0 8px 24px -16px rgba(11, 26, 66, .18)`. New `--sh-card-hover: 0 8px 24px -12px rgba(11, 26, 66, .18)` (help tiles only).

Share of colour, the Expedia rule: the page is white and shade; navy is text; action blue appears only on pressable or selected things; terracotta appears only on marks smaller than 12px across or on chips; green and red only on text-sized signals.

### 3.2 Where each role moves (component rules that change with the palette)

| Place (file) | Was | Now |
|---|---|---|
| `.a-button` default (global.css) | teal fill, ink label | action fill, white label; hover `--c-action-hover`; active `--c-action-press` and scale .97; the V9 breathing and arrow nudge stay |
| `.a-button.-bright` | aqua fill, navy label | white fill, action label 600; hover fill `--c-tint`. Used on navy and band (pre-footer, promo banner) |
| `.a-button.-outline` (new) | none | white fill, 1px inset `--c-field` ring, action label 600, height 4rem, padding 0 2rem; hover ring 1.5px `--c-action`, fill `--c-tint` |
| `.a-button.-ghost` | currentColor ring | unchanged (on photos only) |
| `.a-link`, `.c-note__usd` | navy | `--c-link` (action), 500, underline 1px offset .3rem; hover 2px |
| `.a-chip` rest | tint fill | white fill, inset 1px `--c-line-strong`, ink 14/500; hover ring `--c-field` |
| `.a-chip[aria-pressed="true"]`, `[aria-expanded="true"]` | tint plus teal ring | tint fill, inset 1.5px `--c-action`, label `--c-action` 600 (reserve the 600 width as the tab labels do) |
| `.m-cal__day.is-picked` | teal, ink | action fill, white |
| `.m-cal__day:hover` | navy ring | 1.5px `--c-action` ring |
| `.m-cal__cell` range, `.m-place[aria-selected]`, `.m-place:hover`, `.m-opt:has(:checked)`, `.c-opt[aria-pressed]` | aqua tint | `--c-tint`, rings `--c-action` |
| `.a-roundx`, `.m-step__btn`, `.m-cal__nav`, `.m-place__tile`, `.a-skel` base | aqua tint | `--c-shade`; hover (buttons only) `--c-tint` |
| `.m-search__field[aria-expanded]` | tint plus 1px navy ring | tint plus 1.5px `--c-action` ring |
| Header, `.o-header__icon:hover` | navy / aqua on photo | `--c-action` / `--c-on-photo` with opacity .8 |
| `.m-drop__item[aria-current]` dot | teal | `--c-accent` (land) |
| Every landfall line gradient (`.a-landfall`, `.a-texttab` line, `.m-total`, `.f-bd__row.-total`, `.f-sum__total`, `.f-paid`, `.f-bar` and checkout price bar, `.f-cf__h1`, `.f-steps .is-current`) | ink or field, then teal | same base colour, then `--c-accent` from 78 to 100% |
| `.a-landfall.-dark`, `.h-arrive__leg`, `.a-lline.-dark .a-lline__dot` | aqua | `--c-accent-bright` |
| `.f-fare__list .a-svg`, `.h-incl .a-svg` (included items) | teal | `--c-success` |
| `.f-cf__ok::before` (Booking confirmed dot) | teal | `--c-success` with a `--c-success-tint` halo |
| `.b-steps > li.is-current::after` | teal with aqua halo | `--c-accent` with `--c-land-tint` halo |
| `.x-legal__notice` border | teal | `--c-navy` |
| `.m-dest__fare`, `.m-dest__arrow`, `.m-banner__price` | aqua text on navy | `--c-on-dark` 600 |
| `.a-save.-photo` | aqua | `--c-on-photo` |
| `.m-toast .a-svg` | aqua | `--c-link-on-dark` |
| `.o-footer__logo` `--wm-land` | aqua | `--c-accent-bright` |
| `.o-header.-photo` `--wm-land` | aqua | `--c-accent-bright` |
| `.m-compact__go`, `.m-search__go`, `.m-panel__done` | teal, ink | action, white |
| `.a-supplynote`, `.m-notice` (info) | aqua tint | `--c-tint` |
| `.m-railcard__tag` (deal reason chip) | success tint | unchanged |
| Footer band `.o-end` | `--c-band` = ink | `--c-band` = `#0B1A42` |
| Hard-coded colours: components/flights/email.ts `COLOURS.navy`, components/booking/PaymentElement.tsx navy appearance | teal set | `ink #111A3E, muted #525A70, ground #F3F5F9, surface #FFFFFF, tint #EBF2FE, line #DFE3EA, accent #E2572B, action #1A5FD6, onAction #FFFFFF, link #1A5FD6`; Stripe: `colorPrimary #1A5FD6, colorText #111A3E, colorTextSecondary #525A70, borders #868DA3, focus ring #1A5FD6, colorDanger #B3261E` |

After the swap, a text search of app/, components/ and lib/ for `0BA3AD`, `6FE3EA`, `E6F6F8`, `16225A` and `121839` must return nothing (harbour values excepted).

### 3.3 Harbour (P-H) stays whole

Harbour keeps every value it has. The new tokens get harbour values in the `:root[data-palette="harbour"]` block so nothing resolves to a navy-palette colour: `--c-link: var(--c-navy)` (#0A4D68, 9.2:1); `--c-land-deep: #C2410C` (5.2:1); `--c-land-tint: #FDEBE5`; `--c-link-on-dark: #BFE3F2`; `--c-line-strong: #C3D6E1`; `--c-action-press: color-mix(in srgb, var(--c-accent-bright) 82%, #000)`; `--c-band: var(--c-navy)` (as now); `--c-save-fill: var(--c-success)`; `--icon-tint: var(--c-accent)`. Harbour's actions keep the ink label (`--c-on-action: var(--c-ink)`), so `.a-button.-bright` on harbour stays white fill with `--c-ink` label. The developer checks 3004 after each package: no white-on-coral text, no invisible links.

---

## 4. Type: Graphik only

### 4.1 Files and loading

- Graphik (Commercial Type), self-hosted from `landfall/site/app/fonts/`. Loaded in app/fonts.ts at **400, 500 and 600 only**. Light (300) and Bold (700) stay on disk, licensed but unused, so next/font does not preload them (it preloads every file listed).
- Regular is loaded today as a WOFF. Varun's folder also has the WOFF2: copy `fonts/Graphik Web Regular Regular/Web Fonts/105007d99d9df64c50cc24d696d79555.woff2` to `app/fonts/graphik-regular.woff2` (same font: name "Graphik Web Regular Regular", 378 glyphs, checked) and load that. Delete `graphik-regular.woff` from app/fonts.
- Delete `app/fonts/newsreader-latin-var.woff2`, `app/fonts/OFL-newsreader.txt`, the `display` export in fonts.ts, `${display.variable}` in app/layout.tsx, and the `--f-display` lines in tokens.css and global.css.
- Stripe's frame keeps Host Grotesk (approved by Varun); only its colours change (section 3.2).
- Emails: `SERIF` in components/flights/email.ts goes; the wordmark and H1 use `UI` ('Helvetica Neue', Helvetica, Arial, sans-serif) at weight 600 (wordmark 24px, letter-spacing -0.5px; H1 26px, line-height 1.2). Every `font-weight:700` in email.ts becomes 600. The email web preview (/emails/[id]) renders this same HTML, so it follows.

### 4.2 The Medium gap (found today, must be fixed)

fontTools on `graphik-medium.woff2` (and every Medium file in Varun's folder): **115 glyphs, ASCII plus 20 marks**. It has no accented letters (é, á, ú, ñ, ç, ü: "Cancún", "Maison Verrière", "Pátio Quinze", "Cais do Sodré" all show at 500), no no-break space, no ×, no ≈ (the approximate-price sign), no tabular figures (`tnum`) and no `case` feature. Regular, Semibold, Light and Bold have 375 to 378 glyphs, `tnum` and ≈. No Graphik file has ₹ or U+202F (they fall back to the system face; acceptable).

Until Varun gets the full Medium web file (decision 1, section 20):
- global.css adds a stop-gap face before the mapping:
  `@font-face { font-family: "Graphik Gap"; src: url("../fonts/graphik-semibold.woff2") format("woff2"); font-weight: 500; font-style: normal; font-display: swap; unicode-range: U+00A0-00FF, U+0100-017F, U+2190-2193, U+2248, U+202F; }`
  and maps `--f-ui: var(--font-ui), "Graphik Gap", "Helvetica Neue", Arial, sans-serif;`. A glyph missing from Medium is drawn from Semibold instead of Arial (one step bolder, same design). The file only downloads when such a glyph appears at 500.
- No figure is set at 500: every price, time, count and code uses 400 or 600 with `font-variant-numeric: tabular-nums lining-nums` (change `.m-summary__row dd`, `.m-cal__day`, `.m-place__code`, `.o-hero__fare` and any other `.t-num` at 500 to 600 or 400).
- When the full Medium arrives: replace the file, delete the Gap face, nothing else changes.

### 4.3 Scale (tokens.css, round 5 block)

Fluid sizes run from 390 to 1440 (`clamp(min, a + b vw, max)`, root 1rem = 10px).

| Role | Token | 390 | 1440 | Weight | Line height | Tracking | Used for |
|---|---|---|---|---|---|---|---|
| Hero | `--t-hero: clamp(3.6rem, 2.86rem + 1.9vw, 5.6rem)` | 36 | 56 | 600 | 1.06 | -0.03em | Home hero title |
| Display H1 | `--t-h1: clamp(2.8rem, 2.43rem + .95vw, 3.8rem)` | 28 | 38 | 600 | 1.1 | -0.025em | Help Center, About, Contact, 404, confirmation H1, Trips empty title |
| Promo | `--t-promo: clamp(2.4rem, 2.03rem + .95vw, 3.4rem)` | 24 | 34 | 600 | 1.1 | -0.025em | Promo banner headline |
| Section H2 | `--t-h2: clamp(2.4rem, 2.18rem + .57vw, 3rem)` | 24 | 30 | 600 | 1.15 | -0.02em | Home section heads, pre-footer, Help hub sections |
| Page title | `--t-page` (unchanged) | 26 | 32 | 600 | 1.2 | -0.02em | Product page titles, help article H1 |
| Section title | `--t-section` (unchanged) | 20 | 24 | 600 | 1.25 | -0.01em | Product section titles, dialogs |
| City on a tile | `--t-city: clamp(2rem, 1.85rem + .38vw, 2.4rem)` | 20 | 24 | 600 | 1.15 | -0.015em | Trending tiles, deal banners (28 on the big banner: `--t-h2`) |
| H3 | `--t-h3: 1.8rem` | 18 | 18 | 600 | 1.3 | -0.005em | Sub-sections, "Why" items use 17 (`--t-item: 1.7rem`) |
| H4 / card title | `--t-card: 1.6rem` | 16 | 16 | 600 | 1.35 | 0 | Rail cards, help rows, type tiles use 18 |
| Result and summary title | `--t-title: 1.8rem` (unchanged) | 18 | 18 | 600 | 1.35 | 0 | Result cards, booking summary |
| Lead | `--t-lead: clamp(1.6rem, 1.52rem + .19vw, 1.8rem)` | 16 | 18 | 500 on photos, 400 on white | 1.45 | 0 | Hero subline, page intros |
| Body | `--t-body: 1.6rem` | 16 | 16 | 400 | 1.5 | 0 | Body |
| Reading | `--t-read: 1.7rem` | 16 | 17 | 400 | 1.65 | 0 | Help articles, About, legal (16 below 641) |
| Small | `--t-small: 1.4rem` | 14 | 14 | 400 | 1.45 | 0 | Meta, sub-lines, notes |
| Caption | `--t-rank: 1.3rem` | 13 | 13 | 500 | 1.4 | 0 | Fine print, chips text in rails |
| Micro | `--t-micro: 1.2rem` | 12 | 12 | 600 | 1.3 | 0.01em | Badges and tag chips |
| Nav | `--t-nav: 1.4rem` | 14 (menu sheet 18) | 14 | 500 | 1 | 0 | Header items, Shop travel trigger, currency code |
| Search tab | `--t-tab: 1.4rem` | 14 | 14 | 500, selected 600 | 1.2 | 0 | Flights and Stays tabs |
| Field label | `--t-label: 1.2rem` | 12 | 12 | 500 | 1.2 | 0.01em | Search field labels |
| Field value | `--t-value: 1.5rem` | 15 | 15 | 500 (empty: 400 muted) | 1.25 | 0 | Search field values, compact bar segments |
| Button | `--t-button: 1.5rem` | 15 | 15 | 600 | 1.1 | 0 | Buttons (14 on 40px outline pills) |
| Card price | `--t-price: 2rem` | 20 | 20 | 600 | 1.2 | -0.01em | Deal and rail prices, tabular |
| Total | `--t-total: 2.2rem` / `--t-total-lg: 2.8rem` | 22 / 28 | 22 / 28 | 600 | 1.2 / 1.15 | -0.01em / -0.015em | Price blocks |
| Reference | `--t-ref` (unchanged) | 28 | 36 | 600 | 1.1 | +0.06em | Booking reference |
| Wordmark | `.a-logo__word` | 22 | 24 | 600 | 1 | -0.035em | Logo |

Classes in global.css:
- `.t-display` is kept as a class name (it is on about 30 elements) and redefined: `font-family: var(--f-ui); font-weight: var(--fw-strong); text-wrap: balance;` with tracking set by the size class: `.t-hero { letter-spacing: -.03em }`, `.t-h1 { letter-spacing: -.025em; line-height: 1.1 }`, `.t-h2 { letter-spacing: -.02em; line-height: 1.15 }`. No `font-variation-settings` anywhere.
- New: `.t-promo`, `.t-read` (16/1.6 below 641, 17/1.65 from 641), `.t-micro`.
- `--fw-strong` 600 stays the heaviest weight on the site; nothing uses 700.

### 4.4 Every serif to replace (Newsreader and Georgia)

| Place | File | Becomes |
|---|---|---|
| Logo wordmark "landfall" | global.css `.a-logo__word`; Logo.tsx comment | Graphik 600, 2.4rem (2.2rem below 1025), -0.035em, lowercase; the mark shrinks to 2.8rem (2.6rem below 1025), foot on the baseline as before, gap .7rem |
| Hero title | Hero.tsx (`t-display`), global.css `.o-hero__title` | `--t-hero` 600 |
| Hero caption city | global.css `.o-hero__place` | Graphik 600, 1.8rem, -0.01em |
| Home section H2s (Trending, Deals, Recommended, Routes, Stays people are booking, Find your way in / Popular searches, Property types, FAQs, How booking works) | Destinations.tsx, Deals.tsx, Recommended.tsx, Explore.tsx, HowBooking.tsx | `t-display t-h2`, now Graphik |
| Destination city on tiles | home.css `.m-dest__city`, `.m-tdest__city`, `.m-tile__city` | `--t-city` 600 |
| Deal banner city | home.css `.m-banner__city` | `--t-h2` 600 (big), `--t-city` (small) |
| Pre-footer "Where will you land next?" | Footer.tsx | `t-display t-h2`, white |
| About H1 and H2s | app/about/page.tsx | H1 `t-display t-h1`; H2s become `t-section` (they are reading-page heads) |
| Contact H1, "Send us a message" | app/contact/page.tsx | H1 `t-display t-h1`; H2 `t-section` |
| Email previews H1 | app/emails/page.tsx | `t-page` |
| 404 headline | components/account/Pages.tsx | `t-display t-h1`, white |
| Confirmation H1 (both, incl. "We couldn't find this booking") | components/flights/Confirmation.tsx | `t-display t-h1` |
| Next trip city on Trips | components/account/Bookings.tsx `.b-next__title` | `t-section` size 2.4rem 600 |
| Dialog and panel titles | already sans (round 4) | unchanged |
| Email wordmark and H1 | components/flights/email.ts | Helvetica stack 600 (4.1) |
| SplitText example comment, Dialog.tsx comment, Destinations.tsx comment | comments only | reword to "Graphik" |

Done when a text search for `Newsreader`, `f-display`, `opsz`, `Georgia` and `serif` in app/, components/ and lib/ finds nothing (Host Grotesk in PaymentElement.tsx is the one allowed other face).

---

## 5. Header

### 5.1 Layout at 1025 and up (Expedia's rhythm)

- Height `--h-nav: 7.2rem` (was 6.6rem). Below 1025 `--h-nav: 6.4rem`. Header.tsx stops hard-coding `NAV = 66`: it reads `--h-nav` once on mount and on resize (`parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--h-nav')) * 10`).
- `.o-header__in` sits on the content grid: `max-width: calc(var(--container) + 2 * var(--gutter)); margin: 0 auto; padding: 0 var(--gutter);`. At 1440 the logo's left edge is at x 96 and the last item's text ends at x 1344, the same edges as the search card and every section.
- Left: logo (box 4.4rem tall). Shop travel trigger 4rem after the logo.
- Right cluster `.o-header__end`: `gap: 1.6rem`, items `height: 4.4rem; padding: 0 .8rem; font: 500 1.4rem/1 var(--f-ui)`, so text to text is 32px. The cluster has `margin-right: -.8rem` so Sign in's last letter sits on the grid edge.
- Items in order: currency trigger, Support (to `/help`), Trips (to `/bookings`), Sign in (to `/login`) as **plain text, no pill**. Signed in: the first name plus a 16px caret, opening the account menu (unchanged behaviour).
- Vertical: items centre in the 72 bar; caps sit 1 to 2px above centre (Graphik 500 at 14 has a 10px cap height).
- Colours: state A (on the hero photo) `--c-on-photo`; states B and C `--c-ink`. Logo: L `--c-navy` on light, `--c-on-photo` on the photo; dot `--c-accent` on light, `--c-accent-bright` on the photo.
- Hover, focus and current page: the landfall line of round 4, retuned: `::after` left .8rem, right .8rem, bottom 1rem, height 2px, `linear-gradient(90deg, currentColor 0 78%, var(--wm-land) 78% 100%)`, grows 240ms `--ease-reveal`, shrinks 160ms `--ease-in`. Text colour and weight never change.
- States (transparent at 0, solid white with `--sh-header` past 8px, back to transparent at 2px or less, hide on scroll down past 120): **kept from round 4**. Expedia's header is solid and static, but Varun chose the transparent header and has not asked to change it.

### 5.2 1025 to 1279

Same items and gaps. The gutter is 32, so the cluster runs from about x 1000 at 1280. Nothing drops (the round-4 rule hiding the region is moot: the trigger is flag plus code only).

### 5.3 Below 1025 (390 and 768)

- Height 6.4rem; `padding: 0 var(--gutter)` (16 at 390, 32 at 768).
- Logo (mark 2.6rem, word 2.2rem), then at the right two 44px icon buttons: account (`user`, bold, 22px) and menu (`list`, bold, 22px), no gap between them, the last with `margin-right: -1.1rem` so its glyph lines up with the gutter (round 4 rule kept).
- Booking-flow header (travelers, guests, checkout): unchanged layout; "Secure booking" 13/500 muted with a 14px `lock`; the Support icon (`question`, bold) now links to `/help`.

### 5.4 The currency trigger

- Markup: `<button class="c-trigger -header o-header__link">` holding `<img class="c-flag" src="/flags/us.svg" width="20" height="15" alt="">` then `<span class="c-trigger__code">USD</span>`. Gap .8rem. No symbol, no region, no chevron.
- Flag: 20x15, `border-radius: 2px`, `box-shadow: 0 0 0 1px rgba(var(--c-scrim-rgb), .14)` on light (keeps white flags such as Japan's edged); on the photo `0 0 0 1px rgba(255, 255, 255, .35)`. `display: block; flex: none;`.
- Code: 14/500, letter-spacing .01em, the header's text colour.
- Accessible name unchanged pattern: "Currency: US dollar. Change currency" (the region drops from the spoken name too, the flag is decorative). `aria-haspopup="dialog"`.
- Hover: the landfall line like every item.
- Same trigger in the footer (`-footer`): flag 20x15 with the white ring, code 14/600 white, then the currency name 14/400 `--c-on-dark-muted` ("US dollar"); underline on hover.
- Menu sheet row (`-row`, below 1025): "Currency" 14/500 muted over a line of flag 24x18 plus "USD, US dollar" 18/500 ink; 20px `caret-right` muted at the right; 64 tall.

### 5.5 The picker rows (Currency.tsx, currency.css)

- Dialog, search, groups, note, rates line, live count: unchanged.
- Each option: grid `24px 1fr auto`, column gap 1.2rem, 64 tall at 641 and up, padding 1.2rem 1.6rem, radius .8rem.
  - Flag 24x18, radius 2px, the 1px ring.
  - Line 1: the currency's title name 15/500 ink ("US dollar", "Euro", "Pound sterling", "Japanese yen").
  - Line 2: code 13/600 muted, a 6px space, symbol 13/400 muted ("USD $", "EUR €"; the dirham symbol still in `<bdi lang="ar">`).
  - Selected: `--c-tint` fill, 1.5px inset `--c-action` ring, a 20px `check-circle` (bold) in `--c-action` in the third column, `aria-pressed="true"`.
  - Hover: line 1 underlined (1px, offset 3px), no fill. Focus-visible: 2px `--c-focus`, offset 2px.
- 640 and below: one line, 56 tall: flag 24x18, then code 16/600 in a 48px column, then the title name 16/400 ink, check at the right.
- lib/currency.ts: each entry gains `flag` (the flag-icons file code, section 8) and `title` (capitalised singular name). The search also matches `title`.

### 5.6 Shop travel (approved as is)

Layout, content, hover intent, keyboard and motion stay exactly as round 4. It follows the new palette and type only: labels 14/500 for link rows and 16/600 for product rows; product icons become the duotone `plane-duo` and `bed-duo` at 24px; link icons Phosphor bold at 20px in `--c-muted`, hover `--c-action`; the current-product dot is `--c-accent`.

### 5.7 Accessibility and motion

Landmarks, skip link, focus return and the hidden-header rule are unchanged. Header text on the hero photo is re-measured on the new Cape Town and New York slides at 390, 1024 and 1440 (2nd percentile behind each item at least 4.5:1; scrim top fade raised if not). Reduced motion: header state changes 1ms, the line shown at full width.

---

## 6. Search card

One component (components/search/SearchCard.tsx) draws the home hero card, the 404 card and the card that drops from the compact bar.

### 6.1 Anatomy at 1025 and up

```
card: width var(--w-card) = var(--container) (1248 at 1440; the gutter-bounded width below 1312)
      radius 1.6rem, 1px rgba(11,26,66,.10), --sh-panel, white
  tab row: 7.6rem tall, hairline 1px --c-line under it, the tabs centred as a group
       [plane-duo 32]        [bed-duo 32]
         Flights                Stays
       ====action====~land~
  form area: padding 1.6rem 2.4rem 2.4rem
    bar: 5.2rem outside, 1px --c-line-strong, radius 1.2rem, --sh-compact on hover-within
      [takeoff] From | (swap) | [land] To | [calendar] Dates | [users] Travelers   [ Search ]
```

Card height: 76 + 1 + 16 + 52 + 24 = 169 (flights and stays alike).

### 6.2 Tabs (centred, Expedia's anatomy, Landfall's mark)

- `.m-search__tabs { display: flex; justify-content: center; gap: .8rem; height: var(--h-searchtabs); padding: 0 1.6rem; }` with `--h-searchtabs: 7.6rem` (6.8rem at 640 and below).
- Each tab: `min-width: 11.2rem; padding: 1.2rem 1.6rem 1rem; display: inline-flex; flex-direction: column; align-items: center; gap: .6rem;`.
- Icon: duotone spot icon 3.2rem (2.8rem at 640 and below): `plane-duo` for Flights, `bed-duo` for Stays. Line `--c-ink`, tint layer `--icon-tint` (action) at .2. Icons do not change when selected (Expedia's rule; selection is carried by the label and the line).
- Label 14/500 ink; selected 14/600 `--c-action`. Width reserved for the 600 label with the hidden copy (round-4 technique kept).
- Indicator (one per card, slides): 2px tall, `bottom: -1px` on the hairline, full tab width, `linear-gradient(90deg, var(--c-action) 0 78%, var(--c-accent) 78% 100%)`, transform and width over 320ms `--ease-reveal`.
- Hover (fine pointer): unselected label to `--c-action`, 150ms; no fill, no box.
- Focus-visible: 2px `--c-focus` outline, offset -4px, radius .8rem.
- Keyboard and ARIA: unchanged (tablist "What to search", roving tabindex, Arrow keys, Home and End, automatic activation, ids from `useId`).

### 6.3 The field bar at 1025 and up

- `.m-search__bar`: `display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; height: var(--h-sbar)` with `--h-sbar: 5.2rem`; 1px `--c-line-strong`; radius 1.2rem; white. Fields fill the bar's height.
- Flights columns `1.03fr 1.05fr .93fr 1fr` (round-4 fix kept); stays `1.5fr 1fr 1fr`.
- Field: `grid-template-columns: 2rem minmax(0, 1fr); column-gap: 1.2rem; padding: 0 1.6rem; height: 100%`. Icon 20px Phosphor bold in `--c-muted`. Label `--t-label` 12/500 muted, tracking .01em; value `--t-value` 15/500 ink; empty value 15/400 muted; 1px between label and value.
- Dividers: 1px `--c-line`, 2.8rem tall, centred (`top: 1.2rem; bottom: 1.2rem`), hidden next to an open field.
- Swap: 3.2rem circle (was 3.6rem), white, 1px `--c-line-strong`, Phosphor bold `arrows-left-right` 16px in `--c-action`, centred on the From and To divider; a 4px invisible ring keeps a 40px target; rotates 180 degrees on swap (400ms `--ease-settle`, unchanged). Hover: fill `--c-tint`.
- Open field: `--c-tint` fill, 1.5px inset `--c-action` ring, radius 1rem; its dividers fade.
- Invalid: label `--c-error`.
- Search button inside the bar's right end: height `--h-go: 4rem`, margin .5rem .6rem .5rem 0, padding 0 2rem, radius .8rem, action fill, white 15/600, a 16px bold `magnifying-glass` before the label. **Visible label "Search"**; accessible name "Search flights" or "Search stays" (contains the visible word, WCAG 2.5.3). Hover `--c-action-hover`; active press.
- Field hover: label to ink, icon to `--c-action`, 150ms; no fill.
- Values never truncate at 1280 and 1440 with "Mexico City (MEX)", "New York (JFK)", "Dec 10 to Dec 17", "2 adults, Economy" (check again at 1025: if any truncates there, the Flights columns get 24px more from Travelers).

### 6.4 641 to 1024 (768 and 1024)

- Card `max-width: 72rem`, centred. Tab row as at 1440 (7.6rem, centred).
- Form area padding 1.6rem 2rem 2rem. No bar border: fields become separate boxes, 2 columns, `gap: .8rem`, each 4.8rem tall, 1px `--c-line-strong`, radius 1rem (Destination spans both columns in Stays).
- Swap sits on the gap between From and To, centred vertically on the row.
- Search: full width under the fields, 4.8rem, radius 1rem, margin-top 1.2rem, label "Search", accessible name as above.

### 6.5 390 (640 and below)

- Card `width: calc(100% - 2 * var(--gutter))`, radius 1.6rem, docked over the photo's lower edge on home (unchanged).
- Tab row 6.8rem, no side padding: two tabs `flex: 1`, icon 2.8rem over a 14/500 label (selected 600 action), the indicator spans the selected half.
- Form area padding 1.2rem. Fields stacked as separate boxes 4.8rem tall, gap .8rem, 1px `--c-line-strong`, radius 1rem, icon 20 at 1.4rem from the edge, text at 4.6rem. Swap at the right edge between From and To, arrows turned to point up and down (unchanged).
- Search: full width 4.8rem, radius 1rem, margin-top 1.2rem.
- First-screen rule: on 390 x 844 the Search button ends at or above 844 (today 817; the tab row grows 16px and the four fields shrink 32px, so about 801). Measure; if it misses, take the difference from the hero's top padding first.

### 6.6 The 404 card

Same component and values as the home card at every width. It sits 32px under the subline at 1025 and up.

### 6.7 The compact bar on inner pages and home

- Bar keeps its size (86rem by 5.2rem at 1025 and up; the 52px pill below), border 1px `--c-line-strong`, radius 1.2rem, `--sh-compact`.
- Segment text `--t-value` 15/500 (was 16), icons 20px bold muted; the route segment's product icon (`plane` or `bed`, bold) in `--c-navy`.
- Go button 4.4rem square, radius .8rem, action fill, white 18px `magnifying-glass`.
- 390 pill: line 1 15/600, line 2 13/400 muted; product icon 20 navy.
- The dropped card on inner pages is the 6.1 card at the container width; it carries the centred tabs.

### 6.8 Motion and reduced motion

Indicator 320ms `--ease-reveal`; the form swap keeps its 360ms rise; swap button 400ms `--ease-settle`. Reduced motion: the indicator jumps (1ms), no rise, the swap button does not rotate.

---

## 7. Icons: Phosphor

### 7.1 The set and why

**Phosphor Icons, `@phosphor-icons/core@2.1.1`, MIT licence** (Copyright 2023 Phosphor Icons). Files fetched one by one from unpkg, never `npm install`:
- UI glyphs: `https://unpkg.com/@phosphor-icons/core@2.1.1/assets/bold/<name>-bold.svg`
- Spot icons: `https://unpkg.com/@phosphor-icons/core@2.1.1/assets/duotone/<name>-duotone.svg`
- Licence: `https://unpkg.com/@phosphor-icons/core@2.1.1/LICENSE` to `landfall/site/licenses/phosphor.txt`. Delete `licenses/lucide.txt` once no Lucide path is left.

Every name in 7.3 was checked on unpkg today (HTTP 200). Why switch: the specimen at 20 and 32px shows Lucide at 1.75 reading thin and technical next to Expedia's and Booking.com's glyphs. Phosphor "bold" draws a 1.9px line at 20px with round, friendly geometry, and the same family's "duotone" weight gives a two-tone spot icon (line plus a 20% tinted fill) that does the job of Expedia's illustrated tab art without copying it, in Landfall's own blue. One family, two weights, one drawing language. Lucide 2 (stroke 2) was the runner-up: heavier, but no two-tone tier, so the tabs would still read as thin outlines. Material Symbols was ruled out again (its plane is a solid silhouette, which Varun called unprofessional).

Known trade-off: Phosphor's bed is drawn from the side (Booking and Expedia draw it from the front). Accepted; it reads clearly at 24 and 32 with its tinted mattress.

### 7.2 Sprite technique

- Phosphor SVGs are filled outlines on a 256 grid. Each symbol: `<symbol id="i-NAME" viewBox="0 0 256 256">` holding the file's `<path>` elements unchanged (drop the root `fill="currentColor"`; the `.a-svg` rule supplies it).
- `.a-svg { width: 2rem; height: 2rem; flex: 0 0 auto; fill: currentColor; stroke: none; }`; `.a-svg.-sm` 1.6rem; `.a-svg.-lg` 2.4rem; new `.a-svg.-spot` 3.2rem, `.-spot-lg` 4rem, `.-spot-xl` 4.8rem.
- Duotone symbols (ids ending `-duo`): the file's tint path (`opacity="0.2"`) is written with `style={{ fill: 'var(--icon-tint, currentColor)', opacity: 'var(--icon-tint-o, .2)' }}` instead of its opacity attribute; the line path inherits `currentColor`. Custom properties inherit into the `<use>` shadow tree, so `.a-svg.-duo { --icon-tint: var(--c-action); --icon-tint-o: .2; }` colours every instance. On navy grounds `.-duo` gets `--icon-tint: var(--c-link-on-dark)` and `--icon-tint-o: .35`.
- Icon.tsx: `size?: 'sm' | 'lg' | 'spot' | 'spot-lg' | 'spot-xl'`; a `-duo` id adds the `-duo` class automatically. Icons stay decorative (`aria-hidden`).
- Remove every `stroke-width` rule aimed at `.a-svg` (global.css `.o-header__shop .a-svg`, `.o-header__signin .a-svg`, `.a-flyhere .a-svg`, `.m-cal__nav .a-svg`, `.m-step__btn .a-svg`, `.o-footer__top .a-svg`, and the `-sm` rules in hotels.css and the footer).
- The flight-path plane (`.a-route__plane`) keeps `offset-rotate: auto 45deg`: Phosphor's `airplane-tilt` also points up and to the right. Check the drawn route at 1440 and with reduced motion.
- Sprite.tsx header comment names the set, version, licence and the two weights.

### 7.3 Map (every sprite id)

Ids that exist stay; components only change where a new id is listed.

| Sprite id | Phosphor icon (weight) | Used for |
|---|---|---|
| search | magnifying-glass (bold) | Search buttons, finders, help search |
| swap | arrows-left-right (bold) | Swap From and To |
| plane | airplane-tilt (bold) | Compact bar, airport rows, flight path, confirmation |
| takeoff | airplane-takeoff (bold) | From |
| land | airplane-landing (bold) | To, arrival lines |
| bed | bed (bold) | Compact bar, room beds |
| building | buildings (bold) | Property types link in Shop travel |
| deal | seal-percent (bold) | Deals link in Shop travel |
| help | question (bold) | Support icon in the booking-flow header |
| pin | map-pin (bold) | Destination field, city rows |
| calendar | calendar-dots (bold) | Dates |
| user | user (bold) | Account icon |
| users | users (bold) | Travelers, guests |
| menu | list (bold) | Menu button |
| close | x (bold) | Close buttons |
| arrow / arrow-l | arrow-right / arrow-left (bold) | Button arrows, back links |
| chev-l, chev-r, chev-d, chev-u | caret-left, caret-right, caret-down, caret-up (bold) | Carousels, rows, triggers |
| minus, plus | minus, plus (bold) | Steppers, accordions |
| check | check-circle (bold) | Selected options, inclusions |
| tick | check (bold) | Plain ticks, done steps |
| alert | warning (bold) | Warnings |
| info | info (bold) | Notes |
| error | warning-octagon (bold) | Errors |
| filter | sliders-horizontal (bold) | Filters |
| sort | sort-ascending (bold) | Sort |
| copy | copy (bold) | Copy reference |
| download | download-simple (bold) | Documents |
| eye, eye-off | eye, eye-slash (bold) | Show password |
| lock | lock-simple (bold) | Secure booking, Pay notes |
| mail | envelope-simple (bold) | Email |
| phone | phone (bold) | Phone |
| clock | clock (bold) | Times, price valid until |
| bag | briefcase (bold) | Cabin bag |
| suitcase | suitcase-rolling (bold) | Checked bag |
| seat | armchair (bold) | Seats |
| refund | arrow-u-up-left (bold) | Refunds |
| change | arrows-down-up (bold) | Changes |
| wifi | wifi-high (bold) | Amenity |
| coffee | coffee (bold) | Breakfast |
| gym | barbell (bold) | Amenity |
| pool | swimming-pool (bold) | Amenity |
| spa | flower-lotus (bold) | Amenity |
| glass | martini (bold) | Bar |
| parking | letter-circle-p (bold) | Parking |
| snow | snowflake (bold) | Air conditioning |
| paw | paw-print (bold) | Pets |
| access | wheelchair (bold) | Accessibility |
| map | map-trifold (bold) | Map |
| star | star (bold) | Stars |
| card | credit-card (bold) | Payment |
| doc | file-text (bold) | Documents, terms |
| ticket | ticket (bold) | E-tickets |
| signout | sign-out (bold) | Sign out |
| edit | pencil-simple (bold) | Edit |
| trash | trash (bold) | Delete |
| grid | squares-four (bold) | Gallery grid |
| expand | corners-out (bold) | Open gallery |
| globe | globe-simple (bold) | Region |
| door | door-open (bold) | Check-in |
| baby | baby (bold) | Infants |
| moon (early morning filter) | moon-stars (bold) | 00:00 to 04:59 |
| sunrise (morning) | sun-horizon (bold) | 05:00 to 11:59 |
| sun (afternoon) | sun (bold) | 12:00 to 17:59 |
| sunset (evening) | moon (bold) | 18:00 to 23:59 |
| **new** thumbs-up, thumbs-down | thumbs-up, thumbs-down (bold) | "Was this article helpful?" |
| **new** chat | chat-circle-text (bold) | "Send us a message" |
| **new** headset | headset (bold) | Contact rows |
| **new** plane-duo | airplane-tilt (duotone) | Flights tab, Shop travel and menu product rows, Help topic "Booking flights" |
| **new** bed-duo | bed (duotone) | Stays tab, product rows, Help topic "Stays" |
| **new** receipt-duo | receipt (duotone) | Why: "The total, up front" |
| **new** seal-duo | seal-check (duotone) | Why: "Checked before you pay" |
| **new** shield-duo | shield-check (duotone) | Why: "Charged once it's confirmed"; Help topic "Privacy and security" |
| **new** headset-duo | headset (duotone) | Why: "Help with every booking"; Help hub "Contact us" |
| **new** card-duo | credit-card (duotone) | Help topic "Payments and prices" |
| **new** refund-duo | receipt-x (duotone) | Help topic "Changes, cancellations and refunds" |
| **new** user-duo | user-circle (duotone) | Help topic "Your trips and account" |
| **new** ticket-duo | ticket (duotone) | Help hub "Find your booking" |
| **new** chat-duo | chat-circle-text (duotone) | Help contact panel "Send us a message" |
| pause, play | already removed | |

### 7.4 Sizes by place

UI glyphs: 16 inside buttons and small controls, 20 in fields, lists, segments, notes; 22 for header icon buttons below 1025; 24 for list rows that lead with an icon. Spot icons: 24 in Shop travel and menu product rows, 32 in the search tabs (28 at 390) and help topic tiles (28), 40 in the "Why" panel (32 at 390), 32 in the help hub quick cards.

---

## 8. Flags

- Set: **flag-icons 7.5.0** by Panayiotis Lipiridis, **MIT** (`https://unpkg.com/flag-icons@7.5.0/LICENSE` to `landfall/site/licenses/flag-icons.txt`). 4x3 rectangular SVG files, square corners (we round them 2px in CSS).
- Source per file: `https://unpkg.com/flag-icons@7.5.0/flags/4x3/<code>.svg`, saved to `landfall/site/public/flags/<code>.svg`. Downloaded as files, no package installed. All 18 were fetched to the scratchpad today (HTTP 200) and checked to hold no script or external link.
- Rendering: `<img src="/flags/<code>.svg" width="20" height="15" alt="" decoding="async">` (24x18 in the picker and menu row; the picker's images `loading="lazy"`). The CSP's `img-src 'self'` already allows them. Decorative: the currency code and name carry the meaning.
- Size note: `mx.svg` is 84.8 KB (the coat of arms) and `br.svg` 7.1 KB; every other file is under 2.2 KB. The Mexican flag only loads when the picker opens or when MXN is chosen; acceptable. Do not hand-edit flag files.

| Currency | Flag file | Flag shown |
|---|---|---|
| USD | us.svg | United States |
| EUR | eu.svg | European Union (stands for the euro area; see conflict 6) |
| GBP | gb.svg | United Kingdom |
| CAD | ca.svg | Canada |
| AUD | au.svg | Australia |
| NZD | nz.svg | New Zealand |
| CHF | ch.svg | Switzerland |
| JPY | jp.svg | Japan |
| SGD | sg.svg | Singapore |
| HKD | hk.svg | Hong Kong |
| INR | in.svg | India |
| AED | ae.svg | United Arab Emirates |
| ZAR | za.svg | South Africa |
| MXN | mx.svg | Mexico |
| BRL | br.svg | Brazil |
| SEK | se.svg | Sweden |
| NOK | no.svg | Norway |
| DKK | dk.svg | Denmark |

---

## 9. The home page

### 9.1 Order and rhythm

One order for both modes (sections swap their content in place with `ModeSwap`, as today):

1. Hero with the search card (unchanged structure, section 6).
2. **Promo banner** (new, 9.3).
3. Trending destinations (refined, 9.7).
4. **Why book with Landfall?** (new, 9.4; takes the trust row from "How booking works").
5. Deals: the two deal banners and "Lower prices for your dates" merged into one section (refined, 9.8).
6. Recommended for you (shade band, unchanged content).
7. **Find the right kind of stay** (property types as portrait tiles, 9.6).
8. **Before and after you book** (new benefits band, 9.5).
9. Routes people are booking / Stays people are booking (the route board, unchanged content).
10. **Popular searches** (the region browser, renamed and merged, 9.9).
11. Questions before you book (trimmed, 9.10).
12. Pre-footer and footer.

Removed from home: "How booking works" (the four steps move to the Help Center hub, 10.4; the trust row becomes the Why panel), the Popular searches accordion (Explore.tsx `PopularPane`, `Popular`), and the unused components/home/HowTo.tsx (delete the file).

Rhythm (Expedia's calm): every section on the 1248 container, heads left aligned (Trending's centred head moves left too), H2 `--t-h2`, sub-line 15/400 muted 8px under it, content 24px under the head. Space between sections `--s-module: clamp(4rem, 3.48rem + 1.33vw, 5.6rem)` (40 at 390, 56 at 1440) above and below, so 80 to 112 between two sections' content. Shade bands (Recommended) keep `--s-band` padding inside. The promo banner sits 48px under the hero's bottom edge (40 under the card at 390).

### 9.2 Honesty rule: `staysOpen()`

New in server/env.ts: `staysOpen(): boolean` returns true when `supplyMode() === 'simulated'` or the env `STAYS_LIVE === 'true'` (set by the studio once Duffel Stays is switched on). app/page.tsx passes it to the sections. When it is false (the live Duffel site today):
- the promo banner shows its "coming soon" variant in Stays mode;
- Stays mode hides the price-bearing stay sections that cannot be booked: the stay deal cards and banners, Recommended stays, Stays people are booking. In their place Stays mode shows one "Stays are coming soon" panel (the Unavailable card, 9.11);
- property-type tiles stay (they describe kinds of stay) and the section sub-line says "Stays are coming soon to Landfall".
Flights mode is never affected. On 3003 (simulated supplier, test mode) everything shows as today.

### 9.3 Promo banner (new; Expedia's percent-off banner, Booking's offer shell)

Component components/home/Promo.tsx, data from lib/mock/home.ts.

Data (computed, never typed):
- Flights: `maxPct = max over data.flightDeals of floor((usual - fare) / usual * 100)` and `routes = data.flightDeals.length`; `top` = the deal with that percentage (today Paris, 21%, from $218 against $276; 10 routes).
- Stays (only when `staysOpen()`): `maxPct = max of LOWER_RATES pct over data.hotelDeals` (today 20%), `stays = data.hotelDeals.length`, `top` = the first deal with that percentage.
- Hide the banner if `maxPct < 10` or there are fewer than 3 deals (nothing honest to say).

Copy (all strings go to content/copy.md, Home):

| Variant | Chip | Headline (H2) | Line | Fine print | Button |
|---|---|---|---|---|---|
| Flights | `plane` 14px + "Flights from London" | "Up to 21% below the usual fare" | "Return flights to 10 cities, taxes and fees included" | "Compared with each route's usual return fare over the last 30 days. One adult, economy." | "See the deals" (to `#deals`, sets the Deals chips to All) |
| Stays, open | `bed` 14px + "Stays" | "Up to 20% off the usual nightly rate" | "Weekend, weeknight and long-stay rates at 10 stays, taxes and fees included" | "Compared with the same room and rate on other nights. Per room per night." | "See the deals" |
| Stays, not open | "Coming soon" | "Stays are coming to Landfall" | "Flights are open now, with taxes and fees in every price." | none | "Search flights" (switches the page to Flights and focuses From) |

Numbers print through `useMoney()` where they are money; percentages and counts are plain.

Layout:
- 1025 and up: one band on the container, `background: var(--c-navy); color: var(--c-on-dark); border-radius: 1.6rem; padding: 2.8rem 3.2rem; display: grid; grid-template-columns: minmax(0, 1fr) 24rem auto; align-items: center; column-gap: 3.2rem; min-height: 14rem`.
  - Left: chip (`--c-accent-bright` fill, ink 12/600, height 2.4rem, padding 0 .8rem, radius .6rem, icon 14, gap .6rem); 1.2rem; headline `--t-promo` 600 white, max 26ch; .6rem; line 15/400 `--c-on-dark-muted`, max 60ch; .6rem; fine print 13/400 `--c-on-dark-muted`.
  - Middle (flights): the existing FlightPath (components/ui/FlightPath.tsx) from LHR to the top deal's airport (CDG today), `-once`, on-dark colours: dotted line `rgba(255,255,255,.4)`, start ring white, end dot `--c-accent-bright`, plane white, codes 13/600 white. It plays once when 40% of the banner is in view (IntersectionObserver). Stays open: the top deal's lead photo, 12rem square, radius 1.2rem, `alt=""`. Stays not open: the `bed-duo` icon at 4.8rem on the navy tint.
  - Right: `.a-button -bright` (white pill, action label 15/600, 16px arrow), 4.4rem.
- 641 to 1024: the middle column drops; grid `1fr auto`; padding 2.4rem.
- 390: one column, padding 2rem, radius 1.6rem; headline 24/600 over up to three lines; the button full width 4.8rem under the fine print, 1.6rem above it.
- Not a link as a whole; only the button. Focus on the button: 2px `--c-focus-on-dark`, offset 3px.
- Reduced motion: the route is drawn, the plane sits at the end (the existing `route-still` rule).

### 9.4 "Why book with Landfall?" (new; Booking's promise block, photo led)

Component components/home/Why.tsx. Section id `why`, H2 "Why book with Landfall?" (a question, allowed).

Content (true of the build today; payment model confirmed in server/payments/stripe.ts: authorise at Pay, capture only after the airline or property confirms):

| # | Spot icon | Title (flights) | Line (flights) | Stays mode |
|---|---|---|---|---|
| 1 | receipt-duo | The total, up front | Every fare shows taxes and fees for everyone on the booking. | "The whole stay, priced" / "Every rate shows all nights, rooms and guests, with taxes and fees." |
| 2 | seal-duo | Checked before you pay | We confirm the fare with the airline just before payment. If it changed, you decide. | "Confirmed before you pay" / "We check the room with the property just before payment." |
| 3 | shield-duo | Charged once it's confirmed | Your card goes to Stripe, and we take the payment only when the airline confirms. | same, "when the property confirms" |
| 4 | headset-duo | Help with every booking | Call, email or write to us with your booking reference. Visit the Help Center (link) | same |

Layout:
- 1025 and up: one panel, `background: var(--c-shade); border-radius: 1.6rem; overflow: hidden; display: grid; grid-template-columns: 40% 60%; min-height: 34rem`. Left: the photo (11.4, `why/wing-over-clouds`), `object-fit: cover`, fills the panel height, no text on it, `alt=""`. Right: padding 4rem 4.8rem; a 2 by 2 list (`<ul>`), gap 3.2rem 4rem; each item: spot icon 4rem (`-spot-lg`), 1.6rem gap, title `--t-item` 17/600 ink, .6rem, line 15/400 muted, max 34ch. Item 4's "Visit the Help Center" is an `.a-link` to `/help`.
- 641 to 1024: photo on top, 16:7, full panel width; the list under it, 2 by 2, padding 3.2rem.
- 390: photo on top 16:9; the list as four rows, each `grid-template-columns: 3.2rem 1fr; gap: 1.6rem; padding: 1.6rem 2rem`, hairlines between rows (Booking's phone pattern).
- Nothing in the panel is clickable except the link; no hover state.
- It replaces `.m-trust` (delete the trust list markup and its CSS).

### 9.5 "Before and after you book" (new; Expedia's "Travel better", photo led)

Component components/home/Benefits.tsx. Section id `more`. H2 "Before and after you book", no sub-line.

| Card | Photo (11.4) | Title | Line | Button |
|---|---|---|---|---|
| 1 | benefits/packing-suitcase | Every trip in one place | Bookings, references and e-tickets together, on your phone or computer. | Signed out "Create an account" (`/register`); signed in "Go to your trips" (`/bookings`) |
| 2 | benefits/airport-window | Prices in your currency | See prices in 18 currencies at today's rate. You always pay in US dollars. | "Change currency" (opens the picker) |
| 3 | benefits/terminal-bright | Answers in plain words | Changes, refunds, payments and bags, explained in the Help Center. | "Visit the Help Center" (`/help`) |

Layout:
- 1025 and up: three columns, gap 2.4rem. Card: no border, no fill (Priceline: chrome only where the whole card links; here only the button links). Photo 16:9, radius 1.2rem, `alt=""`; 1.6rem; title 18/600 ink; .6rem; line 15/400 muted, two lines max at 1440; 1.6rem; `.a-button -outline` 4rem with a 16px arrow.
- 641 to 1024 and 390: a horizontal rail with scroll snap (the existing Rail component), card width 30rem at 641 to 1024, `82vw` at 390, gap 1.6rem, the next card peeking; rail arrows only at 641 and up.
- Not three icon cards: each card leads with a photo and carries its own action.

### 9.6 "Find the right kind of stay" (property types, refined)

Explore.tsx `PropertyTypes`. Section id `property-types` (Shop travel links here, unchanged).

- H2 "Find the right kind of stay". Sub-line "From full-service hotels to apartments with a kitchen" (when `staysOpen()` is false: "Hotels, resorts, apartments and more. Stays are coming soon to Landfall.").
- Types: only those in the catalogue (today Hotel, Boutique hotel, Guesthouse, Apartment, Aparthotel, Resort), in this order: Hotels, Resorts, Boutique hotels, Apartments, Guesthouses, Aparthotels. No Villas: the catalogue has none (conflict 14).
- Tile: portrait 3:4, radius 1.2rem, the whole tile is the link (to `/hotels?type=...`, with the last searched city when known, as today). Photo per type (11.4), `alt=""` (the label names it). Scrim `linear-gradient(to top, rgba(var(--c-scrim-rgb), .78) 0%, rgba(var(--c-scrim-rgb), .34) 40%, rgba(var(--c-scrim-rgb), 0) 62%)`. Label at bottom left, inset 1.6rem: type 18/600 white; .2rem; the existing line (TYPE_LINE) 13/500 white at .92 opacity, two lines max.
- 1025 and up: six tiles in one row, gap 1.6rem (194 by 259 at 1440). 641 to 1024: rail, tile 22rem wide, 3.3 visible. 390: rail, tile 15.6rem (156 by 208), 2.2 visible, snap.
- Hover (fine pointer): photo scale 1.04 over 500ms `--ease-std`, label underlined. Focus-visible: 2px `--c-focus`, offset 3px. Reduced motion: no scale.

### 9.7 Trending destinations (refined)

- Head left aligned; sub-line unchanged.
- Grid 2 over 3 (unchanged sizes), radius 1.6rem, new daylight photos (11.4).
- Scrim darkest at the top where the label sits: `linear-gradient(180deg, rgba(var(--c-scrim-rgb), .58) 0%, rgba(var(--c-scrim-rgb), .16) 42%, rgba(var(--c-scrim-rgb), 0) 62%)`. Measure the city name on all five photos (2nd percentile behind the text at least 3:1 for the 24px name, 4.5:1 for the 14px lines).
- Label top left, inset 2rem: city `--t-city` 600 white; country 14/500 white; then a third line 14/600 white: Flights "Return from $412"; Stays when open "Stays from $84 a night"; Stays not open: no third line. Prices via `useMoney().label`.

### 9.8 Deals (banners and cards merged)

- One section, id `deals` (the promo and Shop travel link here). H2 "Lower prices for your dates", sub-line unchanged; then the two deal banners (round 3 layout, new photos 11.4); 2.4rem; the chips row; the rail.
- Banner city: big banner `--t-h2` 600, small `--t-city` 600; line 16/500 white; CTA `.a-button` (action, white label) on the big banner and `.a-button -ghost` on the small, both kept. Banner scrim unchanged; re-measure the text on the new photos.
- Deal cards: a badge on the photo, top left, inset 1.2rem: `--c-save-fill` with white 12/600, height 2.4rem, padding 0 .8rem, radius .6rem, text "21% below usual" (flights: `floor(saving / usual * 100)`; stays: the lower rate's pct, "20% off usual rate"). The saving line under the price stays. Price `--t-price` 600 tabular.
- Chips: section 3.2 chip rules.

### 9.9 Popular searches (the region browser, renamed and merged)

- Explore.tsx `Browse` becomes the section "Popular searches", sub-line "Flights and stays from London, by region or by city". Section id `popular` (Shop travel's "Popular searches" link lands here); keep the `browse` and `browse-types` anchors as empty spans.
- Content and tabs unchanged (By region, By city; landfall-line text tabs; chips; the 112px thumbnail cards with flight and stay links). In Stays mode with stays not open, the cards show their flight link only.
- Delete `PopularPane`, `Popular`, the `.m-popular` and `.m-pop` CSS, and the `popular` field use in lib/mock/home.ts if nothing else reads it (the footer reads its own list).

### 9.10 Questions before you book (trimmed)

- Six questions per mode (flights: taxes, bags, change or cancel, price changed, e-ticket, contact; stays: whole stay, free cancellation, breakfast, check-in, pay now or at the property, contact). Their ids stay.
- Under the list: `.a-link` with an arrow, "More answers in the Help Center", to `/help/flights` (flights mode) or `/help/stays`.
- The contact answers link to `/help` contact options (`/help#contact`) instead of `/contact`.

### 9.11 Stays coming soon panel on home

When `staysOpen()` is false, Stays mode shows the Unavailable card (components/hotels/Unavailable.tsx, `kind="soon"`) inside a section in the place of the Deals section, without a city photo: it uses `pages/window-wing-coast` (11.4). Copy unchanged ("Stays are coming soon", "You can't book stays on Landfall yet. Flights are open now, with taxes and fees in every price.", "Search flights").

---

## 10. Help Center

### 10.1 Routes

| URL | Page | Notes |
|---|---|---|
| `/help` | Hub | `?q=` shows search results in place (server-rendered, shareable) |
| `/help/[topic]` | Topic page | 6 topics; unknown slug: 404 |
| `/help/[topic]/[article]` | Article page | 25 articles; unknown slug: 404; an article under the wrong topic redirects to its own topic |
| `/contact` | Contact form (kept) | The fallback: "Send us a message". Accepts `?topic=help&article=<slug>` (new) and prefills the message with "About the help article: <title>" |
| `POST /api/help/feedback` | "Was this helpful?" | Body `{ article: string, helpful: boolean }` |

The header's Support link, the booking-flow Support icon, the menu sheet's "Support and contact" row (renamed "Help Center") and the footer Help column point at `/help`.

All help pages: `export const metadata` titles "Help Center", "<Topic> | Help Center", "<Article title> | Help Center" (the layout template adds "| Landfall"); the whole demo stays noindex.

### 10.2 Data (static, in the codebase)

New `landfall/site/lib/help/content.ts`, pure and server-safe:

```ts
import type { IconName } from '@/components/chrome/Sprite';
export type HelpTopic = { slug: 'flights' | 'payments' | 'changes' | 'stays' | 'trips' | 'safety'; title: string; blurb: string; icon: IconName };
export type HelpBlock =
  | { p: string }                         // a paragraph; [label](/path) makes an internal link; {phone} {email} {currencies} are filled from lib/site.ts and lib/currency.ts
  | { list: string[] }                    // bullet list
  | { steps: string[] }                   // numbered steps (an <ol>)
  | { h: string }                         // an H2 inside the article
  | { note: string; tone?: 'info' | 'warn' }; // a Notice
export type HelpArticle = {
  slug: string; topic: HelpTopic['slug']; title: string; summary: string;
  keywords: string[]; body: HelpBlock[]; related: string[];
  popular?: number;          // order in the hub's Popular articles (1 to 8)
  when?: 'staysOpen' | 'staysClosed'; // only for the two bodies of "Can I book stays on Landfall?"
  confirm?: string;          // what the client must confirm (never rendered; listed in section 20)
};
export const TOPICS: HelpTopic[]; export const ARTICLES: HelpArticle[];
export function searchHelp(q: string): HelpArticle[];
```

- Link syntax: only `[label](/path)` or `[label](/path#hash)` with a path starting "/" is turned into a Next `Link`; anything else prints as text. No HTML in content.
- `searchHelp`: lower-case, split on spaces, drop words under 2 letters; score each article: 6 for each word in the title, 4 in keywords, 2 in the summary, 1 in the body text; keep score of at least 2; sort by score then title; at most 20.
- The stays article has two bodies (`when`); the page picks one with `staysOpen()`.

### 10.3 The hub, `/help`

Order and layout at 1440 (all on the container):
1. **Top**, padding-top `calc(var(--h-nav) + 4.8rem)`: grid `minmax(0, 1fr) 44rem`, gap 4.8rem, align center.
   - Left: H1 "Help Center" (`t-display t-h1`); 1.2rem; lead 17/400 muted "Answers about booking, payments, changes and your trips. Search, or pick a topic."; 2.4rem; the search form (`role="search"`, label "Search help" visually hidden): a 5.2rem field (1px `--c-field`, radius 1.2rem, white, `magnifying-glass` 20 muted at 1.6rem, placeholder "Try refund, e-ticket or currency" 16/400 muted, text 16/400 ink) and, 1.2rem to its right, `.a-button -inner` "Search" 5.2rem tall. Focus: 2px `--c-focus` ring offset 2px.
   - Right: photo `help/departures-board`, 3:2, radius 1.6rem, `alt=""`.
2. **Quick cards**, 3.2rem below: two link cards side by side (each 1fr, gap 1.6rem), white, 1px `--c-line-strong`, radius 1.2rem, padding 2rem 2.4rem, grid `3.2rem 1fr auto`, gap 1.6rem: spot icon 3.2rem, title 17/600 ink, line 14/400 muted, `caret-right` 20 muted.
   - "Find your booking": `ticket-duo`; signed out "Sign in to see Trips, or use the booking reference in your confirmation email." to `/bookings`; signed in "Your upcoming and past trips, with their references." to `/bookings`.
   - "Contact us": `headset-duo`; "Call, email or send a message with your booking reference." to `#contact`.
   - Hover: border `--c-field`, `--sh-card-hover`, title underlined; no fill. Focus 2px ring offset 2px.
3. **Search results** (only with `?q=`), in place of 4 to 6: H2 (`t-section`) "6 articles for “refund”"; a polite live region repeats the count; a bordered list of result rows (title 16/600 ink, summary 14/400 muted one line, topic name 13/500 muted at the right on 1025 and up); "Clear search" text link back to `/help`. No results: "No articles match “xyz”. Try another word, or contact us." with the Popular articles list and the contact panel.
4. **Browse help topics**: H2 (`t-display t-h2`); 2.4rem; grid 3 columns at 1025 and up (2 at 641 to 1024, 1 at 390), gap 1.2rem. Tile: a link, 7.6rem tall, white, 1px `--c-line-strong`, radius 1.2rem, padding 0 2rem, grid `2.8rem 1fr auto`, gap 1.6rem: spot icon 2.8rem; title 17/600 ink over "5 articles" 13/400 muted; `caret-right` 20 muted. Hover as the quick cards.
5. **Popular articles**: H2; a bordered panel (radius 1.2rem, 1px `--c-line`) of 8 rows in two columns at 1025 and up (one column below): row 5.6rem, padding 0 2rem, title 16/500 ink, `caret-right` 20 muted; hairlines between rows; hover: title underlined; the 8 are the articles with `popular` 1 to 8.
6. **How booking works**: the round-3 steps with the landfall line (moved from home, flights steps), components/help/HowSteps.tsx (the code of `Steps` and the line from components/home/HowBooking.tsx, moved, not shared), on a `--c-shade` band with radius 1.6rem and padding 4.8rem 4rem; H2 "How booking works", sub "From the search to the ticket in your inbox"; link under it "Read the full guide" to `/help/flights/how-to-book-a-flight`. The line draws once in view (1200ms `--ease-reveal`); reduced motion: drawn.
7. **Safety notice**: a `.m-notice` (info): title "We never ask for card details by phone, email or chat", body "You pay on the site, through Stripe, and nowhere else. If someone asks for your card details in a call or a message, don't share them and contact us." [Client to confirm, section 20.]
8. **Contact** (id `contact`): H2 "Still need help?"; sub "Have your booking reference ready. It's in your confirmation email."; three options in a row at 1025 and up (stacked below), each a white bordered box radius 1.2rem, padding 2.4rem: icon 24 bold (`phone`, `mail`, `chat`) in `--c-action`; title 16/600 ("Call us", "Email us", "Send us a message"); the value 18/600 ink as a link (`{phone}` as `tel:`, `{email}` as `mailto:`, "Open the form" to `/contact`). No support hours are shown until the client gives them.

Spacing: 5.6rem between blocks (the home module).

390: one column; the photo moves under the search as a 16:9 image; quick cards stacked; tiles one per row (6.8rem tall); popular articles one column; contact options stacked.

### 10.4 Topic page, `/help/[topic]`

- Breadcrumb (`<nav aria-label="Breadcrumb">`, an `<ol>`): "Help Center" link (`--c-link` 13/500) then the topic title 13/500 muted with `aria-current="page"`; separator a 12px `caret-right` muted, decorative. Padding-top `calc(var(--h-nav) + 3.2rem)`.
- H1 the topic title (`t-display t-h1`), 1.2rem, blurb 17/400 muted.
- 1025 and up: grid `minmax(0, 76rem) 36rem`, `justify-content: space-between`, gap 4.8rem.
  - Main: a bordered panel (radius 1.2rem) listing every article in the topic: row min 7.2rem, padding 1.6rem 2rem, title 16/600 ink, .4rem, summary 14/400 muted (one line, ellipsis at 1025 and up, wrapping below), `caret-right` 20 muted; hairlines between; hover title underlined.
  - Aside (sticky `top: calc(var(--h-nav) + 2.4rem)`): "Other topics" (H2 16/600) with the five other topics as 4.8rem rows (spot icon 2.4rem, title 15/500); then the contact box (the three options as rows).
- Below 1025: one column; aside after the list.

### 10.5 Article page, `/help/[topic]/[article]`

- Breadcrumb: "Help Center" / topic title (both links); the article title is the H1, not repeated in the crumb.
- H1 article title (`t-page`, 26 to 32/600). Summary under it 17/400 muted (`t-lead`).
- Body: `.t-read` 17/1.65 ink, max-width 68ch (about 68rem); paragraphs 1.6rem apart; `h` blocks `t-section` 2.4rem above, 1rem below; `list` bullets 6px `--c-muted` dots, 0.8rem between items; `steps` an `<ol>` with numbers 15/600 `--c-action`, 1.2rem between steps; `note` a `.m-notice`. Links `.a-link`.
- "Was this article helpful?": 4rem under the body, a 1px `--c-line` top rule then 2.4rem; title 16/600; two `.a-button -outline` buttons 4.4rem, gap .8rem: `thumbs-up` "Yes" and `thumbs-down` "No" (each `aria-pressed` once chosen; both then disabled). After Yes: a `role="status"` line "Thanks for telling us." After No: "Sorry this didn't help. Tell us what you were looking for:" with two links, "Send us a message" (`/contact?topic=help&article=<slug>`) and "See all contact options" (`/help#contact`). It posts to `/api/help/feedback` (fire and forget; the message shows whatever the answer). The choice is remembered for this article in `sessionStorage` (try/catch) so a reload shows the thanks line.
- "Related articles": H2 `t-section`; 3 to 5 rows from `related` (same row style as the topic list, without the summary).
- 1025 and up: grid `minmax(0, 76rem) 36rem` like the topic page; aside sticky: "In this topic" (the topic's other articles as 4.4rem text rows, the current one marked with `aria-current="page"` and the land dot), then the contact box.
- 390: one column: breadcrumb, H1, summary, body, helpful, related, "In this topic", contact.

### 10.6 Feedback API

`app/api/help/feedback/route.ts` with the existing `route()` helper: `readJson` with zod `{ article: z.string().max(80), helpful: z.boolean() }`; 404 unless the slug is in `ARTICLES`; `rateLimit(ctx, 'help-feedback', 20, 3600)`; `log.info('help.feedback', { article, helpful })`; respond 204. No personal data, no cookie set. The page never claims the vote is stored anywhere visible.

### 10.7 Styles and files

`app/styles/help.css`, imported by `app/help/layout.tsx` (a route-group layout that only imports the stylesheet), so the root layout does not change. Components in `components/help/`: `HelpSearch.tsx`, `TopicTiles.tsx`, `ArticleList.tsx`, `ArticleBody.tsx` (renders `HelpBlock[]`), `Helpful.tsx` (client), `ContactOptions.tsx`, `Breadcrumb.tsx`, `HowSteps.tsx`.

### 10.8 Topics

| Slug | Title | Blurb | Icon |
|---|---|---|---|
| flights | Booking flights | Searching, fares, bags and travelers | plane-duo |
| payments | Payments and prices | What's in the price, when you're charged, currencies | card-duo |
| changes | Changes, cancellations and refunds | Changing a booking, refunds and airline changes | refund-duo |
| stays | Stays | Booking a stay, cancellation and check-in | bed-duo |
| trips | Your trips and account | Booking references, e-tickets and your account | user-duo |
| safety | Privacy and security | Card safety and what this browser keeps | shield-duo |

### 10.9 The 25 articles (full content)

Facts come from the build: the price rule and footer disclosure, components/home/HowBooking.tsx FAQs, content/copy.md, server/payments/stripe.ts (authorise, then capture after confirmation), components/flights/Passengers.tsx and the search card (ages, names, passports, nine travelers, one infant per adult), components/account/Bookings.tsx (contact us to cancel; refund banners), Profile.tsx (saved travelers, password, email preferences, delete account), lib/recent.ts and app/privacy (what the browser keeps), the currency rule (refine-r4.md section 6). `[Client to confirm]` marks a line the client must approve before launch; the line is written as the build behaves today.

#### Booking flights (`flights`)

**F1. `how-to-book-a-flight`: "How booking a flight works"** (popular 1)
Summary: From the search to the e-ticket in your inbox, in five steps.
Keywords: book, booking, how, search, steps, flight, fare, pay
Body:
- steps:
  1. "Search. Enter where you're leaving from, where you're going, your dates and who's traveling. Leave the return date empty for a one-way trip."
  2. "Compare. Every result shows the total for everyone on the booking, with taxes and fees included. Filter by stops, airlines, bags, departure time, duration and price, and sort by Best, Cheapest or Fastest."
  3. "Choose your fare. Each fare lists what it includes: bags, changes, refunds and seats. The airline sets these rules and we show them as the airline sends them."
  4. "Add travelers. Enter each traveler's details as they appear on the passport, and an email and phone number for the lead traveler."
  5. "Pay by card. Your card goes to Stripe. Just before you pay, we check the price with the airline again."
- p: "Your confirmation and booking reference arrive by email. If you're signed in, the booking is also saved in [Trips](/bookings)."
Related: whats-in-my-fare, traveler-details, when-am-i-charged, e-tickets

**F2. `whats-in-my-fare`: "What's included in my fare?"**
Summary: Each fare lists its bags, change and refund rules and seats before you choose it.
Keywords: fare, included, basic, economy, rules, conditions, refundable
Body:
- p: "On the flight's page, every fare shows what comes with it. A tick means it's included in the price. A plus means you can have it for a fee. Anything not included is listed too, for example \"Not refundable\"."
- p: "Under the fares, the fare conditions set out the change, refund, baggage and seat rules for the fare you've picked. The airline sets these rules, and we show them exactly as the airline sends them."
- p: "Prices for a better fare show what it adds to your total, so you can compare before you continue."
Related: bags, change-or-cancel, seats-and-check-in

**F3. `bags`: "How much luggage can I take?"**
Summary: It depends on the fare. Each fare lists its cabin and checked bags.
Keywords: bag, bags, luggage, baggage, cabin, checked, carry-on, suitcase, weight
Body:
- p: "Bag allowances are set by the airline and depend on the fare. Before you choose, each fare lists the small bag, cabin bag and checked bags it includes, with their weights when the airline gives them."
- p: "To see only flights with bags included, use the Bags filter on the results page."
- p: "Landfall doesn't sell extra bags yet. You may be able to add one with the airline after you book, using your booking reference." `[Client to confirm]`
Related: whats-in-my-fare, seats-and-check-in

**F4. `children-and-infants`: "Booking for children and infants"**
Summary: How ages work, and why each infant needs an adult.
Keywords: child, children, kid, infant, baby, lap, age, family
Body:
- list:
  - "Adults are 12 or older on the day of the first flight."
  - "Children are 2 to 11 on the day of the first flight."
  - "Infants are under 2 on the day of the last flight, and travel on an adult's lap."
- p: "You can book up to 9 travelers at once, and one infant per adult."
- p: "Enter each traveler's date of birth exactly as it appears on their passport. The form tells you if an age doesn't match the type you chose."
Related: traveler-details, how-to-book-a-flight

**F5. `traveler-details`: "Entering names and passport details"**
Summary: Names must match the passport, and the airline may ask for passport details.
Keywords: name, passport, gender, date of birth, details, traveler, spelling, phone, email
Body:
- list:
  - "Enter given names and family name exactly as they appear on the passport, in Latin letters. Spaces, hyphens and apostrophes are fine."
  - "Choose the gender shown on the passport. Airlines accept female or male."
  - "When the airline asks for passport details, enter the passport number, the country that issued it and its expiry date. The passport must still be valid after your trip."
  - "The lead traveler gives an email and a phone number with its country code. We send the confirmation and any changes to this booking there."
- p: "If you're signed in, you can save travelers to fill these details in next time. Manage them in your [profile](/account)."
- note (warn): "A name that doesn't match the passport can stop someone from boarding. Check every name before you pay."
Related: children-and-infants, manage-your-account, change-or-cancel

**F6. `seats-and-check-in`: "Seats and checking in"**
Summary: Seats are chosen with the airline after you book, and you check in with the airline.
Keywords: seat, seats, check in, check-in, boarding pass, airport
Body:
- p: "Landfall doesn't sell seat selection yet. Each fare says whether you can choose a standard seat with the airline after booking, or whether the airline assigns one at check-in."
- p: "Check in online with the airline before you go, using your booking reference. Bring the passport or ID you entered for each traveler."
- p: "Your booking reference is in your confirmation email and in [Trips](/bookings)."
Related: booking-reference, e-tickets, whats-in-my-fare

#### Payments and prices (`payments`)

**P1. `whats-in-the-price`: "Does the price include taxes and fees?"** (popular 2)
Summary: Yes. The total you see is for everyone on the booking, with taxes and fees.
Keywords: price, total, taxes, fees, included, per traveler, per night, hidden
Body:
- p: "Yes. Every flight price is the total for all travelers, and every stay price is the total for the whole stay, with taxes and fees included. The price per traveler or per night sits under the total."
- p: "Some properties charge a local tourist tax or a deposit at check-in. When they do, the property's page and the checkout say so before you pay."
- p: "Savings lines compare a price with the usual price for the same route or property over the last 30 days."
Related: when-am-i-charged, other-currencies, price-changed

**P2. `when-am-i-charged`: "When is my card charged?"** (popular 3)
Summary: Your bank holds the amount when you pay, and we take it once the airline or property confirms.
Keywords: charge, charged, pending, hold, authorize, payment, when, debit
Body:
- p: "When you select Pay, your bank approves the amount and holds it. It may show as pending in your banking app."
- p: "We take the payment only once the airline or property confirms your booking. Then your confirmation email arrives."
- p: "If they can't confirm, the hold is released and you're not charged. Your bank decides how long a released hold takes to disappear from your app." `[Client to confirm]`
- p: "Card payments go through Stripe. We never see or store your full card number."
Related: payment-didnt-go-through, cards-we-take, card-safety

**P3. `cards-we-take`: "Which cards can I pay with?"**
Summary: Major credit and debit cards, through Stripe.
Keywords: card, cards, visa, mastercard, credit, debit, pay, payment method
Body:
- p: "You can pay with major credit and debit cards, including Visa and Mastercard. Payments go through Stripe." `[Client to confirm the card brands]`
- p: "Your bank may ask you to confirm the payment, for example in its app or with a code. This security check opens in Stripe's window during checkout."
Related: when-am-i-charged, payment-didnt-go-through, other-currencies

**P4. `other-currencies`: "Seeing prices in another currency"** (popular 4)
Summary: You can see prices in {currencies} currencies. You always pay in US dollars.
Keywords: currency, currencies, euro, pound, exchange rate, convert, dollars, usd
Body:
- p: "Choose a currency with the flag button at the top of the page (in the menu on a phone, and at the bottom of every page). Prices are converted at the European Central Bank's daily rate, so they're approximate, and marked with ≈ or \"about\"."
- p: "You always pay in US dollars. Checkout shows the exact amount in US dollars before you pay. Your bank converts it and may add a fee."
- p: "Amounts you've already paid, in Trips and in emails, are always shown in US dollars."
Related: whats-in-the-price, when-am-i-charged

**P5. `price-changed`: "Why did the price change before I paid?"**
Summary: Airlines can change fares at any time. We check just before you pay and show any change.
Keywords: price changed, went up, went down, expired, valid until, refresh, fare change
Body:
- p: "Airlines can change a fare at any time. Just before payment we check it again. If it changed, you see the new total and choose whether to continue or go back to the results."
- p: "Airline prices are only valid for a short time after a search. The booking summary shows the time a price is valid until. If it expires, refresh the price to get the current one."
Related: whats-in-the-price, how-to-book-a-flight

**P6. `payment-didnt-go-through`: "My payment didn't go through"**
Summary: Nothing has been charged. Check the card details, or try another card.
Keywords: declined, failed, error, payment, insufficient funds, expired card, bank
Body:
- p: "When a payment doesn't go through, nothing has been charged. The message on the page says why:"
- list:
  - "Your card was declined: check the card details or try another card."
  - "Your bank declined it for insufficient funds: try another card."
  - "The card has expired: use a card with a later expiry date."
  - "Your bank couldn't confirm the payment: the security check didn't finish. Try again, or use another card."
- note (info): "If you saw an error after paying, check [Trips](/bookings) or your email before you try again, so you don't book twice."
Related: when-am-i-charged, cards-we-take

#### Changes, cancellations and refunds (`changes`)

**C1. `change-or-cancel`: "How do I change or cancel a booking?"** (popular 5)
Summary: Contact us with your booking reference. What's possible depends on the fare or rate rules.
Keywords: change, cancel, cancellation, modify, dates, name, rebook
Body:
- p: "To change or cancel a booking, contact us with your booking reference. In [Trips](/bookings), \"Contact us to cancel\" opens a message with the reference filled in."
- p: "What's possible depends on the rules of your booking. For flights, the airline's fare rules decide whether a change or refund is allowed and what it costs. For stays, the rate's cancellation policy decides: free cancellation until a set date, or non-refundable."
- p: "You'll find the rules on your booking in Trips and in your confirmation email." `[Client to confirm any Landfall fee for changes or cancellations]`
Related: refunds, free-cancellation, whats-in-my-fare

**C2. `refunds`: "When will I get my refund?"** (popular 6)
Summary: Refunds go back to the card you paid with. Your bank takes a few days to show them.
Keywords: refund, money back, when, card, days
Body:
- p: "A refund goes back to the card you paid with. How much you get back depends on the fare's refund rules or the stay's cancellation policy."
- p: "Once a refund is made, we email you the details and your booking in Trips shows the refund amount and the card it went to."
- p: "Banks usually show a refund within 5 to 10 business days." `[Client to confirm]`
Related: change-or-cancel, free-cancellation

**C3. `airline-changed-my-flight`: "The airline changed my flight"**
Summary: We email you and show the new times in Trips. Contact us if they don't work for you.
Keywords: schedule change, new time, delayed, changed, airline changed, cancelled flight
Body:
- p: "Airlines sometimes change flight times after you book. When that happens, we email you and your booking in [Trips](/bookings) shows the new times at the top."
- p: "If the new times don't work for you, contact us with your booking reference and we'll tell you what the airline allows."
Related: change-or-cancel, booking-reference

#### Stays (`stays`)

**S1. `booking-stays`: "Can I book stays on Landfall?"**
Summary (closed): Not yet. Stays are coming soon; flights are open now. Summary (open): Yes. Search by city, dates, guests and rooms.
Keywords: stays, hotel, hotels, book a stay, apartment, available
Body when `staysClosed`:
- p: "Not yet. Stays are coming soon to Landfall. Until they open, stay pages show \"Stays are coming soon\"."
- p: "Flights are open now, with taxes and fees in every price. [Search flights](/)."
Body when `staysOpen`:
- p: "Yes. Search stays by city, dates, guests and rooms. Results show the total for your whole stay, and each property lists its rooms and rates."
- steps: "Pick a city and dates." / "Compare stays by their total price." / "Choose a room and rate: breakfast, free cancellation or pay now." / "Add the lead guest's details and pay by card through Stripe." / "Your confirmation arrives by email."
`confirm`: "When stays open, switch STAYS_LIVE on."
Related: stay-prices, free-cancellation, check-in-and-house-rules

**S2. `stay-prices`: "What does a stay's price include?"**
Summary: The total covers every night, room and guest, with taxes and fees.
Keywords: stay price, nightly, per night, total, tourist tax, deposit, city tax
Body:
- p: "A stay's total covers every night, for your rooms and guests, with taxes and fees included. The price per night sits under it."
- p: "Some cities charge a tourist tax, and some properties ask for a deposit. When they do, it's paid at the property and the property's page says so before you book."
Related: whats-in-the-price, free-cancellation

**S3. `free-cancellation`: "What does free cancellation mean?"** (popular 7)
Summary: You can cancel without a charge until the date shown on the rate.
Keywords: free cancellation, cancel stay, refundable, non-refundable, deadline
Body:
- p: "A rate with free cancellation can be canceled without a charge until 23:59 local time on the date shown. Contact us before then with your booking reference and you get the full amount back."
- p: "After that date, the property's cancellation terms apply and the booking can no longer be refunded."
- p: "A non-refundable rate can't be refunded from the moment you book. It's usually the lower price."
Related: change-or-cancel, refunds, stay-prices

**S4. `check-in-and-house-rules`: "Check-in, check-out and house rules"**
Summary: Times and rules are on each property's page under House rules.
Keywords: check in, check out, time, house rules, id, early, late, pets, children
Body:
- p: "Check-in and check-out times are on each property's page under House rules, with its rules for children, extra beds, pets and accessibility."
- p: "Bring photo ID. The property may ask to see it, and some ask for a deposit at check-in."
- p: "For early check-in or anything else about your stay, contact us with your booking reference and we'll ask the property."
Related: stay-prices, booking-reference

#### Your trips and account (`trips`)

**T1. `booking-reference`: "Finding your booking and its reference"** (popular 8)
Summary: Your six-character booking reference is in your confirmation email and in Trips.
Keywords: booking reference, find booking, confirmation, reference number, trips, manage
Body:
- p: "Every booking has a reference of six letters and numbers, for example K7MQ2D. It's at the top of your confirmation email."
- p: "If you booked while signed in, [Trips](/bookings) lists your upcoming, past and canceled bookings with their references, travel documents and payment details."
- p: "If you booked as a guest, keep the confirmation email. Contact us with the reference and the email you booked with for anything about the booking."
Related: e-tickets, do-i-need-an-account, change-or-cancel

**T2. `e-tickets`: "When will I get my e-tickets?"**
Summary: Usually within a few minutes of paying, by email.
Keywords: e-ticket, ticket, ticket number, eticket, confirmation email, not received
Body:
- p: "Usually within a few minutes of paying. The airline issues an e-ticket number for each traveler and we email them to the lead traveler."
- p: "If you're signed in, the numbers are also saved with the booking in [Trips](/bookings). The airline may ask for them at check-in."
- p: "Can't find the email? Check your spam folder, then contact us with your booking reference."
Related: booking-reference, seats-and-check-in

**T3. `do-i-need-an-account`: "Do I need an account to book?"**
Summary: No. An account keeps your bookings and travelers in one place.
Keywords: account, guest, sign up, register, sign in, without account
Body:
- p: "No. You can book as a guest. Your confirmation and booking reference come by email."
- p: "With an account, Trips keeps your upcoming and past bookings, their references and e-tickets, and you can save travelers so their details fill in next time. [Create an account](/register)."
Related: manage-your-account, booking-reference

**T4. `manage-your-account`: "Password, saved travelers and deleting your account"**
Summary: Everything about your account is in your profile.
Keywords: password, reset, forgot, saved travelers, delete account, email preferences, profile
Body:
- list:
  - "Forgot your password? Use \"Forgot password\" on the [sign in page](/login) and we'll email you a link."
  - "Change your password, name, email or phone in your [profile](/account)."
  - "Saved travelers: add, edit or remove them in your profile."
  - "Email preferences: confirmations, receipts and changes to your bookings are always sent. You choose the rest."
  - "Delete your account in your profile. You'll need your current password."
- p: "Deleting your account doesn't cancel bookings you've made." `[Client to confirm what booking data is kept after deletion, and for how long]`
Related: do-i-need-an-account, this-browser

#### Privacy and security (`safety`)

**X1. `card-safety`: "How is my card kept safe?"**
Summary: Card details go straight from your browser to Stripe. We never see your full card number.
Keywords: security, safe, card details, stripe, fraud, scam, phishing
Body:
- p: "When you pay, your card details go straight from your browser to Stripe, our payment provider. We never see or store your full card number."
- p: "We never ask for card details by phone, email or chat. If someone does, don't share them and contact us." `[Client to confirm]`
Related: when-am-i-charged, this-browser

**X2. `this-browser`: "What Landfall keeps in your browser"**
Summary: Your recent searches, your currency and, when you sign in, your session.
Keywords: cookies, privacy, recent searches, data, browser, clear
Body:
- list:
  - "Recent searches and the trips you looked at are kept in this browser only, so the homepage can show them under Recommended for you. They're never sent to us. Clear them with Clear recent searches on the homepage."
  - "Your chosen currency is kept in a cookie for a year, so prices stay in that currency."
  - "When you sign in, a cookie keeps you signed in."
- p: "For how we use your details, read the [privacy policy](/privacy)." `[Client to confirm the cookie list against the final cookie policy]`
Related: card-safety, manage-your-account

---

## 11. Photography

### 11.1 Rules for round 5 (from the audit)

Daylight first, at most one dusk or night photo per screen; no photo twice on one page; stay cards show a property, never the city's water; no grade on the navy palette (`--fx-grade: none`); originals downloaded from each photo's page (`https://unsplash.com/photos/<slug>/download?force=true`) into `landfall/site/assets-src/<topic>/<name>.jpg`; derivatives cut by tools/images.py (WebP plus one JPEG fallback, never upscaled); widths up to 2400 (hero 3200); `lib/images.manifest.json` regenerated by the script. Every photo below was opened on its own page on 2026-11-21 by the photo editor: "Free to use under the Unsplash License", no Unsplash+ mark, not in Overwing's credits. Re-check each page on the day it is downloaded; drop any that changed. Real named properties (`bpvWdfSnt0Q`, `oeT_jOdZqfA`, `jetnF4Xv4h8`) are not used anywhere this round.

Focal points below are estimated from the audit's descriptions and the photo pages; the developer checks each cut at 390 and 1440 and adjusts the percentages.

### 11.2 Replacements (existing slots)

| Slot | New file (assets-src and public/images) | Photo page id, photographer | Crop (aspect, focal x/y, widths, fallback) | Replaces |
|---|---|---|---|---|
| Hero slide 2, Cape Town (and the hero's CSS focal) | hero/cape-town-bloubergstrand | NUDN48Obnfg, Shaun Meintjes | 3:2, 50/56, [960, 1600, 2400, 3200], 1600; CSS `--fx: 52%; --fy: 60%` | hero/cape-town-waterfront |
| Hero slide 3, New York | hero/new-york-lower-manhattan | ApKGyT9GHzI, Siegfried Poepperl | 8:5, 58/55, [960, 1600, 2400, 3200], 1600; CSS `--fx: 60%; --fy: 56%` | hero/new-york-harbour |
| Hero slide 1, Lisbon (LCP, footer, sign in) | keep hero/lisbon-alfama-river; cut a 3200 derivative if the original allows | xmVC-K5U268 | add 3200 | |
| Register page | auth/cape-town-clifton | sd2PgusmQLw, Sophie de Klerk | 4:5, 50/50, [480, 800, 1200, 1600], 800 | hero/cape-town-waterfront |
| Forgot and reset pages | auth/new-york-one-wtc | _ZEk8iXVWyI, Massimiliano Morosinotto | 4:5, 62/45, [480, 800, 1200, 1600], 800 | hero/new-york-harbour |
| Trending, Tokyo | destinations/tokyo-tower-day | 4jPVhCAI5kI, A Y | 3:2, 50/50, [480, 800, 1200, 1600], 800 | destinations/tokyo-bridge-night |
| Trending, New York | destinations/new-york-one-wtc | _ZEk8iXVWyI, Massimiliano Morosinotto | 3:2, 58/55, [480, 800, 1200, 1600], 800 | destinations/new-york-brooklyn-night |
| Trending, Rome | destinations/rome-colosseum | CzKI2-nejUk, David Libeert | 3:2, 50/55, [480, 800, 1200, 1600], 800 | destinations/rome-tiber-bridge |
| City rails and route board, New York | home/new-york-hudson | umhyDLYKfLM, Ardalan | 4:3, 55/55, [480, 800, 1200, 1600], 800 | new-york-brooklyn-night in rails |
| City rails, Tokyo; Stays small banner | home/tokyo-tower-golden | 81qWYgmIV_A, Bing Hui Yau | 4:3, 50/50, [480, 800, 1200, 1600], 800 | tokyo-bridge-night in rails and banner |
| City rails, Rome | home/rome-colosseum-golden | 7Y015gklIDg, Matteo del Piano | 4:3, 50/55, same | rome-tiber-bridge in rails |
| Miami | home/miami-ocean-drive | 4wNO0xVb6BA, Luise and Nic | 4:3, 50/55, same | home/miami-beach |
| Cancún | home/cancun-hotel-zone | 3pWyOGD4Q_I, Fernando Garcia | 4:3, 50/50, same | home/cancun-sea |
| Rio de Janeiro | home/rio-sugarloaf-day | VtecdSFlXsI, Davi Costa | 4:3, 50/55, same | home/rio-sugarloaf |
| Singapore | home/singapore-merlion | XutfMpjHEqY, Gokul | 4:3, 50/55, same | home/singapore-bay |
| Sydney | home/sydney-opera-house | JmuyB_LibRo, Caleb | 4:3, 50/50, same | home/sydney-harbour |
| Mexico City | home/mexico-city-bellas-artes | oGRrpBX2ER4, Carlos Aguilar | 4:3, 50/50, same | destinations/mexico-city-xochimilco as the lead (keep it as the second Mexico City photo) |
| Flights big deal banner, Lisbon | home/lisbon-tram-baixa | ljhCEaHYWJ8, Aayush Gupta | 3:2, 50/56, [480, 800, 1200, 1600, 2000], 1200 | home/lisbon-cais-sodre |
| Flights small deal banner, Cape Town | home/cape-town-table-mountain | F1po0flco3k, Peter Burdon | 4:3, 50/45, [480, 800, 1200], 800 | Cape Town city photo |
| Stays big deal banner, Lisbon | home/lisbon-trams-corner | WFVEfQDEnWg, Andreas M | 3:2, 50/55, [480, 800, 1200, 1600, 2000], 1200 | hotels/cl-rooftops |
| Property type, Hotels | types/hotel-white-modern | 5Re--kAsKco, Axel Bimashanda | 3:4, 50/50, [400, 600, 900], 600 | hotels/at-facade |
| Property type, Resorts | types/resort-infinity-pool | 7oDx6cKf3-8, Steve Adams | 3:4, 55/55, same | home/barcelona-sea |
| Property type, Boutique hotels | types/boutique-bedroom | XWgTzyymwj8, Lori Payne | 3:4, 50/55, same | hotels/cl-courtyard |
| Property type, Apartments | types/apartment-living-room | harmkQ-37kk, Raphael (Ajani Kamali Akio) | 3:4, 45/55, same | hotels/rl-kitchen |
| Property type, Aparthotels | types/aparthotel-city-view | AgK_XAqSbfk, Danilo Rios | 3:4, 50/50, same | hotels/rl-loft |
| Property type, Guesthouses | types/guesthouse-riad-pool | recut of the existing marrakech-riad-pool original | 3:4, 50/60, same | home/marrakech-riad-pool (that photo stays in the rails only for Marrakech) |
| Contact | pages/hotel-lobby-desk | -l1mdvHjaR4, Maverick Frame | 3:2, 50/55, [480, 800, 1200], 800 | pages/harbour-dawn-boats |
| About banner | pages/wing-over-mountains | nw0kV5Vysdw, Zach Camp | 21:9, 50/55, [800, 1200, 1600, 2400], 1200 | pages/harbour-first-light |
| 404 and the home "coming soon" panel | pages/window-wing-coast | LaDAwnGqOGo, Jakob Owens | 3:2, 50/50, [800, 1400, 2000, 2800], 1400 | pages/quay-colunas |
| Trips empty, Upcoming | pages/packing-suitcase | Nl-SXO4FAHw, Arnel Hasanovic | 4:3, 50/50, [480, 800, 1200], 800 | promo/ferry-deck-puget-sound |
| Trips empty, Past and Canceled | pages/airport-window | 6MxF5a6pa0c, Henry Deng | 4:3, 45/50, same | pages/harbour-dawn-boats |
| Stays coming soon (stay results) | keep; fix `sizes` to `(min-width: 1025px) 940px, 100vw` in hotels/Results.tsx and Unavailable.tsx | | | |

### 11.3 Stay card leads (catalogue hotels)

`homeHotel()` in lib/mock/home.ts stops falling back to the city's water photo. Order: the hotel's own photo when it has one (the eight original hotels in lib/mock/hotel-photos.ts); otherwise a property photo from a pool picked by property type, assigned so no photo repeats inside one rail (round robin over the rail's order, skipping photos already used in that rail; the type tiles use `types/*`, which are never in this pool).

| Pool file (stays/, 4:3, [480, 800, 1200], 800) | Photo page id, photographer | Types it serves |
|---|---|---|
| stays/room-balcony-trees | IZ8akRW_5BY, Huy Phan | Hotel, Boutique hotel, Guesthouse |
| stays/room-white-bed | 3OBxWoy75yw, Aparna Johri | Hotel, Boutique hotel, Aparthotel |
| stays/resort-palm-pool | qai_Clhyq0s, Fabio Fistarol | Resort |
| stays/pool-turquoise-sea | KlDS3A6-Lyo, Rosemary Media | Resort |
| stays/apartment-kitchen-shelves | p_9w69xML7o, Clay Banks | Apartment, Aparthotel |
| existing hotels/cl-suite-bridge-view, cl-window-river, hk-skytree-window, hh-rooftop-view, pq-courtyard, lr-double, lr-triple, cv-twin (scored 4 in the audit) | already credited | Hotel, Boutique hotel, Guesthouse, Aparthotel (rooms and views) |

The 48px tiles in "Stays people are booking" use the same assignment.

### 11.4 New slots for the new sections

| Slot | File | Photo page id, photographer | Crop |
|---|---|---|---|
| Why panel | why/wing-over-clouds | KvkQ9BAzxWQ, Edwin Petrus | 4:3, 50/55, [480, 800, 1200, 1600], 800 (390 shows it 16:9 by object-position 50% 55%) |
| Benefits, Trips card | benefits/packing-suitcase | Nl-SXO4FAHw, Arnel Hasanovic | 16:9, 50/50, [480, 800, 1200], 800 |
| Benefits, currency card | benefits/airport-window | 6MxF5a6pa0c, Henry Deng | 16:9, 45/50, same |
| Benefits, Help card | benefits/terminal-bright | RxwIZFnPhgA, Yosuke Ota | 16:9, 50/50, same |
| Help Center hub | help/departures-board | OO_FQDVGiyA, Preston A Larimer | 3:2, 50/45, [480, 800, 1200, 1600], 800 |
| Promo banner, stays open | the top stay deal's lead photo (11.3) shown 120x120 | | object-fit cover |

### 11.5 tools/images.py

Add every row of 11.2 to 11.4 to `CROPS` as `"topic/name": (aw, ah, fx, fy, [widths], fallback)`. The hero and destinations topics now go through the script too (they were cut in the prototype before). Remove the derivatives and the manifest entries of every replaced file that nothing references any more (a preloaded or unused file is a critic finding), and their rows from credits.md (move them under a "Retired 2026-11-21" heading with the reason "replaced in round 5").

### 11.6 Credits (public/images/credits.md)

A new block "Round 5, checked 2026-11-21 (photo editor) and on the download day (developer)", same columns: File, Shows, Photographer, Photo page, Checked. One row per new file above, for example:
`| hero/cape-town-bloubergstrand-* | Table Mountain across the bay from Bloubergstrand, white dune beach, blue sky | Shaun Meintjes | https://unsplash.com/photos/a-beach-with-a-body-of-water-and-mountains-in-the-background-NUDN48Obnfg | 2026-11-21 (photo editor); <download date> (developer) |`
The full page URLs are in design/r5-photos.md section 3. Note under the block: "Shown as photographed, no grade (round 5). Unsplash gives no model or property releases."

### 11.7 Alt text

Decorative where a caption or label names the place (tiles, banners, auth, Trips empty, help, why, benefits): `alt=""`. The hero slide alts (only the current one exposed) and the confirmation photo strip describe the photo: write them from the photo itself after download, for example "Table Mountain across a wide bay, a white beach in the foreground under a blue sky". Add them to content/copy.md, Home, Hero photo alts.

---

## 12. Site-wide polish (from 7 to 9.3)

Ordered by what moves the score most. The package that owns each item is in brackets.

**P1. Identity and trust (design quality, originality)**
1. Palette, type and icons everywhere (sections 3, 4, 7) [WP1]. Done when no teal, cyan, serif or Lucide path is left and every button is action blue with a white label.
2. The Medium gap face and the no-500-figures rule (4.2) [WP1].
3. `staysOpen()` honesty rule on home (9.2) [WP3].
4. Promo, Why, Benefits and property tiles (section 9) [WP3]; Help Center (section 10) [WP4].
5. Photography (section 11) [WP5]: the single biggest lift in first impression after the palette.

**P2. Results, fare, checkout, confirmation (craft)**
6. Flight results [WP6]: the "View fares" button action blue with white label; Best badge `--c-navy` with white 12/600; Cheapest badge success tint with success text; sort tabs: selected `--c-tint` fill, label 600 ink, the indicator line action blue ending in land; date strip: selected day `--c-tint` with 1.5px action ring (was navy ring); "More sorts" select matches the sort tabs' height (64, not 72); the 390 Filters, Sort, Stops and Bags chips white with the `--c-line-strong` ring (chips rule) instead of tinted blocks; result card price `--t-total` 600 tabular, "per traveler" and "taxes and fees included" 13/400 muted; card hover border `--c-field` only.
7. Fare page [WP6]: steps line in ink with the current dot land and done ticks `--c-success`; "Your flights" timeline arrival dots land; the baggage strip on `--c-shade` (not tint); summary card: photo 16:9 radius 1.2rem (new daylight city photo), title 18/600, total `--t-total-lg`, "Continue to travelers" action blue full width.
8. Travelers and guests [WP6]: form inputs 5.2rem tall (was 5.6rem), radius 1rem, 1px `--c-field`, focus 1.5px action ring plus a 4px `--c-tint` halo; labels 14/500; saved-traveler chips follow the chip rule.
9. Checkout [WP6]: Pay button action blue, 5.2rem, full width at 390; the three trust facts with 20px bold icons in `--c-action`; "Charged in US dollars by card through Stripe" line unchanged; the price table's total row `--t-total-lg` with the landfall line (land end). Stripe appearance colours (3.2).
10. Confirmation [WP6]: H1 Graphik `t-h1`; the success chip "Booking confirmed" `--c-success-tint` with success text and dot; reference panel `--c-shade` with the reference `--t-ref`; "What happens next" rows with 24px bold icons in `--c-action`; buttons: "View booking" action, the cross-sell ghost-outline (`-outline`).

**P3. Trips, account, footer, 404, empty states (craft)**
11. Trips [WP6]: title "Your trips" `t-page`; tabs with counts: the count pill `--c-shade` 12/600 (was aqua); the empty state: photo left 45% (new packing or window photo), text right with `t-section` title, lead 16/400, "Start a search" action; "Popular searches from London" cards use the new city photos.
12. Account and profile [WP6]: align the profile to one grid: H1 at the container's left, then `grid-template-columns: 24rem minmax(0, 72rem)` with the section nav (sticky, 4.4rem rows, current row with the land dot) and the cards; card buttons `-outline`; the "Delete account" button text `--c-error`.
13. Header account button when signed in: plain text first name plus caret (section 5.1) [WP2].
14. Footer [WP6]: band `#0B1A42`; pre-footer title Graphik `t-h2` white, "Start a search" `-bright` (white pill, action label); Help column re-pointed: "Help Center" (`/help`), "Changes and cancellations" (`/help/changes/change-or-cancel`), "Payments" (`/help/payments`), "Questions about stays" (`/help/stays`), "Contact us" (`/contact`); drop "How booking works" and "Flight questions" (both now in the Help Center); currency button with flag (5.4); link hover underline; Back to top unchanged.
15. 404 [WP6]: new photo (`pages/window-wing-coast`), H1 white `t-h1`, the round-4 404 scrim re-measured on the new photo at 390, 641, 768, 1024, 1280 and 1440 (header items 4.5:1, headline 3:1, subline 4.5:1 at the 2nd percentile); the card per 6.6.
16. Empty and error states [WP6]: one pattern everywhere (flights no results, filters hide everything, stays coming soon, Trips empty, booking not found): photo or 64px spot icon, `t-section` title, one line 16/400, one action button; no tinted panels.
17. About and Contact [WP6]: new photos; About H2s `t-section`; Contact gets a link row "Find answers in the Help Center" (`/help`) above the form.
18. Help links in context [WP6]: under "Changes and cancellation" on checkout and fare pages, a 14/500 link "How changes and refunds work" to `/help/changes/change-or-cancel`; on the payment failed notice, "Why payments fail" to `/help/payments/payment-didnt-go-through`.
19. Contact form `?topic=help&article=` prefill (10.1) [WP6].
20. content/copy.md updated with every new and changed string in this file (section 9, 10, 12) [WP6, last].

---

## 13. Motion and reduced motion

| What | Duration and easing | Reduced motion |
|---|---|---|
| Header transparent to solid, hide and show | unchanged (200ms `--ease-std`, 400ms `--ease-settle`) | 1ms |
| Nav line grow / shrink | 240ms `--ease-reveal` / 160ms `--ease-in` | full width, no scale |
| Search tab indicator | 320ms `--ease-reveal` | jump |
| Promo banner plane | one crossing, 2600ms `--ease-move`, 200ms delay, when 40% in view | route drawn, plane at the end |
| Help "How booking works" line | 1200ms `--ease-reveal`, once in view | drawn |
| Tile and banner photo on hover | scale 1.04, 500ms `--ease-std` | none |
| Help tiles and quick cards hover | border and shadow 150ms `--ease-std` | 1ms |
| Help feedback message | appears, no animation | same |
| Hero slideshow | unchanged (rotates, holds on caption or card hover and on focus) | first photo, no timer |

No new endless animation. Card and tile hovers never lift (Booking's calm).

## 14. Widths at a glance

| Part | 390 | 768 | 1024 | 1440 |
|---|---|---|---|---|
| Header | 64, logo plus 2 icons, gutter 16 | 64, same, gutter 32 | 64, same | 72, full cluster on the 1248 grid, 32px text rhythm |
| Search tabs | 2 halves, 28 icon over 14 label, row 68 | centred, 32 over 14, row 76 | same as 768 | same, on a 1248 card |
| Search fields | 48 boxes stacked, gap 8, Search 48 full width | 48 boxes 2 by 2, Search 48 full | same as 768 | one 52 bar, 40 Search inside |
| Promo | stacked, button full width | 2 columns, no graphic | same | 3 columns with the plane |
| Why | photo 16:9, 4 list rows | photo 16:7, 2 by 2 | same | photo 40%, 2 by 2 |
| Property types | rail of 156 by 208 tiles | rail of 220 tiles | rail | 6 tiles in a row |
| Benefits | rail, 82vw cards | rail, 300 cards | rail | 3 columns |
| Help hub | one column | topics 2 columns, contact stacked | same | photo beside the search, 3-column topics, 2-column popular |
| Help article | one column, aside after | one column | one column | 760 article plus 360 sticky aside |

No horizontal scroll at any width; tap targets 44 or more.

## 15. Accessibility

- Contrast: every pair in section 3.1 meets AA (text 4.5:1, large text and graphics 3:1). The lowest text pairs: action text on tint 5.11:1, muted on land tint 5.86:1. Terracotta is never text.
- Focus: a visible 2px ring on everything interactive (action blue on light, `--c-link-on-dark` on navy and band, with the ink halo on photos). Never removed on tabs, tiles, chips, flags or help rows.
- Search tabs keep the tablist pattern; the Search button's name contains its visible word.
- Flags are decorative (`alt=""`); the currency is spoken in words.
- Duotone icons are decorative; tiles and buttons carry their names.
- Help: `role="search"` with a label; result count in a polite live region; breadcrumbs as a labelled `nav` with `aria-current`; feedback buttons use `aria-pressed`, the reply is a `role="status"`; article headings in order (H1, then H2s).
- Promo: the headline is an H2; the plane drawing is `aria-hidden`; percentages are text.
- Reduced motion: section 13. Skip link unchanged.
- 390 first screen: Search ends at or above 844 on 390 x 844.

## 16. Anti-slop check

- Breadcrumbs: only on Help Center topic and article pages, which are deep inner pages that need them. None on home or product pages.
- Heading left, body right: not used; heads sit above their content.
- Italic or serif accent words: no serif remains anywhere.
- Generic typography: Graphik is the client's chosen face (Varun supplied the files), not an AI default; no Inter, Roboto, Arial or system stack in the design.
- Purple gradients: none. Three icon cards in a row: avoided. The Why block is one panel led by a photo with a 2 by 2 list; the benefits band is three photo cards with their own actions; the help topic tiles are a navigation grid of six rows with chevrons (the help-center pattern of both references), not feature cards.
- AI attribution: none in code, comments or meta.
- The AI eyebrow: none. The promo chip names a category ("Flights from London") that the headline does not repeat.
- Full-stop headlines: none ("Why book with Landfall?" is a question).
- Em dashes: none in this file or in any string it adds.
- Generic AI phrases: none (no elevate, seamless, unlock, journey, effortless, hassle-free, peace of mind).
- Dot-separated strings and numbered labels: the currency trigger and picker use spacing and weight, never a middle dot; help steps are a real ordered list.
- Off-brand accent CTA with a glow: none; buttons are action blue or white, no glow.
- Invented logo: the Crook L stays; only its word changes face.
- Giant outlined footer wordmark: none.
- Robot chat icon: none (the help contact uses a headset and a speech bubble only as row icons; there is no chat launcher).
- Placeholder labels: none. Support hours are left out until the client gives them.

## 17. Conflicts resolved

1. **Expedia's feel against the Critic's "too close to Expedia"** (round 4): concepts and rhythm come from Expedia because Varun asked for them; the values, colour story, drawings, copy, photos and layout details are Landfall's (terracotta land, landfall line, FlightPath in the promo, two-tone icons in Landfall blue, photo-led blocks, route board). No Expedia asset, value or string is reused; their blue #1668E3 and navy #191E3B are not used.
2. **One monoline icon set (round 4) against Varun's "really good icons"**: switched to Phosphor with two weights of one family. Booking's "one set" rule still holds.
3. **Illustrated tab art (round 4 conflict 10)**: now two-tone spot icons, not illustrations; no spark or extra colour.
4. **Transparent header (Varun) against Expedia's solid header**: kept transparent at the top.
5. **Sign in pill against Expedia's plain text**: plain text. V9 pills are for calls to action; a header sign-in link is navigation. Decision 4 for Varun.
6. **Flags name countries, currencies span them**: Varun asked for a flag; the euro uses the European Union flag, the common convention; the region still shows in the picker search and words.
7. **Help article as a side sheet (Expedia) or a page (Booking.com)**: full pages, so articles can be linked from emails and the footer and Back works naturally.
8. **No search in Booking.com's help, search in Expedia's**: search kept, plus the helpful vote Booking lacks.
9. **Breadcrumbs (anti-slop) on help pages**: allowed by the rule's own exception (deep inner pages).
10. **Full-screen hero (V5) against Expedia's short band**: kept.
11. **Dark footer (V10) against Expedia's light footer**: kept dark, new band colour.
12. **"How booking works" was a round-3 original on home**: moved, not deleted, to the Help Center hub where it informs; its trust row became the Why panel so home does not repeat itself.
13. **Graphik Medium is a subset**: Semibold fills its missing letters until the full file comes (4.2).
14. **Villas tile (photo audit)**: not added; the catalogue has no villas and a tile would invent inventory.
15. **"30% off" banners**: Landfall has no sale. The percentage is the real maximum from the deal data with a stated comparison, and stays promotions appear only when stays can be booked.
16. **Search button label**: visible "Search" (Expedia) to give the fields room; the product stays in the accessible name.

## 18. Work packages

Owners edit only the files listed. Shared files are split by block and ordered by dependencies. The working tree has uncommitted round-4 edits: build on them, never revert them. Re-read a shared file right before editing it.

### WP1. Foundation: palette, type, icons, flags (goes first)
- Files: `landfall/site/app/styles/tokens.css` and the mirror `landfall/design/tokens.css` (bring the mirror in sync: it lacks `--ease-move` and `--d-flight` and still names Host Grotesk); `landfall/site/app/fonts.ts`; `landfall/site/app/fonts/*` (add `graphik-regular.woff2`, delete `graphik-regular.woff`, `newsreader-latin-var.woff2`, `OFL-newsreader.txt`); `landfall/site/app/layout.tsx` (font class and `THEME_COLOR` only); `landfall/site/app/styles/global.css` blocks: Font mapping (with the Gap face), Reset, Type, Icons, Logo, Landfall line, Buttons, chips, status chips, skeletons, text tabs, Shared modules (cards, fields, notices, price, summary, price bar, dialogs, toasts, accordion, photo), Route (FlightPath), Reduced motion entries for these; `landfall/site/app/styles/parts.css`; colour-token and serif-font lines only in `home.css`, `flights.css`, `hotels.css`, `booking.css` (one pass before other packages start); `landfall/site/components/chrome/Sprite.tsx`; `landfall/site/components/ui/Icon.tsx`; `landfall/site/components/chrome/Logo.tsx` (comment); `landfall/site/components/booking/PaymentElement.tsx` (colours); `landfall/site/components/flights/email.ts`; `landfall/site/lib/currency.ts` (`flag`, `title`, search on `title`); new `landfall/site/public/flags/*.svg` (18), `landfall/site/licenses/phosphor.txt`, `landfall/site/licenses/flag-icons.txt`; delete `landfall/site/licenses/lucide.txt`.
- Work: sections 3, 4, 7, 8 (files only; the trigger markup is WP2).
- Done when: no teal, cyan, Newsreader, Georgia or Lucide path is left (the searches in 3.2 and 4.4 come back empty); every page renders in Graphik 400, 500, 600 with no console warning; "Cancún" at 500 shows a Graphik ú; every sprite id resolves; buttons are action blue with white labels; harbour on 3004 still reads; tsc clean.
- Depends on: nothing. Small, about one day.

### WP2. Header, currency trigger, search card, hero
- Files: `landfall/site/components/chrome/Header.tsx`; `landfall/site/components/chrome/Currency.tsx`; `landfall/site/app/styles/currency.css`; `landfall/site/components/search/SearchCard.tsx`, `CompactSearch.tsx`, `store.ts` (visible labels only); `landfall/site/components/home/Hero.tsx` (layout, and the slide names and focal points from section 11.2 once WP5 has cut them); `landfall/site/app/styles/global.css` blocks: Header, header dropdowns (palette and type only), account menu, menu sheet, Pinned compact search, Hero, Search card, Panels, and their reduced-motion entries.
- Work: sections 5 and 6; the new hero slides (11.2) and the header contrast re-measure on them; Support links to `/help`; the menu sheet row "Help Center".
- Done when: the 1440 header measures 72 tall with edges at x 96 and x 1344 and 32px between texts; the currency trigger shows the flag and code in every state (photo, transparent, solid) and the picker rows show flags; tabs are centred on home, the 404 and every drop; the field bar is 52 with the 40 Search inside and nothing truncates at 1280 and 1440; Search ends at or above 844 on 390 x 844; header text on all three hero photos is 4.5:1 or more.
- Depends on: WP1; WP5 for the hero files (can land the layout first).

### WP3. Home sections
- Files: `landfall/site/app/page.tsx`; `landfall/site/components/home/Destinations.tsx`, `Deals.tsx`, `Explore.tsx`, `Recommended.tsx`, `HowBooking.tsx` (remove `HowBooking` from use, keep `Faqs`), `Mode.tsx` (only if needed), new `Promo.tsx`, `Why.tsx`, `Benefits.tsx`; delete `HowTo.tsx`; `landfall/site/lib/mock/home.ts` (promo stats, deal badge percentages, stay leads from 11.3, TYPE_PHOTO from 11.2, the new type order); `landfall/site/app/styles/home.css`; `landfall/site/server/env.ts` (`staysOpen()` only).
- Work: section 9 end to end, with the photo names from section 11.
- Done when: the home order matches 9.1 in both modes; the promo shows "Up to 21% below the usual fare" computed from data (and the stays variants by `staysOpen()`); the Why panel, benefits band and portrait type tiles match 9.4 to 9.6 at 390, 768, 1024 and 1440; Shop travel's four links land on `#property-types`, `#deals`, `#destinations` and `#popular`; no photo appears twice on the page; no element of the removed sections is left.
- Depends on: WP1; WP5 for photos (placeholders are not allowed: if a photo is late, keep the current one until it lands).

### WP4. Help Center
- Files: new `landfall/site/app/help/layout.tsx`, `app/help/page.tsx`, `app/help/[topic]/page.tsx`, `app/help/[topic]/[article]/page.tsx`; new `landfall/site/components/help/*` (8 files in 10.7); new `landfall/site/lib/help/content.ts`; new `landfall/site/app/styles/help.css`; new `landfall/site/app/api/help/feedback/route.ts`.
- Work: section 10, with all 25 articles transcribed word for word from 10.9 (the `[Client to confirm]` notes go into `confirm`, never on screen).
- Done when: `/help`, all six topic pages and all 25 article pages render at 390 and 1440 with no console error; search finds "refund", "e-ticket", "currency", "infant" and "passport"; feedback posts and shows the right reply; every internal link in the articles resolves; keyboard alone can search, open a topic, read an article and vote.
- Depends on: WP1 (icons, tokens). Runs beside WP2 and WP3.

### WP5. Photography
- Files: `landfall/site/assets-src/**` (new originals), `landfall/site/tools/images.py` (CROPS), `landfall/site/public/images/**` (derivatives; retire replaced files), `landfall/site/lib/images.manifest.json` (generated), `landfall/site/public/images/credits.md`, `landfall/site/lib/data/destinations.ts` (destination and CITY_PHOTOS tables), `landfall/site/lib/mock/hotel-photos.ts` (the stay pool).
- Work: section 11; hand the final file names and checked focal points to WP2 (hero), WP3 (home), WP4 (help) and WP6 (pages).
- Done when: every slot in 11.2 to 11.4 has its cut at the listed widths; credits rows exist with both check dates; nothing in public/images is unreferenced; no derivative is upscaled at DPR 2 in its largest slot (hero 3200 at 1440 with the 1.125 scroll zoom).
- Depends on: nothing; starts beside WP1.

### WP6. Site-wide polish and copy
- Files: `landfall/site/components/chrome/Footer.tsx`; `landfall/site/components/account/Auth.tsx`, `Bookings.tsx`, `Pages.tsx`, `Profile.tsx`; `landfall/site/components/booking/*`; `landfall/site/components/flights/Results.tsx`, `Details.tsx`, `Passengers.tsx`, `Checkout.tsx`, `Confirmation.tsx`, `parts.tsx`; `landfall/site/components/hotels/*`; `landfall/site/app/about/page.tsx`, `app/contact/page.tsx`, `app/terms/page.tsx`, `app/privacy/page.tsx`, `app/emails/page.tsx`; `landfall/site/app/styles/flights.css`, `hotels.css`, `booking.css` (beyond WP1's token pass); `landfall/site/app/styles/global.css` blocks Pre-footer and Footer; `landfall/content/copy.md`.
- Work: section 12 items 6 to 20; the page photos from section 11.
- Done when: every item in section 12 P2 and P3 is visible at 390 and 1440; copy.md holds every new and changed string with no em dash.
- Depends on: WP1; WP2 for the footer currency variant; runs last for copy.md.

Order: WP1 and WP5 together (two developers). Then WP2, WP3 and WP4 side by side (three developers). Then WP6. After WP2 to WP4 and again after WP6: run the Critic on home (both modes, 1440 and 390, top and scrolled), the currency picker, flight results, fare page, checkout, Trips, the Help Center hub, one topic and one article, with reduced motion on and off, on 3003 and 3004.

## 19. Verification checklist (Critic and Varun)

- Palette: no teal or cyan anywhere; every pressable thing action blue; terracotta only on dots, line ends and chips; contrast spot-checks match section 3.1.
- Type: Graphik only (inspect computed `font-family` on 20 random elements, the wordmark included); no 700; accented names render in Graphik at every weight.
- Header: 72 at 1440, 14/500, 32px rhythm, edges on the grid, flag plus code, plain Sign in; transparent at the top, solid past 8px.
- Search card: tabs centred with two-tone icons, the blue line ending in terracotta; 52 bar with "Search" inside; no truncation at 1025, 1280, 1440; 390 first screen.
- Icons: Phosphor bold and duotone only; the flight-path plane points along its route.
- Flags: 18, sharp at 1x and 2x, ringed, never emoji.
- Home: order per 9.1; promo figures equal the data's real maximum; Why, Benefits, property tiles at four widths; no photo twice; no removed section left; the stays honesty rule on a build with `STAYS_LIVE` unset and the Duffel supplier.
- Help Center: hub, 6 topics, 25 articles, search, feedback, contact options, breadcrumbs only there.
- Photos: daylight, no grade, sharp on a 2x screen, credits complete.
- 390: no horizontal scroll; targets 44 or more.

## 20. Decisions and questions for Varun

1. **Graphik Medium**: the Medium file supplied (in all three formats) is a 115-glyph subset: no accented letters, no ≈ and no tabular figures, so "Cancún" or "Pátio Quinze" at weight 500 mix in another face. Can you get the complete Graphik Medium web font from the purchase? Until then the spec fills the gaps from Semibold.
2. **Stays on the live site**: while stays can't be booked, the Stays side of the home page on the live site would hide the stay prices, deals and review figures (they come from the demo catalogue) and show "Stays are coming soon" instead. 3003 keeps showing them in test mode. Agree?
3. **Client confirmations for the Help Center** (written as the build behaves today, not shown as placeholders): card brands accepted; refunds "usually within 5 to 10 business days"; "we never ask for card details by phone, email or chat"; whether Landfall charges its own fee for changes or cancellations; what booking data is kept after an account is deleted; bag purchases with the airline after booking; support hours (left out until given).
4. **Sign in as plain text** in the header, like Expedia (no pill). Keep, or bring back the pill?
5. **Home sections moved**: "How booking works" leaves home for the Help Center, and the photo accordion of Popular searches is merged into the region browser (which takes the "Popular searches" name). Agree?

## 21. What I could not check or had to guess

- Expedia live was blocked again (HTTP 429); its header hover and currency picker were never seen. Its values here come from the 2026-11-11 captures (references/r5-expedia.md).
- Priceline live was blocked (HTTP 403); its values come from earlier captures.
- The new photos were not downloaded or viewed at full size; focal points are estimates from the audit's descriptions and must be checked on the cuts. Text contrast over the new hero, trending and banner photos must be re-measured.
- Phosphor was seen only in a specimen (20 and 32px, bold, regular and duotone), not in the real header, card or results; Graphik with the new palette only in a specimen.
- The Graphik Gap face was reasoned from the files' glyph tables, not rendered in the browser.
- Harbour (3004) was not running today; its new token values are reasoned, not seen.
- `staysOpen()` on Netlify: the env name `STAYS_LIVE` is new; it is false until someone sets it.
- Stay detail, guests and stay checkout were not seen (Duffel refuses Stays on the live account); Trips with real bookings, touch devices, Safari and Firefox were not seen.
- Help article facts marked `[Client to confirm]` are the build's behaviour, not the client's policy.
