/* =====================================================================
   Landfall: display currency (design/refine-r4.md, section 6)
   Prices show in the visitor's chosen currency at the day's rate, marked
   approximate; checkout always charges US dollars and says so. This file
   holds the client side of it:
   - CurrencyProvider: app/layout.tsx reads the `currency` and
     `currency_country` cookies and the rates on the server and passes
     them in, so server and browser print the same amounts. Choosing
     writes the cookies, re-renders every client price at once and
     refreshes the server parts (router.refresh()).
   - useMoney(): show(cents) "≈ €1,190" for standalone figures, label(cents)
     "about €1,190" for sentences and accessible names, usd(cents) "$" or
     "US$" with cents, for the amounts that are charged or paid.
   - <Money cents />: the standalone figure with its screen-reader form.
   - CurrencyButton: the trigger, variants header, row (menu sheet), footer.
     Round 5 (refine-r5.md 5.4, 5.5): a flag-icons SVG flag beside the code,
     no symbol, region or chevron in the header. Flags are decorative.
   - The picker dialog (one, owned by the provider). Round 5, item 14: it
     lists places, every listed country and territory and the euro area,
     each with its flag, its name and its currency's name and code. Popular
     (the 18 round-4 currencies) on top, then all of them A to Z; search
     matches names, other names ("UK", "Holland"), currency names and
     codes. Picking a place sets its currency and remembers the place, so
     the trigger shows that place's flag (Ireland's with EUR).
   - CurrencyNote (the results line; renders nothing for US dollars).
   Never read by checkout, payment or booking code for amounts: charges
   come from the offer's US cents only.
   ===================================================================== */
'use client';
import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import Dialog from '@/components/ui/Dialog';
import Icon from '@/components/ui/Icon';
import { toast } from '@/lib/client';
import { dayShort } from '@/lib/format';
import {
  APPROX, CURRENCY_COOKIE, CURRENCY_MAX_AGE, PLACE_COOKIE, PLACES, currencyOf, displayFor, formatDisplay, formatLabel, formatPlain, formatUsd,
  placeOf, rateOf, searchPlaces, type Currency, type CurrencyCode, type Display, type Place, type Rates
} from '@/lib/currency';

type Ctx = {
  code: CurrencyCode; display: Display; place: Place; rates: Rates | null; suggested: string | null;
  setCurrency: (code: CurrencyCode) => void; choosePlace: (place: string) => void; openPicker: () => void;
};
const CurrencyCtx = createContext<Ctx | null>(null);

const homePlace = (code: CurrencyCode): Place => placeOf(currencyOf(code).place) ?? placeOf('US')!;

/* outside a provider (tests, email previews): US dollars, no picker */
const FALLBACK: Ctx = { code: 'USD', display: displayFor('USD', null), place: homePlace('USD'), rates: null, suggested: null, setCurrency: () => {}, choosePlace: () => {}, openPicker: () => {} };

export function useCurrency(): Ctx { return useContext(CurrencyCtx) ?? FALLBACK; }

function writeCookies(code: CurrencyCode, place: string) {
  const tail = `; Path=/; Max-Age=${CURRENCY_MAX_AGE}; SameSite=Lax${typeof location !== 'undefined' && location.protocol === 'https:' ? '; Secure' : ''}`;
  document.cookie = `${CURRENCY_COOKIE}=${code}${tail}`;
  document.cookie = `${PLACE_COOKIE}=${place}${tail}`;
}

/* opens the picker from anywhere without the context (a link in copy, a test): the provider listens */
export const PICKER_EVENT = 'landfall:currency-picker';
export const CHOSEN_EVENT = 'landfall:currency-chosen';
export function openCurrencyPicker() { window.dispatchEvent(new Event(PICKER_EVENT)); }

