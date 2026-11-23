'use client';
/* =====================================================================
   Landfall: saved items in the browser (Trips > Saved)
   One store for every heart on the site and the Saved list:
   - signed in: the account's list (GET /api/saved); a heart saves or
     removes at once and the server follows (POST, DELETE). If the server
     refuses, the heart goes back and a toast says so.
   - signed out: kept in this browser (localStorage "lf.saved", at most
     MAX_LOCAL), with a gentle line to sign in and keep them everywhere.
     At the next sign-in they join the account once (POST
     /api/saved/merge), then leave the browser.
   One request per thing at a time, so a fast double tap can't leave the
   heart and the account disagreeing.
   Hooks: useSaved() (the whole list), useSavedCount() (for the header
   menu), isSaved(kind, key) and toggleSaved(...).
   ===================================================================== */
import { useEffect, useSyncExternalStore } from 'react';
import { api } from '@/lib/api';
import { useSession } from '@/lib/session';
import { toast } from '@/lib/client';
import { KEY_RE, MAX_LOCAL, type AnySaved, type SavedKind, type SavedPayload } from '@/lib/travel/saved';

export type SavedState = { ready: boolean; owner: string | null; items: AnySaved[]; failed?: boolean };

const LOCAL_KEY = 'lf.saved';
const NOTE_KEY = 'lf.saved.note';
const KINDS = new Set<SavedKind>(['flight', 'stay', 'destination']);
const EMPTY: SavedState = { ready: false, owner: null, items: [] };

let state: SavedState = EMPTY;
const listeners = new Set<() => void>();
const pending = new Set<string>();
function set(next: SavedState) { state = next; listeners.forEach((l) => l()); }
const same = (x: AnySaved, kind: SavedKind, key: string) => x.kind === kind && x.key === key;

/* ---- this browser's saves ---- */
function readLocal(): AnySaved[] {
  try {
    const list = JSON.parse(window.localStorage.getItem(LOCAL_KEY) || '[]') as AnySaved[];
    return Array.isArray(list)
      ? list.filter((x) => x && KINDS.has(x.kind) && typeof x.key === 'string' && KEY_RE.test(x.key) && x.payload && typeof x.payload === 'object' && typeof x.at === 'string').slice(0, MAX_LOCAL)
      : [];
  } catch { return []; }
}
function writeLocal(items: AnySaved[]) {
  try { window.localStorage.setItem(LOCAL_KEY, JSON.stringify(items.slice(0, MAX_LOCAL).map(({ kind, key, payload, at }) => ({ kind, key, payload, at })))); } catch { /* blocked: kept for this visit only */ }
}
function clearLocal() { try { window.localStorage.removeItem(LOCAL_KEY); } catch { /* blocked */ } }

/* ---- following the session ---- */
let syncedFor: string | null | undefined;
let seq = 0;
const strip = (x: AnySaved) => ({ kind: x.kind, key: x.key, payload: x.payload });

async function sync(owner: string | null, force = false) {
  if (syncedFor === owner && !force) return;
  syncedFor = owner;
  const mine = ++seq;
  if (!owner) { set({ ready: true, owner: null, items: readLocal() }); return; }
  set({ ready: false, owner, items: [] });
  const local = readLocal();
  if (local.length) {
    const r = await api<{ items: AnySaved[]; added: number }>('/api/saved/merge', { method: 'POST', body: { items: local.map(strip) } });
    if (mine !== seq) return;
    if (!r.error) {
      clearLocal();
      if (r.data.added) toast(r.data.added === 1 ? 'Your save from this device is now in your account' : `${r.data.added} saves from this device are now in your account`);
      set({ ready: true, owner, items: r.data.items });
      return;
    }
    /* a save the server won't take (an old shape): the rest still join one by one */
    if (r.error.status === 422) {
      for (const x of local) await api('/api/saved', { method: 'POST', body: strip(x) });
      clearLocal();
    }
  }
  const r = await api<{ items: AnySaved[] }>('/api/saved');
  if (mine !== seq) return;
  set(r.error ? { ready: true, owner, items: [], failed: true } : { ready: true, owner, items: r.data.items });
}

