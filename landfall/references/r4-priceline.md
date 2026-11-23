# Deconstruction: Priceline (https://www.priceline.com)
Scope: round 4, narrow pass on header, product nav, currency and region, search card, icons, type and trust details. Measured: 2026-11-21, at 1440x900 and 390x844 in desktop Chromium via Playwright (390 is a narrow window, not a phone: hover rules still run, no touch emulation).

Builds on `travel-booking/references/deconstruct/priceline.md` (2026-11-11). Anything that file already measured is referenced, not repeated. Screens: `landfall/references/r4/priceline/`. Values are evidence, not for reuse. No code, images, text or font files were saved; icon files were not downloaded (their style is described from computed styles and screenshots).

## Access log (read first)

Priceline's HUMAN (PerimeterX) "Press & Hold" bot check blocked this pass several times. I never pressed it.
1. 12:50 First request (custom user agent) answered 403 with the check. A second, plain request loaded the homepage.
2. A request from a saved browser profile: 403.
3. 12:54 to 12:58 Session A, 1440: homepage measured (header, scroll, nav hovers, language menu, Help and Sign In menus, search card tabs, Flights and Packages tabs). While switching to the Cars tab the check opened as a modal over the page (`captcha-1440-modal.png`); I stopped clicking there and read the DOM only.
4. Session B, 1440: measured the sticky search bar on scroll. Typing a destination into "Where to?" fired the check again (`captcha-1440-after-typing-destination.png`), so **no search was submitted and no results page was reached**.
5. Session C, 390: homepage, search card, Flights tab, scroll. Clean. The menu click missed (it hit the skip link), so the 390 menu was not re-captured; use `priceline-390-menu-open.png` from the earlier pass.
6. Session D, `/hotels` landing at 1440 with 3x pixel density for icon zooms: 403.

Consequence: the currency picker, results cards, detail and checkout were **not re-seen in this pass**. Items 3 and 7 below lean on the earlier file and say so.

The homepage has been redesigned since 2026-11-11 (header pills restyled, an AI "Describe Your Trip" mode in the search card, a Cyber Week campaign hero). Values below are today's.

## 1. Header

### Structure (1440)
- Stack at the top: a **52px campaign strip** (deep navy, white 14/500 text, underlined "Learn more") over a **66px nav bar**. Header block total 118px.
- Nav bar ground: **solid near-white rgb(254,254,254)** with a 1px bottom line drawn as a shadow, `0 1px 0 rgba(89,106,125,0.5)`. Not transparent, not over a photo. The hero's campaign art starts below the line.
- Left: logo link (115x42 hit area, wordmark 87x22) then 6 product links: Hotels, Cars, Flights, Packages, Cruises, Experiences. Right: 5 pills: Penny (AI assistant, avatar plus label), locale flag, Help, Find My Trip, Sign In over JOIN VIP (VIP badge).
- 390: strip grows to 86px (3 centered lines); nav 56px: hamburger, logo, Penny icon pill (42x40), Sign In / JOIN VIP pill (109x40).

### Scroll behaviour
- The header is **`position: static`**. It scrolls away with the page; nothing about it changes (scroll steps 0, 1, 5, 20, 50, 80, 120, 200, 400, 800, 1500 all showed the same background, shadow and no class change). There is no transparent-to-solid swap and no shrink.
- What sticks instead is the **search form**. When the search card's field row reaches the top of the viewport (between scrollY 340 and 380 at 1440) a `position: fixed` wrapper (top 0, z-index 3) shows a compact one-row search bar: 1344 wide, 132 tall, white, **square top, 32px bottom corners**, shadow stack `0 -1px 0 rgba(0,0,0,.03), 0 2px 8px rgba(0,0,0,.16), 0 10px 8px -5px rgba(0,0,0,.16), 0 12px 32px -2px rgba(0,0,0,.16)`. Row: destination field, dates field, travelers field, a "Find Your Hotel" button (169 wide), and the green bundle strip as a full-width second row. `home-1440-scrolled-420.png`.
- 390: the same pattern, the whole stacked form (328px tall) becomes fixed at the top from about scrollY 700. `home-390-scrolled-700.png`.
- The entry animation was not measured (no transition on the wrapper; it may simply appear).