export function CurrencyProvider({ code: initial, place: initialPlace, rates, suggested = null, children }: { code: CurrencyCode; place?: string; rates: Rates | null; suggested?: string | null; children: ReactNode }) {
  const router = useRouter();
  const [code, setCode] = useState<CurrencyCode>(initial);
  const [placeCode, setPlaceCode] = useState<string>(initialPlace ?? currencyOf(initial).place);
  const [open, setOpen] = useState(false);
  const display = useMemo(() => displayFor(code, rates), [code, rates]);
  /* the flag follows the place only while its currency is the one shown (a currency without a rate shows US dollars) */
  const place = useMemo(() => { const p = placeOf(placeCode); return p && p.cur === display.cur.code ? p : homePlace(display.cur.code); }, [placeCode, display]);

  const apply = useCallback((next: CurrencyCode, nextPlace: string) => {
    setOpen(false);
    /* FIX1: the phone menu closes too, so the new prices and the toast show over the page */
    window.dispatchEvent(new Event(CHOSEN_EVENT));
    writeCookies(next, nextPlace);
    setPlaceCode(nextPlace);
    if (next === code) return;
    setCode(next);
    router.refresh();
    toast(next === 'USD' ? 'Prices now shown in US dollars.' : `Prices now shown in ${currencyOf(next).name}. You pay in US dollars.`, { ms: 4000 }); /* r4 fix: 4s, so it does not sit over the prices it just changed */
  }, [code, router]);
  const setCurrency = useCallback((next: CurrencyCode) => apply(next, currencyOf(next).place), [apply]);
  const choosePlace = useCallback((p: string) => { const pl = placeOf(p); if (pl) apply(pl.cur, pl.code); }, [apply]);
  const openPicker = useCallback(() => setOpen(true), []);
  useEffect(() => {
    window.addEventListener(PICKER_EVENT, openPicker);
    return () => window.removeEventListener(PICKER_EVENT, openPicker);
  }, [openPicker]);

  const value = useMemo<Ctx>(() => ({ code: display.cur.code, display, place, rates, suggested, setCurrency, choosePlace, openPicker }), [display, place, rates, suggested, setCurrency, choosePlace, openPicker]);
  return (
    <CurrencyCtx.Provider value={value}>
      {children}
      <Picker open={open} onClose={() => setOpen(false)} />
    </CurrencyCtx.Provider>
  );
}

/* ---------- printing ---------- */
export type MoneyApi = {
  code: CurrencyCode; cur: Currency; isUsd: boolean; name: string; display: Display;
  /* a standalone figure: "≈ €1,190", or today's "$1,284.60" ("$412" with whole) */
  show: (cents: number, whole?: boolean) => string;
  /* in a sentence or an accessible name: "about €1,190", or "$1,284.60" */
  label: (cents: number, whole?: boolean) => string;
  /* the converted amount without a marker: "€1,190" (for "≈" drawn separately) */
  plain: (cents: number, whole?: boolean) => string;
  /* the US dollar amount that is charged or paid: "$1,284.60", or "US$1,284.60" once another currency is chosen */
  usd: (cents: number, whole?: boolean) => string;
};

export function useMoney(): MoneyApi {
  const { display } = useCurrency();
  return useMemo(() => {
    const isUsd = display.cur.code === 'USD';
    return {
      code: display.cur.code, cur: display.cur, isUsd, name: display.cur.name, display,
      show: (c, whole) => formatDisplay(c, display, whole),
      label: (c, whole) => formatLabel(c, display, whole),
      plain: (c, whole) => formatPlain(c, display, whole),
      usd: (c, whole) => formatUsd(c, { showCountry: !isUsd, whole })
    };
  }, [display]);
}

/* the standalone figure as section 6.5 writes it: screen readers hear "about €1,190" */
export function Money({ cents, whole, className }: { cents: number; whole?: boolean; className?: string }) {
  const m = useMoney();
  const body = m.isUsd ? m.show(cents, whole) : <><span aria-hidden="true">{APPROX}</span><span className="sr-only">about </span>{m.plain(cents, whole)}</>;
  return className ? <span className={className}>{body}</span> : <>{body}</>;
}

