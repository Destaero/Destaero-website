# Destaero logo concepts (round 8, 2026-11-29)

**Decision (Varun, 2026-11-29): "use the current logo only".** Glidepath (concept 1) stays, with the word "destaero" in capitals. The other four concepts are kept here for reference only.

The site's new name is Destaero (destination + aero). This round shows five marks with the new name, each in place: the 72px header over the hero photo, the header on white, the navy footer band, and the browser tab at 16px in light and dark.

Start with `png/00-overview.png` (all five side by side), then one sheet per concept in `png/`.

## The concepts

| # | Concept | Idea | Sheet |
|---|---|---|---|
| 1 | Glidepath (current) | The mark the site uses now, unchanged: a descent arc comes in to land beside an island, over two bands of sea. It still fits the new name: the arc is the aero, the island is the destination. | `png/01-glidepath.png` |
| 2 | Window seat | The view from the window seat as you bank in to land: the horizon tilts and your destination comes into view. | `png/02-window-seat.png` |
| 3 | Route | The route line the site draws on every flight: it leaves an open ring and lands in the cyan arrival dot, so the brand and the product use the same drawing. | `png/03-route.png` |
| 4 | Wing pin | A map pin drawn with the curve of a wing section, leaning in as it comes down on the destination. | `png/04-wing-pin.png` |
| 5 | Windsock (wildcard) | The windsock on the airfield where you land, striped navy and cyan, pointing at the name. | `png/05-windsock.png` |

Concepts 1 (Glidepath) and 2 (Window seat) also show the name in lowercase, `destaero`, next to the tracked capitals.

## Files per concept

| File | Use |
|---|---|
| `<name>-light.svg` | The mark for white and light grounds |
| `<name>-reversed.svg` | For the hero photo and navy grounds (transparent: view it on navy) |
| `<name>-favicon.svg` | The tab icon, cut for 16px. Turns white and bright cyan in a dark browser (`prefers-color-scheme` inside the file) |
| `<name>-lockup-light.svg`, `<name>-lockup-reversed.svg` | The mark with DESTAERO as live text |
| `glidepath-lockup-lower-*.svg`, `window-seat-lockup-lower-*.svg` | The same with lowercase `destaero` |

`<name>` is `glidepath`, `window-seat`, `route`, `wing-pin` or `windsock`.

## Rules followed

- Blue and cyan only: navy `#0E2357`, action blue `#1A5FD6` (Glidepath's island only), cyan `#0A8DB8` on light, bright cyan `#4CCFF2` on dark, white. Cyan always marks the destination: the sea, the land in the window, the arrival dot, the pin's centre, the sock's stripes.
- One 48 grid, solid shapes only. No ids, masks, clipPaths, gradients or style elements in the marks, so the logo can appear twice on a page. Only the favicons carry a style element, for dark mode.
- The word is always live text in Graphik 600. It is never converted to outlines, because the licence covers live web text only. Capitals use +0.14em tracking with the cap height centred on the mark; lowercase uses -0.01em with the x-height centred. Glidepath keeps its round 6 baseline on the shore. At header size the mark is 36px tall (Route 43px, because it is wide and low), the word 20px (lowercase 24px), and the gap 11px from the mark's edge.
- Each mark has its own 16px cut. Window seat gets a heavier frame. Route drops the ring and gets a heavier arc and a bigger dot. Wing pin fills the square. Windsock gets a heavier pole and wider gaps. Glidepath keeps its round 6 cut.

## Tried and dropped along the way

- Window seat with the blind half down: the blind's straight edge turned the opening into a cup, and the tilted land read as liquid. Window seat with a wing in view: at header size it read as a "Z".
- Route as a dashed line (the dashes merged below 48px), as a horseshoe arc (read as a magnet) and as an arc falling into one dot (too close to Glidepath, and to the RSS icon).
- A pin drawn by the flight path, which read as a question mark.

## Rebuilding

`node tools/build.cjs` from this folder. It loads Graphik in Playwright and measures it, then writes every SVG, `destaero-logo-sheet.html` and the PNGs. The geometry is in `tools/concepts.cjs`. The sheet reads the fonts and the Lisbon hero photo from `../../site/`, but nothing in `site/` is changed.
