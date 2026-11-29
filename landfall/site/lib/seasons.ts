/* =====================================================================
   Destaero: the seasonal layer's schedule
   The one file that says which seasonal theme shows and when. There is no
   admin panel: the site reads the date on every visit and picks the theme
   from the rules below, so themes switch by themselves each year.

   Round 8b (Varun, 2026-11-29): themes are moments, not the whole year
   ("they don't have that all year round"); about 8 weeks a year, at most
   about 10. Most days have no theme and the site looks as it always does.
   - Black Friday week   the Monday before US Thanksgiving to Travel
                         Tuesday (9 days), when retailers and travel sites
                         run theirs
   - Christmas           14 to 30 December (17 days)
   - New Year            New Year's Eve to 6 January (7 days), so the
                         fireworks are up on the night itself
   - Spring              20 March to 2 April (14 days), the first two
                         weeks of spring
   - Fall                the week round the long October weekend (the
                         second Monday of October), when the colours peak
   Winter and summer are gone (round 8b), as is anything all year round.

   To change a theme, edit this file and deploy:
   - its dates: the `on` rule of the theme (month and day, or a function
     of the year for dates that move, like Black Friday). A rule whose end
     comes before its start runs over New Year (New Year's own rule);
   - its words: `label`, `prefooter`, `trending`, `signoff`;
   - to retire one, delete its entry.
   To force or switch off the layer without a code change, set SEASON in
   the host's environment (server/season.ts): off, auto, or a theme id.
   To look at any theme today, open /seasons, or add ?season=<id> to any
   address (?season=auto goes back to the calendar).

   What each theme adds, and the rules every theme keeps:
   components/season/spec.ts (DECOR); its look: app/styles/season.css.
   Buttons, prices, links, search, results and the booking steps never
   change, and the booking pages carry none of it but the footer band.

   Dates are whole days in SEASON_ZONE, first and last day included. When
   two rules cover a day, the first in THEMES wins (none overlap today).
   Words must stay true all season: no "sale", "deal" or deadline here
   unless the fares are really reduced and the end date is real.
   Pure functions, safe in the browser and on the server.
   ===================================================================== */
export type SeasonId = 'black-friday' | 'christmas' | 'new-year' | 'spring' | 'autumn';
/* the small drawing of each theme (components/chrome/Season.tsx) */
export type SeasonGlyphName = 'tag' | 'cane' | 'burst' | 'lantern' | 'leaf';

export type Season = {
  id: SeasonId;
  /* the name staff see on /seasons */
  name: string;
  glyph: SeasonGlyphName;
  /* the words on the tag pinned to the home promo band (and on Black Friday's swing tag in the hero) */
  label: string;
  /* the pre-footer question on every page ("Where will you land next?" when absent) */
  prefooter?: string;
  /* a short opening sentence for the Trending destinations sub-line on home */
  trending?: string;
  /* one line beside the copyright in the footer */
  signoff?: string;
};

/* one zone for every date in this file; the terms of any dated offer should name it */
export const SEASON_ZONE = 'America/New_York';

type Day = { m: number; d: number };
type Rule = { from: Day; to: Day } | ((year: number) => { from: Day; to: Day });
type Theme = Season & { on: Rule };

const iso = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
/* a calendar date moved by whole days (UTC arithmetic, so no clock change can shift it) */
function shift(y: number, m: number, d: number, days: number): Day & { y: number } {
  const t = new Date(Date.UTC(y, m - 1, d + days));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}
/* the nth given weekday (0 Sunday to 6 Saturday) of a month */
function nthWeekday(year: number, m: number, weekday: number, n: number): Day {
  const first = new Date(Date.UTC(year, m - 1, 1)).getUTCDay();
  return { m, d: 1 + ((weekday - first + 7) % 7) + (n - 1) * 7 };
}
/* US Thanksgiving: the fourth Thursday of November */
export const thanksgiving = (year: number): Day => nthWeekday(year, 11, 4, 4);
const around = (year: number, at: Day, before: number, after: number) => {
  const from = shift(year, at.m, at.d, -before), to = shift(year, at.m, at.d, after);
  return { from: { m: from.m, d: from.d }, to: { m: to.m, d: to.d } };
};