/* ---------- the trigger ---------- */
const Sym = ({ cur }: { cur: Currency }) => (cur.rtl ? <bdi lang="ar">{cur.symbol}</bdi> : <>{cur.symbol}</>);
/* the flag (flag-icons 7.5.0, public/flags/): 20x15, or 24x18 in the picker and the menu row; decorative */
const Flag = ({ file, big = false, lazy = false }: { file: string; big?: boolean; lazy?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img className={`c-flag${big ? ' -lg' : ''}`} src={`/flags/${file}.svg`} width={big ? 24 : 20} height={big ? 18 : 15} alt="" decoding="async" loading={lazy ? 'lazy' : undefined} />
);

/* "Currency: Euro, Ireland. Change currency"; the place is left out when it is the currency's home ("Currency: US dollar. ...") */
const triggerName = (cur: Currency, place: Place) => `Currency: ${cur.title}${place.code !== cur.place ? `, ${place.name}` : ''}. Change currency`;

export function CurrencyButton({ variant = 'header', className }: { variant?: 'header' | 'row' | 'footer'; className?: string }) {
  const { display, place, openPicker } = useCurrency();
  const cur = display.cur;
  const name = triggerName(cur, place);
  const cls = ['c-trigger', `-${variant}`, className || ''].filter(Boolean).join(' ');
  if (variant === 'row') {
    return (
      <button type="button" className={cls} onClick={openPicker} aria-haspopup="dialog" aria-label={name}>
        <span className="c-trigger__text">
          <span className="c-trigger__label">Currency</span>
          <span className="c-trigger__value"><Flag file={place.flag} big /><span>{cur.code}, {cur.title}</span></span>
        </span>
        <Icon name="chev-r" className="c-trigger__chev" />
      </button>
    );
  }
  /* header: flag and code only; footer: flag, code, then the currency's name */
  return (
    <button type="button" className={cls} onClick={openPicker} aria-haspopup="dialog" aria-label={name}>
      <Flag file={place.flag} />
      <span className="c-trigger__code">{cur.code}</span>
      {variant === 'footer' && <span className="c-trigger__region">{cur.title}</span>}
    </button>
  );
}

/* ---------- the results line (renders nothing for US dollars) ---------- */
export function CurrencyNote({ className }: { className?: string }) {
  const { display, setCurrency } = useCurrency();
  if (display.cur.code === 'USD') return null;
  return (
    <p className={['a-supplynote', 'c-note', className || ''].filter(Boolean).join(' ')}>
      <Icon name="info" size="sm" />
      <span>Prices in {display.cur.name} are approximate, converted at today’s rate. You pay in US dollars. <button type="button" className="c-note__usd" onClick={() => setCurrency('USD')}>Show US dollars</button></span>
    </p>
  );
}

/* ---------- the picker ---------- */
function Option({ place, on, disabled, onPick }: { place: Place; on: boolean; disabled: boolean; onPick: (p: string) => void }) {
  const cur = currencyOf(place.cur);
  const sym = cur.symbol && cur.symbol !== cur.code ? cur.symbol : '';
  return (
    <li className="c-item">
      <button type="button" className="c-opt" aria-pressed={on} disabled={disabled} onClick={() => onPick(place.code)}>
        <Flag file={place.flag} big lazy />
        <span className="c-opt__name">{place.name}<span className="sr-only">, </span></span>
        {/* FIX1: name and code set apart by spacing and weight, never a middle dot (spec 5.5, 16) */}
        {place.note
          ? <span className="c-opt__code -note">{place.note}</span>
          : <span className="c-opt__code">
            <span className="c-opt__cur">{cur.title}</span><span className="sr-only">, </span><b>{cur.code}</b>
            {sym && <span className="c-opt__sym" aria-hidden="true"><Sym cur={cur} /></span>}
            {disabled && <span className="sr-only">, unavailable right now</span>}
          </span>}
        {on && <Icon name="check" className="c-opt__check" />}
      </button>
    </li>
  );
}

/* where the rates come from, as the picker's small print says it */
function ratesLine(rates: Rates | null): string {
  if (!rates?.usable) return '';
  const ecb = rates.ecb && `the European Central Bank (${dayShort(rates.ecb)})`;
  const wide = rates.wide && `Currency API, an open data project (${dayShort(rates.wide)})`;
  const from = ecb && wide ? `Rates from ${ecb} and, for other currencies, from ${wide}.` : ecb || wide ? `Rates from ${ecb || wide}.` : '';
  const pegs = rates.pegs.length ? `${rates.pegs.length === 1 ? `The ${currencyOf(rates.pegs[0]).title} is` : `${rates.pegs.length} currencies are`} at the official fixed rate to the US dollar.` : '';
  return [from, pegs].filter(Boolean).join(' ');
}

const ALL_COUNTRIES = PLACES.filter((p) => p.code !== 'EU');
const POPULAR = PLACES.filter((p) => p.popular);

function Picker({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { place, rates, suggested, choosePlace } = useCurrency();
  const [q, setQ] = useState('');
  const headId = useId();
  const searchRef = useRef<HTMLInputElement>(null);
  const usable = !!rates?.usable;
  const current = place.code;

  const pick = (p: string) => { if (p === current) { close(); return; } setQ(''); choosePlace(p); };
  const close = () => { setQ(''); onClose(); };

  const query = q.trim();
  const shown = useMemo(() => (query ? searchPlaces(query) : []), [query]);
  const sugg = useMemo(() => [current, suggested].filter((c, i, a): c is string => !!c && a.indexOf(c) === i)
    .map((c) => placeOf(c)).filter((p): p is Place => !!p && !p.popular), [current, suggested]);
  const count = shown.length === 1 ? '1 result' : `${shown.length} results`;
  const can = (p: Place) => p.cur === 'USD' || (usable && rateOf(p.cur, rates) !== null);

  const grid = (list: Place[], label: string, id: string) => (
    <section className="c-group" aria-labelledby={id}>
      <h3 className="c-group__title" id={id}>{label}</h3>
      <ul className="c-grid" role="list">
        {list.map((p) => <Option key={p.code} place={p} on={p.code === current} disabled={!can(p)} onPick={pick} />)}
      </ul>
    </section>
  );
  const line = ratesLine(rates);

  return (
    <Dialog open={open} onClose={close} title="Choose your currency" sheet initialFocus={searchRef}>
      <div className="c-picker">
        <p className="c-picker__note">Prices are converted at today’s exchange rate, so they’re approximate. You always pay in US dollars.</p>
        {usable && line
          ? <p className="c-picker__rates">{line}</p>
          : <p className="c-picker__rates -off">Other currencies are unavailable right now</p>}
        <div className="c-search">
          <label className="c-search__field">
            <span className="sr-only">Search by country or currency</span>
            <Icon name="search" className="c-search__icon" />
            <input ref={searchRef} type="search" className="c-search__input" placeholder="Country or currency" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" spellCheck={false} />
          </label>
        </div>
        <p className="sr-only" aria-live="polite">{query ? count : ''}</p>
        {query
          ? (shown.length
            ? grid(shown, 'Results', `${headId}-r`)
            : <p className="c-picker__none">No country or currency matches “{query}”. Try the country’s name in English, or a currency code such as EUR.</p>)
          : <>
            {sugg.length > 0 && grid(sugg, 'Suggested', `${headId}-s`)}
            {grid(POPULAR, 'Popular', `${headId}-p`)}
            {grid(ALL_COUNTRIES, `All countries and territories (${ALL_COUNTRIES.length})`, `${headId}-a`)}
          </>}
      </div>
    </Dialog>
  );
}