export function reloadSaved() { if (syncedFor !== undefined) void sync(syncedFor, true); }

let watching = false;
function subscribe(l: () => void) {
  listeners.add(l);
  if (!watching && typeof window !== 'undefined') {
    watching = true;
    /* another tab saved or removed something while signed out */
    window.addEventListener('storage', (e) => { if (e.key === LOCAL_KEY && state.ready && !state.owner) set({ ...state, items: readLocal() }); });
  }
  return () => { listeners.delete(l); };
}

export function useSaved(): SavedState {
  const session = useSession();
  const owner = session.status === 'ready' ? (session.user?.id ?? null) : undefined;
  useEffect(() => { if (owner !== undefined) void sync(owner); }, [owner]);
  return useSyncExternalStore(subscribe, () => state, () => EMPTY);
}
export function useSavedCount(): number { return useSaved().items.length; }
export function isSaved(kind: SavedKind, key: string): boolean { return state.items.some((x) => same(x, kind, key)); }
export function isPending(kind: SavedKind, key: string): boolean { return pending.has(`${kind}:${key}`); }

/* ---- save and remove ---- */
function signedOutNote(): string {
  let shown = false;
  try { shown = window.sessionStorage.getItem(NOTE_KEY) === '1'; window.sessionStorage.setItem(NOTE_KEY, '1'); } catch { /* blocked */ }
  return shown ? 'Saved to Trips' : 'Saved on this device. Sign in to keep your saves on every device.';
}

/* returns whether the thing is saved afterwards */
export async function toggleSaved<K extends SavedKind>(kind: K, key: string, payload: SavedPayload[K]): Promise<boolean> {
  const id = `${kind}:${key}`;
  if (!state.ready || pending.has(id)) return isSaved(kind, key);
  const had = state.items.find((x) => same(x, kind, key));

  if (!state.owner) {
    if (had) { const next = state.items.filter((x) => x !== had); set({ ...state, items: next }); writeLocal(next); toast('Removed from saved'); return false; }
    if (state.items.length >= MAX_LOCAL) { toast(`This device keeps ${MAX_LOCAL} saves. Sign in to keep more, or remove one first.`); return false; }
    const next = [{ kind, key, payload, at: new Date().toISOString() } as AnySaved, ...state.items];
    set({ ...state, items: next }); writeLocal(next);
    toast(signedOutNote(), { ms: 7000 });
    return true;
  }

  pending.add(id);
  try {
    if (had) {
      set({ ...state, items: state.items.filter((x) => x !== had) });
      const r = await api(`/api/saved?${new URLSearchParams({ kind, key })}`, { method: 'DELETE' });
      if (r.error) {
        if (!isSaved(kind, key)) set({ ...state, items: [had, ...state.items].sort((a, b) => b.at.localeCompare(a.at)) });
        toast(r.error.status === 401 ? 'You’re signed out. Sign in again to change your saves.' : 'We couldn’t remove that. Check your connection and try again.');
        return true;
      }
      toast('Removed from saved');
      return false;
    }
    const item = { kind, key, payload, at: new Date().toISOString() } as AnySaved;
    set({ ...state, items: [item, ...state.items] });
    const r = await api<{ item: AnySaved }>('/api/saved', { method: 'POST', body: { kind, key, payload } });
    if (r.error) {
      set({ ...state, items: state.items.filter((x) => x !== item) });
      toast(r.error.code === 'too_many_saved' ? 'You’ve saved 200 things, the most an account keeps. Remove one to save another.'
        : r.error.status === 401 ? 'You’re signed out. Sign in again to save.'
          : 'We couldn’t save that. Check your connection and try again.');
      return false;
    }
    set({ ...state, items: state.items.map((x) => (x === item ? r.data.item : x)) });
    toast('Saved to Trips');
    return true;
  } finally {
    pending.delete(id);
  }
}