const THEMES: Theme[] = [
  {
    id: 'black-friday', name: 'Black Friday week', glyph: 'tag',
    label: 'Black Friday week',
    /* the Monday before Thanksgiving to the Tuesday after it ("Travel Tuesday"): 23 Nov to 1 Dec in 2026 */
    on: (year) => around(year, thanksgiving(year), 3, 5)
  },
  {
    id: 'christmas', name: 'Christmas and the holidays', glyph: 'cane',
    label: 'Happy holidays',
    prefooter: 'Where will you land this holiday season?',
    trending: 'Ideas for a holiday trip.',
    /* round 8: no brand name here */
    signoff: 'Happy holidays, wherever you’re headed',
    on: { from: { m: 12, d: 14 }, to: { m: 12, d: 30 } }
  },
  {
    id: 'new-year', name: 'New Year', glyph: 'burst',
    label: 'Happy New Year',
    prefooter: 'Where will you land in the new year?',
    trending: 'Ideas for a trip in the new year.',
    signoff: 'Happy New Year, wherever you’re headed',
    /* runs over New Year: 31 December to 6 January */
    on: { from: { m: 12, d: 31 }, to: { m: 1, d: 6 } }
  },
  {
    id: 'spring', name: 'Spring', glyph: 'lantern',
    label: 'Spring getaways',
    prefooter: 'Where will you land this spring?',
    trending: 'Ideas for a spring trip.',
    on: { from: { m: 3, d: 20 }, to: { m: 4, d: 2 } }
  },
  {
    id: 'autumn', name: 'Fall', glyph: 'leaf',
    label: 'Fall getaways',
    prefooter: 'Where will you land this fall?',
    trending: 'Ideas for a fall trip.',
    /* Friday to Thursday round the second Monday of October (Columbus Day / Indigenous Peoples' Day) */
    on: (year) => around(year, nthWeekday(year, 10, 1, 2), 3, 3)
  }
];

export const SEASON_IDS: readonly SeasonId[] = THEMES.map((t) => t.id);
export const isSeasonId = (v: unknown): v is SeasonId => typeof v === 'string' && (SEASON_IDS as readonly string[]).includes(v);

const strip = ({ on: _on, ...season }: Theme): Season => season;
export function seasonById(id: SeasonId): Season {
  return strip(THEMES.find((t) => t.id === id)!);
}

/* today's date in the schedule's zone, as YYYY-MM-DD */
export function seasonToday(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: SEASON_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

/* whether a theme's rule covers a day; a rule that ends before it starts runs over New Year */
function covers(theme: Theme, day: string): boolean {
  const year = Number(day.slice(0, 4));
  const { from, to } = typeof theme.on === 'function' ? theme.on(year) : theme.on;
  const a = iso(year, from.m, from.d), b = iso(year, to.m, to.d);
  return a <= b ? day >= a && day <= b : day >= a || day <= b;
}

/* a theme's first and last day in a year (for a rule over New Year, the stretch that starts that year) */
export function seasonDates(id: SeasonId, year: number): { from: string; to: string } {
  const theme = THEMES.find((t) => t.id === id)!;
  const { from, to } = typeof theme.on === 'function' ? theme.on(year) : theme.on;
  const wraps = to.m * 100 + to.d < from.m * 100 + from.d;
  return { from: iso(year, from.m, from.d), to: iso(wraps ? year + 1 : year, to.m, to.d) };
}

/* the theme for a calendar day (YYYY-MM-DD in SEASON_ZONE), or null: most days have none */
export function seasonOn(day: string): Season | null {
  const theme = THEMES.find((t) => covers(t, day));
  return theme ? strip(theme) : null;
}

/* the year's calendar for /seasons: every stretch of days and the theme that shows (null: none), in date order */
export function seasonCalendar(year: number): { from: string; to: string; season: Season | null }[] {
  const out: { from: string; to: string; season: Season | null }[] = [];
  const days = new Date(Date.UTC(year, 1, 29)).getUTCMonth() === 1 ? 366 : 365;
  for (let i = 0; i < days; i++) {
    const t = shift(year, 1, 1, i);
    const day = iso(t.y, t.m, t.d);
    const season = seasonOn(day);
    const last = out[out.length - 1];
    if (last && (last.season?.id ?? null) === (season?.id ?? null)) last.to = day;
    else out.push({ from: day, to: day, season });
  }
  return out;
}
