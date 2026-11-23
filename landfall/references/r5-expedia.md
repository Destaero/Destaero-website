# Deconstruction: Expedia (https://www.expedia.com)
Scope: round 5 narrow pass on the header (currency trigger, nav type and spacing), the home search card, the palette, the home blocks below the search, the Help Center and photography. Each one is compared with Landfall on http://localhost:3003. Written 2026-11-21. Measured at 1440 and 390.

## Read this first: live capture was blocked again

- On 2026-11-21 expedia.com answered with HTTP 429 and a "Bot or Not?" human check. This happened on the home page and on `/service/` (Help Center), with one ordinary headless load each. I stopped there and bypassed nothing. No computed styles could be read from Expedia today.
- Expedia values below come from three sources, each labelled:
  1. **[px]**: new pixel measurements I took today from the 2026-11-11 captures (1440x900 and 390x844 at 1x, plus full-page shots). Boxes, gaps and colours are exact to the pixel. Font sizes come from cap height and are marked "est". Centra No2 caps measure 10px at 14px and 11px at 16px in these shots.
  2. **[r3]**: values already in `references/deconstruct/expedia.md` (computed styles, 2026-11-11). They are cited here, not repeated.
  3. **[r4]**: values in `landfall/references/r4-expedia.md`.
- Landfall values are **[live]**: computed styles read today with Playwright on localhost:3003, at 1440x900 and 390x844 with the scrollbar hidden.
- The 2026-11-11 session was geo-located to India, which adds a 50px locale strip above the header. A US visitor does not see that strip.
- Screenshots are in `landfall/references/r5/expedia/`. Files ending `-expedia-r3` are crops of the 2026-11-11 captures, some enlarged. Files ending `-studio` are Landfall today. Two `compare-*` strips put the two side by side. No site code, images, text, icons or font files were saved.

---

## Layout

### 1. Header (Varun: "spacing in the nav bar is really less", "reduce the size of the text")

Shots: `header-1440-expedia-r3.png`, `header-right-1440-expedia-r3-zoom3x.png`, `compare-header-1440.png`.

| Measure | Expedia [px] | Landfall [live] | Difference |
|---|---|---|---|
| Height | 72 (y 50 to 122) | 66 | Expedia is 6px taller |
| Ground | solid white, static; 1px bottom edge #D0D2D4; shadow `rgba(12,14,28,.08) 0 2px 12px` [r3] | transparent over the hero photo, fixed | - |
| Side inset | 120 (the 1200 container at 1440) | 32 (`.o-header__in` padding) | Landfall content runs 88px nearer each edge |
| Nav text | 14px est / 500, navy #191E3B, letter spacing normal (cap height 10px) | 15px / 500 (currency 15/400, Sign in 15/600), #FDFDFB on the photo, normal | Landfall is 1px larger |
| Gap between right-hand items (text edge to text edge) | **32** (measured 33, 32, 32, 30, 31) | **24** (10 padding + 4 gap + 10 padding) | Landfall is 8px tighter |
| Logo to first nav item | 32 (logo ends 245, "Shop travel" starts 278) | 40 | - |
| Logo | 23x22 yellow mark + 96px wordmark = 126x25 | 133x44 box (32px mark + serif wordmark) | - |
| Right cluster | currency, list-your-property, Support, Trips, a 20x20 inbox glyph, Sign in | currency, Support, Trips, Sign in | - |
| Sign in | plain text 14/500, no box | outlined pill 89x40, 15/600 | Expedia has no pill in the header |
| Item boxes | none at rest; no underline, no fill | none at rest, except the Sign in pill | - |

Why it reads clean (technique):
- **One size and one weight.** Every item is 14/500 navy, including the currency code. Nothing is bold and nothing is outlined.
- **One fixed rhythm.** The same 32px of air sits between every right-hand item, glyph included. The empty middle (476px between "Shop travel" and the currency) does the rest.
- **Edges aligned to the content container.** The logo's left edge and Sign in's right edge sit exactly on the 1200 container that the search card and every section also use (x 120 and x 1320). The header is part of the page grid, not a full-bleed bar with its own inset.
- **Vertical centring on cap height.** Caps sit at y 80 to 89 in a bar from y 50 to 122, so the cap centre (84.5) is 1.5px above the bar's centre (86).

