/* =====================================================================
   Landfall server: display exchange rates (design/refine-r4.md 6.8)
   getRates() -> { perUsd, ecb, wide, pegs, usable }: units of each listed
   currency per 1 US dollar, for printing prices only. Nothing that
   prices, charges, books or emails reads these rates.
   - ECB part: the European Central Bank's daily euro reference rates
     (published around 16:00 CET on working days), turned into rates per
     US dollar: perUsd[X] = eur[X] / eur.USD, perUsd.EUR = 1 / eur.USD.
     A keyless mirror of the same ECB figures (Frankfurter) is tried when
     the ECB file can't be read.
   - Wide part (round 5, item 14): every listed currency the ECB does not
     publish comes from Currency API (github.com/fawazahmed0/exchange-api,
     CC0, no key, no sign-up, no rate limit), from jsDelivr and then from
     its documented fallback host on Cloudflare Pages. The ECB's figure
     wins for every currency it publishes.
   - Official pegs (lib/currency.ts PEGS) fill a currency only when no
     part has a rate for it. A currency with no rate at all is not shown:
     its picker row is unavailable and its prices print in US dollars.
   - Only this server calls the sources, with plain GET requests that
     carry nothing about visitors.
   - Each part: fetch cached by Next for 6 hours and given 4 seconds. On
     failure: the part's last good rates in memory, then its half of
     lib/data/fx-fallback.json (a committed snapshot with its date). A
     failure is not retried for 10 minutes, so an outage never slows
     every page.
   - A part older than 7 days is not used for display; when both are,
     the site shows US dollars and the picker offers only US dollars.
     Logged.
   Server fetches are outside the browser CSP, so next.config.ts is unchanged.
   ===================================================================== */
import 'server-only';
import { CURRENCY_CODES, PEGS, type Rates } from '@/lib/currency';
import { log } from '@/server/log';
import SNAPSHOT from '@/lib/data/fx-fallback.json';

const ECB_URL = 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml';
const MIRROR_URL = 'https://api.frankfurter.dev/v1/latest?from=USD';
const WIDE_URL = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json';
const WIDE_ALT_URL = 'https://latest.currency-api.pages.dev/v1/currencies/usd.min.json';
const REVALIDATE_S = 21600;
const TIMEOUT_MS = 4000;
const FRESH_MS = 6 * 3600e3;        /* memory is trusted this long before asking again */
const RETRY_MS = 10 * 60e3;         /* after a failure, wait this long before asking again */
const STALE_DAYS = 7;

/* the ECB currencies of the 18 popular ones: an ECB answer without all of them is unreadable */
const ECB_CORE = ['EUR', 'GBP', 'CAD', 'AUD', 'NZD', 'CHF', 'JPY', 'SGD', 'HKD', 'INR', 'ZAR', 'MXN', 'BRL', 'SEK', 'NOK', 'DKK'];
/* what the ECB publishes (its daily file on 2026-11-20; the euro itself is 1 / USD). A Currency API answer must
   price at least 90% of the other listed currencies to be used; the snapshot's wide half holds only those. */
const ECB_PUBLISHES = new Set(['EUR', 'USD', 'JPY', 'CZK', 'DKK', 'GBP', 'HUF', 'PLN', 'RON', 'SEK', 'CHF', 'ISK', 'NOK', 'TRY', 'AUD', 'BRL', 'CAD', 'CNY', 'HKD', 'IDR', 'ILS', 'INR', 'KRW', 'MXN', 'MYR', 'NZD', 'PHP', 'SGD', 'THB', 'ZAR']);
const WIDE_MIN = 0.9;

type Raw = { date: string; perUsd: Record<string, number> };
type PartName = 'ecb' | 'wide';

const LISTED = new Set(CURRENCY_CODES.filter((c) => c !== 'USD'));
const WIDE_NEED = [...LISTED].filter((c) => !ECB_PUBLISHES.has(c));
const round6 = (n: number) => Number(n.toPrecision(6));
const isDate = (s: unknown): s is string => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
const ok = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v > 0;

/* only listed codes with a positive finite rate */
function clean(perUsd: Record<string, unknown>): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(perUsd)) if (LISTED.has(k) && ok(v)) out[k] = v;
  return out;
}
function readable(part: PartName, date: unknown, perUsd: Record<string, unknown>): Raw | null {
  if (!isDate(date)) return null;
  const r = clean(perUsd);
  if (part === 'ecb' ? !ECB_CORE.every((c) => r[c]) : WIDE_NEED.filter((c) => r[c]).length < WIDE_NEED.length * WIDE_MIN) return null;
  return { date, perUsd: r };
}

