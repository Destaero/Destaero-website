/* =====================================================================
   Destaero: what each seasonal theme adds
   One entry per theme; placed by components/season/Decor.tsx, styled in
   app/styles/season.css (which also adds Christmas's CSS-only touches:
   frost and settled snow on the destination cards, a ribbon on the lead
   deal, a faint scatter on the Recommended panel). A plain module, so
   the staff page (a server component) can read it too.

   Rules every theme keeps (round 8, Varun's notes on Christmas):
   - things hang from something: a strand comes in from the top edge, a
     cane hooks over a wire, a stocking hangs by its loop, a tag hangs on
     its string. Nothing floats;
   - one main piece on one side and a smaller, different one on the
     other, never a mirrored pair, and fewer of them;
   - the search card and its button carry nothing;
   - snow settles where it would: in a drift at the foot of the hero and
     of the promo band, along the bottom of a card; never as a cap;
   - the rest of the page gets small hints only, and only at Christmas;
   - no pause button in the hero (the footer has Pause animations).
   Round 8b (Varun): Christmas is the model. Every other theme is lighter
   and uses its approach (real, crafted things on a wire, or one real
   event in the sky), never fabricated nature like drawn branches. Themes
   are moments, about eight weeks a year (lib/seasons.ts). Black Friday:
   no strip; a swing tag, black and white.
   ===================================================================== */
import type { SeasonId } from '@/lib/seasons';
import type { GarlandKind } from './Garland';
import type { FallKind } from './Particles';

export type Spec = {
  /* strung from the hero's top corners (HeroGarland), with the candy cane hooked on the right strand */
  garland?: GarlandKind;
  cane?: boolean;
  /* Black Friday's swing tag in the hero (HeroTag, 1025 and up) */
  tag?: boolean;
  /* New Year's fireworks in the hero's sky */
  fireworks?: boolean;
  fall?: FallKind;
  /* the snowdrift at the hero's foot */
  drift?: boolean;
  /* the promo band: holly on its corner, something falling inside it, and a drift along its foot */
  sprig?: 'holly';
  promoFall?: FallKind;
  promoDrift?: boolean;
  /* the band above the footer */
  band?: GarlandKind;
  stockings?: boolean;
  bandFall?: FallKind;
  bandFireworks?: boolean;
  /* what /seasons says the theme adds */
  summary: string;
};

export const DECOR: Record<SeasonId, Spec> = {
  'black-friday': {
    tag: true,
    summary: 'One black swing tag on a cotton string in the hero, right of the headline: “Black Friday”, the week’s dates and a little barcode, turning slowly. The promo band in black with a soft sheen and a white tag. The footer keeps its usual navy. No strip, no lights, nothing else.'
  },
  christmas: {
    garland: 'lights', cane: true, fall: 'snow', drift: true, sprig: 'holly', promoFall: 'snow', promoDrift: true, band: 'lights', stockings: true, bandFall: 'snow',
    summary: 'Christmas lights strung from the top of the screen: a long strand round the left corner and a short one on the right with a candy cane hooked over it. Snow falls and settles in a drift at the foot of the hero. The pine-green promo band keeps its holly and gift tag, with snow falling inside it and a drift under the flight path. Frost and a line of settled snow on the destination cards, a red ribbon and bow on the lead deal, a few snowflakes on the Recommended panel, and lights with knitted stockings and candy canes across the band above the footer.'
  },
  'new-year': {
    fireworks: true, promoFall: 'confetti', bandFireworks: true,
    summary: 'Fireworks in the hero’s sky, either side of the headline (over the city on a phone): rockets climb from behind the search card and burst in gold, white and cyan, some as drooping gold willows. A midnight promo band with confetti drifting down inside it and a gold tag, and a few bursts either side of the question in the band above the footer.'
  },
  spring: {
    garland: 'lanterns', fall: 'petals', promoFall: 'petals', band: 'lanterns', bandFall: 'petals',
    summary: 'Paper lanterns in soft pastels, lit from inside, strung from the top of the screen (long on the left, short on the right), blossom petals drifting down through the hero and inside the promo band, a pink tag, and lanterns across the band above the footer.'
  },
  autumn: {
    garland: 'edison', fall: 'leaves', promoFall: 'leaves', band: 'edison', bandFall: 'leaves',
    summary: 'Warm Edison bulbs, clear glass round glowing filaments, strung from the top of the screen (long on the left, short on the right), maple leaves tumbling down through the hero and inside the chestnut promo band, and the bulbs across the band above the footer.'
  }
};

/* whether a theme has anything that moves (the footer offers Pause animations only then) */
export const moves = (id: SeasonId): boolean => {
  const d = DECOR[id];
  return !!(d.garland || d.tag || d.fireworks || d.fall || d.promoFall || d.band || d.bandFall || d.bandFireworks);
};
