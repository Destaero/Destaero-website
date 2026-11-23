/* =====================================================================
   Landfall server: saved items (Trips > Saved)
   Flights, stays and places a signed-in customer hearts, in
   public.saved_items. Read and written with the customer's own session,
   so Row Level Security applies as well as the user_id filter.
   - Every payload is checked field by field (codes, dates, bounded
     numbers and strings; a photo is a library name or an https URL) and
     must stay under 3,000 characters (the column allows 4KB).
   - At most MAX_SAVED items an account; the same thing saved twice is
     kept once (unique user, kind and key; inserts skip duplicates).
   - merge: the saves a browser kept signed out join the account once, at
     sign-in, up to the same cap.
   ===================================================================== */
import 'server-only';
import { z } from 'zod';
import { userDb } from '@/server/db/supabase';
import { AppError, conflict } from '@/server/errors';
import { isoDate } from '@/server/bookings/schemas';
import type { SessionUser } from '@/server/auth';
import type { SavedItemRow } from '@/server/db/types';
import { KEY_RE, MAX_SAVED, type AnySaved, type SavedKind } from '@/lib/travel/saved';

const code3 = z.string().regex(/^[A-Z]{3}$/);
const text = (max: number) => z.string().trim().min(1).max(max);
const int = (min: number, max: number) => z.number().int().min(min).max(max);
const cents = int(0, 100_000_000);
const photo = z.string().max(600).refine((s) => /^[a-z0-9-]+\/[a-z0-9-]+$/.test(s) || isHttps(s), 'a library photo or an https URL');
const idLike = (max: number) => z.string().regex(/^[A-Za-z0-9_.:-]+$/).max(max);

function isHttps(s: string): boolean {
  try { return new URL(s).protocol === 'https:'; } catch { return false; }
}

const flight = z.strictObject({
  from: code3, to: code3, fromCity: text(80), toCity: text(80),
  depart: isoDate, ret: isoDate.nullable(),
  adults: int(1, 9), children: int(0, 8), infants: int(0, 4),
  cabin: z.enum(['economy', 'premium_economy', 'business', 'first']),
  airline: z.string().regex(/^[A-Z0-9]{2,3}$/).optional(),
  airlineName: text(80).optional(),
  legs: z.array(z.strictObject({ dep: z.string().regex(/^\d{2}:\d{2}$/), arr: z.string().regex(/^\d{2}:\d{2}$/), plus: int(0, 3), stops: int(0, 6), dur: int(0, 6000) })).max(2).optional(),
  price: cents.optional()
}).refine((p) => !p.ret || p.ret >= p.depart, 'return before departure');

const stay = z.strictObject({
  hotel: idLike(120), name: text(120), place: idLike(100).optional(), cityName: text(80).optional(), area: text(80).optional(),
  stars: int(0, 5).optional(), score: z.number().min(0).max(10).optional(), photo: photo.optional(),
  checkin: isoDate.optional(), checkout: isoDate.optional(),
  adults: int(1, 16).optional(), children: int(0, 16).optional(), ages: z.array(int(0, 17)).max(16).optional(), rooms: int(1, 8).optional(),
  price: cents.optional(), nightly: cents.optional()
}).refine((p) => !p.checkin === !p.checkout && (!p.checkin || p.checkout! > p.checkin), 'check-in and check-out go together');

const place = z.strictObject({ code: code3, city: text(80), country: text(80), photo, place: idLike(100).optional() });

const key = z.string().regex(KEY_RE);
export const savedInput = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('flight'), key, payload: flight }),
  z.strictObject({ kind: z.literal('stay'), key, payload: stay }),
  z.strictObject({ kind: z.literal('destination'), key, payload: place })
]).refine((v) => JSON.stringify(v.payload).length <= 3000, { message: 'too large', path: ['payload'] });
export type SavedInput = z.infer<typeof savedInput>;

export const savedKey = z.strictObject({ kind: z.enum(['flight', 'stay', 'destination']), key });
export const savedMerge = z.strictObject({ items: z.array(savedInput).max(100) });

const view = (r: Pick<SavedItemRow, 'id' | 'kind' | 'item_key' | 'payload' | 'created_at'>): AnySaved =>
  ({ id: r.id, kind: r.kind, key: r.item_key, payload: r.payload, at: r.created_at }) as unknown as AnySaved;
const COLS = 'id, kind, item_key, payload, created_at';

export async function listSaved(u: SessionUser): Promise<AnySaved[]> {
  const db = await userDb();
  const { data, error } = await db.from('saved_items').select(COLS).eq('user_id', u.id).order('created_at', { ascending: false }).limit(MAX_SAVED);
  if (error) throw new Error(`saved_items.list: ${error.message}`);
  return (data ?? []).map(view);
}

async function count(u: SessionUser): Promise<number> {
  const db = await userDb();
  const { count: n, error } = await db.from('saved_items').select('id', { count: 'exact', head: true }).eq('user_id', u.id);
  if (error) throw new Error(`saved_items.count: ${error.message}`);
  return n ?? 0;
}

/* the same thing saved again answers with the row already kept */
export async function addSaved(u: SessionUser, v: SavedInput): Promise<AnySaved> {
  const db = await userDb();
  const { data: had } = await db.from('saved_items').select(COLS).eq('user_id', u.id).eq('kind', v.kind).eq('item_key', v.key).maybeSingle();
  if (had) return view(had);
  if ((await count(u)) >= MAX_SAVED) throw conflict('too_many_saved', { max: MAX_SAVED });
  const { data, error } = await db.from('saved_items')
    .upsert({ user_id: u.id, kind: v.kind, item_key: v.key, payload: v.payload }, { onConflict: 'user_id,kind,item_key', ignoreDuplicates: true })
    .select(COLS);
  if (error) throw new Error(`saved_items.insert: ${error.message}`);
  if (data?.[0]) return view(data[0]);
  const { data: again } = await db.from('saved_items').select(COLS).eq('user_id', u.id).eq('kind', v.kind).eq('item_key', v.key).maybeSingle();
  if (!again) throw new AppError('not_saved', 409);
  return view(again);
}

export async function removeSaved(u: SessionUser, kind: SavedKind, itemKey: string): Promise<void> {
  const db = await userDb();
  const { error } = await db.from('saved_items').delete().eq('user_id', u.id).eq('kind', kind).eq('item_key', itemKey);
  if (error) throw new Error(`saved_items.delete: ${error.message}`);
}

/* a browser's signed-out saves join the account: duplicates skipped, newest kept first, the cap respected */
export async function mergeSaved(u: SessionUser, items: SavedInput[]): Promise<{ items: AnySaved[]; added: number }> {
  const room = MAX_SAVED - (await count(u));
  const seen = new Set<string>();
  const fresh = items.filter((v) => { const k = `${v.kind}:${v.key}`; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, Math.max(0, room));
  let added = 0;
  if (fresh.length) {
    const db = await userDb();
    const { data, error } = await db.from('saved_items')
      .upsert(fresh.map((v) => ({ user_id: u.id, kind: v.kind, item_key: v.key, payload: v.payload })), { onConflict: 'user_id,kind,item_key', ignoreDuplicates: true })
      .select('id');
    if (error) throw new Error(`saved_items.merge: ${error.message}`);
    added = data?.length ?? 0;
  }
  return { items: await listSaved(u), added };
}
