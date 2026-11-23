/* =====================================================================
   Landfall: display currencies (design/refine-r4.md, section 6)
   Pure, for client and server. Prices are shown in the visitor's chosen
   currency at the day's rate and marked approximate; checkout always
   charges US dollars. Every amount in the app stays in US cents:
   conversion happens only here, when a number is printed. Nothing that
   charges, books, stores or emails reads this file for amounts (it may
   print US$ through formatUsd).
   - perUsd: units of the currency per 1 US dollar (server/fx.ts).
   - Converted amounts are whole units, never cents (they are approximate),
     with en-US grouping for every currency (the site is English).
   - Round 5 (refine-r5.md 5.5, 8): each currency names its flag file and a
     title; the flag is decorative, the code and name carry the meaning.
   - Standalone figures carry a leading "≈" and a narrow no-break space;
     sentences and accessible names use the word "about" instead.
   - Round 5, item 14 ("all the countries"): the picker lists places, every
     country and territory of ISO 3166-1 whose currency has a trustworthy
     rate, plus the euro area. A place names its currency; picking one sets
     that currency and remembers the place, so the trigger shows its flag.
     The country and currency data is generated (lib/data/currencies.ts, by
     tools/currencies.mjs); this file adds what a person decided: the 18
     popular currencies as round 4 set them, search words, and pegs.
   ===================================================================== */
import { COUNTRY_ROWS, CURRENCY_ROWS } from '@/lib/data/currencies';

/* an ISO 4217 code from the list below; anything else is read as USD (parseCurrency) */
export type CurrencyCode = string;

export type Currency = {
  code: CurrencyCode;
  symbol: string;     /* the local symbol, shown in the picker beside the code */
  prefix: string;     /* what prints in front of amounts ("CA$", "CHF ") */
  region: string;     /* where it is from: "Euro area", "Ireland" for a currency of one country */
  name: string;       /* plural, for notes and toasts: "euros" */
  one: string;        /* singular: "euro" */
  title: string;      /* the singular name capitalised: "Euro", "Pound sterling" */
  flag: string;       /* its home place's flag-icons 7.5.0 file in public/flags/: "eu" draws /flags/eu.svg */
  place: string;      /* its home place's code (the flag shown when no country was picked): "EU", "US" */
  rtl?: boolean;      /* the symbol is Arabic script: wrap it in <bdi lang="ar"> */
};

/* a row of the picker: a country or territory (ISO 3166-1 alpha-2), or the euro area ("EU") */
export type Place = { code: string; name: string; cur: CurrencyCode; flag: string; popular: boolean; note?: string };

