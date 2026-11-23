/* =====================================================================
   Landfall server: accounts (Supabase Auth)
   Registration, sign in and out, forgot and reset password, profile,
   password change, account deletion and saved travelers. Sessions are
   Supabase's cookies (set through @supabase/ssr in the route handler).
   - Answers never say whether an email has an account (forgot password,
     sign up), so addresses can't be harvested.
   - Changing the password or deleting the account needs the current
     password, checked with a throwaway client that keeps no session.
   - Bookings made signed out with a confirmed email join the account at
     sign in (claim_guest_bookings).
   - Deleting an account keeps its bookings (legal and accounting records)
     but detaches them from the deleted user.
   ===================================================================== */
import 'server-only';
import { cookies } from 'next/headers';
import { createClient } from '@supabase/supabase-js';
import { RECOVERY_COOKIE, RECOVERY_TTL_S, recoveryToken, recoveryValid, seal, unseal } from '@/server/crypto';
import { adminDb, userDb } from '@/server/db/supabase';
import { ConfigError, appOrigin, env, need } from '@/server/env';
import { AppError, conflict } from '@/server/errors';
import { log } from '@/server/log';
import type { SessionUser } from '@/server/auth';
import type { AccountDetailsRow, SavedTravelerRow } from '@/server/db/types';
import type { AccountDetailsPatch, GENDERS, SEATS } from '@/server/validation';

export type AccountView = { id: string; email: string; firstName: string; lastName: string; phone: string; role: string; emailPending?: string | null };

/* Supabase auth errors as the site's codes */
function authError(e: { code?: string; status?: number; message?: string }): AppError {
  const c = e.code ?? '';
  if (c === 'invalid_credentials') return new AppError('mismatch', 401);
  if (c === 'email_not_confirmed') return new AppError('email_not_confirmed', 403);
  if (c === 'over_request_rate_limit' || c === 'over_email_send_rate_limit' || e.status === 429) return new AppError('too_many_requests', 429, undefined, { retry_after: 60 });
  if (c === 'weak_password') return new AppError('weak_password', 422);
  if (c === 'same_password') return new AppError('same_password', 422);
  if (c === 'user_already_exists' || c === 'email_exists') return new AppError('email_taken', 409);
  if (c === 'session_not_found' || c === 'refresh_token_not_found' || c === 'session_expired') return new AppError('unauthorized', 401);
  log.warn('auth.error', { code: c, status: e.status, message: e.message });
  return new AppError('auth_failed', 400);
}

/* Whether Supabase confirms every new email by itself ("Confirm email" switched off, as while the
   built-in mailer can't reach customers). Then email_confirmed_at proves nothing, and linking guest
   bookings by email would hand them to anyone who signs up with that address. Asked from the project's
   public auth settings, kept 5 minutes; when the answer can't be had, assume yes (fail closed). */
