/* =====================================================================
   Destaero logo: the mark plus the wordmark, as one home link.
   Round 8 (2026-11-29): the site is now Destaero. Varun saw five
   concepts (design/logo-r8/) and kept Glidepath ("use the current logo
   only"), now with the word "destaero". The footer shows no logo.
   Logo v3, round 6 (Varun: "use the logo glidepath here, I like that one
   better"): Glidepath, concept 6 of design/logo-r5b, refined in
   design/logo-r6/ (README there). A bold descent arc sweeps down out of
   the sky and comes in beside an island on the shore, over two bands of
   sea. Landfall is the first sight of land at the end of a journey.
   Construction, one 48 grid, exact circles: the arc's outer edge is a
   circle of r29 (centre 0, 33.6), its inner edge a circle of r23.76 set
   2.76 to the left, so it starts 5.4 thick at the cut on the left and
   gains to 8 where it lands (the tail matches the word's stems at 36px).
   Its end is cut along the radius, 2.6 clear of the island. The island
   is a half circle of r9 on the shore line (y 30.4); the sea is two
   round-ended bands, 5 and 3.8 thick, with the same 2.6 gaps.
   Solid shapes only, no strokes, clipPath, mask or gradient, so no ids
   clash when the logo shows twice on a page (header and footer).
   Colour: the arc is currentColor (navy on light, white on the photo
   and the navy footer); the island action blue everywhere; the sea cyan
   on light and bright cyan on dark (--wm-land). Tokens in the Logo block
   of global.css, no raw colours here. One colour: the -mono class
   (forced colours do it too).
   The word is live text in Graphik 600, capitals, tracked (the font
   licence does not cover outlining it); the SVG is decorative and the
   link carries the accessible name.
   ===================================================================== */
import Link from 'next/link';

export function LogoMark({ className = 'a-logo__mark' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false">
      <path className="a-logo__arc" d="M0 4.6A29 29 0 0 1 28.1 26.43L20.42 28.39A23.76 23.76 0 0 0 0 10Z" />
      <path className="a-logo__isle" d="M30 30.4A9 9 0 0 1 48 30.4Z" />
      <path className="a-logo__sea" d="M2.5 33H45.5A2.5 2.5 0 0 1 45.5 38H2.5A2.5 2.5 0 0 1 2.5 33ZM9.9 40.6H38.1A1.9 1.9 0 0 1 38.1 44.4H9.9A1.9 1.9 0 0 1 9.9 40.6Z" />
    </svg>
  );
}

export default function Logo({ className = '', onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link prefetch={false} className={`a-logo${className ? ` ${className}` : ''}`} href="/" aria-label="Destaero, home" onClick={onClick}>
      <LogoMark />
      <span className="a-logo__word">destaero</span>
    </Link>
  );
}