### Nav items: rest, hover, current
- **Product links** (Hotels to Experiences): 14/500, line-height 16, tracking +0.5px, color rgb(0,24,51). Box 40 tall, padding 12px, radius 999px (pill), no border, transparent at rest. Widths 72, 57, 76, 96, 79, 116; gap about 8.
  - Hover: the pill fills **rgb(237,240,243)** (cool light grey, sampled from `nav-1440-hover-Hotels.png`). Text color and weight do not change. No underline, no border. Transition 0.15s.
  - Current: not verified (the `/hotels` landing returned 403). The homepage has no current item.
- **Utility pills** (Penny, flag, Help, Find My Trip, Sign In): 40 tall, radius 999, white fill, **0.8px border rgb(224,229,234)**, 12/500 text in blue rgb(0,104,239), padding 0 12px, transition 0.1s.
  - Hover: fill becomes rgb(237,240,243), the border visually merges into it, and text darkens to **rgb(0,68,153)**. Same look while its menu is open. `nav-1440-hover-Help.png`, `nav-1440-hover-Locale.png`, `nav-1440-hover-SignIn.png`.
- Note for Varun's "no box on hover": Priceline's hover *is* a filled pill box. Expedia and Booking are the places to look for a non-box hover; Priceline is the counter-example.

## 2. Product menu ("Shop travel" equivalent)

- Priceline has **no product dropdown**. Products are 6 direct links in the bar (Cruises and Experiences go to partner subdomains). The 5 search tabs in the hero card are the second product switcher.
- The header's menus are on the right and all **open on click only**: hovering Help, the flag and Sign In for 700ms opened nothing (`nav-1440-hover-*.png`), clicking did. `aria-expanded` toggles on the pill. Escape closed the language menu; clicking outside closes all.
- Menu panels (white, about 24px radius, soft large shadow, open directly under their pill, right-aligned to it):
  - **Help** (`help-1440-open.png`): 264 wide content; title "Priceline Help Center" (about 20/700 black); 2 text rows 14/500 navy rgb(0,24,50), 43.6 tall; a full-width blue pill CTA 14/700 white, 43.6 tall.
  - **Sign In** (`signin-1440-menu-open.png`): 326 wide content; title "Sign in, or join for free" (about 20/700 navy) with a one-line pitch and the round VIP badge top right; blue pill "Sign In" and grey pill "Create Account" (rgb(237,240,243) fill, blue 14/700 text), each 43.6 tall, 12 apart; 4 icon rows 48 tall, 14/500 rgb(0,24,51): VIP Benefits, My Trips, My Account, Wallet. Row icons are **filled** Material Symbols at about 20px (work, account_circle, wallet) plus the VIP coin.
  - **Language** (`locale-1440-open.png`): see section 3.
- No open or close delays were found (no hover intent at all). Keyboard: the pills are real buttons with `aria-expanded`; arrow-key behavior inside panels was not tested.
- 390: a full-screen sheet from the hamburger (earlier pass: 6 product rows with a 40px grey circle icon, 56px rows, then utility links).

## 3. Currency, region and language

- **On the US homepage there is no currency control.** The flag pill (50x40, US flag about 24x16 with small rounded corners, no text) opens **"Select Your Language"** only: 3 rows, English (US), Español (US), Français (CA). Each row: 297x48, 56px pitch, flag about 32x22 then the name 14/500 rgb(0,24,51), name format "Language (Country code)". Hover fills the row rgb(237,240,243)-ish with about 8px radius (`locale-1440-row-hover.png`). Title 20/700 black. No search, no grouping, no checkmark on the current language seen.
- Currency lives elsewhere: the earlier pass (session priced in INR by geolocation) saw a **separate currency pill** in the header on results and detail pages, with **19 currencies**. Its picker layout, row format (code, symbol, name) and grouping were **not captured in either pass**. Not verified today because no results page could be reached.
- What Priceline says about charging currency, from the earlier pass: the checkout price summary carries a "currency and taxes" link and a pay-at-property note; local tax due at the property is shown separately from "You pay today". The exact wording about which currency the card is charged in was not recorded.
- Footer: no language or currency control.
- Takeaway for Landfall: Priceline splits language (flag pill, homepage) from currency (a pill that appears where prices are). Varun's ask ("USD with the sign and the country") is not modeled on Priceline; look to Booking.com's and Expedia's combined region pickers.

## 4. Search card

### Card
- 804 wide at 1440 (min-width 804 from the lg breakpoint), padding 16, gap 16 between rows, **radius 24**, fill white, 0.8px border oklch(0.9195 0.0087 247.92) (pale blue-grey), shadow stack `0 -1px 0 oklch(0 0 0/.01), 0 4px 24px oklch(0 0 0/.1), 0 4px 24px -4px oklch(0 0 0/.1), 0 12px 32px -2px oklch(0 0 0/.1)`. Above it a 32/700/40 navy H1 that **changes per tab** (Hotels: campaign line; Flights: "Book your flight with confidence"; Packages: a bundle savings line).

