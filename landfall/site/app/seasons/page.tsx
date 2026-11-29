/* =====================================================================
   Landfall (working name, a placeholder): Seasonal themes, the staff page
   The site has no admin panel, so this page is where anyone on the team
   can see the seasonal layer: which theme is showing now and why, the
   year's calendar, and a preview link for every theme. It reads the same
   schedule the site runs on (lib/seasons.ts) and changes nothing by
   itself: a preview is a cookie in the visitor's own browser (proxy.ts).
   Not linked from the site. The links are plain <a>, so each one makes a
   full request and the preview cookie is set before the page loads.
   ===================================================================== */
import type { Metadata } from 'next';
import '@/app/styles/seasons.css';
import { SEASON_IDS, SEASON_ZONE, seasonById, seasonCalendar } from '@/lib/seasons';
import { seasonState } from '@/server/season';
import { SeasonGlyph } from '@/components/chrome/Season';
import { DECOR } from '@/components/season/spec';

export const metadata: Metadata = {
  title: 'Seasonal themes',
  description: 'Which seasonal theme is showing, the year’s calendar, and a preview of each theme.',
  robots: { index: false, follow: false }
};

const day = (iso: string) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric' }).format(new Date(`${iso}T00:00:00Z`));
const longDay = (iso: string) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(`${iso}T00:00:00Z`));

export default async function SeasonsPage() {
  const state = await seasonState();
  const year = Number(state.today.slice(0, 4));
  const why =
    state.source === 'preview' ? (state.season ? 'because you are previewing it in this browser. Other visitors still get the calendar’s theme.' : 'because you hid the layer in this browser. Other visitors still get the calendar’s theme.')
    : state.source === 'forced' ? 'because the SEASON setting on the host names it, whatever the date.'
    : state.source === 'off' ? 'because the SEASON setting on the host is "off".'
    : 'by the calendar below.';
  return (
    <div className="t-page x-seasons">
      <article className="l-narrow x-read">
        <h1 className="t-display t-h1">Seasonal themes</h1>
        <p className="t-lead">Seasonal decorations that switch on and off by date. They dress the page around the booking parts: buttons, prices, search and the booking steps never change.</p>

        <h2 className="t-section">Showing now</h2>
        <p>
          Today is {longDay(state.today)} in the schedule’s time zone ({SEASON_ZONE}). {state.season
            ? <>The site is showing <strong>{state.season.name}</strong>, {why}</>
            : <>The site is showing <strong>no theme</strong>, {why}</>}
          {state.source !== 'calendar' && (state.calendar ? <> The calendar’s theme for today is {state.calendar.name}.</> : <> The calendar has no theme today.</>)}
        </p>
        {state.source === 'preview' && <p><a className="a-link" href="/seasons?season=auto">Stop previewing and go back to the calendar</a></p>}

        <h2 className="t-section">Preview a theme</h2>
        <p>A preview shows the theme in this browser only, until you close it. Each link opens the home page. Visitors can stop the moving parts with Pause animations at the foot of every page, and nothing moves for anyone whose device asks for reduced motion.</p>
        <ul className="x-seasons__list">
          {SEASON_IDS.map((id) => {
            const s = seasonById(id);
            const live = state.season?.id === id;
            return (
              <li key={id} className="x-seasons__item" data-season={id}>
                <span className="x-seasons__swatch"><SeasonGlyph name={s.glyph} /></span>
                <span className="x-seasons__text">
                  <span className="x-seasons__name">{s.name}{live && <span className="x-seasons__live">Showing now</span>}</span>
                  <span className="x-seasons__words">{DECOR[id].summary}</span>
                  <span className="x-seasons__words">Promo tag: “{s.label}”{s.prefooter ? `. Footer band: “${s.prefooter}”` : ''}{s.signoff ? `. Footer: “${s.signoff}”` : ''}</span>
                </span>
                <a className="a-link x-seasons__go" href={`/?season=${id}`} aria-label={`Preview ${s.name} on the home page`}>Preview</a>
              </li>
            );
          })}
        </ul>
        <p>
          <a className="a-link" href="/?season=off">Preview the site with no theme</a>
        </p>

        <h2 className="t-section">The calendar for {year}</h2>
        <p>Whole days in {SEASON_ZONE}, first and last day included. Themes are short moments, about eight weeks a year in all; on every other day the site shows no theme. The dates that move (Black Friday week follows US Thanksgiving, Fall the long October weekend) are worked out for each year, so nobody has to update them.</p>
        <ul className="x-seasons__cal">
          {seasonCalendar(year).map((row) => (
            <li key={row.from} className={`${state.today >= row.from && state.today <= row.to ? 'is-today' : ''}${row.season ? '' : ' -none'}`.trim() || undefined}>
              <span className="x-seasons__dates t-num">{day(row.from)} to {day(row.to)}</span>
              <span>{row.season ? row.season.name : 'No theme'}</span>
            </li>
          ))}
        </ul>

        <h2 className="t-section">How to change it</h2>
        <p>Dates and words live in one file, <code>lib/seasons.ts</code>. Edit it and deploy; the new schedule is live as soon as the deploy finishes. To hide the layer or hold one theme without touching code, set <code>SEASON</code> in the host’s environment variables to <code>off</code>, <code>auto</code> or a theme’s id, then redeploy.</p>
      </article>
    </div>
  );
}