let autoConfirm: { value: boolean; at: number } | null = null;
async function emailsAutoConfirmed(): Promise<boolean> {
  if (autoConfirm && Date.now() - autoConfirm.at < 5 * 60 * 1000) return autoConfirm.value;
  let value = true;
  try {
    const e = env();
    const res = await fetch(`${e.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: e.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '' }, signal: AbortSignal.timeout(4000) });
    if (res.ok) value = (await res.json()).mailer_autoconfirm !== false;
  } catch (err) { log.warn('auth.settings_unavailable', { error: err }); }
  autoConfirm = { value, at: Date.now() };
  return value;
}

/* proven: the address was confirmed through a link sent to it (or the project confirms nothing by itself) */
async function claimGuest(userId: string, email: string | undefined, confirmed: boolean, proven = false): Promise<void> {
  if (!email || !confirmed) return;
  if (!proven && await emailsAutoConfirmed()) { log.info('auth.claim_skipped_autoconfirm', { userId }); return; }
  const { data, error } = await adminDb().rpc('claim_guest_bookings', { p_user: userId, p_email: email });
  if (error) log.warn('auth.claim_guest', { error: error.message });
  else if (data) log.info('auth.claimed_guest_bookings', { userId, count: data });
}

export async function signIn(email: string, password: string): Promise<void> {
  const sb = await userDb();
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw authError(error);
  await claimGuest(data.user.id, data.user.email, !!data.user.email_confirmed_at);
}

/* answers the same whether or not the address already has an account */
export async function signUp(v: { firstName: string; lastName: string; email: string; password: string }): Promise<{ confirmEmail: boolean }> {
  const sb = await userDb();
  const { data, error } = await sb.auth.signUp({
    email: v.email, password: v.password,
    options: { data: { first_name: v.firstName, last_name: v.lastName }, emailRedirectTo: `${appOrigin()}/auth/confirm?next=/bookings` }
  });
  if (error && error.code !== 'user_already_exists' && error.code !== 'email_exists') throw authError(error);
  return { confirmEmail: !data?.session };
}

export async function signOut(): Promise<void> {
  const sb = await userDb();
  await sb.auth.signOut({ scope: 'local' });
}

export async function forgotPassword(email: string): Promise<void> {
  const sb = await userDb();
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${appOrigin()}/auth/confirm?next=/reset-password` });
  /* rate limits are reported; "no such user" never is */
  if (error && (error.status === 429 || error.code?.startsWith('over_'))) throw authError(error);
  if (error) log.warn('auth.forgot', { code: error.code });
}

/* Only in the session /auth/confirm opened from a password-recovery email, within 15 minutes:
   any other session must use changePassword, which asks for the current password. */
export async function resetPassword(password: string): Promise<void> {
  const sb = await userDb();
  const { data } = await sb.auth.getClaims();
  const store = await cookies();
  const userId = data?.claims?.sub as string | undefined;
  if (!userId || !recoveryValid(store.get(RECOVERY_COOKIE)?.value, userId)) throw new AppError('link_expired', 401);
  const { error } = await sb.auth.updateUser({ password });
  if (error) throw authError(error);
  store.delete(RECOVERY_COOKIE);
}

/* the email link from Supabase (sign-up confirmation, password recovery, email change) */
export async function confirmEmailLink(tokenHash: string, type: 'email' | 'recovery' | 'email_change' | 'signup' | 'invite'): Promise<boolean> {
  const sb = await userDb();
  const { data, error } = await sb.auth.verifyOtp({ token_hash: tokenHash, type });
  if (error || !data.user) { log.info('auth.link_invalid', { type, code: error?.code }); return false; }
  if (type === 'email' || type === 'signup') await claimGuest(data.user.id, data.user.email, true, true);
  if (type === 'recovery') {
    (await cookies()).set(RECOVERY_COOKIE, recoveryToken(data.user.id), {
      httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: RECOVERY_TTL_S
    });
  }
  return true;
}

export function accountView(u: SessionUser, emailPending?: string | null): AccountView {
  return { id: u.id, email: u.email, firstName: u.firstName, lastName: u.lastName, phone: u.phone, role: u.role, emailPending: emailPending ?? null };
}

export async function updateProfile(u: SessionUser, v: { firstName: string; lastName: string; phone: string; email?: string }): Promise<{ emailPending: string | null }> {
  const sb = await userDb();
  const { error } = await sb.from('profiles').update({ first_name: v.firstName, last_name: v.lastName, phone: v.phone }).eq('id', u.id);
  if (error) throw new Error(`profiles.update: ${error.message}`);
  if (v.email && v.email.toLowerCase() !== u.email.toLowerCase()) {
    const { error: e2 } = await sb.auth.updateUser({ email: v.email }, { emailRedirectTo: `${appOrigin()}/auth/confirm?next=/account` });
    if (e2) throw authError(e2);
    return { emailPending: v.email };
  }
  return { emailPending: null };
}

/* checks a password without touching the visitor's session */
async function passwordMatches(email: string, password: string): Promise<boolean> {
  const probe = createClient(need('NEXT_PUBLIC_SUPABASE_URL', 'auth'), need('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', 'auth'), {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });
  const { error } = await probe.auth.signInWithPassword({ email, password });
  if (error) {
    if (error.code === 'invalid_credentials') return false;
    throw authError(error);
  }
  await probe.auth.signOut({ scope: 'local' });
  return true;
}