async function fromEcb(): Promise<Raw | null> {
  const res = await fetch(ECB_URL, { next: { revalidate: REVALIDATE_S }, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`ecb http ${res.status}`);
  const xml = await res.text();
  const date = /time=['"](\d{4}-\d{2}-\d{2})['"]/.exec(xml)?.[1] ?? '';
  const eur: Record<string, number> = {};
  for (const m of xml.matchAll(/currency=['"]([A-Z]{3})['"]\s+rate=['"]([\d.]+)['"]/g)) eur[m[1]] = Number(m[2]);
  const usd = eur.USD;
  if (!(usd > 0)) return null;
  const perUsd: Record<string, number> = { EUR: round6(1 / usd) };
  for (const [k, v] of Object.entries(eur)) if (k !== 'USD' && v > 0) perUsd[k] = round6(v / usd);
  return readable('ecb', date, perUsd);
}

async function fromMirror(): Promise<Raw | null> {
  const res = await fetch(MIRROR_URL, { next: { revalidate: REVALIDATE_S }, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`mirror http ${res.status}`);
  const j = (await res.json()) as { date?: string; base?: string; rates?: Record<string, number> };
  if (j.base !== 'USD' || !j.rates) return null;
  return readable('ecb', j.date, j.rates);
}

/* Currency API: { date, usd: { eur: 0.91, ... } }, lower-case codes */
const fromWide = (url: string, name: string) => async (): Promise<Raw | null> => {
  const res = await fetch(url, { next: { revalidate: REVALIDATE_S }, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`${name} http ${res.status}`);
  const j = (await res.json()) as { date?: string; usd?: Record<string, unknown> };
  if (!j.usd) return null;
  const perUsd: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(j.usd)) perUsd[k.toUpperCase()] = typeof v === 'number' ? round6(v) : v;
  return readable('wide', j.date, perUsd);
};

type Snap = { date?: string; perUsd?: Record<string, unknown> };
const snap = SNAPSHOT as { ecb?: Snap; wide?: Snap };

const PARTS: Record<PartName, { sources: [string, () => Promise<Raw | null>][]; snapshot: () => Raw | null }> = {
  ecb: { sources: [['ecb', fromEcb], ['mirror', fromMirror]], snapshot: () => readable('ecb', snap.ecb?.date, snap.ecb?.perUsd ?? {}) },
  wide: { sources: [['currency-api', fromWide(WIDE_URL, 'currency-api')], ['currency-api-alt', fromWide(WIDE_ALT_URL, 'currency-api-alt')]], snapshot: () => readable('wide', snap.wide?.date, snap.wide?.perUsd ?? {}) }
};
const state: Record<PartName, { last: (Raw & { at: number }) | null; failedAt: number }> = { ecb: { last: null, failedAt: 0 }, wide: { last: null, failedAt: 0 } };
let warnedAt = 0;

async function part(name: PartName, now: number): Promise<Raw | null> {
  const s = state[name];
  if (s.last && now - s.last.at < FRESH_MS) return s.last;
  if (!(s.failedAt && now - s.failedAt < RETRY_MS)) {
    for (const [source, get] of PARTS[name].sources) {
      try {
        const r = await get();
        if (r) { s.last = { ...r, at: now }; s.failedAt = 0; return r; }
        log.warn('fx.unreadable', { source });
      } catch (e) {
        log.warn('fx.fetch_failed', { source, error: e instanceof Error ? e.message : String(e) });
      }
    }
    s.failedAt = now;
  }
  return s.last ?? PARTS[name].snapshot();
}

/* the ECB publishes about 16:00 CET (15:00 UTC), Currency API once a day; age from 15:00 UTC on the date */
function ageDays(date: string, now: number): number {
  return (now - Date.parse(`${date}T15:00:00Z`)) / 864e5;
}

/* The visitor's country, for the picker's "Suggested" group only (never a switch). Netlify sends x-nf-geo
   (base64 JSON with country.code; not verified on this site, refine-r4.md 20) and the older x-country;
   Vercel sends x-vercel-ip-country. Missing or unreadable: null, and the suggestion is skipped. */
export function visitorCountry(h: { get(name: string): string | null }): string | null {
  const geo = h.get('x-nf-geo');
  if (geo) {
    try {
      const j = JSON.parse(Buffer.from(geo, 'base64').toString('utf8')) as { country?: { code?: string } };
      if (j.country?.code) return j.country.code;
    } catch { /* not base64 JSON: fall through */ }
  }
  return h.get('x-country') || h.get('x-vercel-ip-country') || null;
}

export async function getRates(): Promise<Rates> {
  const now = Date.now();
  const [ecb, wide] = await Promise.all([part('ecb', now), part('wide', now)]);
  const fresh = (r: Raw | null, name: PartName): Raw | null => {
    if (!r) return null;
    if (ageDays(r.date, now) <= STALE_DAYS) return r;
    if (now - warnedAt > 3600e3) { warnedAt = now; log.warn('fx.stale', { part: name, date: r.date, days: Math.floor(ageDays(r.date, now)) }); }
    return null;
  };
  const e = fresh(ecb, 'ecb');
  const w = fresh(wide, 'wide');
  const perUsd: Record<string, number> = { USD: 1 };
  let usedWide = false;
  if (w) for (const [k, v] of Object.entries(w.perUsd)) { if (!(e && e.perUsd[k])) { perUsd[k] = v; usedWide = true; } }
  if (e) Object.assign(perUsd, e.perUsd);
  const pegs: string[] = [];
  for (const [k, v] of Object.entries(PEGS)) if (LISTED.has(k) && !perUsd[k] && (e || w)) { perUsd[k] = v; pegs.push(k); }
  const usable = Object.keys(perUsd).length > 1;
  if (!ecb && !wide) log.error('fx.no_rates', {});
  return { perUsd, ecb: e ? e.date : null, wide: w && usedWide ? w.date : null, pegs, usable };
}