### Product tabs (on the card, first row)
- A Base UI tablist, 56 tall, 16px gap. 5 tabs: Hotels, Flights, Packages, Cars, Cruises. Each is a 48-tall button, padding 8px 12px, **radius 12**, transparent.
- Content: a **32x32 line illustration icon** (an `img`, not a font icon) then the label 14/500/20, tracking -0.048px, navy oklch(0.208 0.0622 252), 8px icon gap. A hidden 12px subtitle ("Search for flights") is screen-reader only.
- Active: label unchanged; a **4px blue underline bar** (oklch(0.5538 0.2189 259.4), radius 4) sits at the tablist bottom, the full width of the active tab. It is **one element that slides** between tabs: `translate` 0.2s cubic-bezier(0.4,0,0.2,1), positioned from CSS variables for left and width.
- Hover: tab fills pale blue **rgb(232,242,255)** (primary-3), radius 12; pressed primary-4. Focus: inset 2px ring. `searchcard-1440-tab-hover.png`.
- Switching writes `?tab=flights` (or vacations, cars, cruises) to the URL without a reload and swaps the H1, the card body and the footnote.
- 390: tabs become **icon over label** (flex column), 61 to 84 wide, 68 tall, padding 8; all 5 fit in 325px without scrolling. `searchcard-390-stays.png`.

### Fields per tab (1440)
- **Hotels**: a segmented pill "Standard Search / Describe Your Trip (Beta)" (AI natural-language mode; at 1440 it showed on load in one session and only after focusing the destination in another, so it may be an A/B test; at 390 it showed on load); radio pair Single Hotel / Multi Hotel; destination full width; dates and travelers half width; green "Bundle + Save" strip (Add a flight, Add a car) and the "Find Your Hotel" button half width; hairline; footnote "Hotel prices now shown with fees included." `searchcard-1440-stays.png`.
- **Flights**: radios Round-trip / One-way / Multi-destination; "Departing from?" and "Going to?" half width; dates, Travelers ("1 Adult") and Cabin Class ("Economy", dropdown caret) in thirds; bundle strip (Add a hotel, Add a car) and "Find Your Flight"; footnote about opaque-deal savings. `searchcard-1440-flights.png`.
- **Packages**: radios Hotel + Flight / Hotel + Flight + Car / Flight + Car / Hotel + Car; Where from? and Where to?; a 12/700 blue text link to a custom package search with an arrow; dates and travelers; a checkbox for a hotel on part of the stay; full-width "Find Your Trip"; a savings footnote. `searchcard-1440-packages.png`.

### Field anatomy
- Field: 48 tall (button or combobox), white, **0.8px border oklch(0.8346 0.0189 250.62)**, **radius 16**, padding-left 16; icon 24px at 16px from the left; text starts at 52px.
- Empty: placeholder-style label 16/500/24, tracking -0.064px, slate oklch(0.5029 0.0597 249.09), vertically centered ("Where to?").
- Filled or focused: label moves up to **12/500/16, tracking +0.096px, slate**, value below it at **16/500/24, tracking -0.064px, navy oklch(0.208 0.0622 252)**. Focus adds a blue border and soft ring (`searchcard-1440-dest-focus.png`). Values carry derived data: "(1 night)", "1 Room".
- Submit: 48 tall, radius 16, fill oklch(0.5538 0.2189 259.4) (about rgb 0,104,239), label 16/700/24 white, tracking -0.064px. Verb plus product: "Find Your Hotel", "Find Your Flight", "Find Your Trip".
- Bundle strip: pale green fill, radius 16, a green dollar-in-circle icon, 12/500 labels, native-style checkboxes.
- 390: one field per row, 325x48, 12px apart; bundle label then its 2 checkboxes on the next line; full-width submit. The card hugs the right edge at 390 (x 32 to 390, no right gutter), which looks like a layout slip on their side.

## 5. Icons

Two separate systems.