export async function changePassword(u: SessionUser, current: string, next: string): Promise<void> {
  if (!(await passwordMatches(u.email, current))) throw new AppError('mismatch', 401);
  const sb = await userDb();
  const { error } = await sb.auth.updateUser({ password: next });
  if (error) throw authError(error);
}

export async function deleteAccount(u: SessionUser, password: string): Promise<void> {
  if (!(await passwordMatches(u.email, password))) throw new AppError('mismatch', 401);
  const { error } = await adminDb().auth.admin.deleteUser(u.id);
  if (error) throw new Error(`auth.delete_user: ${error.message}`);
  const sb = await userDb();
  await sb.auth.signOut({ scope: 'local' });
  log.info('account.deleted', { userId: u.id });
}

/* ---------- saved travelers ---------- */
export type TravelerInput = { title: string; given: string; family: string; bornOn: string; gender: 'm' | 'f'; type: 'adult' | 'child' | 'infant' };
export type TravelerView = TravelerInput & { id: string };
const MAX_TRAVELERS = 20;
const travelerView = (r: SavedTravelerRow): TravelerView => ({ id: r.id, title: r.title, given: r.given_name, family: r.family_name, bornOn: r.born_on, gender: r.gender, type: r.passenger_type });
const travelerRow = (t: TravelerInput) => ({ title: t.title, given_name: t.given, family_name: t.family, born_on: t.bornOn, gender: t.gender, passenger_type: t.type });

export async function listTravelers(u: SessionUser): Promise<TravelerView[]> {
  const sb = await userDb();
  const { data, error } = await sb.from('saved_travelers').select('*').eq('user_id', u.id).order('created_at');
  if (error) throw new Error(`saved_travelers.list: ${error.message}`);
  return (data ?? []).map(travelerView);
}
export async function addTraveler(u: SessionUser, t: TravelerInput): Promise<TravelerView> {
  const sb = await userDb();
  const { count } = await sb.from('saved_travelers').select('id', { count: 'exact', head: true }).eq('user_id', u.id);
  if ((count ?? 0) >= MAX_TRAVELERS) throw conflict('too_many_travelers', { max: MAX_TRAVELERS });
  const { data, error } = await sb.from('saved_travelers').insert({ user_id: u.id, ...travelerRow(t) }).select('*').single();
  if (error) throw new Error(`saved_travelers.insert: ${error.message}`);
  return travelerView(data);
}
export async function updateTraveler(u: SessionUser, id: string, t: TravelerInput): Promise<TravelerView> {
  const sb = await userDb();
  const { data, error } = await sb.from('saved_travelers').update(travelerRow(t)).eq('id', id).eq('user_id', u.id).select('*').maybeSingle();
  if (error) throw new Error(`saved_travelers.update: ${error.message}`);
  if (!data) throw new AppError('not_found', 404);
  return travelerView(data);
}
export async function removeTraveler(u: SessionUser, id: string): Promise<void> {
  const sb = await userDb();
  const { error } = await sb.from('saved_travelers').delete().eq('id', id).eq('user_id', u.id);
  if (error) throw new Error(`saved_travelers.delete: ${error.message}`);
}

/* ---------- the fuller profile (round 6): account_details ----------
   One row per account. `details` (jsonb) holds the plain preferences; the identity numbers
   (passport, Known Traveler Number, Redress) are sealed together with AES-256-GCM into
   `sensitive_enc`, bound to the account by the AAD, and only their last few characters ever
   leave the server. Rows go with the profile when the account is deleted (on delete cascade).
   Writes read the row, merge the blocks sent and write back only if nobody wrote in between
   (updated_at), so two quick saves from two tabs can't undo each other. */
