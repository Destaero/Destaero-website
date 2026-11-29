# Seasonal and event theming on travel booking and e-commerce websites (state as of 26 November 2026)

Source tags used on every finding:
- [P] = I read the primary page itself.
- [O] = my own direct observation of the live site in a browser on 26 Nov 2026 (visitor IP in India, English locale).
- [S] = taken from a search-result snippet or summary only, page not opened. Treat as a lead, not as verified.
- [V] = agency, vendor or law-firm claim or opinion, not independent research.
- [OLD] = source is older than 2024.

Research limits: 40 web searches used. Expedia, easyJet, lastminute.com, Qatar Airways, Air Europa and Skyscanner pages blocked or returned empty content to the fetcher (HTTP 403, 429 or JS-only). web.archive.org could not be fetched at all, so no archive snapshots were read. Browser reading was permitted on Booking.com and Ryanair only; Trip.com, Airbnb, Expedia, Skyscanner and easyJet were not readable.

## 1. What large travel sites actually change for Black Friday and Christmas

### Takeaway
The verified pattern in 2026 is a light layer, not a reskin: one hero panel swapped to a black "Black Friday" promo with an end date, a deal badge on discounted cards, a dedicated landing page, and an app-first or member-first hook. Booking.com keeps its brand blue header and yellow search frame untouched and adds no animation. I found no verified 2026 example of a major travel site using snow, a changed logo or a recoloured interface.