1. **Product tab icons** (Hotels, Flights, Packages, Cars, Cruises): 32x32 raster or SVG images, **outlined line drawings**, single dark navy color, stroke about 1.5px at 32px (about 1px at 24 equivalent), rounded joins, small closed details (window dots on the building, headlights on the car). The plane is a **top-down airliner tilted about 45 degrees, outlined, hollow fuselage and wings** (`searchcard-1440-tab-hover.png`). Hotel is a tall office-style building with a window grid and a lower wing. Packages is a composite (plane over car and building). Detailed, a little illustrative, never filled.
2. **UI icons** in fields, menus and links: **Material Symbols Rounded** variable icon font, `FILL 0, GRAD 0, opsz 24, wght 400`, 24px in fields (16 to 20px for carets and arrows), colored brand blue in fields and slate for carets. Names seen: `search`, `calendar_month`, `person`, `airline_seat_recline_normal`, `arrow_drop_down`, `arrow_forward`, `manage_search`. In the Sign In menu the same font is used **filled** (FILL 1) at about 20px for work, account_circle and wallet.

Style summary for matching: outlined, 1.5px-equivalent strokes at 24 to 32px, rounded caps and joins, soft 2px-ish corner radii, single color, no duotone.

Closest open sets:
- For the tab-level plane and stay icons: **Phosphor (Light or Regular weight)**, MIT licence. `AirplaneTilt` is the same 45-degree outlined airliner; `Buildings` / `BuildingOffice` and `Bed` cover stays; `Car`, `Boat` match the rest. Phosphor Light at 32px gives the same thin rounded stroke. Tabler (MIT, `plane-tilt`, `building`, `bed`) is a close second but its plane is simpler.
- For field and menu icons: **Material Symbols Rounded**, Apache 2.0 (the same family Priceline uses), with `wght 300 or 400, FILL 0`. If one set must cover both levels, Phosphor Regular at 20 to 24px for fields and Light at 32px for tabs keeps one drawing style.
- Avoid Material's `flight` and `hotel` glyphs for the hero tabs: they are solid silhouettes even with FILL 0, which is the look Varun called unprofessional.

## 6. Type

- **Montserrat** (Google Fonts, **free, SIL OFL**), the only text family. Loaded weights 500 and 700 only (`fonts.googleapis.com/css?family=Montserrat:500,700`). Fallbacks "Helvetica Neue", Helvetica, Arial (newer parts) or "Arial Regular" (older parts).
- **Material Symbols Rounded** (Google, **free, Apache 2.0**), loaded as a subset (`icon_names=` list), `display=block`.
- Nothing paid. Priceline is not a reference for "a paid font".

| Role | Size/weight/line-height | Tracking | Color |
|---|---|---|---|
| Campaign strip | 14/500 (12 at 390) | normal | white |
| Product nav links | 14/500/16 | +0.5px | rgb(0,24,51) |
| Utility pills | 12/500/16 | normal | blue rgb(0,104,239), hover rgb(0,68,153) |
| Menu titles | about 20/700 | normal | black or navy |
| Menu rows | 14/500 | normal | rgb(0,24,51) |
| Hero H1 | 32/700/40 (also at 390, 3 to 4 lines) | normal | oklch(0.3195 0.118 257.95) |
| Section headings | 32/700/40 | normal | oklch(0.3753 0.1415 258.42) |
| Search tabs | 14/500/20 | -0.048px | navy oklch(0.208 0.0622 252) |
| Radios, checkboxes | 12/500/16 | +0.096px | navy |
| Field label (small) | 12/500/16 | +0.096px | slate oklch(0.5029 0.0597 249.09) |
| Field value | 16/500/24 | -0.064px | navy |
| Primary button | 16/700/24 | -0.064px | white |
| Card kicker | 12/500/16 | +0.096px | navy |
| Card body | 14/500/20 | -0.048px | black |
| Search footnote | 14/500/19.6 | normal | rgb(79,111,143) |
| Prices (earlier pass) | results nightly 32/700/40; totals and tax lines 12/500/16 slate | | navy, green when discounted |

Pattern: one geometric sans, two weights, and a tracking system (+0.5, +0.096, -0.048, -0.064 px) that tightens large text and opens small text.

## 7. Experience: trust and premium details (rebuildable)