At 390 [px]: the bar holds only the logo (107 wide at x 24) and one 15px account glyph at x 350, with 24px side gutters. Everything else, including the language, currency and country row, moves into one account panel (`menu-390-expedia-r3.png`, see r4).

### 2. Currency trigger (Varun: "USD not with the dollar sign, with the country flag next to it")

Shot: `currency-trigger-1440-expedia-r3-zoom6x.png`.

- Anatomy, left to right [px]:
  1. the code "USD", 27px wide, caps 10px tall (14px est), 500, navy #191E3B;
  2. a 6px gap;
  3. a **4x4 round dot** in grey #8C8E9D, centred on the cap height (y 84 to 87);
  4. a 5px gap;
  5. a **rectangular US flag, 20x14**, with square corners, no border and no shadow, top aligned 1px above the cap line.
- The whole trigger is **61px wide**. It has no currency symbol, no country name, no chevron and no box.
- It sits first in the right cluster, with the same 32px gap after it as every other item.
- At 390 it moves into the account panel as one row: language, dot, code, dot, country code, then the flag [r3, r4].
- Landfall today [live]: "USD $" (15/600 code) plus "United States" (15/400) plus a 16px chevron. The box is 191x44 with no flag. To match the technique: show the code, a small dot and a 20x14 flag of the region, drop the symbol, the country name and the chevron, and keep the 32px rhythm. The picker itself was never seen on Expedia (see r4).

### 3. Search card (Varun: tabs "in the center", "like Expedia, even the icons", "reduce the size" of the fields)

Shots: `search-card-stays-1440-expedia-r3.png`, `search-card-flights-1440-expedia-r3.png`, `field-bar-left-1440-expedia-r3-zoom2x.png`, `compare-search-card-1440.png`, `search-card-1440-studio.png`, `search-card-390-studio.png`.

**Tabs at 1440 [px]**
- The tab group is **centred in the card**. The first tab starts at x 410 and the last ends at about x 1030, so the group's centre is 720, the same as the card's centre (x 120 to 1320).
- Tab centres sit at 458, 554, 650, 752, 870 and 982. The minimum tab width is 96. Longer labels ("Packages", the 3-word tab) widen their tab, so the pitch runs 96 to 118.
- Each tab is a column: an illustration in a 48 box (art 39 to 47 wide by 32 to 41 tall, tops at y 286 to 292), then the label (caps at y 347 to 356, 14px est / 500). The label's top sits about 12px under the art's box.
- The tab row runs from the card top (y 261) to the hairline (y 375), about 114 tall.
- **Selected tab:**
  - the label turns blue #1668E3;
  - a 2px #1668E3 bar fills the full tab width (96, x 410 to 506) at y 373 to 374;
  - it sits directly on a 1px #DFE0E4 to #E4E5E8 hairline that spans the full card width;
  - the illustration does not change colour.
