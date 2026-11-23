/* =====================================================================
   Landfall: the phone field (round 6, PHONE+MENU)
   A country button (flag and calling code) beside the national number,
   drawn as one field in the look of components/ui/Field.tsx: label above,
   hint, the focus ring around both parts, the error ring and line.
   - value and onChange are E.164 ("+442079460000", or '' when empty).
     The national part loses spaces, punctuation and a trunk 0 (kept where
     a 0 is part of the number: Italy and a few others, lib/data/dialcodes.ts).
   - A value that comes in picks its place by the longest calling code,
     then by leading digits inside a shared code (+1 by area code; the
     default when it is in the plan and the code cannot tell; else the US).
   - Typing or pasting a full "+44 ..." (or "0044 ...") into the number
     switches the country; a paste or autofill is tidied at once, typing
     when the field loses focus.
   - Empty, it starts on defaultCountry, else the visitor's region from
     navigator.language, else the United States.
   - The list: the button opens a popover with a search box (role combobox
     over a listbox, aria-activedescendant) that matches country names,
     other names ("UK", "Holland") and codes ("44", "+1 868"). Arrows,
     Page Up and Down move, Enter picks, Escape closes, Tab moves on to the
     number. Below 641px it is a bottom sheet and phone Back closes it
     (lib/sheetBack.ts). Styles: app/styles/phone.css, on the
     visual language of app/styles/select.css.
   ===================================================================== */
'use client';
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react';
import Icon from './Icon';
import { useSheetBack } from '@/lib/sheetBack';
import { DIAL_ALSO, DIAL_CODES, dialOf, groupNational, nationalDigits, splitPhone, type DialCode } from '@/lib/data/dialcodes';
import '@/app/styles/phone.css';

export type PhoneFieldProps = {
  id: string;
  label: string;
  value: string; /* E.164 like +442079460000, or '' */
  onChange: (e164: string) => void;
  error?: string;
  hint?: string;
  optional?: boolean;
  autoComplete?: string;
  defaultCountry?: string; /* ISO 3166-1 alpha-2 */
};

const SHEET_MQ = '(max-width: 640px)';
const CAP = 380; /* popover height cap, px */
const INTL = /^\s*(\+|00)/;
const FALLBACK = 'US';

/* the visitor's region: the one navigator.language names, else its likely region ("de" gives DE) */
function regionGuess(): string | null {
  if (typeof navigator === 'undefined') return null;
  for (const tag of [...(navigator.languages || []), navigator.language].filter(Boolean)) {
    try {
      const loc = new Intl.Locale(tag);
      const r = loc.region || loc.maximize().region;
      if (r && dialOf(r)) return r;
    } catch { /* a malformed tag: try the next */ }
  }
  return null;
}

const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const INDEX = DIAL_CODES.map((d) => ({ d, name: fold(d.name), words: fold(d.name).split(' '), also: (DIAL_ALSO[d.code] || '').split(',').map(fold).filter(Boolean) }));

/* names ("united", "uk", "st lucia"), ISO codes ("gb") and calling codes ("44", "+44", "1 868") */
export function searchDialCodes(query: string): DialCode[] {
  const raw = query.trim();
  if (!raw) return DIAL_CODES;
  const digits = raw.replace(/\D/g, '');
  const numeric = digits.length > 0 && /^[+\d\s().-]+$/.test(raw);
  const out: { d: DialCode; n: number }[] = [];
  if (numeric) {
    for (const { d } of INDEX) {
      let n = -1;
      if (digits.startsWith(d.dial)) {
        const rest = digits.slice(d.dial.length);
        if (!rest) n = 1;
        else if (d.lead) n = d.lead.some((l) => rest.startsWith(l)) ? 0 : d.lead.some((l) => l.startsWith(rest)) ? 1 : -1;
        else n = 2;
      } else if (d.dial.startsWith(digits)) n = 3;
      if (n >= 0) out.push({ d, n });
    }
    return out.sort((a, b) => a.n - b.n || Number(!!b.d.main) - Number(!!a.d.main) || a.d.dial.length - b.d.dial.length || a.d.dial.localeCompare(b.d.dial) || a.d.name.localeCompare(b.d.name, 'en')).map((x) => x.d);
  }
  const s = fold(raw);
  if (!s) return [];
  for (const { d, name, words, also } of INDEX) {
    let n = -1;
    if (name.startsWith(s)) n = 0;
    else if (d.code.toLowerCase() === s || also.some((a) => a === s)) n = 1;
    else if (also.some((a) => a.startsWith(s))) n = 2;
    else if (words.some((w) => w.startsWith(s)) || name.includes(` ${s}`)) n = 3;
    else if (name.includes(s) || also.some((a) => a.includes(s))) n = 4;
    if (n >= 0) out.push({ d, n });
  }
  return out.sort((a, b) => a.n - b.n || a.d.name.localeCompare(b.d.name, 'en')).map((x) => x.d);
}

