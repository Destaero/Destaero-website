/* =====================================================================
   travel-booking, Landfall (working name, a placeholder): fonts
   The only file that names a family (design/refine-r5.md section 4).
   One family on the whole site: Graphik (Commercial Type), self-hosted
   from app/fonts/ (files supplied by Varun, 2026-11-21), loaded at the
   three weights the site uses: Regular 400, Medium 500 and Semibold 600.
   Light 300 and Bold 700 stay on disk, licensed but unused, so next/font
   does not preload them (it preloads every file listed).
   Exposed as --font-ui on <html> (app/layout.tsx) and mapped into --f-ui
   at the top of global.css; global.css sets font-synthesis: none.

   The Medium gap (refine-r5.md 4.2): the supplied Medium file is a
   115-glyph subset with no accented letters, so global.css declares
   "Graphik Gap" (Semibold, unicode-range limited, weight 500) to draw the
   missing letters. It must come straight after Graphik in the stack, so
   next/font's own Arial fallback is turned off here and global.css
   declares the same metric-matched Arial face ("Graphik Fallback") after
   the gap face instead. When the full Medium file arrives: replace the
   file, delete the two faces in global.css, and set adjustFontFallback
   back to 'Arial'.

   The Stripe Payment Element runs in Stripe's own frame and can't use
   these files: components/booking/PaymentElement.tsx loads Host Grotesk
   (SIL OFL) from Google Fonts there (approved by Varun).
   ===================================================================== */
import localFont from 'next/font/local';

export const ui = localFont({
  src: [
    { path: './fonts/graphik-regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/graphik-medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/graphik-semibold.woff2', weight: '600', style: 'normal' }
  ],
  variable: '--font-ui',
  display: 'swap',
  fallback: ['Graphik Gap', 'Graphik Fallback', 'Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: false
});