type Gender = (typeof GENDERS)[number];
type Seat = (typeof SEATS)[number];
type Emergency = { name: string; phone: string; relation: string };
type Address = { line1: string; line2: string; city: string; region: string; postcode: string; country: string };
type HomeAirport = { code: string; name: string; city: string };
type Loyalty = { airline: string; number: string };
type Comms = { reminders: boolean; checkin: boolean };
type StoredDetails = {
  bornOn?: string; gender?: Gender; genderSelf?: string; accessibility?: string;
  emergency?: Emergency; address?: Address;
  nationality?: string; passportCountry?: string; passportExpires?: string;
  seat?: Seat; homeAirport?: HomeAirport; loyalty?: Loyalty[]; comms?: Comms;
};
type Sealed = { passport?: string; ktn?: string; redress?: string };

export type AccountDetailsView = {
  bornOn: string | null; gender: Gender | null; genderSelf: string | null; accessibility: string | null;
  emergency: Emergency | null; address: Address | null;
  nationality: string | null;
  /* numberEnding: the last characters only (never more than half the number) */
  passport: { country: string | null; expiresOn: string | null; numberEnding: string | null };
  security: { ktnEnding: string | null; redressEnding: string | null };
  seat: Seat | null; homeAirport: HomeAirport | null;
  loyalty: Loyalty[];
  comms: Comms;
};
export type AccountSummary = { memberSince: string | null; trips: number; saved: number };

const COMMS_DEFAULT: Comms = { reminders: true, checkin: true };
const MAX_DETAILS_CHARS = 12000; /* the column allows under 16 KB */
const sealAad = (userId: string) => `account-details:${userId}`;
const ending = (v?: string) => (v ? v.slice(-Math.min(4, Math.floor(v.length / 2))) : null);

function storedOf(row: AccountDetailsRow | null): StoredDetails {
  const d = row?.details;
  return d && typeof d === 'object' && !Array.isArray(d) ? (d as StoredDetails) : {};
}
function sealedOf(row: AccountDetailsRow | null): Sealed {
  if (!row?.sensitive_enc) return {};
  try {
    return unseal<Sealed>(row.sensitive_enc, sealAad(row.user_id));
  } catch (e) {
    if (e instanceof ConfigError) throw e;
    log.warn('account_details.unseal_failed', { userId: row.user_id });
    return {};
  }
}

function detailsView(d: StoredDetails, s: Sealed): AccountDetailsView {
  return {
    bornOn: d.bornOn ?? null, gender: d.gender ?? null, genderSelf: d.gender === 'self' ? d.genderSelf ?? null : null, accessibility: d.accessibility ?? null,
    emergency: d.emergency ?? null, address: d.address ?? null,
    nationality: d.nationality ?? null,
    passport: { country: d.passportCountry ?? null, expiresOn: d.passportExpires ?? null, numberEnding: ending(s.passport) },
    security: { ktnEnding: ending(s.ktn), redressEnding: ending(s.redress) },
    seat: d.seat ?? null, homeAirport: d.homeAirport ?? null,
    loyalty: d.loyalty ?? [],
    comms: { ...COMMS_DEFAULT, ...d.comms }
  };
}

/* the blocks sent replace the saved ones; empty values are left out of the row */
function applyDetails(d: StoredDetails, s: Sealed, p: AccountDetailsPatch): { details: StoredDetails; sealed: Sealed; sealedChanged: boolean } {
  const next: StoredDetails = { ...d };
  const sealed: Sealed = { ...s };
  let sealedChanged = false;
  const put = <K extends keyof StoredDetails>(k: K, v: StoredDetails[K] | '' | null | undefined) => {
    if (v === undefined || v === null || v === '') delete next[k]; else next[k] = v;
  };
  const secret = (k: keyof Sealed, v: string | null | undefined) => {
    if (v === undefined) return;
    sealedChanged = true;
    if (v === null) delete sealed[k]; else sealed[k] = v;
  };
  if (p.basic) {
    put('bornOn', p.basic.bornOn);
    put('gender', p.basic.gender);
    put('genderSelf', p.basic.gender === 'self' ? p.basic.genderSelf : '');
    put('accessibility', p.basic.accessibility);
  }
  if (p.emergency !== undefined) put('emergency', p.emergency);
  if (p.address !== undefined) put('address', p.address);
  if (p.documents) {
    put('nationality', p.documents.nationality);
    put('passportCountry', p.documents.passportCountry);
    put('passportExpires', p.documents.passportExpires);
    secret('passport', p.documents.passportNumber);
  }
  if (p.security) { secret('ktn', p.security.ktn); secret('redress', p.security.redress); }
  if (p.flight) { put('seat', p.flight.seat); put('homeAirport', p.flight.homeAirport); }
  if (p.loyalty !== undefined) {
    const seen = new Set<string>();
    const list = p.loyalty.filter((l) => { const k = `${l.airline.toLowerCase()}|${l.number}`; if (seen.has(k)) return false; seen.add(k); return true; });
    put('loyalty', list.length ? list : null);
  }
  if (p.comms) put('comms', p.comms);
  return { details: next, sealed, sealedChanged };
}