- **Unselected tab:** navy label and no bar.
- **Icons:** flat illustrations in 3 blues (#337197, #94B6CC, navy #191E3B) with one yellow spark [r4]. Landfall has only 2 tabs, so a centred pair of 96-wide tabs would span x 624 to 816 on a 1200 card.

**Field bar at 1440 [px]**
- One pill bar, **1152x64 outside** (x 144 to 1295, y 399 to 462). It has a 1px #E5E6E9 border, a soft outer shadow that fades to #F8F8F8 over about 6px, and 48px of content height inside.
- **Stays segments:** destination x 144 to 675 (531), dates 675 to 960 (285), travelers 960 to the button. They are divided by 1px #EDEDEF rules running the full bar height.
- **Flights segments:** from x 144 to about 484 (340), to about 484 to 817 (333), dates 817 to 1078 (261), travelers 1078 to the button.
  - A **36px outlined swap circle** with blue arrows straddles the from/to rule.
  - Above the bar sit trip type and cabin as text dropdowns: 14px est / 500 navy, 12px glyphs, a 6px chevron, no box (y 410 to 422). Under the bar, at y 540, sits the 18x18 checkbox for adding a stay.
- **Each segment:**
  - 24px left padding;
  - a navy outlined glyph (pin 16x20, calendar 20x20, person 16x18, takeoff 21x20, landing 20x19);
  - a 12px gap;
  - the **value only, with no label, 16px est / 400**. Values are navy #191E3B and placeholders grey #676A7D.
- **Search button:** inside the bar's right end. 81x48, full pill, #1668E3 with white "Search" 16/500. It is inset 8px from the bar's top, bottom and right.
- **Card:** 1200 wide at x 120. Height is 268 on Stays and 320 on Flights. Radius 16, 1px border (#D3D8DC on top, #ECECEF at the bottom). It starts at y 261 on a 345px photo band, so it overlaps the photo by 206px.

**At 390 [px]**
- Tabs are a sideways-scrolling row. The first tab is 96 wide (x 24 to 119), and the partial 4th tab works as a scroll cue.
  - Art is about 40x33, with the label 14px est / 500 under it.
  - The selected tab has a 2px #1668E3 bar at y 236 to 237 on a #F2F3F4 hairline.
- Fields are **separate outlined boxes, 342x48** (x 24 to 366), with a 1px #C5C6CE border, radius 8 and a **12px gap** between them.
  - Destination shows the icon plus a placeholder.
  - Dates and Travelers show a **12px est label** (caps 8px) over a **16px est value**.
- After the checkbox comes a full-width blue pill Search, 342x48.

**Numeric differences, Landfall [live] against Expedia [px] (both in Flights mode)**

| Item | Expedia | Landfall | Change needed to match |
|---|---|---|---|
| Card width at 1440 | 1200 (x 120) | 1060 (x 190) | +140 |
| Card height | 320 (flights), 268 (stays) | 130 | Expedia is taller because its tabs stack the icon over the label |
| Tab group position | centred (group centre = card centre) | left, starting 12px inside the card (x 203) | centre it |
| Tab size | min 96 wide, about 114 tall | 118x55 and 108x55 | - |
| Tab layout | icon above label | icon left of label | - |
| Tab icon | 48px flat 3-tone illustration, unchanged on select | 24px Lucide outline, stroke 1.75, navy when selected and muted #4D5478 when not | - |
| Tab label | 14 / 500; selected in blue | 16 / 600 selected, 16 / 500 unselected; navy | -2px, one weight |
| Active marker | 2px action blue, full tab width, on a full-card hairline | 2px teal line under the selected tab, on a 1px #E3E5F0 hairline | colour |
| Field height | 48 inside a 64 pill bar | 56 per cell, no border | -8 |
| Field label at 1440 | none (value or placeholder only) | 12 / 500 muted, letter spacing .12px | drop it, or keep it only at 390 |
| Field value | 16 est / 400 navy | 16 / 500 navy (placeholders 16 / 400 #4D5478) | weight 400 |
| Field icon | 24 box, navy | 24 box, muted #4D5478, stroke 1.75 | colour |
| Field left padding / icon-to-text gap | 24 / 12 | 16 (To: 28) / 12 | - |
| Search button | 81x48, full pill, #1668E3, white "Search" 16/500, inside the bar | 176x56, radius 12, teal #0BA3AD, navy "Search flights" 15/600 | -95 wide, -8 tall |
| Swap | 36 outlined circle on the divider | 36 circle | same |
| 390 fields | separate 342x48 boxes, 1px #C5C6CE, radius 8, 12 gap | 340x56 rows with dividers, no box | -8 per field |
| 390 Search | 342x48 pill | 340x52, radius 12 | -4 |
| 390 tabs | scrolling row, 96 wide each, icon above label | 2 tabs of 178, icon left of label | - |

## Type (with the licence of each family)

- Expedia [r3, px]:
  - **Centra No2** (commercial) for all product UI and the header, at 400 and 500 only. Sizes: nav 14 / 500, tab labels 14 / 500, field values 16 / 400, field labels at 390 12 / 400, buttons 16 / 500, section H2 28 / 500.
  - **Reckless** (custom XPD cut, commercial) only in marketing moments: hero line 36, promo-banner headline 36 est, sale-card and value-panel titles 28 est.
  - Letter spacing is normal everywhere and nothing is uppercase.
- Landfall today [live]. Two faces load on the home page:
  - **"ui" = Graphik**, 400/500/600 (commercial, Commercial Type). The files are in `app/fonts/graphik-*`. It covers 546 visible text elements.
  - **"display" = Newsreader** (open licence, OFL). It covers 30 visible text elements: the logo wordmark, the hero headline words, the slide caption city and the panel display lines.
  - No other family renders. Varun asked for Graphik everywhere. Newsreader is the only other face still in use, so it is presumably the font he wants removed. His dictated name for it was garbled, so the lead should confirm.
- Technique to keep: one sans at 2 weights for every control and every price. Expedia keeps its second face to 4 marketing block types. If Landfall drops its serif, Expedia's split becomes Graphik 500 at a larger size for those same moments.

## Color system

Measured as evidence of how colour is used, not for reuse. Expedia values are [px] from the 2026-11-11 shots, cross-checked with [r3].

| Job | Expedia value | Where it appears | Share of the 1440 home page | Contrast |
|---|---|---|---|---|
| Brand dark / text | navy **#191E3B** | all text, glyphs, the promo banner ground, prices | 2.0% (9.5% of the first screen, mostly the promo banner) | 16.3:1 on white |
| Near-black | **#0C0E1C** | locale strip, vibe chips on photos, text on yellow chips | 1.1% (geo strip, not shown to US visitors) | 14.0:1 on the yellow |
| Primary action and links | blue **#1668E3** | Search, filled CTAs, links, selected tab label and bar, focus ring, outline-pill text, footer links | 0.2% (0.3% of the first screen) | 5.1:1 for white text on it; 4.6:1 as text on the tint |
| Hover / pressed | state layer **#0E3672** on the button's `::before` [r3] | buttons | - | 11.7:1 on white |
| Page ground | white **#FFFFFF** | everything | 67% (52% of the first screen) | - |
| Tint panel | cool grey-blue **#EFF3F7** | value-prop panel, footer ground (confirmed today as the same value), recent-activity thumbnails, the active field segment | 14.4% (24% at 390, 24% on Help) | - |
| Card surface | white with a hairline | sale cards, package cards, help tiles | - | - |
| Borders | #DFE0E4 (tab hairline, footer rule); #E5E6E9 (card and bar borders); #D0D2D4 (header bottom); #C5C6CE (390 field boxes); 0.8px #818494 on outline pills [r3] | - | 2.6% neutral grey in total | - |
| Muted text | **#676A7D** | placeholders, secondary lines in recent activity | - | 5.3:1 |
| Separator dot | #8C8E9D | currency trigger | - | - |
| Yellow brand accent | **#FDDB32** | logo mark, "coming soon" and "promotion" tag chips, "N nights free" chips (always with near-black text, never as a fill behind white) | 0.2% | - |
| Value / deal | green **#227950** | "$X off" badges, review-score badges, "total with taxes" check line | 0.1% | 5.4:1 |
| Member price | #304CA2 | member badges (out of scope) | 0.1% | - |
| Scarcity | red **#A7183C** [r3], 12px text only | results and rooms | - | 7.4:1 |
| Illustration only | #337197, #94B6CC, #FFB800 spark | tab art, banner coupon, value-prop art | inside "photo or illustration" | - |

Coverage by page (pixel counts, [px]):

| Page | Photo or illustration | White | Tint | Navy | Blue |
|---|---|---|---|---|---|
| Home, 1440 first screen | 26% | 52% | 0.4% | 9.5% | 0.3% |
| Home, 1440 full page | 12% raw; **about 18 to 20%** once the lazy rows that were blank in the capture are added back from their measured boxes | 67% | 14% | 2% | 0.2% |
| Home, 390 full page | 6% raw (no hero photo at 390; some lazy rows blank) | 63% | 25% | 2% | 1% |
| Help Center, 1440 | 2% (one illustration) | 72% | 24% | 0.5% | 0.5% |

The technique:
- The page is white, with one cool tint for panels and the footer.
- Navy does all the text.
- **One saturated blue appears only where you can click**, at well under 1% of the page.
- Yellow lives only in the logo and small tag chips.
- Green and red are text-sized signals, never grounds.
- All other colour comes from photos and the tab art.

Landfall today [live]:
- navy theme #16225A and ink #121839;
- action **teal #0BA3AD** with **navy text** (white on it would be 3.1:1);
- bright accent #6FE3EA;
- tint **#E6F6F8** (a cyan tint);
- line #E3E5F0, muted #4D5478, success #1D6B4A.

This is the blue, teal and cyan trio Varun wants replaced. The measurable differences from Expedia:
- the action colour cannot carry white text, which is why Landfall's buttons have dark text;
- the tint leans green-cyan where Expedia's leans grey-blue;
- there is no warm accent at all.

## Motion

Not observable today (site blocked). From readable stylesheets [r3]: transitions of 0.15 to 0.3s, ease-in or linear, colour and size only. There is no load choreography or scroll-linked header. The home hero is a static photo, not a slideshow.

## Interactions

- **Header:** no hover or current states were captured in any pass (see r4).
- **Search card:** see r4 for the active segment (#EFF3F7 inner pill) and focus (2px blue ring).
- **Help article:** opens as a side sheet over the hub (`?articleId=`); see section 5.
- **Help launcher:** a fixed "Help" pill (about 90x36, outlined, chat glyph) sits bottom right on every page, including the Help Center. It is the only visible contact entry logged out.

## Section anatomy

### 4. Home blocks below the search (Varun: "Travel better with...", "bundle and save", "one-stop shop", "30% off")

Shots: `promo-banner-1440-expedia-r3.png`, `sale-cards-1440-expedia-r3.png`, `value-panel-1440-expedia-r3.png`, `deal-cards-1440-expedia-r3.png`, `rental-tiles-1440-expedia-r3.png`, `home-full-1440-expedia-r3.png`, `home-full-390-expedia-r3.png`.

Vertical order and gaps at 1440 [px], all 1200 wide on the container:
- search card, then **48**;
- percent-off banner (y 577 to 689), then **54**;
- weekend deals row (heading at y 743, cards y 815 to 1217);
- an ad (y 1334 to 1518), then **49**;
- two sale cards (y 1567 to 1801), then **49**;
- value panel (y 1850 to 2125), then **53**;
- rental-type tiles;
- packages, travel style, a loyalty banner, the link hub and the footer.

The steady **48px** module gap is part of why the page feels calm.

- **Percent-off promo banner** [px]:
  - 1200x112, navy #191E3B ground, radius 16, no photo.
  - Left: a small colour illustration (about 45px, a coupon tag in the tab-art blues with a yellow spark), inset about 24.
  - Then a **serif headline about 36px** that pairs an occasion with a percent off one product (5 to 6 words), and a **16px sub-line** of about 10 words (y 650 to 663).
  - Right: a white pill CTA, about 107x48, blue 16/500 text, 2 words, inset 24.
  - At 390 it stays navy, the headline wraps to 2 lines at 28, and the CTA becomes an inline underlined link at the end of the sub-line.
- **Two sale teaser cards** [px]:
  - 588x235 each with a 24 gap, white, a hairline border (#E5E6E9 to #EBEBEE) and radius 16. There is **no image**.
  - Inside, inset about 48:
    - a **yellow #FDDB32 tag chip** 89x24, radius 4, 12 est / 500 near-black text, 1 to 2 words ("coming soon" or "promotion" type);
    - a 14px gap, then a **serif 28 title** (3 to 7 words; one reads "up to N% off");
    - one 14px line of 6 to 10 words;
    - an **outline pill CTA 32 tall** with blue 12 to 14 / 500 text, 2 words.
  - At 390 the cards stack one per row.
- **Value-proposition panel** ("bundle and save", "one-stop shop", plus loyalty) [px]:
  - **One** tint #EFF3F7 panel, 1200x276, radius 16. It is not three separate cards.
  - Inside: 3 equal columns, everything centred, with 48 top padding:
    - a colour illustration about 45px tall (luggage with a coin; a bag with a plane; a loyalty mark);
    - a 16 gap, then a **serif 28 est title** of 2 to 3 words (y 1959 to 1979);
    - **14/18 text, 2 lines of at most about 45 characters** (y 1997 to 2026);
    - a 19 gap, then an **outline pill CTA 32 tall** with 2 words.
  - The loyalty tile is out of scope for Landfall. At 390 the columns stack.
  - Caution from `anti-slop.md`: "three icon cards in a row" is a listed tell. Expedia avoids the look of one by using a single tinted panel, colour illustrations rather than line icons, serif titles and one action per column. Landfall would need the same distinctions, or a 2-up or asymmetric version.
- **Deal-card rows** (percent-off framed as data) [px, r3]:
  - The row sub-line promises a minimum percent off.
  - Each card has a green **"$X off" badge** (radius 4, 24 tall), a nightly price, a total with a strikethrough and a check line saying taxes are included.
  - Cards are 288 wide with 16 gaps, 4 visible plus a "next" circle, and photo 288x216.
- **Packages row** [px]: yellow "N nights free" chips with a near-black glyph and text (#FDDB32), and a "found N hours ago" freshness line. Below the row sit a filled blue pill (2 words) and a text link to package savings.
- **Footnote**: one asterisk line near the bottom qualifies the bundle-savings claim.
- **Copy length pattern**:
  - headlines 2 to 7 words;
  - sub-lines one sentence of 8 to 12 words;
  - CTAs always 2 words;
  - every percent states what it applies to (product, minimum or "up to");
  - percentages and discounts appear in **4 forms**: the banner headline, the sale-card title, the row sub-line, and the card badges. The tag chip ("coming soon", "promotion") is the only decoration.

### 5. Support and Help Center (Varun: "help articles, we want those too")

Shots: `help-hub-1440-expedia-r3.png`, `help-topic-tiles-1440-expedia-r3.png`, `help-article-sheet-1440-expedia-r3.png` (2026-11-11; the header Support link and footer Help both land here [r3]). Today `/service/` returned the bot check.

**Hub at 1440 [px]**
- Standard header (72, plus an "Open app" outline pill) with a hairline at y 72.
- Left-aligned column at x 120:
  - **H1 36 / 500** (y 134 to 166);
  - a 40 gap, then a **greeting H2 28** addressed to "Traveler" when logged out (y 206 to 228);
  - a 36 gap, then the **search row**:
    - an outlined input **1040x48** with a 1px border and small radius (about 4), a 20px search glyph at x 132 and a question-style placeholder;
    - a 24 gap, then a blue pill **Search 153x48**.
- Then a **centred sign-in card**, about 250x370, white, radius 16, soft shadow. It holds:
  - an illustration (lock in a soft blue gradient circle, about 145);
  - one 16/500 line;
  - a blue pill Sign in (36 tall);
  - a "not right now" text link.
- Then **"Explore help articles" H2 28** (y 798) and a **3-column grid of 12 topic tiles**:
  - each tile about **396x64**, with a **12 gap** both ways;
  - white with a hairline and a light shadow, radius about 12;
  - inside: a **20px navy outlined glyph** inset about 18, a 16 gap, a **label 20 est / 500 navy** (1 to 3 words), and a **chevron** (9x16) about 27 from the right edge.
  - Topics: flights; refunds and charges; packages; stays; cars; cruises; things to do; account; privacy; security; travel alerts; loyalty. They mirror the product tabs, then money, account and safety.
- Then an app promo card, the tint footer and the fixed Help pill.
- Not present when logged out: a "popular articles" list, a contact page link in the body, phone numbers, or a status banner. Contact is the fixed Help chat pill plus the sign-in card for personalised help.

**Article at 1440 [px]**: opens as a **480 side sheet from the right** (x 960 to 1440).
- The page behind is **not dimmed** (no scrim). The sheet has about a 12px soft left shadow.
- **Close:** a 38px outlined circle with a blue X, straddling the sheet's left edge at the top (x 965, y 9).
- **Content** (24 padding, text column 428 wide, x 984 to 1412):
  - a **breadcrumb label** 12 to 14px (the article's own title, y 84), then a hairline #ECECEF at y 110;
  - **title 28 / 500** (y 129);
  - **body 14/20** with 8px between paragraphs, inline blue underlined links, ink about #52566B (est; may be anti-aliased navy);
  - a **"Related topics" line**: 6 inline comma-separated links;
  - a hairline #DFE0E4 (y 451);
  - **"Was this topic helpful?" 16 / 500**, then **two 36px outlined circle buttons** (thumb up, thumb down, blue glyphs) with an 8 gap.
- URL: `?articleId=...`, so Back closes the sheet [r3].
- **Not seen:** a standalone full-page article template, a body max-width on a full page, contact options inside an article, search results.

**Landfall today [live]:** the header Support link goes to `/contact`. There is no help hub, no article template and no article search.

### 6. Photography

[px], from `home-full-1440-expedia-r3.png`, `home-1440-packages-travelstyle.png` [r3], `rental-tiles-1440-expedia-r3.png` and `deals-1440-recent-activity-recommended.png` [r3].

| Place | Size and crop | Subject and treatment |
|---|---|---|
| Home hero (1440 only) | 1440x345 band, the card covers its lower 206 | One wide landscape: low, muted hills under a soft overcast sky. No people, no buildings. Low contrast so a white serif line reads with no visible scrim. **No photo at 390.** |
| Deal and recommended cards | 288x216 (4:3), radius 16 top, 3-photo gallery with arrows | The property itself: lit facades at dusk, lobbies, rooms, a terrace. Occasionally a person (a traveller on a balcony). |
| Rental-type tiles | 5 tiles 228x303 (about 3:4 portrait), 16 gap, radius 16 | Daylight lifestyle: green valleys, a chalet, alpine meadow, a stone villa with children running on the lawn, a white villa under pines. Blue sky, saturated greens, people in 2 of 5. White 16 bold label bottom-left over a short dark gradient. |
| Package cards | 270x152 (16:9) | Resort aerials with turquoise water, pool decks, a sunset terrace. |
| Travel-style cards | 288 wide with a dark 2-word chip top-left | City skylines and beaches; photo height not measured (lazy blank in the full shot). |
| Promo banner, sale cards, value panel, Help Center | no photo | Illustrations only, in the tab-art palette. |

- **Share:** about 26% of the 1440 first screen and about 18 to 20% of the whole 1440 home are photo. Help is about 2%.
- Photos are always contained in cards or tiles on the 1200 grid. They are never full-bleed, except the short hero band.
- Landfall today [live]: about **44% of the home page area is photo** at both 1440 and 390. This comes from a full-viewport (1440x900) slideshow hero under a navy wash, plus a 1440x1283 photo near the bottom. Photos come from 26 different city and property files at 480 to 2400 widths.
- So Landfall already uses more photo than Expedia. The gap Varun sees is likely in the subjects and light rather than the amount. Expedia's photos are daylight, high-key and saturated: blue skies and water, greens, warm interiors, and people mid-activity in lifestyle tiles. Landfall's hero sits under a dark navy overlay. That reading is an inference, not a measurement.

## Signature techniques (rebuildable from scratch)

1. **A quiet header on the content grid.**
   - A 72px white static bar.
   - Logo on the container's left edge, the last item on its right edge (a 1200 container at 1440).
   - Every item 14/500 navy with no box, separated by a fixed 32px gap.
   - The currency is code + 4px grey dot + 20x14 square-cornered flag (61px in all), with no symbol, no country name and no chevron.
   - At 390, collapse to logo plus one account glyph with 24 gutters.
2. **Centred illustrated tabs over one pill bar.**
   - Tabs are columns: 48px art over a 14/500 label, min 96 wide, centred as a group.
   - Selected = action-blue label + 2px action-blue bar the full tab width, sitting on a full-card hairline.
   - Below sits one 64px pill bar with a 1px border and soft shadow.
   - Segments are 48 inner: 24 padding, 24 glyph box, 12 gap, value 16/400, **no label at desktop**. They are divided by 1px rules.
   - Search is an 81x48 pill nested 8px inside the right end.
   - At 390: separate 342x48 outlined boxes with a 12/16 label over value, and a 12 gap.
3. **Colour by job.**
   - White page, one cool grey-blue tint (#EFF3F7 role) for panels and footer, navy for all text.
   - **One mid-saturation blue that carries white text (5:1) for every clickable thing and nothing else**, under 1% of the page.
   - Yellow only on the logo and small tag chips, always with near-black text.
   - Green and red only as small text-sized signals.
4. **Marketing blocks with a strict, repeated anatomy.**
   - Every block is 1200 wide, radius 16, with 48 between blocks.
   - The navy percent-off banner has a small illustration, one serif-sized headline naming the product and the percent, one 16px line and a 2-word pill.
   - Two outlined sale cards each have a 24px yellow tag chip, a title, one line and a 32px outline pill.
   - One tinted panel holds 3 centred columns of illustration, title, 2-line text and a 2-word outline pill.
   - Copy is short throughout (2 to 7 word heads, one-sentence subs, 2-word CTAs). Every saving names what it applies to, and one footnote qualifies it.
5. **Help as hub plus sheet.**
   - The hub: H1, greeting, a 1040x48 search with a 153x48 pill, then a 3x4 grid of 396x64 topic tiles (20px glyph, 20/500 label, chevron, 12 gaps).
   - Articles open in a 480 right sheet without a scrim. The sheet has: a breadcrumb label, a hairline, a 28 title, 14/20 body, an inline related-topics line, and a helpful yes/no as two 36px circles. The article id goes in the URL.
   - A fixed outlined Help pill bottom right is the contact entry.

## Not measured

- **Everything live on Expedia today.** HTTP 429 "Bot or Not?" on the home page and on `/service/`. No computed styles, no new captures, and no US-geo view (the 2026-11-11 session was India, which adds the 50px locale strip).
- **Font sizes marked "est"** come from cap heights in 1x screenshots, not computed CSS. Line heights for header, tab and field rows are unknown.
- **Header hover, focus and current states**, and the currency/region picker itself (never seen in any pass).
- **Exact radius of the help search input and topic tiles** (judged as about 4 and about 12 from 1x pixels). The tile shadow values are unknown.
- **Help Center beyond the logged-out hub and one article sheet:** popular-articles modules (none visible when logged out), standalone article pages, article search results, contact options and the chat flow.
- **Travel-style photo height and the sponsored destination module:** these rows were lazy and blank in the full-page capture. Photo share on the full home is therefore an estimate built from measured boxes (raw pixel count 12%).
- **Motion:** not observable today; [r3] values only.
- **Landfall** was measured on the home page only, with Flights selected. Stays mode, inner pages and hover states on Landfall were not re-measured in this pass.
- All 390 values come from desktop Chromium at 390px, not a touch device.
