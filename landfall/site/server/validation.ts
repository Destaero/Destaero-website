/* =====================================================================
   Landfall server: shared input rules for account routes
   ===================================================================== */
import 'server-only';
import { z } from 'zod';
import { isoDate, phone as requiredPhone } from '@/server/bookings/schemas';
import { isCountryCode } from '@/lib/data/countries';

export const email = z.email().max(254).transform((s) => s.trim().toLowerCase());
/* 8 characters at least (the forms say so); 72 at most (the bcrypt limit Supabase Auth hashes with) */
export const password = z.string().min(8, 'at least 8 characters').max(72, '72 characters at most');
export const personName = z.string().trim().min(1).max(60);
/* optional phone: empty, or international form after removing spaces and punctuation */
export const optionalPhone = z.string().trim().max(32)
  .transform((s) => (s ? s.replace(/[\s().\-]/g, '').replace(/^00/, '+') : ''))
  .pipe(z.union([z.literal(''), z.string().regex(/^\+[1-9]\d{6,14}$/, 'use the international format, starting with + and the country code')]));

export const traveler = z.object({
  title: z.string().trim().toLowerCase().pipe(z.enum(['mr', 'ms', 'mrs', 'miss', 'dr'])),
  given: z.string().trim().min(1).max(40),
  family: z.string().trim().min(1).max(40),
  bornOn: isoDate,
  gender: z.enum(['m', 'f']),
  type: z.enum(['adult', 'child', 'infant']).default('adult')
});

/* ---------- round 6: the fuller profile (PATCH /api/account/details) ----------
   Every block is optional; a block sent replaces what was saved for it, null clears it.
   Identity numbers (passport, Known Traveler Number, Redress): leave out to keep the saved one,
   null to remove it, a string to replace it. They are sealed on the server and never sent back. */
/* a calendar date that exists (Date.parse rolls 31 February over into March) */
const realDate = isoDate.refine((s) => { const t = Date.parse(`${s}T00:00:00Z`); return !Number.isNaN(t) && new Date(t).toISOString().slice(0, 10) === s; }, 'not a date');
const todayIso = () => new Date().toISOString().slice(0, 10);
/* one line of text: inner runs of spaces folded, trimmed, then the length checked */
const line = (max: number) => z.string().max(max * 2).transform((s) => s.replace(/\s+/g, ' ').trim()).pipe(z.string().max(max));
const needLine = (max: number) => line(max).pipe(z.string().min(1, 'required'));
const country = z.string().trim().toUpperCase().refine((c) => isCountryCode(c), 'unknown country');
const optCountry = z.string().trim().toUpperCase().refine((c) => c === '' || isCountryCode(c), 'unknown country');
const idNumber = (re: RegExp) => z.union([
  z.null(),
  z.string().max(40).transform((s) => s.replace(/[\s-]/g, '').toUpperCase()).pipe(z.string().regex(re, 'letters and digits only'))
]).optional();

export const GENDERS = ['woman', 'man', 'nonbinary', 'self', 'undisclosed'] as const;
export const SEATS = ['window', 'aisle', 'any'] as const;
export const MAX_LOYALTY = 10;

export const accountDetailsPatch = z.object({
  basic: z.object({
    bornOn: z.union([z.literal(''), realDate.refine((s) => s >= '1900-01-01' && s < todayIso(), 'a date in the past')]),
    gender: z.union([z.literal(''), z.enum(GENDERS)]),
    genderSelf: line(40).default(''),
    accessibility: z.string().max(600).transform((s) => s.trim()).pipe(z.string().max(300)).default('')
  }).refine((b) => b.gender !== 'self' || b.genderSelf.length > 0, { path: ['genderSelf'], message: 'required' }).optional(),
  emergency: z.object({ name: needLine(80), phone: requiredPhone, relation: line(40).default('') }).nullable().optional(),
  address: z.object({
    line1: needLine(100), line2: line(100).default(''), city: needLine(60), region: line(60).default(''),
    postcode: line(16).pipe(z.string().regex(/^[A-Za-z0-9 -]*$/, 'letters, digits, spaces and hyphens')).default(''),
    country
  }).nullable().optional(),
  security: z.object({ ktn: idNumber(/^[A-Z0-9]{6,15}$/), redress: idNumber(/^[A-Z0-9]{4,13}$/) }).optional(),
  documents: z.object({
    nationality: optCountry,
    passportCountry: optCountry,
    passportExpires: z.union([z.literal(''), realDate.refine((s) => s >= '2000-01-01' && s <= '2100-12-31', 'out of range')]),
    passportNumber: idNumber(/^[A-Z0-9]{5,20}$/)
  }).optional(),
  flight: z.object({
    seat: z.union([z.literal(''), z.enum(SEATS)]),
    homeAirport: z.object({ code: z.string().trim().toUpperCase().regex(/^[A-Z]{3}$/), name: needLine(80), city: line(60).default('') }).nullable()
  }).optional(),
  loyalty: z.array(z.object({
    airline: needLine(60),
    number: z.string().max(40).transform((s) => s.replace(/[\s-]/g, '').toUpperCase()).pipe(z.string().regex(/^[A-Z0-9]{3,25}$/, 'letters and digits only'))
  })).max(MAX_LOYALTY).optional(),
  comms: z.object({ reminders: z.boolean(), checkin: z.boolean() }).optional()
}).strict();
export type AccountDetailsPatch = z.infer<typeof accountDetailsPatch>;
