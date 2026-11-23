/* =====================================================================
   Landfall server: find a booking by its reference and email
   Trips > "Find your booking". A visitor gives the 6-character booking
   reference and the email the booking was made with; when both match:
   - a booking made signed out: the answer carries its guest key, which
     opens the existing guest view (/confirmation/<ref>, the same view
     the confirmation email links to);
   - a booking in an account: its owner (or an admin) is sent to it; anyone
     else is asked to sign in to that account. No guest key is handed out
     for an account's booking.
   Anything else (no such reference, another email, a checkout that never
   completed) gets the same "not found", so neither half can be probed on
   its own. The emails are compared as keyed hashes in constant time, and
   a hash is compared even when the reference doesn't exist. The route
   rate-limits by visitor and by reference.
   ===================================================================== */
import 'server-only';
import { adminDb } from '@/server/db/supabase';
import { guestKeyFor, hmacSha256Hex, safeEqual, sha256 } from '@/server/crypto';
import type { SessionUser } from '@/server/auth';

export type Lookup =
  | { found: false }
  | { found: true; reference: string; access: 'owner' }
  | { found: true; reference: string; access: 'sign-in' }
  | { found: true; reference: string; access: 'guest'; key: string };

/* the statuses My bookings and the confirmation page show: a checkout that never completed isn't a booking */
const SHOWN = new Set(['processing', 'confirmed', 'cancelled']);
const normal = (email: string) => email.trim().toLowerCase();
const tag = (email: string) => hmacSha256Hex('landfall-booking-lookup', normal(email));

export async function lookupBooking(reference: string, email: string, user: SessionUser | null): Promise<Lookup> {
  const ref = reference.toUpperCase();
  const { data: b } = await adminDb().from('bookings')
    .select('id, reference, user_id, status, contact_email, guest_token_hash')
    .eq('reference', ref).maybeSingle();
  /* compared whether or not the reference exists, so the time taken doesn't say which half was wrong */
  const same = safeEqual(tag(email), tag(b?.contact_email ?? 'no-booking@invalid'));
  if (!b || !same || !SHOWN.has(b.status)) return { found: false };
  if (b.user_id) {
    if (user && (user.id === b.user_id || user.role === 'admin')) return { found: true, reference: b.reference, access: 'owner' };
    return { found: true, reference: b.reference, access: 'sign-in' };
  }
  /* a guest booking whose key was revoked (the hash cleared) can't be opened this way */
  const key = guestKeyFor(b.id);
  if (!b.guest_token_hash || !safeEqual(sha256(key), b.guest_token_hash)) return { found: false };
  return { found: true, reference: b.reference, access: 'guest', key };
}
