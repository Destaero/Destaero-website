/* =====================================================================
   travel-booking, Landfall (working name, a placeholder): root layout
   Order (conventions.md, adapted to Next): tokens, then global CSS, then
   the page group stylesheets, all imported once here; the sprite; the
   app wrapper (data-app: lib/client.ts makes it inert while a dialog
   rendered into <body> is open) holding the skip link, header, main and
   footer; the toast listener outside it.
   - data-palette on <html> from NEXT_PUBLIC_PALETTE (navy on 3003,
     harbour on 3004); theme-color follows it.
   - data-season on <html> and the SeasonProvider: the seasonal layer,
     picked by date on the server for each request (lib/seasons.ts,
     server/season.ts). No theme, no attribute.
   - a one-line head script sets the js class that gates every hidden
     start state, so nothing hides without JS.
   - noindex for the whole demo while it runs on placeholders.
   Shared file: groups F and H change it only for small additions,
   listed in landfall/build/progress.md.
   ===================================================================== */
import type { Metadata, Viewport } from 'next';
import './styles/tokens.css';
import './styles/global.css';
import './styles/parts.css';
import './styles/home.css';
import './styles/flights.css';
import './styles/hotels.css';
import './styles/booking.css';
import './styles/fares.css';
import './styles/currency.css';
import './styles/season.css';
import { ui } from './fonts';
import { cookies, headers } from 'next/headers';
import { CURRENCY_COOKIE, PLACE_COOKIE, displayFor, longMoney, parseCurrency, parsePlace, placeForCountry } from '@/lib/currency';
import { getRates, visitorCountry } from '@/server/fx';
import { CurrencyProvider } from '@/components/chrome/Currency';
import { PALETTE } from '@/lib/palette';
import { SITE } from '@/lib/site';
import Sprite from '@/components/chrome/Sprite';
import Header from '@/components/chrome/Header';
import Footer from '@/components/chrome/Footer';
import Toaster from '@/components/chrome/Toaster';
import { staysOpen } from '@/server/env';
import { currentSeason } from '@/server/season';
import { SeasonProvider } from '@/components/chrome/Season';

/* meta theme-color per palette: --c-theme in app/styles/tokens.css (keep the two in step) */
const THEME_COLOR = { navy: '#0E2357', harbour: '#173B4F' } as const;

export const metadata: Metadata = {
  ...(SITE.url ? { metadataBase: new URL(SITE.url) } : {}),
  title: { default: 'Destaero | Flights and stays, priced up front', template: `%s | ${SITE.name}` },
  description: 'Search flights and stays, compare every option by the total you’ll pay, and check out by card through Stripe.',
  robots: { index: false, follow: false },
  openGraph: { type: 'website', siteName: SITE.name, locale: 'en_US' }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: THEME_COLOR[PALETTE]
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  /* display currency (refine-r4.md 6.8): the cookie and the day's rates, read here so server and browser print the same amounts */
  const [jar, hdrs, rates, season] = await Promise.all([cookies(), headers(), getRates(), currentSeason()]);
  const currency = parseCurrency(jar.get(CURRENCY_COOKIE)?.value);
  const place = parsePlace(jar.get(PLACE_COOKIE)?.value, currency); /* round 5: the country it was picked for (its flag on the trigger) */
  const suggested = placeForCountry(visitorCountry(hdrs));
  /* FIX1: data-stays="soon" while stays can't be booked (no CSS reads it since r5 polish removed the "Coming soon" tags) */
  let stays = false;
  try { stays = staysOpen(); } catch { /* closed */ }
  /* the seasonal layer (lib/seasons.ts): data-season carries the theme's few colour hints (tokens.css), and the
     provider hands its words and drawing to the hero, the pre-footer and the footer. Worked out per request, by date. */
  return (
    <html lang="en" data-palette={PALETTE} data-season={season?.id} data-stays={stays ? 'open' : 'soon'} data-money={longMoney(displayFor(currency, rates)) ? 'long' : undefined} className={ui.variable} suppressHydrationWarning>
      <head>
        {/* also removes what Netlify adds to <head> on *.netlify.app addresses: a line break and an HTML
            comment ("This site is hosted on Netlify..."). React finds nodes it didn't render and re-renders
            the whole page in the browser (error #418). Runs before React starts and removes only
            Netlify's comment and blank text, which React never renders in <head>. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');for(var n=document.head.firstChild,x;n;n=x){x=n.nextSibling;if((n.nodeType===8&&/Netlify/.test(n.data))||(n.nodeType===3&&!n.data.trim()))n.remove()}" }} />
      </head>
      <body>
        <Sprite />
        <CurrencyProvider code={currency} place={place} rates={rates} suggested={suggested}>
          <SeasonProvider season={season}>
            <div data-app>
              <a className="a-skip" href="#main">Skip to content</a>
              <Header />
              <main id="main" tabIndex={-1}>{children}</main>
              <Footer />
            </div>
          </SeasonProvider>
        </CurrencyProvider>
        <Toaster />
      </body>
    </html>
  );
}
