/* =====================================================================
   Landfall (working name, a placeholder): the one dropdown (round 5)
   Replaces every native <select>. The WAI-ARIA APG select-only combobox:
   a button with role=combobox keeps focus, a listbox of options shows
   the active one through aria-activedescendant.
   - Options come from `options` or from <option> children, so callers
     keep their markup. A disabled option with value "" is the
     placeholder (shown muted on the button, left out of the list); an
     empty, enabled option with value "" shows as "None" so a field can
     be cleared.
   - onChange gets { target: { value, name } } so callers that read
     e.target.value keep working. `name` adds a hidden input for forms.
   - Keys: Enter, Space, Alt+Down, Down, Up, Home, End and typing open it;
     arrows, Home, End, Page Up and Page Down move; typing jumps; Enter or
     Space selects; Escape closes; Tab selects and moves on.
   - The list is position: fixed beside the button (so no overflow clips
     it) and flips above when there is no room below. Below 641px a long
     list (more than 8 rows) opens as a bottom sheet instead, and phone
     Back closes it (lib/sheetBack.ts).
   - Variants: 'field' looks like the text fields (.m-field__input),
     'compact' is the small sort box. Styles: app/styles/select.css.
   ===================================================================== */
'use client';
import { Children, forwardRef, isValidElement, useCallback, useEffect, useId, useImperativeHandle, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import Icon from './Icon';
import { useSheetBack } from '@/lib/sheetBack';
import '@/app/styles/select.css';

export type SelectOption = { value: string; label: string; disabled?: boolean };
export type SelectChange = { target: { value: string; name: string } };

export type SelectProps = {
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (e: SelectChange) => void;
  options?: SelectOption[];
  children?: ReactNode;
  id?: string;
  name?: string;
  variant?: 'field' | 'compact';
  className?: string;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  required?: boolean;
  title?: ReactNode; /* heading of the phone sheet */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean | 'true' | 'false';
  autoComplete?: string; /* accepted for the old select API; a listbox has no autofill */
};

const SHEET_MQ = '(max-width: 640px)';
const SHEET_MIN = 9; /* rows before a phone gets the bottom sheet */
const CAP = 320; /* popover height cap, px */

function textOf(n: ReactNode): string {
  if (n == null || typeof n === 'boolean') return '';
  if (typeof n === 'string' || typeof n === 'number') return String(n);
  if (Array.isArray(n)) return n.map(textOf).join('');
  if (isValidElement<{ children?: ReactNode }>(n)) return textOf(n.props.children);
  return '';
}

function parse(children: ReactNode): SelectOption[] {
  const out: SelectOption[] = [];
  Children.toArray(children).forEach((c) => {
    if (!isValidElement<{ value?: string | number; children?: ReactNode; disabled?: boolean }>(c) || c.type !== 'option') return;
    const label = textOf(c.props.children);
    out.push({ value: c.props.value !== undefined ? String(c.props.value) : label, label, disabled: !!c.props.disabled });
  });
  return out;
}

const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select(props, ref) {
  const { value, defaultValue, onChange, options, children, id, name, variant = 'field', className, placeholder, disabled, invalid, required, title } = props;
  const auto = useId();
  const bid = id || `${auto}-btn`;
  const lid = `${auto}-list`;
  const all = options ?? parse(children);
  const ph = all.find((o) => o.value === '' && o.disabled);
  const items = all.filter((o) => o !== ph).map((o) => (o.value === '' && !o.label ? { ...o, label: 'None', empty: true } : { ...o, empty: false }));

  const [inner, setInner] = useState(defaultValue !== undefined ? String(defaultValue) : '');
  const cur = value !== undefined ? String(value) : inner;
  const selIdx = items.findIndex((o) => o.value === cur);
  const shown = selIdx >= 0 && !items[selIdx].empty ? items[selIdx].label : '';
  const phText = ph?.label || placeholder || (variant === 'field' ? 'Choose' : '');

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [sheet, setSheet] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ s: '', t: 0 });
  useImperativeHandle(ref, () => btnRef.current as HTMLButtonElement);

  const close = useCallback((focus = true) => {
    setOpen(false);
    typed.current.s = '';
    if (focus) btnRef.current?.focus({ preventScroll: true });
  }, []);
  useSheetBack(open && sheet, () => close());

  const firstEnabled = (from: number, dir: 1 | -1) => {
    for (let i = from; i >= 0 && i < items.length; i += dir) if (!items[i].disabled) return i;
    return -1;
  };

  function openAt(i: number) {
    if (disabled || !items.length) return;
    setSheet(typeof window !== 'undefined' && window.matchMedia(SHEET_MQ).matches && items.length >= SHEET_MIN);
    setActive(i >= 0 ? i : firstEnabled(0, 1));
    setOpen(true);
    btnRef.current?.focus({ preventScroll: true });
  }

  function pick(i: number, focus = true) {
    const o = items[i];
    if (!o || o.disabled) return;
    if (o.value !== cur) {
      if (value === undefined) setInner(o.value);
      onChange?.({ target: { value: o.value, name: name || '' } });
    }
    close(focus);
  }

  function search(ch: string): number {
    const now = Date.now();
    const tr = typed.current;
    tr.s = now - tr.t > 700 ? ch : tr.s + ch;
    tr.t = now;
    const q = tr.s.toLowerCase();
    const n = items.length;
    const from = Math.max(active, selIdx, 0);
    const find = (s: string, start: number) => {
      for (let k = 0; k < n; k++) {
        const i = (start + k) % n;
        if (!items[i].disabled && items[i].label.toLowerCase().startsWith(s)) return i;
      }
      return -1;
    };
    let i = q.length > 1 ? find(q, open ? from : 0) : -1;
    if (i < 0) i = find(q.split('').every((c) => c === q[0]) ? q[0] : q, open ? from + 1 : Math.max(selIdx + 1, 0));
    return i;
  }

  function onKey(e: KeyboardEvent<HTMLButtonElement>) {
    const k = e.key;
    const typing = typed.current.s && Date.now() - typed.current.t < 700;
    if (!open) {
      if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ') { e.preventDefault(); openAt(selIdx); return; }
      if (k === 'Home') { e.preventDefault(); openAt(firstEnabled(0, 1)); return; }
      if (k === 'End') { e.preventDefault(); openAt(firstEnabled(items.length - 1, -1)); return; }
      if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); const i = search(k); openAt(i >= 0 ? i : selIdx); }
      return;
    }
    if (k === 'ArrowDown') { e.preventDefault(); if (e.altKey) return; const i = firstEnabled(active + 1, 1); if (i >= 0) setActive(i); return; }
    if (k === 'ArrowUp') { e.preventDefault(); if (e.altKey) { pick(active); return; } const i = firstEnabled(Math.max(active - 1, 0), -1); if (i >= 0) setActive(i); return; }
    if (k === 'Home') { e.preventDefault(); setActive(firstEnabled(0, 1)); return; }
    if (k === 'End') { e.preventDefault(); setActive(firstEnabled(items.length - 1, -1)); return; }
    if (k === 'PageDown') { e.preventDefault(); setActive(firstEnabled(Math.min(active + 10, items.length - 1), -1)); return; }
    if (k === 'PageUp') { e.preventDefault(); setActive(firstEnabled(Math.max(active - 10, 0), 1)); return; }
    if (k === 'Enter' || (k === ' ' && !typing)) { e.preventDefault(); pick(active); return; }
    if (k === 'Tab') { if (active >= 0) pick(active, false); else close(false); return; }
    if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); const i = search(k); if (i >= 0) setActive(i); }
  }

  /* Escape is caught on window before any panel or dialog listener, so it closes only the list */
  useEffect(() => {
    if (!open) return;
    const onEsc = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
    const onDown = (e: PointerEvent) => { if (!wrapRef.current?.contains(e.target as Node)) close(false); };
    window.addEventListener('keydown', onEsc, true);
    document.addEventListener('pointerdown', onDown, true);
    return () => { window.removeEventListener('keydown', onEsc, true); document.removeEventListener('pointerdown', onDown, true); };
  }, [open, close]);

  /* place the popover beside the button; corrects for a transformed ancestor */
  const place = useCallback(() => {
    const btn = btnRef.current;
    const pop = popRef.current;
    if (!btn || !pop || sheet) return;
    const r = btn.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const gap = 6;
    const edge = 8;
    pop.style.left = '0px';
    pop.style.top = '0px';
    pop.style.maxHeight = 'none';
    pop.style.minWidth = `${r.width}px`;
    pop.style.width = variant === 'field' ? `${r.width}px` : '';
    const o = pop.getBoundingClientRect();
    const below = vh - r.bottom - gap - edge;
    const above = r.top - gap - edge;
    const want = Math.min(o.height, CAP);
    const up = below < want && above > below;
    const h = Math.max(Math.min(want, up ? above : below), Math.min(want, 120));
    const top = up ? r.top - gap - h : r.bottom + gap;
    /* a compact box in the right half opens toward the left, under its own right edge */
    let left = variant === 'compact' && o.width > r.width && r.left > vw / 2 ? r.right - o.width : r.left;
    if (left + o.width > vw - edge) left = Math.max(edge, vw - edge - o.width);
    pop.style.maxHeight = `${h}px`;
    pop.style.left = `${left - o.left}px`;
    pop.style.top = `${top - o.top}px`;
    pop.dataset.side = up ? 'up' : 'down';
  }, [sheet, variant]);

  useLayoutEffect(() => {
    if (!open) return;
    place();
    if (sheet) return;
    const onMove = (e: Event) => { if (e.target !== listRef.current) place(); };
    window.addEventListener('scroll', onMove, true);
    window.addEventListener('resize', onMove);
    return () => { window.removeEventListener('scroll', onMove, true); window.removeEventListener('resize', onMove); };
  }, [open, sheet, place]);

  /* keep the active option in view inside the list */
  useLayoutEffect(() => {
    if (!open || active < 0) return;
    const list = listRef.current;
    const el = list?.children[active] as HTMLElement | undefined;
    if (!list || !el) return;
    if (el.offsetTop < list.scrollTop) list.scrollTop = el.offsetTop - 4;
    else if (el.offsetTop + el.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = el.offsetTop + el.offsetHeight - list.clientHeight + 4;
  }, [open, active]);

  const optId = (i: number) => `${auto}-o${i}`;
  const cls = ['m-select', `-${variant}`, open ? 'is-open' : '', className || ''].filter(Boolean).join(' ');
  const btnCls = ['m-select__btn', variant === 'field' ? 'm-field__input' : ''].filter(Boolean).join(' ');
  const isInvalid = invalid || props['aria-invalid'] === true || props['aria-invalid'] === 'true';
  const labelledBy = props['aria-labelledby'];

  return (
    <div className={cls} ref={wrapRef}>
      <button ref={btnRef} type="button" id={bid} className={btnCls} role="combobox" disabled={disabled}
        aria-haspopup="listbox" aria-expanded={open} aria-controls={lid}
        aria-activedescendant={open && active >= 0 ? optId(active) : undefined}
        aria-label={props['aria-label']} aria-labelledby={labelledBy}
        aria-describedby={props['aria-describedby']} aria-invalid={isInvalid ? true : undefined} aria-required={required || undefined}
        data-value={cur}
        onClick={() => (open ? close() : openAt(selIdx))} onKeyDown={onKey}
        onBlur={(e) => { if (open && !wrapRef.current?.contains(e.relatedTarget as Node | null)) close(false); }}>
        <span className={['m-select__val', shown ? '' : 'is-empty'].filter(Boolean).join(' ')}>{shown || phText}</span>
        <span className="m-select__chev" aria-hidden="true"><Icon name="chev-d" size="sm" /></span>
      </button>
      {name && <input type="hidden" name={name} value={cur} />}
      {open && sheet && <div className="m-select__scrim" aria-hidden="true" onMouseDown={(e) => e.preventDefault()} onClick={() => close()} />}
      <div ref={popRef} className={['m-select__pop', sheet ? '-sheet' : ''].filter(Boolean).join(' ')} hidden={!open}
        onMouseDown={(e) => e.preventDefault()}>
        {sheet && (
          <div className="m-select__head">
            <span className="m-select__title">{title || phText || 'Choose'}</span>
            <button type="button" className="m-select__close" tabIndex={-1} onClick={() => close()}><Icon name="close" /><span className="sr-only">Close</span></button>
          </div>
        )}
        <ul ref={listRef} id={lid} className="m-select__list" role="listbox" tabIndex={-1}
          aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : props['aria-label']}>
          {items.map((o, i) => (
            <li key={`${o.value}-${i}`} id={optId(i)} role="option" aria-selected={i === selIdx} aria-disabled={o.disabled || undefined}
              className={['m-select__opt', i === active ? 'is-active' : '', o.empty ? 'is-none' : ''].filter(Boolean).join(' ')} data-value={o.value}
              onPointerMove={(e) => { if (e.pointerType === 'mouse' && active !== i && !o.disabled) setActive(i); }}
              onClick={() => pick(i)}>
              <span className="m-select__label">{o.label}</span>
              {i === selIdx && <Icon name="check" size="sm" className="m-select__check" />}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
});

export default Select;