From this pass (homepage) and the earlier pass (results, detail, checkout; not re-seen today):
1. **Fees-included promise under the search button.** A hairline then one centered 14px slate line ("prices now shown with fees included"). Each tab has its own line (Flights: opaque-deal savings; Packages: bundle savings).
2. **Two-level fields with derived values.** 12px label over 16px value, plus computed facts in the value: night count after the dates, rooms after travelers. Defaults filled on load (today to tomorrow, 2 adults 1 room).
3. **Sticky compact search on scroll** (section 1): the header leaves, the search stays, as a full-width white bar with rounded bottom corners and a deep shadow, so the primary action is always one click away.
4. **Price column with three facts** (earlier pass): nightly price 32/700, "Total" for the stay and "Includes taxes & fees" 12/500 slate, green action pill. Discount adds an "Off" amount and a struck original above a green price.
5. **Cancellation and payment terms in words on every card and rate** (earlier pass): "Fully Refundable Rates", "Pay Later Available", refund deadline to the minute on each rate row.
6. **Typed badge colors** (earlier pass): grey theme, orange popularity, red scarcity, green savings, navy ribbon for group fit. Each color means one thing site-wide.
7. **Checkout that splits pay now from pay at property** (earlier pass): price summary with per night, nights, taxes and fees, "You pay today" in green, local tax due at property, total; a 3-step stepper showing one step left; a 3-claim trust strip (secure transactions, 24-hour service, trusted payments); minimal header with no product nav.
8. **Account menu that sells membership before listing links**: the Sign In panel leads with a pitch and two pills (Sign In, Create Account), then 4 icon rows. Guest checkout stays open (no sign-in wall).

## Signature techniques (rebuildable from scratch)

1. **Sliding tab underline.** One absolutely positioned 4px bar (radius 4, brand blue) at the bottom of the tablist; JS writes the active tab's left and width into CSS variables; `transition: translate 200ms cubic-bezier(0.4,0,0.2,1)`. Tabs themselves get only a pale tinted hover fill at radius 12.
2. **Static header, sticky search.** Let the nav scroll away; when the form's field row passes the viewport top, show a fixed one-row version of the same form (same values) at full container width, top corners square, bottom corners 32px, layered shadow. At 390 the whole stacked form becomes the sticky element.
3. **Floating-label field.** 48px field, radius 16, 0.8px cool-grey border; empty shows a 16px slate prompt centered; filled or focused moves it to a 12px +0.096px label above a 16px -0.064px navy value; icon 24px brand blue at 16px inset.
4. **Two icon systems by level.** Detailed 32px outlined illustrations for product choice; a variable icon font at 24px, unfilled, for field and UI icons; the same font filled only inside account menus.
5. **Pill utilities, grey-fill hover.** Right-side utilities are 40px white pills with a 0.8px border and 12px blue text; hover and open share one state (light grey fill, darker blue text).

## Not measured

- Currency picker layout, list and row format; charging-currency wording (no results page; earlier pass did not capture it either).
- Nav "current" state on product pages (`/hotels` returned 403).
- Results cards, detail and checkout today (relied on the 2026-11-11 file).
- 390 menu sheet (click missed); see the earlier `priceline-390-menu-open.png`.
- Sticky bar entry animation and exact threshold (between 340 and 380 scrollY at 1440, about 700 at 390).
- Exact panel shadows and radii for the Help, Sign In and language menus (radius estimated about 24 from screenshots; computed values lost when the bot check interrupted the session).
- Keyboard navigation inside menus and the tablist (arrow keys).
- Reduced-motion handling.
- Captures with overlays: `home-1440-full-email-modal.png`, `home-1440-scrolled-400-email-modal.png` and `home-1440-scrolled-1500-email-modal.png` show the email modal over the page; use `home-1440-top.png` and `home-1440-scrolled-420.png` for clean views. The 390 full-page shot shows the fixed assistant bubble once.

## Screens

`home-1440-top.png`, `home-1440-scrolled-300.png`, `home-1440-scrolled-420.png` (sticky search bar), `home-1440-scrolled-1500-email-modal.png`, `home-1440-scrolled-400-email-modal.png`, `home-1440-full-email-modal.png`, `nav-1440-rest.png`, `nav-1440-hover-Hotels.png`, `nav-1440-hover-Flights.png`, `nav-1440-hover-Help.png`, `nav-1440-hover-Locale.png`, `nav-1440-hover-SignIn.png`, `locale-1440-open.png`, `locale-1440-row-hover.png`, `help-1440-open.png`, `signin-1440-menu-open.png`, `searchcard-1440-stays.png`, `searchcard-1440-flights.png`, `searchcard-1440-packages.png`, `searchcard-1440-tab-hover.png`, `searchcard-1440-dest-focus.png`, `searchcard-1440-dest-suggest.png` (bot check over it), `captcha-1440-modal.png`, `captcha-1440-after-typing-destination.png`, `home-390-top.png`, `home-390-scrolled-700.png`, `home-390-full.png`, `searchcard-390-stays.png`, `searchcard-390-flights.png`.