/* the flag, as the currency picker draws it (flag-icons 7.5.0 in public/flags/); decorative */
function Flag({ code, lazy = false }: { code: string; lazy?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="m-phone__flag" src={`/flags/${code.toLowerCase()}.svg`} width={20} height={15} alt="" decoding="async" loading={lazy ? 'lazy' : undefined} />;
}

function initial(value: string, def?: string): { country: string; text: string } {
  /* only a number written with + (or 00) names its country; anything else is kept as typed, for the default country */
  const sp = INTL.test(value || '') ? splitPhone(value, def) : null;
  if (sp) return { country: sp.place.code, text: groupNational(sp.national, sp.place.dial) };
  return { country: dialOf(def)?.code ?? FALLBACK, text: value || '' };
}

export default function PhoneField(props: PhoneFieldProps) {
  const { id, label, value, onChange, error, hint, optional, autoComplete, defaultCountry } = props;
  const auto = useId();
  const btnId = `${id}-cc`;
  const labelId = `${id}-label`;
  const listId = `${auto}-list`;
  const optId = (i: number) => `${auto}-o${i}`;

  const [init] = useState(() => initial(value, defaultCountry));
  const [country, setCountry] = useState(init.country);
  const [text, setText] = useState(init.text);
  const emitted = useRef(value);
  const touched = useRef(!!value);
  const place = dialOf(country) ?? dialOf(FALLBACK)!;

  const [open, setOpen] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const ctrlRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const bulk = useRef(false);

  const results = useMemo(() => searchDialCodes(q), [q]);
  const selIdx = results.findIndex((d) => d.code === country);

  /* while empty and untouched: the default (also one that arrives late, as a profile loads), else the visitor's
     region after hydration; a default with no calling code of its own counts as none */
  useEffect(() => {
    if (touched.current) return;
    const r = dialOf(defaultCountry)?.code ?? regionGuess();
    if (r) setCountry(r);
  }, [defaultCountry]);

  /* a value set from outside (a saved draft, the profile, a reset) */
  useEffect(() => {
    if (value === emitted.current) return;
    emitted.current = value;
    if (!value) { setText(''); return; }
    touched.current = true;
    const sp = INTL.test(value) ? splitPhone(value, country || defaultCountry) : null;
    if (sp) { setCountry(sp.place.code); setText(groupNational(sp.national, sp.place.dial)); }
    else setText(value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const emit = useCallback((out: string) => {
    emitted.current = out;
    if (out !== value) onChange(out);
  }, [onChange, value]);

  const e164For = (p: DialCode, t: string) => { const n = nationalDigits(t, p); return n ? `+${p.dial}${n}` : ''; };

  /* a full international number typed or pasted into the number: its place and the national part */
  function fromIntl(t: string): { place: DialCode; national: string } | null {
    const sp = splitPhone(t, country);
    if (!sp) return null;
    return { place: sp.place, national: nationalDigits(sp.national, sp.place) };
  }

  function onInput(e: ChangeEvent<HTMLInputElement>) {
    const t = e.target.value;
    const kind = (e.nativeEvent as InputEvent).inputType;
    const tidyNow = bulk.current || !kind || kind === 'insertFromPaste' || kind === 'insertFromDrop' || kind === 'insertReplacementText' || t.length - text.length > 2;
    bulk.current = false;
    touched.current = true;
    if (INTL.test(t)) {
      const hit = fromIntl(t);
      if (hit) {
        setCountry(hit.place.code);
        setText(tidyNow ? groupNational(hit.national, hit.place.dial) : t);
        emit(hit.national ? `+${hit.place.dial}${hit.national}` : '');
        return;
      }
      setText(t);
      const d = t.replace(/\D/g, '');
      emit(d ? `+${d}` : '');
      return;
    }
    setText(t);
    emit(e164For(place, t));
  }

  /* typed "+44 20 ..." becomes "20 ..." beside the +44 once the field is left */
  function onInputBlur() {
    if (!INTL.test(text)) return;
    const hit = fromIntl(text);
    if (hit) setText(groupNational(hit.national, hit.place.dial));
  }

  /* ---------- the list ---------- */
  const close = useCallback((focus: 'btn' | 'input' | false = 'btn') => {
    setOpen(false);
    setQ('');
    if (focus === 'btn') btnRef.current?.focus({ preventScroll: true });
    if (focus === 'input') inputRef.current?.focus({ preventScroll: true });
  }, []);
  useSheetBack(open && sheet, () => close());

  function openList(seed = '') {
    const phone = typeof window !== 'undefined' && window.matchMedia(SHEET_MQ).matches;
    setSheet(phone);
    setQ(seed);
    const list = searchDialCodes(seed);
    const i = seed ? 0 : list.findIndex((d) => d.code === country);
    setActive(Math.max(i, 0));
    setOpen(true);
  }

  /* focus the search when the list opens: on touch phones the list itself, so the keyboard does not cover the sheet */
  useEffect(() => {
    if (!open) return;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (sheet && coarse && !q) listRef.current?.focus({ preventScroll: true });
    else searchRef.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function pick(d: DialCode | undefined) {
    if (!d) return;
    touched.current = true;
    let t = text;
    if (INTL.test(t)) { const hit = fromIntl(t); t = hit ? groupNational(hit.national, d.dial) : ''; setText(t); }
    setCountry(d.code);
    emit(e164For(d, t));
    close('input');
  }

  function onSearch(e: ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    setQ(v);
    const list = searchDialCodes(v);
    setActive(v.trim() ? 0 : Math.max(list.findIndex((d) => d.code === country), 0));
  }

  function onListKey(e: KeyboardEvent<HTMLElement>) {
    const k = e.key;
    const n = results.length;
    const fromList = e.currentTarget === listRef.current;
    if (k === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, n - 1)); return; }
    if (k === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); return; }
    if (k === 'PageDown') { e.preventDefault(); setActive((a) => Math.min(a + 8, n - 1)); return; }
    if (k === 'PageUp') { e.preventDefault(); setActive((a) => Math.max(a - 8, 0)); return; }
    if (fromList && k === 'Home') { e.preventDefault(); setActive(0); return; }
    if (fromList && k === 'End') { e.preventDefault(); setActive(n - 1); return; }
    if (k === 'Enter' || (fromList && k === ' ')) { e.preventDefault(); pick(results[active]); return; }
    if (k === 'Tab') { e.preventDefault(); close(e.shiftKey ? 'btn' : 'input'); return; }
    /* typing on the list goes to the search box */
    if (fromList && k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) searchRef.current?.focus({ preventScroll: true });
  }

  function onBtnKey(e: KeyboardEvent<HTMLButtonElement>) {
    const k = e.key;
    if (open) return;
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); openList(); return; }
    if (k.length === 1 && k !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); openList(k); }
  }

  /* Escape is caught on window before any dialog listener, so it closes only the list */
  useEffect(() => {
    if (!open) return;
    const onEsc = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
    /* anything but the list, its scrim and the button closes it (the number and the label too) */
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element;
      if (popRef.current?.contains(t) || btnRef.current?.contains(t) || t.classList?.contains('m-phone__scrim')) return;
      close(false);
    };
    window.addEventListener('keydown', onEsc, true);
    document.addEventListener('pointerdown', onDown, true);
    return () => { window.removeEventListener('keydown', onEsc, true); document.removeEventListener('pointerdown', onDown, true); };
  }, [open, close]);

  /* place the popover under the whole field, flipping above when there is no room; corrects for a transformed ancestor */
  const placePop = useCallback(() => {
    const ctrl = ctrlRef.current;
    const pop = popRef.current;
    if (!ctrl || !pop || sheet) return;
    const r = ctrl.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const gap = 6;
    const edge = 8;
    const w = Math.min(Math.max(r.width, 320), vw - edge * 2);
    pop.style.left = '0px';
    pop.style.top = '0px';
    pop.style.width = `${w}px`;
    pop.style.height = '';
    const o = pop.getBoundingClientRect();
    const below = vh - r.bottom - gap - edge;
    const above = r.top - gap - edge;
    const up = below < Math.min(CAP, 260) && above > below;
    const h = Math.max(Math.min(CAP, up ? above : below), 200);
    const top = up ? r.top - gap - h : r.bottom + gap;
    let left = r.left;
    if (left + w > vw - edge) left = Math.max(edge, vw - edge - w);
    pop.style.height = `${h}px`;
    pop.style.left = `${left - o.left}px`;
    pop.style.top = `${top - o.top}px`;
    pop.dataset.side = up ? 'up' : 'down';
  }, [sheet]);

  useLayoutEffect(() => {
    if (!open) return;
    placePop();
    if (sheet) return;
    const onMove = (e: Event) => { if (e.target !== listRef.current) placePop(); };
    window.addEventListener('scroll', onMove, true);
    window.addEventListener('resize', onMove);
    return () => { window.removeEventListener('scroll', onMove, true); window.removeEventListener('resize', onMove); };
  }, [open, sheet, placePop]);

  /* keep the active option in view */
  useLayoutEffect(() => {
    if (!open || active < 0) return;
    const list = listRef.current;
    const el = list?.children[active] as HTMLElement | undefined;
    if (!list || !el) return;
    if (el.offsetTop < list.scrollTop) list.scrollTop = el.offsetTop - 4;
    else if (el.offsetTop + el.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = el.offsetTop + el.offsetHeight - list.clientHeight + 4;
  }, [open, active, results]);

  /* the number's description names the code in use, so a screen reader on the number hears it too */
  const described = [hint ? `${id}-hint` : '', error ? `${id}-err` : '', `${id}-ccnote`].filter(Boolean).join(' ');
  const count = results.length === 1 ? '1 country' : `${results.length} countries`;
  const activeId = open && results[active] ? optId(active) : undefined;

  return (
    <div className={['m-field', 'm-phone', open ? 'is-open' : ''].filter(Boolean).join(' ')} ref={wrapRef}
      onBlur={(e) => { if (open && !wrapRef.current?.contains(e.relatedTarget as Node | null)) close(false); }}>
      <label className="m-field__label" htmlFor={id} id={labelId}>{label}{optional && <span className="m-field__opt"> (optional)</span>}</label>
      {hint && <p className="m-field__hint" id={`${id}-hint`}>{hint}</p>}
      <div ref={ctrlRef} className={['m-phone__control', error ? 'is-invalid' : ''].filter(Boolean).join(' ')}>
        <button ref={btnRef} type="button" id={btnId} className="m-phone__cc"
          aria-haspopup="listbox" aria-expanded={open} aria-controls={listId}
          aria-label={`Country code: ${place.name}, +${place.dial}. Change country code`}
          onClick={() => (open ? close() : openList())} onKeyDown={onBtnKey}>
          <Flag code={place.code} />
          <span className="m-phone__dial">+{place.dial}</span>
          <span className="m-phone__chev" aria-hidden="true"><Icon name="chev-d" size="sm" /></span>
        </button>
        <input ref={inputRef} id={id} className="m-phone__input" type="tel" inputMode="tel" autoComplete={autoComplete ?? 'tel'}
          value={text} onChange={onInput} onBlur={onInputBlur} onPaste={() => { bulk.current = true; }}
          aria-invalid={error ? true : undefined} aria-describedby={described} />
        <span className="sr-only" id={`${id}-ccnote`}>Country code +{place.dial}, {place.name}</span>
      </div>
      {error && <p className="m-field__error" id={`${id}-err`}><Icon name="error" />{error}</p>}

      {open && sheet && <div className="m-phone__scrim" aria-hidden="true" onMouseDown={(e) => e.preventDefault()} onClick={() => close()} />}
      <div ref={popRef} className={['m-phone__pop', sheet ? '-sheet' : ''].filter(Boolean).join(' ')} hidden={!open}
        onMouseDown={(e) => { if (e.target !== searchRef.current) e.preventDefault(); }}>
        {sheet && (
          <div className="m-phone__head">
            <span className="m-phone__title" id={`${auto}-title`}>Country code</span>
            <button type="button" className="m-phone__close" tabIndex={-1} onClick={() => close()}><Icon name="close" /><span className="sr-only">Close</span></button>
          </div>
        )}
        <div className="m-phone__search">
          <Icon name="search" size="sm" className="m-phone__search-icon" />
          <input ref={searchRef} type="text" className="m-phone__search-input" role="combobox" inputMode="search" enterKeyHint="go"
            aria-expanded={open} aria-controls={listId} aria-autocomplete="list" aria-activedescendant={activeId}
            aria-label="Search for a country or calling code" placeholder="Country or code" autoComplete="off" spellCheck={false}
            value={q} onChange={onSearch} onKeyDown={onListKey} />
        </div>
        <p className="sr-only" aria-live="polite">{open && q.trim() ? count : ''}</p>
        {results.length ? (
          <ul ref={listRef} id={listId} className="m-phone__list" role="listbox" tabIndex={-1} aria-label="Country codes"
            aria-activedescendant={activeId} onKeyDown={onListKey} onMouseDown={(e) => e.preventDefault()}>
            {results.map((d, i) => (
              <li key={d.code} id={optId(i)} role="option" aria-selected={i === selIdx}
                className={['m-phone__opt', i === active ? 'is-active' : ''].filter(Boolean).join(' ')}
                onPointerMove={(e) => { if (e.pointerType === 'mouse' && active !== i) setActive(i); }}
                onClick={() => pick(d)}>
                <Flag code={d.code} lazy />
                <span className="m-phone__name">{d.name}</span>
                <span className="m-phone__code"><span className="sr-only">, </span>+{d.dial}</span>
                {i === selIdx && <Icon name="check" size="sm" className="m-phone__check" />}
              </li>
            ))}
          </ul>
        ) : (
          <>
            <ul ref={listRef} id={listId} className="m-phone__list" role="listbox" tabIndex={-1} aria-label="Country codes" onKeyDown={onListKey} />
            <p className="m-phone__none">No country or code matches “{q.trim()}”. Try the country’s name in English, or its code, such as 44.</p>
          </>
        )}
      </div>
    </div>
  );
}
