/* =====================================================================
   Landfall: which seasonal theme this visit gets
   Decided on the server for every request (never at build time, so a
   theme starts and ends on its day without a deploy), in this order:
   1. a staff preview: the lf_season cookie, set by ?season=<id> on any
      address (proxy.ts) and cleared by ?season=auto. It changes only that
      browser, and ends when the browser closes;
   2. the SEASON environment variable: "off" hides the layer, a theme id
      shows that theme whatever the date, "auto" or nothing follows the
      calendar. On Netlify a changed variable needs a redeploy;
   3. the calendar in lib/seasons.ts, which has no theme on most days.
   ===================================================================== */
import 'server-only';
import { cookies } from 'next/headers';
import { isSeasonId, seasonById, seasonOn, seasonToday, type Season } from '@/lib/seasons';

export const SEASON_COOKIE = 'lf_season';

export type SeasonSource = 'preview' | 'forced' | 'calendar' | 'off';
/* calendar: the calendar's theme for today (null on the many days with none) */
export type SeasonState = { season: Season | null; source: SeasonSource; today: string; calendar: Season | null };

export async function seasonState(now: Date = new Date()): Promise<SeasonState> {
  const today = seasonToday(now);
  const calendar = seasonOn(today);
  let preview: string | undefined;
  try { preview = (await cookies()).get(SEASON_COOKIE)?.value; } catch { /* outside a request: the calendar decides */ }
  if (preview === 'off') return { season: null, source: 'preview', today, calendar };
  if (isSeasonId(preview)) return { season: seasonById(preview), source: 'preview', today, calendar };
  const forced = (process.env.SEASON ?? '').trim().toLowerCase();
  if (forced === 'off') return { season: null, source: 'off', today, calendar };
  if (isSeasonId(forced)) return { season: seasonById(forced), source: 'forced', today, calendar };
  return { season: calendar, source: 'calendar', today, calendar };
}

export async function currentSeason(): Promise<Season | null> {
  return (await seasonState()).season;
}