export async function getAccountDetails(u: SessionUser): Promise<{ details: AccountDetailsView; summary: AccountSummary }> {
  const sb = await userDb();
  const [row, profile, trips, saved] = await Promise.all([
    sb.from('account_details').select('*').eq('user_id', u.id).maybeSingle(),
    sb.from('profiles').select('created_at').eq('id', u.id).maybeSingle(),
    sb.from('bookings').select('id', { count: 'exact', head: true }).eq('user_id', u.id).eq('status', 'confirmed'),
    sb.from('saved_items').select('id', { count: 'exact', head: true }).eq('user_id', u.id)
  ]);
  if (row.error) throw new Error(`account_details.read: ${row.error.message}`);
  /* the counts are a courtesy: a failure shows 0 rather than failing the page */
  if (trips.error || saved.error) log.warn('account.summary_counts', { trips: trips.error?.message, saved: saved.error?.message });
  return {
    details: detailsView(storedOf(row.data), sealedOf(row.data)),
    summary: { memberSince: profile.data?.created_at ?? null, trips: trips.count ?? 0, saved: saved.count ?? 0 }
  };
}

/* round 7: the whole passport number saved in an account, for checkout only (server/bookings/checkout.ts puts it
   into the airline booking when the travelers form chose "the passport saved in your account"). It is never
   sent to the browser; the form only ever shows its last characters. */
export async function accountPassportNumber(userId: string): Promise<string | null> {
  const { data, error } = await adminDb().from('account_details').select('*').eq('user_id', userId).maybeSingle();
  if (error) throw new Error(`account_details.read: ${error.message}`);
  return sealedOf(data).passport ?? null;
}

export async function updateAccountDetails(u: SessionUser, patch: AccountDetailsPatch): Promise<AccountDetailsView> {
  const sb = await userDb();
  for (let attempt = 0; attempt < 3; attempt++) {
    const { data: row, error } = await sb.from('account_details').select('*').eq('user_id', u.id).maybeSingle();
    if (error) throw new Error(`account_details.read: ${error.message}`);
    const { details, sealed, sealedChanged } = applyDetails(storedOf(row), sealedOf(row), patch);
    if (JSON.stringify(details).length > MAX_DETAILS_CHARS) throw new AppError('too_large', 413);
    const enc = Object.keys(sealed).length ? seal(sealed, sealAad(u.id)) : null;
    if (!row) {
      const { error: e } = await sb.from('account_details').insert({ user_id: u.id, details, sensitive_enc: enc });
      if (!e) return detailsView(details, sealed);
      if (e.code !== '23505') throw new Error(`account_details.insert: ${e.message}`);
      continue; /* another save made the row first: merge onto it */
    }
    const change = sealedChanged ? { details, sensitive_enc: enc } : { details };
    const { data, error: e } = await sb.from('account_details').update(change).eq('user_id', u.id).eq('updated_at', row.updated_at).select('user_id');
    if (e) throw new Error(`account_details.update: ${e.message}`);
    if (data?.length) return detailsView(details, sealed);
  }
  throw conflict('busy');
}