### Cited Findings
Booking.com (most complete evidence)
- [O] Homepage on 26 Nov 2026: the hero block reads "Offer ends in 6 days", headline "Up to 50% off stays this Black Friday", sub-line "Make your dream trip happen for less. Book before December 2, 2026.", button "Discover Black Friday Deals". - [Booking.com](https://www.booking.com/)
- [O] Computed styles on that page: hero text is white on a pure black panel (rgb(0,0,0)); the site header stays brand blue (rgb(0,59,149)); the search box frame stays brand yellow (rgb(255,183,0)). The "Black Friday Deal" badge on property cards is white text on dark grey (rgb(89,89,89)), while the ordinary "Late Escape Deal" badge is white on green (rgb(0,130,52)). The page had zero canvas elements and zero running Web Animations at the time of the check. - [Booking.com](https://www.booking.com/)
- [O] Urgency is expressed as a day-level statement ("Offer ends in 6 days") and a fixed date, not a ticking clock. Deal cards show a struck-through original price and current price, with screen-reader text "Original price ... Current price ...". - [Booking.com](https://www.booking.com/)
- [O] A "Deals for this weekend" carousel mixes badged Black Friday deals, Late Escape deals and unbadged discounted stays, so the badge is applied per property, not site-wide. Currency, destinations and distances were localised to the visitor's country while the Black Friday hero was the global campaign. - [Booking.com](https://www.booking.com/)
- [P] Sale mechanics 2026: early promotions from 11 Nov, main period 19 Nov to 2 Dec 2026; up to 40% off accommodation (stays to 31 Dec 2027), up to 25% off car rental, up to 20% off attractions, 15% off airport transfers; available on website and app; Genius members in Singapore get early access to flight deals. - [Alvinology, 17 Nov 2026](https://alvinology.com/2026/11/17/booking-com-black-friday-sale-returns-with-up-to-40-off-hotels-and-discounts-on-flights-car-rentals-and-more/)
- Conflict to note: press coverage says "up to 40%" while the live homepage hero I saw says "Up to 50% off stays". Likely market or date variation; not resolved. - [Booking.com](https://www.booking.com/); [Frommer's](https://www.frommers.com/tips/money-and-currency/what-are-the-best-black-friday-travel-deals-we-have-an-ever-expanding-list/)

Expedia
- [P] Frommer's (published 11 Nov 2026, updated 24 Nov 2026): Expedia books 17 Nov to 3 Dec with the deepest discounts on 27 Nov, 30 Nov and 1 Dec; hotels up to 50%, rising to 75% as flash sales on Black Friday, Cyber Monday and Travel Tuesday; activities discounts are for One Key members only. - [Frommer's](https://www.frommers.com/tips/money-and-currency/what-are-the-best-black-friday-travel-deals-we-have-an-ever-expanding-list/)
- [S] Expedia runs a standing landing page at /g/rg/black-friday-cyber-monday-global; its newsroom described 2025 as flash deals of 75% off select hotels with a booking window of 20 Nov to 2 Dec 2025. Page itself returned HTTP 429. - [Expedia landing page](https://www.expedia.com/g/rg/black-friday-cyber-monday-global); [Expedia newsroom](https://www.expedia.com/newsroom/black-friday-travel-deals-save-up-to-50-on-expedia-and-hotels-com)

eDreams (the one verified countdown timer)
- [P] The Travel Tuesday page shows a countdown timer in days, hours, minutes and seconds to when deals drop and when they end. The app gets deals one day early (Thu 19 Nov 2026), web follows Fri 20 Nov, all end Tue 1 Dec 2026. Up to 40% off hotels, up to 20% off car rental; Prime members get further reductions. - [eDreams](https://www.edreams.com/our-brand/news/travel-tuesday-flight-hotel-deals/)

Airlines
- [P] Aer Lingus US Black Friday page: headline "Black Friday flight deals have landed!", "Book by Dec 1, 2026", travel 6 Jan to 30 Apr 2027, a "black friday deals" tag with a tailfin icon, hero image alt text "Aer Lingus Black Friday Sale", a note that fares shown were collected in the last 24 hours, exact end time in the terms (11:59 PM PT on 12/1/26), newsletter sign-up block, and no countdown timer in the page content. - [Aer Lingus](https://aerlingus.com/en-us/black-friday)
- [P] Euronews (28 Oct 2026): airlines with 2026 Black Friday landing pages already live a month ahead were easyJet, British Airways, Iberia, SAS, Jet2, Finnair, Air Europa and LOT. Ryanair, Lufthansa, Aer Lingus, Turkish, Norwegian, TAP, Volotea, Aegean and Pegasus ran sales in 2025 but had no page yet. Advice given to shoppers is to join airline mailing lists, which is what the pre-sale pages are for. - [Euronews](https://www.euronews.com/2026/10/28/black-friday-or-travel-tuesday-how-to-secure-the-best-deals-on-hotels-and-flights-in-2026)
- [O] Ryanair UK homepage on 26 Nov 2026 (the day before Black Friday): no text or image alt text mentioning Black Friday, sale, cyber or Christmas was present in the page. Caveat: viewed from a non-UK IP, and text baked into images without alt text would not be detected. - [Ryanair](https://www.ryanair.com/gb/en)
- [S][OLD] Ryanair's earlier pattern was a multi-day "Cyber Week" with a different offer posted daily on site and app (for example up to 25% off 1 million seats, ending midnight on Black Friday). - [Ryanair corporate](https://corporate.ryanair.com/news/ryanairs-black-friday-sale-up-to-25-off-over-1-million-seats/)
- [S] easyJet: Black Friday flight deals launch on 27 Nov 2026 with Travel Tuesday deals following on 1 Dec; it keeps separate permanent URLs for Black Friday and Travel Tuesday deal pages. Pages returned HTTP 403. - [easyJet Black Friday](https://www.easyjet.com/en/cheap-flights/black-friday-flight-deals); [easyJet Travel Tuesday](https://www.easyjet.com/en/cheap-flights/travel-tuesday-flight-deals)
- [P] On 26 Nov 2026 the British Airways Travel Tuesday offer URL returned a holding page: "We are experiencing high demand on ba.com at the moment." It may be a bot-mitigation or queue page; either way it shows sale-week traffic management in front of the offer page. - [British Airways](https://www.britishairways.com/content/offers/travel-tuesday)
- [P] Australia-facing roundup dated 25 Nov 2026: Virgin Australia "Black Friday sale" ends 1 Dec (about one million fares, from $55 one way); Qatar Airways "Black Friday sale" ends 1 Dec; Singapore Airlines sale ends 3 Dec; Flight Centre "Black Friday sale" ends 2 Dec; Trip.com up to 70% off flights and 50% off hotels; Traveloka ends 1 Dec. The piece notes airlines increasingly merge the days into one extended sale. - [Gourmet Traveller](https://www.gourmettraveller.com.au/travel/travel-news/black-friday-flight-sales-21468/)

Metasearch
- [S] Skyscanner's 2026 guide says offers run for at least a week and promotes "Skyscanner Drops", which highlights fares with price reductions of 40% or more, through 1 Dec 2026. The page itself rendered empty to the fetcher. - [Skyscanner](https://www.skyscanner.net/news/lufthansa-black-friday)
- [P] Skyscanner's analysis of lowest average price per seat across the five days from Black Friday to Travel Tuesday 2025 found Cyber Monday the best day to book flights. - [Euronews](https://www.euronews.com/2026/10/28/black-friday-or-travel-tuesday-how-to-secure-the-best-deals-on-hotels-and-flights-in-2026)

Package, cruise and tour sellers (naming and mechanics)
- [P] Brand-owned sale names rather than a visual reskin: Princess Cruises "Blue Friday" (private past-guest sale 13 to 23 Nov, general sale to 7 Dec), Brendan Vacations "Blaaaaack Friday", Uniworld "Journey Together". Mechanics seen: early-access code by email sign-up (Holland America), weekly rotating discounted products (Trafalgar, EF Adventures), date-specific peak days, promo codes valid for fixed days (Devour Tours, 27 to 30 Nov), app-only sale (CLEAR). Several sales were extended past their stated end (TourRadar 11 Nov to 17 Nov; NCL past 11 Nov with no end date). - [Frommer's](https://www.frommers.com/tips/money-and-currency/what-are-the-best-black-friday-travel-deals-we-have-an-ever-expanding-list/)

### Inferences
- The dominant Black Friday visual convention for a large OTA is a neutral black panel with white text inside one module, leaving brand colour, logo, navigation and search untouched. Black is a neutral, so it does not fight the brand palette.
- Deal badges get their own colour during the event (dark grey at Booking.com) so they read as event deals and stay distinct from the everyday deal badge.
- Countdown clocks exist (eDreams) but the largest OTA uses a day count plus a hard date. That choice is also the lower legal risk (see section 3).
- App-first and member-first early access are the common "email and app changes": the sale itself is the app or CRM hook, more than any visual change.
- Sales now run about two weeks (19 Nov to 2 Dec at Booking.com, 17 Nov to 3 Dec at Expedia), so a "Black Friday week" theme should cover roughly the Thursday eight days before Black Friday through the Wednesday after Travel Tuesday.

### Gaps
- No verified 2026 evidence for Kayak, Trip.com, Airbnb, Emirates, Hopper app, or easyJet page design. Kayak's /black-friday URL returned 404. I could not confirm whether Airbnb runs any Black Friday or Christmas treatment.
- No verified evidence of what any travel site changes for Christmas specifically (hero imagery, icons, snow, logo). December pages are not live yet and archive snapshots were unreachable.
- No screenshots were captured (the browser returned image errors), so hero imagery and illustration style are not described.
- Email and push notification creative was not observed.
- Ryanair 2026 sale format unconfirmed.

## 2. Travel sales moments through the year and their dates

### Takeaway
The fixed anchors are the Thanksgiving-derived trio (Black Friday, Cyber Monday, Travel Tuesday), the January peak and school holidays; lunar and religious holidays move every year and must be stored as explicit dates per year, not rules.

### Cited Findings
Black Friday week
- [P] 2026 dates: Black Friday 27 Nov, Cyber Monday 30 Nov, Travel Tuesday 1 Dec. - [eDreams](https://www.edreams.com/our-brand/news/travel-tuesday-flight-hotel-deals/); [Gourmet Traveller](https://www.gourmettraveller.com.au/travel/travel-news/black-friday-flight-sales-21468/)
- [P] Thanksgiving is the fourth Thursday of November; Black Friday follows it. - [Euronews](https://www.euronews.com/2026/10/28/black-friday-or-travel-tuesday-how-to-secure-the-best-deals-on-hotels-and-flights-in-2026)
- [P] Travel Tuesday (Hopper calls it Travel Deal Tuesday) is the Tuesday after Black Friday and Cyber Monday; Hopper created it in 2017; 2025 was 2 Dec. Hopper's own 2024 data: 3.5x more trips planned than the previous Tuesday, nearly 3x Black Friday, 2x Cyber Monday. Self-reported platform data. - [Hopper](https://media.hopper.com/news/travel-deal-tuesday-the-biggest-travel-shopping-day-of-the-post-thanksgiving)
- [S] McKinsey (using Sojern 2023 data): airline bookings up more than 60% and cruise more than 50% on Travel Tuesday versus the two weeks around it; hotels up about 28% but slightly below Cyber Monday; search interest up more than 500% in two years. - [McKinsey](https://www.mckinsey.com/industries/travel/our-insights/travel-tuesday-is-real-and-growing)
- [S] One airline page (Air Europa) listed 2 Dec for Travel Tuesday 2026, against 1 Dec everywhere else. - [Air Europa](https://www.aireuropa.com/pt/en/aea/offers/travel-tuesday.html)

January peak
- [S] UK "Sunshine Saturday" 2026 was Saturday 3 Jan 2026 (first Saturday of January); ABTA runs a marketing push for the peak booking period; Thomas Cook reported a 60% year-on-year booking rise on the day. - [ATOL](https://www.atol.org/news-and-blogs/2026/01/03/sunshine-saturday-set-for-record-bookings-as-thousands-more-plan-to-jet-off-on-holiday/); [Thomas Cook](https://www.thomascook.com/press-enquiries/Sunshine-Saturday-sparks-60--booking-surge-as-Brits-chase-winter-sun)
- [S] Advantage Travel Partnership says the second and third Saturdays of January have consistently been the peak dates, and describes a run of "super Sunshine Saturdays"; one agent says September and October are as good as January. - [TTG](https://www.ttgmedia.com/travel-industry-news/agents-confident-sunshine-saturday-sales-boost-warn-peaks-arent-what-they-used)

School and public holidays (2027)
- [S] Easter 2027: Good Friday 26 Mar, Easter Sunday 28 Mar, Easter Monday 29 Mar. England example (Luton): February half-term 15 to 19 Feb, Easter break 26 Mar to 9 Apr, May half-term 31 May to 4 Jun 2027. Scotland's Easter break is later (about 2 or 5 Apr to 16 or 19 Apr). Dates vary by council and school. - [Luton Council](https://www.luton.gov.uk/schools-education/schools-colleges/school-terms-holidays/spring-2027-school-term-dates); [Group Accommodation](https://www.groupaccommodation.com/blog/news/when-is-easter-2027)
- [S] Japan Golden Week 2027: 29 Apr and 3 to 5 May are the national holidays; the period is treated as 29 Apr to 5 May. - [nippon.com](https://www.nippon.com/en/japan-data/h02794/)
- [S] China National Day Golden Week: expected 1 to 7 Oct 2027; official 2027 schedule not yet published. - [Trip.com guide](https://in.trip.com/guide/events/china-holidays.html)

Lunar and religious dates
- [S] Lunar New Year 2027: Saturday 6 Feb 2027. - [Occidental College calendar](https://www.oxy.edu/sites/default/files/2027_Holidays_Days_of_Conscience.pdf)
- [S] Ramadan 2027: about 7 or 8 Feb to 8 Mar; Eid al-Fitr about 9 Mar 2027; Eid al-Adha about 16 to 17 May 2027. All can shift by a day with moon sighting. - [North Hennepin calendar](https://www.nhcc.edu/calendar/religious-observance-calendar); [Union College calendar](https://www.union.edu/sites/default/files/intercultural-affairs/202607/religiousspiritual-observance-dates-2026-2027.pdf)
- [S] Diwali: 8 Nov 2026; 29 Oct 2027 (28 Oct in some regions). - [Office Holidays](https://www.officeholidays.com/amp/calendars/2027/10/29)

Christmas markets (drive December city-break demand)
- [S] 2026 dates: Vienna Rathausplatz 13 Nov to 23 or 26 Dec (sources differ), Vienna Schoenbrunn from 6 Nov, Nuremberg 27 Nov to 24 Dec, Cologne cathedral market 16 Nov to 23 Dec (provisional), Strasbourg 26 or 27 Nov to 24 Dec (sources differ). - [Travelpirates](https://www.travelpirates.com/captains-log/european-christmas-market-dates-2026); [austria.info](https://www.austria.info/en/highlights/christmas-markets-in-vienna/)

Regional sale names on the same dates
- [P] UAE and wider Middle East: "White Friday" (introduced to the Arab world in 2014), Noon's "Yellow Friday" (20 to 30 Nov in 2025, named after its yellow brand), e&'s "Green Friday" (since 2019). In 2025 Black and White Friday fell on 28 Nov. - [Khaleej Times, 21 Nov 2025](https://www.khaleejtimes.com/uae/black-white-yellow-green-friday-sales-explainer)

### Inferences
- Computed from the fourth-Thursday rule (not sourced): 2027 gives Black Friday 26 Nov, Cyber Monday 29 Nov, Travel Tuesday 30 Nov; 2028 gives 24 Nov, 27 Nov, 28 Nov.
- Computed: the first Saturday of January 2027 is 2 Jan; given Advantage's point, a January theme should run from about 26 Dec to the end of January rather than target one day.
- A workable calendar structure: rule-based entries (Black Friday trio, first Saturdays of January, fixed-date entries such as 26 Dec and 1 Jan) plus a yearly table of explicit dates for Easter, Lunar New Year, Ramadan and Eid, Diwali, Golden Weeks and school holidays.
- Travel selling seasons lead travel seasons: January sells summer, Black Friday sells January to spring trips (Aer Lingus travel window 6 Jan to 30 Apr 2027), so "summer theme" timing for a booking site is about booking intent, not weather on the day.

### Gaps
- US spring break dates, US and EU summer school holiday windows, Singles' Day (11 Nov), Boxing Day sales and shoulder-season definitions were not sourced.
- No 2027 Sunshine Saturday date has been announced in the sources found.
- China's official 2027 holiday schedule is not published yet.
- Lunar and Islamic dates above come from university interfaith calendars via snippets; verify against an authoritative calendar before hard-coding.

## 3. Evidence on effect, and evidence of harm

### Takeaway
There is almost no rigorous public evidence that seasonal decoration itself changes conversion; the few real experiments concern urgency devices and show mixed, context-dependent results. The evidence of harm is much firmer: regulators in the UK, EU and Singapore fined or sanctioned fake timers and false time-limited offers in 2025 to 2026, and speed loss has a measured cost.

### Cited Findings
Real experiments and studies (few, small, some old)
- [P][OLD] NextAfter experiment 2539 (19 to 28 Jun 2015, a fundraising landing page, not e-commerce): countdown clock 27.1% versus 24.1% conversion, 3,352 visitors, 95.5% confidence; the effect appeared mainly in the final week of the campaign and was not significant earlier. - [NextAfter](https://www.nextafter.com/?p=11866)
- [S][V] Justuno cart-abandonment test: the version with a timer converted at 7.14% against 8.8% without, although engagement rose slightly. Vendor case study. - [Justuno](https://www.justuno.com/blog/cart-abandonment-case-study-should-i-use-a-countdown-timer)
- [S] Chatbooks holiday shop screen, tested on a segment before rollout: 12.5% higher purchase rate for one product line, no statistical difference in overall purchase or subscription rate. The headline "22.3% higher" figure compares against the prior season and is not controlled. Designer's own write-up. - [Medium](https://medium.com/@jaqismyname/chatbooks-eeb1554d5808)
- [P][V] Ostrovok (hotel booking site) badge test described by a product lead, Oct 2025: orange "popular choice" badge had no significant effect, red "hurry" badge performed best, green "rare find" in between. No sample, duration or numbers published; article is labelled opinion and AI-assisted. Users said in interviews that they ignore scarcity messages. - [HackerNoon](https://hackernoon.com/the-psychology-of-scarcity-messages-lessons-from-real-world-experiments-in-travel-ux)
- [P][OLD] Academic (Teubner and Graul, 2020, summary record): scarcity cues raise booking intention through urgency ("get-it-before-it's-gone") and perceived value ("must-be-good"); notes potential for misuse. - [VTechWorks summary](https://vtechworks.lib.vt.edu/items/ff36d1cd-aa2a-4ae0-addd-7ba04f9812d5)
- [S][OLD] Online experiment on luxury hotel booking (Banerjee and Pal): limited-time messages produced higher booking intention than limited-quantity messages. - [White Rose eprints](https://eprints.whiterose.ac.uk/182945/1/Luxury_hotel_booking_R1_v2.pdf)
- [S][OLD] Survey of 2,102 British adults: 65% interpreted scarcity and social-proof messages negatively; authors suggest psychological reactance. Attitude survey, not behaviour. - [Rotman Management Magazine](https://www.pressreader.com/canada/rotman-management-magazine/20200501/283338999386507)
- [P][OLD] Speed: Google-commissioned study by 55 and Deloitte, 37 brand sites, over 30 million sessions, late 2019: a 0.1 s mobile speed improvement across the journey was associated with 8.4% more retail conversions and 10.1% more travel conversions (travel: 2.2% more checkout completion, about 10% better booking rate). - [web.dev](https://web.dev/case-studies/milliseconds-make-millions)
- [P][OLD] NN/g (Nielsen, 2002) surveyed 56 sites across seven holidays: sites marked holidays on the homepage about 21% of the time; Christmas on 47% of US and 42% of UK sites. Observational, with claimed benefits (appearing current, "joy of use") that were not measured against conversion. - [NN/g](https://www.nngroup.com/articles/celebrating-holidays-and-special-occasions-on-websites/)
- [P] Consumer trust in the event itself: Which? (25 Nov 2025) tracked 175 products at eight retailers from May 2024 to May 2025; 83% were the same price or cheaper outside the four-week Black Friday period, and none were at their cheapest of the year on Black Friday itself. Which? says retailers are "relying on hype and urgency". - [Which?](https://www.which.co.uk/policy-and-insight/article/dont-believe-the-hype-most-black-friday-deals-the-same-price-or-cheaper-at-other-times-of-the-year-which-finds-a3TbD5x5KADs)

Agency and vendor opinion (not evidence)
- [S][V] Optimizely field note: countdown timers on promotions "up to +10%" conversion lift; Growth Suite claims +32%, no method published. A critical review of seven published countdown-timer tests found none published sample size, duration and significance together. - [Optimizely](https://www.optimizely.com/field-notes/articles/experimentation-use-cases-airlines-checkout-page); [Clean Commit](https://cleancommit.io/blog/do-countdown-timers-work/)
- [S][V] Convert warns that holiday traffic is a different cohort, so December test wins may not generalise. - [Convert](https://www.convert.com/blog/a-b-testing/should-you-test-during-holidays/)

Legal harm: UK
- [P] CMA, 14 Oct 2026, under the Digital Markets, Competition and Consumers Act 2024: Wayfair fined £4.8 million for "Daily Deals", 24-hour "Flash Deals", "Here Today, Gone Tomorrow" messages and countdown timers where many products stayed at the same or a lower price after the deadline. Appliances Direct fined £1.2 million plus about £432,000 redress, partly for pop-up countdown banners offering £10 to £25 off "for a limited time" when the same codes reappeared over many days. All parties got a 40% reduction for settling. The CMA states false time-limited claims are prohibited and unfair in all circumstances; maximum penalty is 10% of global turnover, or £300,000 if higher. Quote: "The time is up for this kind of behaviour." - [GOV.UK](https://www.gov.uk/government/news/cma-fines-firms-6-million-for-misleading-sales-tactics)
- [P][V] These were three of the first eight DMCC cases opened in Nov 2025; four settled earlier in 2026 with fines over £12 million and £2.4 million redress; Viagogo is still open. - [Lewis Silkin, 16 Oct 2026](https://www.lewissilkin.com/insights/2026/10/16/deal-or-no-deal-cma-fines-three-more-companies-using-its-new-consumer-powers-102o5m6)
- [P] Emma Sleep: investigation opened 30 Nov 2022 into countdown clocks and urgency claims; court-confirmed settlement 22 May 2026 in which Emma admitted breaching consumer law through countdown timers, false "high demand" messages and "discount" claims and gave court-enforceable undertakings that claims must be "clear, accurate and do not create a misleading sense of urgency"; High Court judgment 30 Jul 2026. - [GOV.UK case page](https://www.gov.uk/cma-cases/emma-group-consumer-protection-case)
- [P][V] Detail: Emma's timers restarted on refresh or when they ran out; one claim said a product "has been viewed 6,458 times" in 24 hours when seven units sold that day. - [Gowling WLG, 29 May 2026](https://gowlingwlg.com/en/insights-resources/articles/2026/misleading-sales-practices-dont-sleep-on-the-cma)
- [S] Unverified: a search summary said the Emma order bars reusing a timer for a substantially similar promotion within 28 days (21 days for Black Friday sales). The GOV.UK case page does not state this; check the order before relying on it. - [Mondaq](https://webiis10.mondaq.com/uk/dodd-frank-consumer-protection-act/1796032/uk-consumer-law-revolution-emma-sleep-case-is-partly-settled-but-the-other-part-is-keeping-us-awake-at-night)
- [P][OLD] CMA open letter (29 Mar 2023) defines urgency claims as "any countdown timers, scarcity or 'act fast' messages". [S] Its examples of non-compliance include timers that restart when time runs down or the page is refreshed, and "10 people are looking" claims when stock is high. - [GOV.UK](https://www.gov.uk/government/publications/using-urgency-and-price-reduction-claims-online); [CMA open letter PDF](https://assets.publishing.service.gov.uk/media/64232b153d885d000cdadd30/OCA_business_open_letter_FINAL.pdf)
- [S][OLD] Travel-specific precedent: in 2019 the CMA required six hotel booking sites including Booking.com to stop pressure selling; Which? later found 5 of 10 "only X rooms left on our site" claims on Booking.com did not give an accurate picture. Agoda changed wording to "We only have 1 left at this price". - [Which?](https://www.which.co.uk/news/article/booking-com-still-misleading-holidaymakers-with-1-room-left-claims-aSNln2j8gkGl)

Legal harm: EU, US, Singapore
- [P] Unfair Commercial Practices Directive, Annex I point 7 (banned in all circumstances): "Falsely stating that a product will only be available for a very limited time". - [EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02005L0029-20220528)
- [S][OLD] European Commission sweep (Jan 2023): 399 online shops screened, 148 had at least one of three dark patterns, 42 used fake countdown timers. A timer is fake if it resets with the same offer, or the offer survives the expiry. - [European Commission](https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_23_418/IP_23_418_EN.pdf)
- [P][V] Digital Fairness Act: the Commission presented its draft on 11 Nov 2026. It would convert the UCPD into a directly applicable regulation, bar interfaces "likely to deceive or manipulate consumers" (Art. 10(1)), blacklist false scarcity and popularity claims and pre-ticked add-ons, allow fines up to 6% of worldwide turnover for widespread infringements, and apply 12 months after entry into force; the authors think it is unlikely to apply before 2028. - [CMS](https://cms.law/en/deu/legal-updates/the-digital-fairness-act-how-brussels-plans-to-reshape-eu-digital-consumer-law)
- [S][OLD] US: the FTC's 2022 staff report "Bringing Dark Patterns to Light" lists the "baseless countdown timer" and "false low stock message". I found no standalone FTC order on timers. The New York Attorney General settled with flight seller Fareportal for about $2.6 million over urgency tactics including an arbitrary timer unrelated to ticket availability. - [Hunton](https://www.hunton.com/privacy-and-cybersecurity-law-blog/ftc-releases-report-on-dark-patterns); [CLL](https://cll.com/newsroom-news-173151)
- [S] Singapore's competition and consumer commission reported in May 2026 that three online retailers used false urgency, including "Hurry! Your order is reserved for xx:xx minutes" timers. - [CCS](https://ccs.gov.sg/media-and-events/newsroom/announcements-and-media-releases/three-online-retailers-caught-using-false-urgency-tactics-and-misleading-claims-to-pressure-shoppers/)

Animated effects
- [S][V] A tutorial reports pure CSS snow only scales to about 5 to 10 flakes, canvas is better beyond that, and animation should pause when the tab is hidden; an npm snowfall plugin recommends at most 100 particles, warns of problems on long pages and disables itself by default under reduced motion. - [OpenReplay](https://blog.openreplay.com/add-snowfall-effect-website/); [snowfall-js-plugin](https://www.npmjs.com/package/snowfall-js-plugin)
- [P] web.dev: some users "outright experience motion sickness" from parallax and zooming; vestibular reactions "include dizziness, nausea, and migraine headaches". - [web.dev](https://web.dev/articles/prefers-reduced-motion)

### Inferences
- A truthful date ("Sale ends 2 December") carries the urgency benefit with none of the legal exposure; the only countdown experiment with numbers found that the effect was concentrated near the real deadline, which also argues for a real deadline shown late rather than a permanent clock.
- Every sanctioned practice shares one fault: the deadline was not real (reset, repeated, or price unchanged after). A date-driven theme engine therefore must be tied to the actual offer end, and a theme must never auto-extend or recur with the same "ends soon" copy.
- For a small site with a Black Friday look but no genuine Black Friday prices, labels such as "Black Friday Deal" on unchanged fares would be the risk, not the black banner.
- Any animation that costs load time has a measurable downside (0.1 s mattered in the Deloitte study), while its upside is unmeasured.

### Gaps
- No controlled experiment was found that isolates seasonal visuals (colours, illustrations, snow) from the offer on a travel site. Baymard's public sales-UX article says nothing on theming; any Baymard holiday research would be behind its paywall.
- No bounce-rate or trust measurement for holiday visuals was found.
- No published measurement of Core Web Vitals impact from a seasonal effect on a named site.
- No FTC enforcement order specific to countdown timers was found.
- The full CMA decisions for the Oct 2026 cases were not read, only the press release.

## 4. Good practice for light-touch theming

### Takeaway
The best-supported rule is old but consistent with what Booking.com does today: keep decoration low-key, confined to non-critical surfaces, timed to the event and removed promptly, and never let it interfere with the main task. Formal guidance on how far an accent may drift from a brand palette does not exist in the sources found.

### Cited Findings
- [P][OLD] NN/g: keep decorations low-key (a snowflake over a headline, a small ornament on the logo); make sure they "never interfere with users' main goals"; "Splash pages are almost always bad and should be avoided for holiday celebrations"; "Once a holiday is over, the ornaments need to come down"; "It's just as bad to be early"; for e-commerce, a holiday substore gathering relevant products beats decoration; minimal decoration suits sites selling serious products; the worst problems were misleading or outdated holiday content, such as a holiday promo linking to generic pages. - [NN/g](https://www.nngroup.com/articles/celebrating-holidays-and-special-occasions-on-websites/)
- [P] Baymard's sales-period advice is about function, not decoration: 83% of sites do not apply discounts and promo codes automatically; banner-only messaging is often missed, so key offers should also sit in the buy section; guest checkout should be most prominent; about 10% of users leave checkout if their payment method is missing. (Published Nov 2024, updated Sep 2025.) - [Baymard](https://baymard.com/blog/10-sales-ux-best-practices)
- [O] Booking.com's 2026 execution leaves brand header colour, logo area, search form and navigation unchanged and confines the theme to one hero panel and per-item badges; the event panel uses neutral black, not a new hue. - [Booking.com](https://www.booking.com/)
- [P] Google Doodles as a model of a seasonal layer on a fixed identity: a committee selects topics each August to late October from about 7,000 submissions a year; "Not all Doodles display everywhere; some are specific to their regions"; regions opt in to display; Doodles "never promote brands". 5,000th Doodle in 2020. (Article dated 20 Sep 2022, so [OLD].) - [Google blog](https://blog.google/inside-google/doodles/12-fun-facts-google-doodles/)
- [S] Starbucks 2026 holiday cups: four hot-cup designs and a cold cup in red, green and white with ribbon, bow and tree motifs; launched 5 Nov. In 2025 its creative director said brand green is "so iconic" that it was brought back into the holiday cups. The seasonal layer lives on packaging while the logo is unchanged. - [Starbucks](https://about.starbucks.com/stories/2026/starbucks-holiday-2026/); [NBC Chicago](https://www.nbcchicago.com/entertainment/holidays/starbucks-holiday-cups-2025-designs/3847895/)
- [P] Brand-owned event naming keeps identity in a sale: Princess "Blue Friday", Noon "Yellow Friday" after its brand colour. - [Frommer's](https://www.frommers.com/tips/money-and-currency/what-are-the-best-black-friday-travel-deals-we-have-an-ever-expanding-list/); [Khaleej Times](https://www.khaleejtimes.com/uae/black-white-yellow-green-friday-sales-explainer)
- [S][V] Agency advice on logos: shift a single accent colour, keep changes additive and temporary, use other assets (packaging) rather than the logo, limit how many variants run per year; one source calls the logo the brand's "most sacred asset" and warns that reactive seasonal changes look cheap. The example logos in these posts are concept mock-ups, not real campaigns. - [Tailor Brands](https://www.tailorbrands.com/blog/holiday-logos); [Inkbot Design](https://inkbotdesign.com/seasonal-branding)
- [P] WCAG limits on brand flexibility: logo text has no contrast requirement, but other text with low contrast due to brand guidelines "is not exempted". - [W3C Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [P] Mistakes visible in 2026 sale coverage: sales silently extended past their stated end date, staggered windows a reviewer called confusing, "up to" claims with undisclosed triggers. - [Frommer's](https://www.frommers.com/tips/money-and-currency/what-are-the-best-black-friday-travel-deals-we-have-an-ever-expanding-list/)

### Inferences
- Change list supported by the evidence: one hero or promo strip, an event badge on genuinely discounted items, an accent token used for that strip and badge, optional small static illustration, a landing page that actually collects the relevant offers. Leave alone: logo, primary brand colour, navigation, search form, results layout, checkout and payment screens, error and price colours.
- A seasonal accent is safest as an addition (a second accent used on a few surfaces) rather than a replacement of the primary brand colour; Booking.com adding black while keeping blue and yellow is the model.
- Theme end dates matter as much as start dates: NN/g's "ornaments need to come down" and the CMA cases both punish stale event content.
- Common mistakes to avoid: decorating before the offer exists, a theme promo that links to a generic page, event copy that outlives the event, urgency devices with no real deadline, effects that slow the search form.

### Gaps
- No source quantifies an acceptable hue or lightness distance between a seasonal accent and a core palette. No published brand guideline on seasonal accents was found.
- NN/g's guidance is from 2002; I found no newer NN/g or Baymard study on holiday decoration.
- The Starbucks 2025 creative director quote was seen in a search summary only (the Starbucks page returned HTTP 403).

## 5. Global audiences: reversed seasons and different holidays

### Takeaway
Large sites separate sale events (run globally, renamed where the name does not travel) from seasons and cultural holidays (shown by market, or not at all). Verified practice supports region opt-in per theme and market-specific naming; I found no documented case of a site switching visuals by hemisphere.

### Cited Findings
- [O] Booking.com showed the same Black Friday hero to a visitor in India as it advertises elsewhere, with currency, destinations and deal inventory localised. The event is global; the content inside it is local. - [Booking.com](https://www.booking.com/)
- [P] Black Friday travel sales run in Australia in late spring: Virgin Australia, Flight Centre, Qatar and Singapore Airlines sales listed on 25 Nov 2026, with no seasonal imagery implied by the name. - [Gourmet Traveller](https://www.gourmettraveller.com.au/travel/travel-news/black-friday-flight-sales-21468/)
- [P] Renaming by region: Middle Eastern airlines generally do not run "Black Friday" deals because Friday is important in Islam; they may run "White Friday" deals or sales tied to Ramadan or Eid. - [Euronews](https://www.euronews.com/2026/10/28/black-friday-or-travel-tuesday-how-to-secure-the-best-deals-on-hotels-and-flights-in-2026)
- [P] White, Yellow and Green Friday in the UAE as local variants on the same dates. - [Khaleej Times](https://www.khaleejtimes.com/uae/black-white-yellow-green-friday-sales-explainer)
- [S] Etihad ran a "White Friday" sale with up to 35% off, while its Australian site uses a "black-friday-deals" URL: the same airline names the sale differently by market. Year of the Gulf News item unclear. - [Gulf News](https://gulfnews.com/business/aviation/etihad-airways-launches-white-friday-sale-with-up-to-35-off-global-flights-1.500358304); [Etihad Australia](https://www.etihad.com/en-au/offers/black-friday-deals)
- [P] Google Doodles: regions opt in to each Doodle and Local Doodle Managers handle country requests. [S][OLD] Google said in 2018 that under its guidelines it does not do Doodles for religious holidays, though it may mark non-religious celebrations that grew out of them. - [Google blog](https://blog.google/inside-google/doodles/12-fun-facts-google-doodles/); [Wikipedia](https://en.wikipedia.org/wiki/Google_Doodle)
- [P][OLD] Holiday marking tracks local culture: Purim appeared on 83% of Israeli sites surveyed; a child user judged a site outdated for not showing Hanukkah. - [NN/g](https://www.nngroup.com/articles/celebrating-holidays-and-special-occasions-on-websites/)
- [S][V] Agency advice for the southern hemisphere: northern winter imagery underperforms in Australia where Christmas is a summer event, so use beach and outdoor scenes; stagger seasonal content rollouts for northern and southern summers; plan months ahead. No independent data offered. - [Excelohunt](https://excelohunt-site.pages.dev/blog/summer-christmas-email-strategy-australia); [Oban International](https://obaninternational.com/?p=15483)
- [S] IKEA Australia and New Zealand: "core brand assets remain consistent globally" while activation differs by market. - [B&T](https://www.bandt.com.au/ikea-ditches-be-everywhere-strategy-for-hyper-local-experiences-in-australia-and-nz/)

### Inferences
- A theme schedule needs a region dimension: each theme entry should carry a list of markets where it applies (or does not), with a neutral default for everyone else. This mirrors the Doodle opt-in model.
- Three classes of theme behave differently. Sale events (Black Friday, Travel Tuesday, January sale) can be global with neutral visuals. Weather seasons should either key off the visitor's hemisphere or be avoided in favour of destination-led imagery ("winter sun", "ski") that is true wherever the visitor is. Religious and cultural holidays should be market opt-in, and a sale event's name may need a market alias.
- For Christmas specifically, lights, stars and warm colour read as festive in both hemispheres; snow does not. A snow-free Christmas layer avoids the hemisphere problem and the animation cost together.
- A small site without reliable geolocation can stay safe by theming only sale events and neutral "end of year" visuals, and leaving religious holidays to destination content (for example Christmas market city breaks) rather than site chrome.

### Gaps
- No documented example of a named international site switching seasonal visuals by visitor hemisphere, by destination, or offering a user opt-out of seasonal themes.
- The Google religious-holiday policy is a 2018 statement relayed by Wikipedia; current Doodle guidelines were not found.
- No data on user complaints or backlash about culturally mismatched seasonal themes on travel sites.

## 6. Technical patterns for Next.js and React

### Takeaway
Current Next.js (16.x) gives the pieces needed: CSS variable tokens switched by an attribute on the html element, a server-resolved theme so the first byte is correct, time-based cache lifetimes for the page shell, a proxy or flags layer for per-request variants, and Draft Mode or flag override cookies for preview. The main trap is caching: time-based revalidation is stale-while-revalidate, so a theme does not flip exactly at midnight unless the schedule is built for that.

### Cited Findings
Tokens and switching
- [P] next-themes: sets a `data-theme` attribute by default (also accepts `class`), supports an arbitrary `themes` list beyond light and dark (passing `themes` overrides the default light and dark set), `forcedTheme` forces a theme for a page, and it injects a script to set the html attribute early to avoid flashing. It stores the choice in localStorage, requires `suppressHydrationWarning` on the html element, and advises rendering theme-dependent UI only after mount. - [next-themes README](https://github.com/pacocoursey/next-themes)
- [S] Blog guidance: localStorage is invisible to the server, so server-correct first paint needs a cookie or a server decision that writes the attribute on the html element before the HTML is sent; define defaults on `:root` and override under `[data-theme="..."]`; once a data attribute drives the theme, `prefers-color-scheme` media queries alone can no longer be relied on. - [Next.js discussion 53063](https://github.com/vercel/next.js/discussions/53063); [dev.to](https://dev.to/137foundry/how-to-prevent-the-flash-of-wrong-theme-when-implementing-dark-mode-2pg1)
- [P] CSS `light-dark()` returns one of two colours by active colour scheme, needs `color-scheme: light dark` on the element (usually `:root`), and has been available across browsers since May 2024. Example form: `color: light-dark(var(--light-color), var(--dark-color))`. - [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark)
- [S] Webflow's engineering blog describes over one hundred design tokens in Figma that become CSS variables for theming; a CSS-Tricks piece shows a daily-updating stylesheet of custom properties for seasonal colours. - [Webflow](https://webflow.com/blog/theming-design-tokens); [CSS-Tricks](https://css-tricks.com/?p=330632)

Server-side selection and caching (Next.js 16 docs)
- [P] `cookies()` is async and a request-time API. With Cache Components, calling it inside a Suspense boundary streams only that subtree and the rest is prerendered; calling it outside a boundary prevents prerendering. Without Cache Components, using it in a layout or page opts the route into dynamic rendering. (Doc updated 6 Nov 2026.) - [Next.js cookies](https://nextjs.org/docs/app/api-reference/functions/cookies)
- [P] `cacheLife` (stable since v16.0.0, needs `cacheComponents: true`): `stale` is the client router cache time (minimum 30 seconds enforced, sent in the `x-nextjs-stale-time` header, and it is not the Cache-Control header); `revalidate` means that after the period the next request is served the cached version while content regenerates in the background; `expire` forces a synchronous regeneration after that time with no traffic. Presets: default 5 min, 15 min, never; hours 5 min, 1 hour, 1 day; days 5 min, 1 day, 1 week. Custom profiles can be defined in next.config. Caches with `revalidate` 0 or `expire` under 5 minutes become dynamic holes excluded from prerenders. (Doc updated 18 Nov 2026.) - [Next.js cacheLife](https://nextjs.org/docs/app/api-reference/functions/cacheLife)
- [P] `proxy.ts` replaces `middleware.ts` from v16.0.0 (middleware is deprecated; a codemod exists). It runs before routes render and can rewrite, redirect, set request or response headers and set cookies; it defaults to the Node.js runtime; without a matcher it runs on every request including static assets. The docs recommend it "as a last resort". - [Next.js proxy](https://nextjs.org/docs/app/api-reference/file-conventions/proxy)

Flags and preview
- [P] Flags SDK (`flags/next`, free and open source, works with any provider or none): a flag is declared with a `key` and a `decide` function that can read request context and can have multiple `options`; the precompute pattern generates static page variants per flag combination. Overrides set in the Flags Explorer are stored in a `vercel-flag-overrides` cookie and applied automatically, bypassing `decide`. (Doc updated 15 Jul 2026.) - [Vercel Flags SDK reference](https://vercel.com/docs/flags/flags-sdk-reference)
- [P] Precompute: routing middleware evaluates flags and encodes the values in an internal URL segment, rewriting to a static variant so "the visitor will never see the URL containing the flags"; variants can be built at build time or on first access with ISR. - [flags-sdk.dev](https://flags-sdk.dev/docs/core-concepts/precompute)
- [S] Vercel's changelog claims precompute keeps marketing pages static with no layout shift and no flash of the wrong variant. Vendor claim. - [Vercel changelog](https://vercel.com/changelog/flags-sdk-3-2)
- [P] Draft Mode: enabling it sets a `__prerender_bypass` cookie; requests carrying it skip the fetch cache, re-execute `'use cache'` scopes without saving, and are served with `Cache-Control: private, no-cache, no-store`; other visitors keep seeing the cached page. It must be toggled from a Route Handler or Server Action, and the entry handler should be protected with a secret. - [Next.js Draft Mode](https://nextjs.org/docs/app/guides/draft-mode)

Motion, weight
- [P] Reduced motion patterns: wrap animation CSS in `@media (prefers-reduced-motion: no-preference)`; load a separate animation stylesheet with `media="(prefers-reduced-motion: no-preference)"` so opted-out users do not download it; in JavaScript use `window.matchMedia('(prefers-reduced-motion: reduce)')` and listen for changes; use `<picture>` with a media-qualified animated source and a static fallback. Supported since Chrome 74, Firefox 63, Safari 10.1. - [web.dev](https://web.dev/articles/prefers-reduced-motion)

### Inferences
- Cheapest robust design for a date-only theme (same for all visitors): keep a typed schedule in code or CMS (`{id, start, end, regions, tokens, copy}` with ISO instants), resolve the active theme on the server inside a cached function, and render `data-season="..."` on the html element in the root layout. No cookie, no client script, so no flash and the page stays prerenderable.
- Midnight switching: because `revalidate` serves the stale entry first, a page cached at 23:50 can show the old theme to the first visitors after midnight, and the client router can hold a page for its `stale` time (default 5 minutes). Options, in order of simplicity: accept a lag of the revalidate interval by giving the theme resolver a short profile (for example hourly) and starting themes a few hours before they matter; or trigger `revalidateTag` from a scheduled job at each boundary; or compute the cache lifetime as seconds until the next boundary (the docs show lifetimes passed as an inline object computed at runtime). The second and third are my inferences from the documented behaviour, not documented recipes.
- Offer-critical text (an end date, a countdown) must not rely on a stale cached shell. Render the end date as a fixed absolute date from the schedule, and if a live clock is ever shown, compute it on the client from the true end instant so cache age cannot show a wrong time.
- Time zones: pick one canonical zone for boundaries (UTC or the business's home zone) and store instants, since a "by date" switch otherwise differs for visitors across zones. For sale deadlines, state the zone in the terms, as Aer Lingus does ("11:59 PM PT on 12/1/26").
- Region-specific themes (section 5) do need per-request input. Reading a geo header in `proxy.ts` and rewriting to a small number of prerendered variants (the precompute pattern) keeps pages static; reading it in the layout would make routes dynamic.
- Preview of a future theme: either a flag override cookie (Flags SDK) or Draft Mode plus a `?theme=` or `?at=<date>` override honoured only when Draft Mode is on, so the public cache is never polluted.
- Dark mode: each seasonal theme should override the same semantic tokens in both schemes (for example `--accent: light-dark(a, b)`), otherwise a seasonal accent tuned for light backgrounds will fail contrast in dark mode.
- Weight: prefer CSS-only changes (tokens, a static SVG) so a theme adds almost no bytes; lazy-load any effect behind `prefers-reduced-motion: no-preference` and never in the search or checkout path.
- Testing: unit-test the schedule resolver with fixed clocks at each boundary, overlap and gap; run automated contrast checks per theme and scheme; snapshot each theme through the preview override.

### Gaps
- No engineering blog post from a named company describing a production date-driven seasonal theme system was found; the W3C CSS list has only discussion threads on the idea.
- Next.js docs do not document a wall-clock ("expire at midnight") cache primitive; the approaches above are derived, and exact CDN behaviour depends on the host.
- Hosting-specific geolocation headers and CDN purge behaviour were not researched.
- Flags SDK precompute status (experimental or stable) on the current version was not confirmed; older docs called the pattern experimental.

## 7. Accessibility rules that apply

### Takeaway
Seasonal accents and effects are bound by the same WCAG AA rules as the rest of the site: 4.5:1 text contrast, 3:1 for UI components, and a pause or stop control for any auto-starting motion longer than five seconds. The European Accessibility Act has applied to e-commerce and passenger transport services sold to EU consumers since 28 June 2025.

### Cited Findings
- [P] SC 1.4.3 Contrast (Minimum), Level AA: text and images of text need at least 4.5:1; large text (18 pt, or 14 pt bold) needs 3:1. Pure decoration and logotypes are exempt, but text that is low contrast because of brand guidelines is not exempt. Failure F83: background images that do not give sufficient contrast with foreground text. - [W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [P] SC 1.4.11 Non-text Contrast, Level AA: visual information needed to identify UI components and states, and parts of graphics needed to understand content, need at least 3:1 against adjacent colours (2.999:1 fails). Decorative graphics and inactive controls are exempt. - [W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [P] SC 2.2.2 Pause, Stop, Hide, Level A: for any moving, blinking or scrolling information that starts automatically, lasts more than five seconds and is presented in parallel with other content, there must be a mechanism to pause, stop or hide it unless essential. Applies to all content on the page. Intent: avoid distracting users, especially people with attention deficit disorders. - [W3C](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- [P] SC 2.3.1 Three Flashes or Below Threshold, Level A: nothing flashes more than three times in any one second unless below the general and red flash thresholds; the reference area is about 341 x 256 CSS pixels. - [W3C](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)
- [P] SC 2.3.3 Animation from Interactions, Level AAA: motion animation triggered by interaction can be disabled unless essential; the understanding document cites vestibular disorders, calls parallax "often non-essential" and uses `prefers-reduced-motion` in its examples and techniques. - [W3C](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- [O] Booking.com's deal cards expose "Original price ... Current price ..." as text for struck-through prices, so the discount is not conveyed by styling alone. - [Booking.com](https://www.booking.com/)
- [S] European Accessibility Act: applies since 28 June 2025; the presumed-conformity route is EN 301 549, whose cited version incorporates WCAG 2.1 Level AA; the Act does not name WCAG directly. Microenterprises providing services (fewer than 10 staff and turnover or balance sheet not above 2 million euros) are exempt from the service requirements. Sweden began market surveillance in Oct 2025 and the first lawsuits in France were filed in Nov 2025. - [Level Access](https://www.levelaccess.com/blog/eu-accessibility-requirements-and-eaa-compliance/); [Taylor Wessing](https://www.taylorwessing.com/en/interface/2025/accessibility/key-eu-accessibility-act-exemptions-and-the-challenges-they-pose)
- [P][V] CMS (updated 14 Sep 2026): e-commerce services and passenger transport services (air, rail, bus, boat) are in scope; companies outside the EU "may also fall under the EAA if they offer products or services to EU consumers"; a disproportionate-burden exemption must be documented and is valid five years or until the service changes; EN 301 549 is the relevant harmonised standard and is under review. - [CMS](https://cms.law/en/int/legal-updates/european-accessibility-act-what-does-this-mean-for-your-organisation)
- Conflict: CMS states "Micro-enterprises are exempt from the EAA until 28 June 2030", while other sources describe the microenterprise service exemption without that time limit and treat 28 June 2030 as the end of a separate transition for services using products already in use. Not resolved here. - [CMS](https://cms.law/en/int/legal-updates/european-accessibility-act-what-does-this-mean-for-your-organisation); [Level Access](https://www.levelaccess.com/blog/eu-accessibility-requirements-and-eaa-compliance/)
- [S] Unverified: one source reports a newer EN 301 549 version based on WCAG 2.2 was published in Sep 2026 but is not yet cited in the Official Journal. - [Level Access](https://www.levelaccess.com/blog/eu-accessibility-requirements-and-eaa-compliance/)

### Inferences
- Falling snow, twinkling lights or a looping animated banner that runs longer than five seconds beside the search form needs a visible pause or hide control to meet Level A, regardless of reduced-motion support. A static or sub-five-second decorative touch avoids the requirement entirely.
- Each seasonal theme must be contrast-checked as its own palette in both light and dark schemes: accent-coloured text and buttons (4.5:1 and 3:1), badges, focus rings, and any text placed over a seasonal hero image (F83). A classic festive red on a dark background, or gold on white, are typical fails; the Booking.com choices (white on black, white on dark grey) are high-contrast pairs.
- An event badge should carry text ("Black Friday Deal"), not colour alone, and a seasonal illustration that is purely decorative should be hidden from assistive technology.
- Even if a small booking site qualifies as a microenterprise, WCAG 2.1 AA remains the practical target because the exemption can end with growth and the same rules apply through UK and US accessibility law routes not researched here.

### Gaps
- EAA facts rest mainly on law-firm and vendor summaries; the Directive text and national transposition rules were not read. The microenterprise conflict above needs a primary-source check.
- Whether a flight and hotel booking intermediary counts as an "e-commerce service", a "passenger transport service" element, or both under the EAA was not confirmed from a primary source.
- UK accessibility obligations (Equality Act) and US ADA case law for seasonal effects were not researched.
- No accessibility complaint or enforcement case specifically about seasonal animation was found.
