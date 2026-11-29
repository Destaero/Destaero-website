/* =====================================================================
   Landfall: request proxy (Next.js 16's name for middleware)
   1. Keeps the Supabase session fresh: reads the auth cookies, lets
      @supabase/ssr refresh an expiring token, and writes the new cookies
      on the response (Server Components can't write cookies themselves).
   2. Account pages (/account, a booking's page /bookings/<ref>) need a
      session: without one the visitor goes to /login?next=<the page>.
      Their data routes check the session again on the server; this only
      spares a flash of empty page. Round 6: Trips itself (/bookings) is
      open signed out, for its "Sign in to see your trips" card, the saves
      kept on this device and "Find your booking" (guest bookings).
   3. Gives each browser an anonymous visitor id (cookie lf_vid) for search caches.
   Static files, webhooks and the scheduled job skip all of this.
   ===================================================================== */
import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { SEASON_IDS } from '@/lib/seasons';

const PROTECTED = [/^\/account(\/|$)/, /^\/bookings\/[^/]/];

/* an anonymous id per browser, so search caches are never shared between customers (server/http.ts visitorKey) */
const VISITOR = 'lf_vid';
function withVisitor(request: NextRequest, response: NextResponse): NextResponse {
  if (!request.cookies.get(VISITOR)) {
    response.cookies.set(VISITOR, crypto.randomUUID(), { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 24 * 365 });
  }
  return response;
}

/* Seasonal theme preview (lib/seasons.ts, server/season.ts): ?season=<id> on any address shows that theme in this
   browser until it closes, ?season=off hides the layer, ?season=auto (or anything else) goes back to the calendar.
   The answer is a redirect to the same address without the parameter, so the page that loads already has the cookie. */
const SEASON = 'lf_season';
const SEASON_PREVIEWS: readonly string[] = [...SEASON_IDS, 'off'];
function seasonPreview(request: NextRequest): NextResponse | null {
  const want = request.nextUrl.searchParams.get('season');
  if (want === null || request.method !== 'GET' || request.nextUrl.pathname.startsWith('/api/')) return null;
  const to = request.nextUrl.clone();
  to.searchParams.delete('season');
  const redirect = NextResponse.redirect(to);
  if (SEASON_PREVIEWS.includes(want)) redirect.cookies.set(SEASON, want, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/' });
  else redirect.cookies.delete(SEASON);
  return redirect;
}

export async function proxy(request: NextRequest) {
  const preview = seasonPreview(request);
  if (preview) return preview;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return withVisitor(request, NextResponse.next({ request }));

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list, headers) => {
        for (const { name, value } of list) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of list) response.cookies.set(name, value, options);
        for (const [k, v] of Object.entries(headers ?? {})) response.headers.set(k, v as string);
      }
    }
  });

  /* verifies the token (and refreshes it when needed); never trust the cookie without this */
  const { data } = await supabase.auth.getClaims();
  const signedIn = !!data?.claims?.sub;

  const path = request.nextUrl.pathname;
  if (!signedIn && PROTECTED.some((r) => r.test(path))) {
    const to = request.nextUrl.clone();
    to.pathname = '/login';
    to.search = `?next=${encodeURIComponent(path + request.nextUrl.search)}`;
    const redirect = NextResponse.redirect(to);
    for (const c of response.cookies.getAll()) redirect.cookies.set(c);
    return withVisitor(request, redirect);
  }
  return withVisitor(request, response);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|images/|fonts/|icon.svg|favicon.ico|api/webhooks|api/cron|api/health|.*\\.(?:png|jpg|jpeg|webp|avif|svg|woff2?|ico|txt|xml)$).*)']
};
