/* =====================================================================
   Landfall (working name, a placeholder): Back closes full-screen sheets
   Below 1025px a sheet (filters, sort, the search fields, currency, the
   menu) looks like a new page, so the phone Back button must close it
   rather than leave the page. Each open sheet adds one history entry for
   the same URL; Back pops it and closes the top sheet. Closing a sheet any
   other way (X, Done, Escape) takes its entry back off, so entries never
   pile up. When a sheet closes because the visitor is leaving the page
   (a menu link, a search), call sheetNavigating() first: the entry is then
   left in place instead of going back, which would fight the navigation.
   Usage: useSheetBack(open && phone, () => setOpen(false));
   ===================================================================== */
'use client';
import { useEffect, useRef } from 'react';

type Entry = { id: number; close: () => void };
const stack: Entry[] = [];
let depth = 0; /* our entries above the page's own entry */
let ignore = 0; /* pops we caused ourselves */
let navigating = false;
let timer = 0;
let listening = false;
let pageHref = '';
let seq = 0;

function onPop() {
  if (ignore > 0) { ignore -= 1; return; }
  if (!depth) return;
  depth -= 1;
  const top = stack[stack.length - 1];
  top?.close();
}

function reconcile() {
  timer = 0;
  if (typeof window === 'undefined') return;
  /* the page changed under us (a link inside a sheet): forget the entries */
  const want = stack.length;
  if (want < depth && (navigating || window.location.href !== pageHref)) { navigating = false; depth = want; return; }
  navigating = false;
  if (want > depth) {
    if (!depth) pageHref = window.location.href;
    while (depth < want) { window.history.pushState({ ...(window.history.state || {}), lfSheet: depth + 1 }, ''); depth += 1; }
  } else if (want < depth) {
    const n = depth - want;
    depth = want;
    ignore += 1;
    window.history.go(-n);
  }
}

function schedule() {
  if (!listening) { window.addEventListener('popstate', onPop); listening = true; }
  if (!timer) timer = window.setTimeout(reconcile, 0);
}

/* Call just before a sheet closes because of a navigation (a link, a search). */
export function sheetNavigating() { if (depth || stack.length) navigating = true; }

export function useSheetBack(active: boolean, onClose: () => void) {
  const cb = useRef(onClose);
  useEffect(() => { cb.current = onClose; });
  useEffect(() => {
    if (!active) return;
    const entry: Entry = { id: (seq += 1), close: () => cb.current() };
    stack.push(entry);
    schedule();
    return () => {
      const i = stack.indexOf(entry);
      if (i >= 0) stack.splice(i, 1);
      schedule();
    };
  }, [active]);
}
