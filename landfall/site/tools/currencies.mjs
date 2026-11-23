/* =====================================================================
   Landfall: regenerate the currency picker's data and the rate snapshot
     node tools/currencies.mjs            -> writes lib/data/currencies.ts
                                             and lib/data/fx-fallback.json
     node tools/currencies.mjs --check    -> prints, writes nothing
   Run it by hand from landfall/site when the country list, a currency or
   the snapshot needs refreshing. It is never run by the site itself, and
   it sends nothing about visitors anywhere.

   Where each part comes from:
   - Countries and territories: lib/data/countries.ts (ISO 3166-1 alpha-2
     with their English names from Intl.DisplayNames), the same list the
     passport fields use. A few names take CLDR's short form (Hong Kong).
   - Country to currency: Unicode CLDR 48 supplemental currencyData
     (cldr-core 48.0.0 on unpkg, Unicode License v3): each region's current
     tender currency. Checked against ISO 4217 List One (SIX, the ISO 4217
     maintenance agency): every code must be an active ISO 4217 currency.
   - Names: Intl.NumberFormat('en', currencyDisplay 'name') for the
     singular ("euro") and plural ("euros"); the title is the singular
     with a capital first letter ("Euro").
   - Symbols: Intl.NumberFormat('en'), narrowSymbol when no other listed
     currency shares it, else the symbol form when it is not a bare code
     ("CN¥", "NT$"), else the code ("COP "). The 18 popular currencies keep
     their hand-set symbols in lib/currency.ts and claim theirs first.
   - Rates, for the snapshot only: the European Central Bank's daily
     reference rates for what it publishes, and the CC0 Currency API
     (github.com/fawazahmed0/exchange-api) for the rest.
   - Trust check: Currency API's rate is compared with a second,
     independent source (ExchangeRate-API's open endpoint, read once here
     and never stored or shown). A currency whose two rates differ by more
     than 3%, or that only one source prices, is left out of the list with
     every country that uses it, rather than shown with a doubtful rate.
   ===================================================================== */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const CHECK = process.argv.includes('--check');

const URLS = {
  cldr: 'https://unpkg.com/cldr-core@48.0.0/supplemental/currencyData.json',
  iso: 'https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml',
  ecb: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml',
  capi: 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json',
  capiAlt: 'https://latest.currency-api.pages.dev/v1/currencies/usd.min.json',
  check: 'https://open.er-api.com/v6/latest/USD'
};
const TRUST_PCT = 3;

/* what the 18 popular currencies print (lib/currency.ts POPULAR): nobody else may print these */
const TAKEN = ['$', '€', '£', 'CA$', 'A$', 'NZ$', 'CHF', 'Fr.', '¥', 'S$', 'HK$', '₹', 'AED', 'د.إ', 'R', 'MX$', 'R$', 'SEK', 'NOK', 'DKK', 'kr'];
const POPULAR = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'NZD', 'CHF', 'JPY', 'SGD', 'HKD', 'INR', 'AED', 'ZAR', 'MXN', 'BRL', 'SEK', 'NOK', 'DKK'];
/* CLDR's short English name where it reads better in a list than the long one */
const SHORT = ['HK', 'MO'];

