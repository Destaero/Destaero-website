/* =====================================================================
   travel-booking (Destaero): site facts
   The phone and email are the placeholders approved for the project
   (content/copy.md), shared with Overwing because they are not design.
   The site's name is Destaero (Varun, 2026-11-29); "Landfall" was its
   working name and stays as the code name (the landfall/ folder, CSS
   classes, storage keys). Replace the contacts and the domain here at
   once when the client sends them.
   ===================================================================== */
export const SITE = {
  name: 'Destaero',
  phone: '+1 (555) 010-0199',
  phoneHref: 'tel:+15550100199',
  email: 'hello@example.com',
  /* CLIENT COPY REQUIRED (FIX1): placeholder hours and reply time, shown beside the phone and email (Contact, the
     Help Center, the footer) so "how do I reach a person" has an answer. Replace with the client's own. */
  phoneHours: 'Monday to Friday, 9am to 6pm UK time',
  emailReply: 'We reply within one working day',
  /* SITE_URL REQUIRED: canonical and Open Graph URLs wait for the client's domain */
  url: process.env.SITE_URL || ''
} as const;

/* One place for every route, so links never drift from the pages */
export const ROUTES = {
  home: '/',
  flights: '/flights',
  hotels: '/hotels',
  checkout: '/checkout',
  confirmation: '/confirmation',
  bookings: '/bookings',
  account: '/account',
  login: '/login',
  register: '/register',
  forgot: '/forgot-password',
  reset: '/reset-password',
  about: '/about',
  contact: '/contact',
  terms: '/terms',
  privacy: '/privacy'
} as const;

/* Destination prices start from here until the client names its market (copy.md, mock data defaults) */
export const DEFAULT_ORIGIN = { code: 'LHR', city: 'London' } as const;