/* the 18 currencies of rounds 4 and 5, as they were set by hand: the picker's "Popular" group, by their home place */
type Popular = Omit<Currency, 'flag' | 'rtl'> & { rtl?: boolean };
const POPULAR_CURRENCIES: Popular[] = [
  { code: 'USD', symbol: '$', prefix: '$', region: 'United States', place: 'US', name: 'US dollars', one: 'US dollar', title: 'US dollar' },
  { code: 'EUR', symbol: '€', prefix: '€', region: 'Euro area', place: 'EU', name: 'euros', one: 'euro', title: 'Euro' },
  { code: 'GBP', symbol: '£', prefix: '£', region: 'United Kingdom', place: 'GB', name: 'pounds sterling', one: 'pound sterling', title: 'Pound sterling' },
  { code: 'CAD', symbol: '$', prefix: 'CA$', region: 'Canada', place: 'CA', name: 'Canadian dollars', one: 'Canadian dollar', title: 'Canadian dollar' },
  { code: 'AUD', symbol: '$', prefix: 'A$', region: 'Australia', place: 'AU', name: 'Australian dollars', one: 'Australian dollar', title: 'Australian dollar' },
  { code: 'NZD', symbol: '$', prefix: 'NZ$', region: 'New Zealand', place: 'NZ', name: 'New Zealand dollars', one: 'New Zealand dollar', title: 'New Zealand dollar' },
  { code: 'CHF', symbol: 'Fr.', prefix: 'CHF ', region: 'Switzerland', place: 'CH', name: 'Swiss francs', one: 'Swiss franc', title: 'Swiss franc' },
  { code: 'JPY', symbol: '¥', prefix: '¥', region: 'Japan', place: 'JP', name: 'Japanese yen', one: 'Japanese yen', title: 'Japanese yen' },
  { code: 'SGD', symbol: '$', prefix: 'S$', region: 'Singapore', place: 'SG', name: 'Singapore dollars', one: 'Singapore dollar', title: 'Singapore dollar' },
  { code: 'HKD', symbol: '$', prefix: 'HK$', region: 'Hong Kong', place: 'HK', name: 'Hong Kong dollars', one: 'Hong Kong dollar', title: 'Hong Kong dollar' },
  { code: 'INR', symbol: '₹', prefix: '₹', region: 'India', place: 'IN', name: 'Indian rupees', one: 'Indian rupee', title: 'Indian rupee' },
  { code: 'AED', symbol: 'د.إ', prefix: 'AED ', region: 'United Arab Emirates', place: 'AE', name: 'UAE dirhams', one: 'UAE dirham', title: 'UAE dirham', rtl: true },
  { code: 'ZAR', symbol: 'R', prefix: 'R', region: 'South Africa', place: 'ZA', name: 'South African rand', one: 'South African rand', title: 'South African rand' },
  { code: 'MXN', symbol: '$', prefix: 'MX$', region: 'Mexico', place: 'MX', name: 'Mexican pesos', one: 'Mexican peso', title: 'Mexican peso' },
  { code: 'BRL', symbol: 'R$', prefix: 'R$', region: 'Brazil', place: 'BR', name: 'Brazilian reais', one: 'Brazilian real', title: 'Brazilian real' },
  { code: 'SEK', symbol: 'kr', prefix: 'SEK ', region: 'Sweden', place: 'SE', name: 'Swedish kronor', one: 'Swedish krona', title: 'Swedish krona' },
  { code: 'NOK', symbol: 'kr', prefix: 'NOK ', region: 'Norway', place: 'NO', name: 'Norwegian kroner', one: 'Norwegian krone', title: 'Norwegian krone' },
  { code: 'DKK', symbol: 'kr', prefix: 'DKK ', region: 'Denmark', place: 'DK', name: 'Danish kroner', one: 'Danish krone', title: 'Danish krone' }
];
const POPULAR_BY_CODE = new Map(POPULAR_CURRENCIES.map((c) => [c.code, c]));

/* Official fixed pegs to the US dollar, used by server/fx.ts only where no rate source has the currency:
   AED 3.6725 (Central Bank of the UAE), SAR 3.75 (Saudi Central Bank), QAR 3.64 (Qatar Central Bank),
   BHD 0.376 (Central Bank of Bahrain), OMR 0.3845 (Central Bank of Oman), JOD 0.709 (Central Bank of Jordan),
   BMD, BSD and PAB at par (Bermuda, the Bahamas, Panama), BBD 2 (Barbados), BZD 2 (Belize),
   XCD 2.7 (Eastern Caribbean Central Bank), AWG 1.79 (Aruba), XCG 1.79 (Curaçao and Sint Maarten), DJF 177.721 (Djibouti). */
export const PEGS: Readonly<Record<string, number>> = {
  AED: 3.6725, SAR: 3.75, QAR: 3.64, BHD: 0.376, OMR: 0.3845, JOD: 0.709,
  BMD: 1, BSD: 1, PAB: 1, BBD: 2, BZD: 2, XCD: 2.7, AWG: 1.79, XCG: 1.79, DJF: 177.721
};