const get = async (url, as = 'json') => {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${url}: http ${res.status}`);
  return as === 'json' ? res.json() : res.text();
};

const countriesTs = readFileSync(`${ROOT}lib/data/countries.ts`, 'utf8');
const COUNTRIES = [...countriesTs.matchAll(/\['([A-Z]{2})', '([^']+)'\]/g)].map((m) => [m[1], m[2]]);

const [cldr, iso, ecbXml, er] = await Promise.all([get(URLS.cldr), get(URLS.iso, 'text'), get(URLS.ecb, 'text'), get(URLS.check)]);
const capi = await get(URLS.capi).catch(() => get(URLS.capiAlt));

/* ISO 4217 List One: the active codes */
const ISO_CODES = new Set([...iso.matchAll(/<Ccy>([A-Z]{3})<\/Ccy>/g)].map((m) => m[1]));
const isoDate = /Pblshd="([\d-]+)"/.exec(iso)?.[1];

/* ECB: units per euro, turned into units per US dollar */
const ecbDate = /time=['"](\d{4}-\d{2}-\d{2})['"]/.exec(ecbXml)?.[1];
const eur = {};
for (const m of ecbXml.matchAll(/currency=['"]([A-Z]{3})['"]\s+rate=['"]([\d.]+)['"]/g)) eur[m[1]] = Number(m[2]);
const r6 = (n) => Number(n.toPrecision(6));
const ecbPerUsd = { EUR: r6(1 / eur.USD) };
for (const [k, v] of Object.entries(eur)) if (k !== 'USD') ecbPerUsd[k] = r6(v / eur.USD);

const capiRate = (code) => { const v = Number(capi.usd?.[code.toLowerCase()]); return Number.isFinite(v) && v > 0 ? v : null; };
const checkRate = (code) => { const v = Number(er.rates?.[code]); return Number.isFinite(v) && v > 0 ? v : null; };

/* country -> current tender currency (CLDR) */
const region = cldr.supplemental.currencyData.region;
const currentOf = (cc) => (region[cc] || [])
  .map((o) => { const [k, v] = Object.entries(o)[0]; return { k, ...v }; })
  .filter((x) => !x._to && x._tender !== 'false')
  .map((x) => x.k)[0] ?? null;

const leftOut = [];
const places = [];
const trust = new Map();
for (const [cc, long] of COUNTRIES) {
  const code = currentOf(cc);
  if (!code) { leftOut.push([cc, long, 'no currency of its own in CLDR']); continue; }
  if (!ISO_CODES.has(code)) { leftOut.push([cc, long, `${code} is not in ISO 4217 List One`]); continue; }
  if (!trust.has(code)) {
    if (code === 'USD' || ecbPerUsd[code]) trust.set(code, null);
    else {
      const a = capiRate(code), b = checkRate(code);
      trust.set(code, !a ? 'no rate from Currency API' : !b ? 'only one source prices it' : Math.abs(a / b - 1) * 100 > TRUST_PCT ? `the two sources differ by ${(Math.abs(a / b - 1) * 100).toFixed(1)}%` : null);
    }
  }
  if (trust.get(code)) { leftOut.push([cc, long, `${code}: ${trust.get(code)}`]); continue; }
  const short = SHORT.includes(cc) ? new Intl.DisplayNames('en', { type: 'region', style: 'short' }).of(cc) : long;
  places.push([cc, short, code]);
}

/* currency names and symbols from Intl (en) */
const codes = [...new Set(places.map((p) => p[2]))].sort();
const nf = (code, display, n = 1234) => new Intl.NumberFormat('en', { style: 'currency', currency: code, currencyDisplay: display, minimumFractionDigits: 0, maximumFractionDigits: 0 }).formatToParts(n);
const partOf = (parts, type) => parts.filter((p) => p.type === type).map((p) => p.value).join('').trim();
const narrow = Object.fromEntries(codes.map((c) => [c, partOf(nf(c, 'narrowSymbol'), 'currency')]));
const shared = (sym, code) => TAKEN.includes(sym) || codes.some((c) => c !== code && narrow[c] === sym);
const rows = codes.map((code) => {
  const one = partOf(nf(code, 'name', 1), 'currency');
  const many = partOf(nf(code, 'name', 2), 'currency');
  const sym = narrow[code];
  const wide = partOf(nf(code, 'symbol'), 'currency');
  /* the prefix is what Intl prints in front of the figures in the chosen form, its no-break space made a plain
     space as lib/currency.ts writes 'CHF '. A sign many devices cannot draw yet (U+20C0 and later) uses the code. */
  const fits = (x) => x !== code && !shared(x, code) && !/[⃀-⃏]/.test(x);
  const form = fits(sym) ? 'narrowSymbol' : fits(wide) ? 'symbol' : 'code';
  const parts = nf(code, form);
  const prefix = parts.slice(0, parts.findIndex((p) => p.type === 'integer')).map((p) => p.value).join('').replace(/ /g, ' ');
  return [code, /[⃀-⃏]/.test(sym) ? code : sym, prefix, one, many];
});

/* the snapshot: ECB for what it publishes, Currency API for the rest of the list */
const listed = new Set(codes);
const snapEcb = Object.fromEntries(Object.entries(ecbPerUsd).filter(([k]) => listed.has(k)).sort());
const snapWide = Object.fromEntries(codes.filter((c) => c !== 'USD' && !snapEcb[c] && capiRate(c)).map((c) => [c, r6(capiRate(c))]));

console.log(`ISO 4217 List One ${isoDate}, ECB ${ecbDate}, Currency API ${capi.date}`);
console.log(`${places.length} countries and territories, ${codes.length} currencies (${Object.keys(snapEcb).length} from the ECB, ${Object.keys(snapWide).length} from Currency API)`);
console.log('Left out:'); for (const l of leftOut) console.log(`  ${l.join(' | ')}`);
console.log('Prefixes:', rows.filter((r) => !POPULAR.includes(r[0])).map((r) => `${r[0]}=${JSON.stringify(r[2])}`).join(' '));
if (CHECK) process.exit(0);

const q = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const today = new Date().toISOString().slice(0, 10);
const ts = `/* =====================================================================
   GENERATED by tools/currencies.mjs on ${today}. Do not edit by hand:
   change the tool or lib/currency.ts (popular currencies, search words,
   pegs) and run it again. Sources are named in the tool's header.
   - ISO 4217 List One published ${isoDate}; CLDR 48 currencyData.
   - Left out (no currency, or no trustworthy rate on ${today}):
${leftOut.map((l) => `     ${l[0]} ${l[1]}: ${l[2]}`).join('\n')}
   ===================================================================== */

/* [ISO 4217 code, narrow symbol (Intl en), printed prefix, singular name, plural name] */
export const CURRENCY_ROWS: readonly (readonly [string, string, string, string, string])[] = [
${rows.map((r) => `  [${r.map(q).join(', ')}]`).join(',\n')}
];

/* [ISO 3166-1 alpha-2, English name, currency code], in lib/data/countries.ts order (A to Z by name) */
export const COUNTRY_ROWS: readonly (readonly [string, string, string])[] = [
${places.map((p) => `  [${p.map(q).join(', ')}]`).join(',\n')}
];
`;
writeFileSync(`${ROOT}lib/data/currencies.ts`, ts);

const snap = {
  note: 'Last-resort display rates in units per US dollar, used by server/fx.ts only when the live sources and the last good rates in memory are all missing. ecb: the European Central Bank reference rates. wide: the CC0 Currency API (github.com/fawazahmed0/exchange-api) for the listed currencies the ECB does not publish. Regenerate with node tools/currencies.mjs.',
  ecb: { date: ecbDate, perUsd: snapEcb },
  wide: { date: capi.date, perUsd: snapWide }
};
writeFileSync(`${ROOT}lib/data/fx-fallback.json`, JSON.stringify(snap, null, 2) + '\n');
console.log('Wrote lib/data/currencies.ts and lib/data/fx-fallback.json');
