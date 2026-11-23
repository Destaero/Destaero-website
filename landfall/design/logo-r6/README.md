# Landfall logo v3: Glidepath (round 6, 2026-11-23)

Varun: "use the logo glidepath here, I like that one better." Round 5 shipped First light (the lighthouse roundel, `design/logo-r5b/`). This round finishes concept 6 from that set, Glidepath, which was a sketch: a bold descent arc that comes down beside an island on the shore, over bands of sea.

Sheet: `build/r6-shots/brand/logo-sheet.png` (the round 5 sketch beside the construction, light, reversed and one colour, sizes from 96 to the 16px tab icon, the lockup on white, over the hero photo and on the navy footer). In place on the site: `build/r6-shots/brand/logo-*.png`.

## Files

| File | Use |
|---|---|
| `glidepath-light.svg` | On white and light grounds: navy arc, action blue island, cyan sea |
| `glidepath-reversed.svg` | On the hero photo and navy grounds: white arc, action blue island, bright cyan sea (transparent, view it on navy) |
| `glidepath-mono.svg` | One colour, navy. On dark grounds use white for all three shapes |
| `glidepath-favicon.svg` | The tab icon, the same file as `site/app/icon.svg` |
| `glidepath-lockup-light.svg`, `glidepath-lockup-reversed.svg` | Mark plus the word as live Graphik text (never outline it) |

## What changed from the sketch

The idea and the parts are the same: the arc, the island, two bands of sea. The drawing is new.

- Exact geometry. The sketch's arc was a free Bézier with a slanted cut. Now both edges are circles on the 48 grid: the outer edge r29 centred at (0, 33.6), the inner edge r23.76 set 2.76 to its left. That makes the arc gain weight as it comes down: 5.4 at the cut on the left, 8 where it lands. The island is a true half circle (r9) on the shore line (y 30.4). The sea is two round-ended bands, 5 and 3.8 thick, the lower one shorter and centred, like a reflection.
- It lands. The arc's end is cut along its radius, 2.6 clear of the island's shoulder, low enough that it reads as touching down beside the island rather than floating above it. The same 2.6 is the gap from the shore to the first band and between the bands, so the spacing reads as one rhythm.
- Weight against the word. At 36px the arc's tail matches the stems of LANDFALL in Graphik 600 and its foot is about 1.5 times heavier; the sketch was lighter than the word at header size. The art spans y 4.6 to 44.4, so it sits centred in its box.
- Baseline on the shore. With the mark centred on the word (as the round 5 lockup does), the cap height lands so the word's baseline sits on the top of the first band of sea (measured at 36/20px and 32/18px).
- Favicon cut. At 16px the arc is heavier (8 to 9.6), the island bigger, and one band of sea instead of two, with edges on the 3-unit pixel grid. In a dark browser the arc turns white and the sea bright cyan (`prefers-color-scheme` inside the SVG).

## Colour

Blue and cyan only, through tokens in the Logo block of `site/app/styles/global.css`:

| Part | Light grounds | Hero photo, navy footer |
|---|---|---|
| Arc | navy `#0E2357` (`currentColor` via `--wm-ink`) | white (`--c-on-photo` / `--c-on-dark`) |
| Island | action blue `#1A5FD6` (`--c-action`) | action blue |
| Sea | cyan `#0A8DB8` (`--wm-land`, falls back to `--c-accent`) | bright cyan `#4CCFF2` (`--c-accent-bright`) |

The island keeps its blue everywhere, as the First light disc did: only the arc and the sea follow the ground. `-mono` and forced colours put all three in one ink.

## Lockup and rules (unchanged from round 5)

- The word is live text: Graphik 600, capitals, +0.14em, the trailing tracking cancelled so the link box ends at the L. The licence covers live web text only; never convert it to outlines.
- Mark 36px with the word at 20px and an 11px gap at 1025 and up; 32px, 18px and 10px below. Link box 44px tall; header 72px (64px below 1025).
- The inline SVG has no ids, clipPath, mask, gradient or style element, so it can appear twice on a page (header and footer).

## Where it is used

`site/components/chrome/Logo.tsx` (header on white, over the hero photo, the phone menu sheet, the navy footer, and the auth pages through the header), its CSS in the Logo block of `site/app/styles/global.css`, and `site/app/icon.svg`. Checked at 1440 and 390 in all of those, and the favicon at 16 and 32px in light and dark.

## Left open

- No PNG apple-touch-icon or web manifest yet (same as round 5).
- The booking email keeps its text wordmark (mail clients do not render inline SVG reliably); a hosted PNG of the mark could go there.
- Over the brightest part of a photo the action blue island is the quietest part of the mark; on the site the header scrim keeps it clear. If the hero photos change to pale skies, check it again.