/* Every other way people look for a place, for the picker's search (comma separated phrases). Hand written. */
const ALSO: Record<string, string> = {
  US: 'usa, us, america, united states of america', EU: 'europe, eurozone, european union', GB: 'uk, great britain, britain, british, england, scotland, wales, northern ireland',
  AE: 'uae, emirates, dubai, abu dhabi', NL: 'holland, the netherlands', KR: 'korea, republic of korea', CZ: 'czech republic', CI: 'ivory coast', CV: 'cabo verde',
  SZ: 'swaziland', MK: 'macedonia', MM: 'burma', TR: 'turkiye', CD: 'drc, dr congo, congo kinshasa, democratic republic of the congo',
  CG: 'congo brazzaville, republic of the congo', VA: 'holy see, vatican', TL: 'east timor', PS: 'palestine', RU: 'russian federation', LA: 'laos', VN: 'viet nam',
  HK: 'hong kong sar', MO: 'macau', BA: 'bosnia, herzegovina', ST: 'sao tome', KN: 'nevis', VC: 'grenadines', FM: 'micronesia', VI: 'us virgin islands',
  VG: 'bvi', CH: 'swiss', DE: 'deutschland', ES: 'espana', IE: 'eire', IN: 'bharat', JP: 'nippon', NZ: 'aotearoa', SA: 'ksa', ZA: 'rsa', TT: 'trinidad, tobago',
  AG: 'antigua, barbuda', SX: 'st maarten', MF: 'st martin', BL: 'st barts, st barths', PM: 'miquelon', SH: 'ascension, tristan da cunha', WF: 'futuna', BQ: 'bonaire, saba, sint eustatius'
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const ARABIC = /[؀-ۿ]/;

/* the places, A to Z: the euro area, then every listed country and territory */
const COUNTRY_PLACES: Place[] = COUNTRY_ROWS.map(([code, name, cur]) => ({ code, name, cur, flag: code.toLowerCase(), popular: false }));
/* FIX1 (item 14, every country listed): the places lib/data/currencies.ts leaves out because their currency has
   no trustworthy rate today (its header gives each reason). They are listed all the same and show US dollars,
   so the picker names every country; the note says why. */
const NO_RATE: readonly (readonly [string, string, string])[] = [
  ['AQ', 'Antarctica', 'No currency of its own. Prices in US dollars'],
  ['BW', 'Botswana', 'Botswana pula rate unavailable. Prices in US dollars'],
  ['CO', 'Colombia', 'Colombian peso rate unavailable. Prices in US dollars'],
  ['IR', 'Iran', 'Iranian rial rate unavailable. Prices in US dollars'],
  ['KP', 'North Korea', 'North Korean won rate unavailable. Prices in US dollars'],
  ['SD', 'Sudan', 'Sudanese pound rate unavailable. Prices in US dollars'],
  ['SY', 'Syria', 'Syrian pound rate unavailable. Prices in US dollars'],
  ['UG', 'Uganda', 'Ugandan shilling rate unavailable. Prices in US dollars']
];
const NO_RATE_PLACES: Place[] = NO_RATE.filter(([code]) => !COUNTRY_ROWS.some((r) => r[0] === code))
  .map(([code, name, note]) => ({ code, name, cur: 'USD', flag: code.toLowerCase(), popular: false, note }));
const EURO_AREA: Place = { code: 'EU', name: 'Euro area', cur: 'EUR', flag: 'eu', popular: true };
export const PLACES: Place[] = [EURO_AREA, ...COUNTRY_PLACES, ...NO_RATE_PLACES].sort((a, b) => a.name.localeCompare(b.name, 'en'));
const PLACE_BY_CODE = new Map(PLACES.map((p) => [p.code, p]));
for (const c of POPULAR_CURRENCIES) { const p = PLACE_BY_CODE.get(c.place); if (p) p.popular = true; }
export const placeOf = (code: string | null | undefined): Place | null => PLACE_BY_CODE.get((code || '').trim().toUpperCase()) ?? null;

/* the currencies, by code; a currency of several places that is not popular takes the first of them, A to Z, as its home */
const homeOf = (cur: CurrencyCode) => PLACES.find((p) => p.cur === cur && p.code !== 'EU');
export const CURRENCIES: Currency[] = CURRENCY_ROWS.map(([code, symbol, prefix, one, many]) => {
  const pop = POPULAR_BY_CODE.get(code);
  if (pop) return { ...pop, flag: pop.place.toLowerCase() };
  const home = homeOf(code);
  return {
    code, symbol, prefix, one, name: many, title: cap(one), region: home?.name ?? '', place: home?.code ?? 'US', flag: (home?.code ?? 'US').toLowerCase(),
    ...(ARABIC.test(symbol + prefix) ? { rtl: true } : {})
  };
}).sort((a, b) => a.title.localeCompare(b.title, 'en'));
export const CURRENCY_CODES: CurrencyCode[] = CURRENCIES.map((c) => c.code);

const BY_CODE = new Map(CURRENCIES.map((c) => [c.code, c]));
export const USD: Currency = BY_CODE.get('USD')!;

/* the cookies that hold the visitor's pick (written in the browser, read in app/layout.tsx):
   the currency code (unchanged since round 4) and, from round 5, the place it was picked for */
export const CURRENCY_COOKIE = 'currency';
export const PLACE_COOKIE = 'currency_country';
export const CURRENCY_MAX_AGE = 31536000;

/* anything unknown, empty or malformed gives USD */
export function parseCurrency(value: unknown): CurrencyCode {
  const v = typeof value === 'string' ? value.trim().toUpperCase() : '';
  return BY_CODE.has(v) ? v : 'USD';
}
export const currencyOf = (code: CurrencyCode): Currency => BY_CODE.get(code) ?? USD;

/* the place for a currency: the cookie's place when it is listed and uses that currency, else the currency's
   home (a visitor who picked EUR before round 5 sees the euro area flag, CAD the Canadian flag) */
export function parsePlace(value: unknown, code: CurrencyCode): string {
  const p = typeof value === 'string' ? placeOf(value) : null;
  return p && p.cur === code ? p.code : currencyOf(code).place;
}

/* the rates as server/fx.ts hands them over: units per US dollar for every currency that can be shown now,
   the dates of the sources in use (null when unused), and the codes priced from a peg */
export type Rates = { perUsd: Record<string, number>; ecb: string | null; wide: string | null; pegs: string[]; usable: boolean };

/* what a price is printed in: the currency and its rate (1 for USD) */
export type Display = { cur: Currency; perUsd: number };
export const USD_DISPLAY: Display = { cur: USD, perUsd: 1 };

export const rateOf = (code: CurrencyCode, rates: Rates | null): number | null => {
  if (code === 'USD') return 1;
  const r = rates?.usable ? rates.perUsd[code] : undefined;
  return typeof r === 'number' && Number.isFinite(r) && r > 0 ? r : null;
};

export function displayFor(code: CurrencyCode, rates: Rates | null): Display {
  if (code === 'USD') return USD_DISPLAY;
  const r = rateOf(code, rates);
  return r ? { cur: currencyOf(code), perUsd: r } : USD_DISPLAY;
}

/* a currency whose figures run long (US$1,000 prints as more than 10 characters: "₫25,735,233", "L£90,538,104"):
   app/layout.tsx marks the page with data-money="long" so tight price layouts can make room (currency.css) */
export const longMoney = (d: Display): boolean => d.cur.code !== 'USD' && formatPlain(100000, d).length > 10;

/* whole units of the display currency */
export function convert(usdCents: number, perUsd: number): number {
  return Math.round((usdCents / 100) * perUsd);
}

const group = (n: number) => Math.abs(n).toLocaleString('en-US');

/* US dollars, cents kept unless whole: "$1,284.60", or "US$1,284.60" on a screen that also shows another currency */
export function formatUsd(usdCents: number, opts: { showCountry?: boolean; whole?: boolean } = {}): string {
  const neg = usdCents < 0;
  const v = Math.abs(usdCents) / 100;
  const s = opts.whole ? Math.round(v).toLocaleString('en-US') : v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${neg ? '-' : ''}${opts.showCountry ? 'US$' : '$'}${s}`;
}

/* the converted amount with its prefix and no marker: "€1,190", "CHF 1,140" */
export function formatPlain(usdCents: number, d: Display, whole = false): string {
  if (d.cur.code === 'USD') return formatUsd(usdCents, { whole });
  const n = convert(usdCents, d.perUsd);
  return `${n < 0 ? '-' : ''}${d.cur.prefix}${group(n)}`;
}

/* a standalone figure: "≈ €1,190" (USD: "$1,284.60", or "$412" when whole) */
export const APPROX = '≈ ';
export function formatDisplay(usdCents: number, d: Display, whole = false): string {
  return d.cur.code === 'USD' ? formatUsd(usdCents, { whole }) : `${APPROX}${formatPlain(usdCents, d)}`;
}

/* inside a sentence or an accessible name: "about €1,190" (USD: "$1,284.60") */
export function formatLabel(usdCents: number, d: Display, whole = false): string {
  return d.cur.code === 'USD' ? formatUsd(usdCents, { whole }) : `about ${formatPlain(usdCents, d)}`;
}

/* ---------- the picker's search ----------
   Lower case, accents and punctuation dropped, "&" read as "and" and "St." as "saint", so "sao tome",
   "st lucia" and "Saint Lucia" all find "St. Lucia". Best first: an exact name, other name or code; a name
   that starts with the words; a word that starts with them; the currency's name or code; anywhere. */
export const normalise = (s: string) => ` ${s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ')} `
  .replace(/ st (?=[a-z])/g, ' saint ').replace(/\s+/g, ' ').trim();

type Key = { name: string; also: string[]; words: string; cur: string; code: string };
const KEYS = new Map<string, Key>();
function keyOf(p: Place): Key {
  let k = KEYS.get(p.code);
  if (!k) {
    const c = currencyOf(p.cur);
    const also = (ALSO[p.code] || '').split(',').map(normalise).filter(Boolean);
    k = { name: normalise(p.name), also, words: ` ${normalise(p.name)} ${also.join(' ')} `, cur: ` ${normalise(`${c.title} ${c.one} ${c.name}`)} `, code: c.code.toLowerCase() };
    KEYS.set(p.code, k);
  }
  return k;
}

function score(p: Place, s: string, raw: string): number {
  const k = keyOf(p);
  if (k.name === s || k.also.includes(s) || k.code === s) return 0;
  if (k.name.startsWith(s) || k.also.some((a) => a.startsWith(s))) return 1;
  if (k.words.includes(` ${s}`)) return 2;
  if (k.cur.includes(` ${s}`) || k.code.startsWith(s)) return 3;
  const c = currencyOf(p.cur);
  if (raw && (raw === c.symbol || raw === c.prefix.trim())) return 3;
  if (k.words.includes(s) || k.cur.includes(s)) return 4;
  return -1;
}

/* the places that match a query, best first (popular places first among equals, then A to Z) */
export function searchPlaces(q: string): Place[] {
  const s = normalise(q);
  const raw = q.trim();
  if (!s && !raw) return [];
  return PLACES.map((p) => ({ p, n: score(p, s || '\u0000', raw) })).filter((x) => x.n >= 0)
    .sort((a, b) => a.n - b.n || Number(b.p.popular) - Number(a.p.popular) || a.p.name.localeCompare(b.p.name, 'en'))
    .map((x) => x.p);
}

/* the visitor's own place and currency from a two-letter country code (only a suggestion, never a switch) */
export function placeForCountry(country: string | null | undefined): string | null {
  const c = (country || '').toUpperCase();
  return /^[A-Z]{2}$/.test(c) && PLACE_BY_CODE.has(c) ? c : null;
}
export function currencyForCountry(country: string | null | undefined): CurrencyCode | null {
  const p = placeForCountry(country);
  return p ? PLACE_BY_CODE.get(p)!.cur : null;
}
