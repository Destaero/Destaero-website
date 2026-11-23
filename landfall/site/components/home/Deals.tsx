/* =====================================================================
   Landfall (working name, a placeholder): deal banners and deal cards
   Round 5 (design/refine-r5.md 9.8): one Deals section, id "deals" (the
   promo banner and Shop travel land here): the head, the two banners, then
   the chips and the rail. Each deal card carries its share below the usual
   price as a badge on the photo. With stays not bookable (staysOpen()
   false) both modes show the fare deals: Varun asked (23 Nov) for no
   "coming soon" signals on the home page, and fares are the deals a
   visitor can book today. A stays search still explains it on its page.
   Round 3, A3 and A4. Banners: the place is the banner. Two in a row at
   1440 (816 + 408, 360 tall, radius 24), each a full-bleed water photo of
   the deal city under the hero's caption scrim; the whole banner is one
   link to the real search. Deal cards: a Rail of RailCards under a filter
   row of chips that filters in place. Prices: total first, taxes and fees
   included; savings only against the catalogue's usual price for the same dates.
   Lines: content/mock-catalogue.md section 5, word for word.
   Data: lib/mock/home.ts. Copy: round3-spec.md A3 and A4.
   ===================================================================== */
'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import Photo from '@/components/ui/Photo';
import { DEALS_ALL_EVENT } from '@/components/home/Promo';
import LandfallLine from '@/components/ui/LandfallLine';
import ScoreBadge from '@/components/ui/ScoreBadge';
import { Rail, RailCard } from '@/components/ui/Rail';
import { ModeSwap, useMode } from '@/components/home/Mode';
import { dayLabel, hm, shortRange, stopsText, type FlightCard, type HomeData, type HotelCard } from '@/lib/mock/home';
/* round 4 (refine-r4.md 6.5): amounts are whole US dollars in the data, printed in the display currency:
   say() inside sentences and names ("from about €380"), fig() for standalone figures ("≈ €380") */
import { useMoney } from '@/components/chrome/Currency';
import SectionHead from '@/components/ui/SectionHead';
import { DEFAULT_ORIGIN } from '@/lib/site';

/* ---------- banners: content/mock-catalogue.md section 5, deal banner lines 1, 2, 6 and 10 ---------- */
function Banner({ big, photo, alt, city, line, children, cta, href, ghost }: {
  big?: boolean; photo: string; alt: string; city: string; line: string; children?: React.ReactNode; cta: string; href: string; ghost?: boolean;
}) {
  const [fx, fy] = FOCUS[photo] ?? [50, 50];
  return (
    <a className={`m-banner${big ? ' -big' : ''}`} href={href}>
      <span className="m-banner__media" style={{ ['--fx' as string]: `${fx}%`, ['--fy' as string]: `${fy}%` } as React.CSSProperties}><Photo name={photo} sizes={big ? '(min-width: 1025px) 816px, 100vw' : '(min-width: 1025px) 408px, 100vw'} alt={alt} box={false} /></span>
      <span className="m-banner__scrim" aria-hidden="true" />
      <span className="m-banner__body">
        <span className="m-banner__city">{city}</span>
        <span className="m-banner__line">{line}</span>
        {children}
        <span className={`a-button m-banner__cta${ghost ? ' -ghost -onphoto' : ''}`}>{cta}<Icon name="arrow" /></span>
      </span>
    </a>
  );
}

/* the round-5 stay banner photos (refine-r5.md 11.2, as cut by WP5: the Lisbon trams photo was rejected for
   its advertising, so the Lisbon rooftops carry the big banner) */
const STAY_BANNER = { lisbon: 'hotels/cl-rooftops', tokyo: 'home/tokyo-tower-golden' };
/* banner focal points (object-position x and y in %), checked on the cuts at 390 and 1440 */
const FOCUS: Record<string, [number, number]> = {
  'home/lisbon-tram-baixa': [50, 56], 'home/cape-town-bloubergstrand': [35, 50], 'hotels/cl-rooftops': [50, 55], 'home/tokyo-tower-golden': [50, 50]
};

function FlightBanners({ data }: { data: HomeData }) {
  const m = useMoney();
  const say = (n: number) => m.label(n * 100, true);
  const { large, small } = data.flightBanners;
  /* copy pass: the city is the banner's title, so the line leads with the fare and says what it is measured against */
  const smallLine = `Return flights from ${say(small.fare)}, ${say(small.saving)} below this route’s usual fare`;
  const fine = 'One adult, economy, taxes and fees included';
  return (
    <div className="o-banners__row">
      <Banner big photo={large.photo.name} alt="" city={large.city} line={`Return flights from ${say(large.fare)}, ${say(large.saving)} below this route’s usual fare`} cta="See flights" href={large.href}>
        <LandfallLine dark size="card" from="LHR" to={large.code} label={`${hm(large.minutes)}, ${stopsText(large.stops)}`} className="m-banner__lline" />
        <span className="m-banner__fine t-num">{dayLabel(large.depart)} to {dayLabel(large.ret)}. {fine}</span>
      </Banner>
      <Banner photo={small.photo.name} alt="" city={small.city} line={smallLine} cta="See flights" href={small.href} ghost>
        <span className="m-banner__fine t-num">{fine}</span>
      </Banner>
    </div>
  );
}

function StayBanners({ data }: { data: HomeData }) {
  const m = useMoney();
  const say = (n: number) => m.label(n * 100, true);
  const { lisbon, tokyo } = data.hotelBanners;
  if (!lisbon && !tokyo) return null;
  return (
    <div className="o-banners__row">
      {lisbon && (
        <Banner big photo={STAY_BANNER.lisbon} alt="" city="Lisbon"
          line={`Lisbon stays from ${say(lisbon.price)} a night this weekend, ${say(lisbon.saving)} below the usual rate`} cta="See stays"
          href={`/hotels?place=lisbon&checkin=${lisbon.checkin}&checkout=${lisbon.checkout}&adults=2&children=0&rooms=1`}>
          <LandfallLine dark size="card" label={`2 nights, ${shortRange(lisbon.checkin, lisbon.checkout)}`} className="m-banner__lline" />
          <span className="m-banner__fine t-num">Per room per night for 2 adults, taxes and fees included</span>
        </Banner>
      )}
      {tokyo && (
        <Banner photo={STAY_BANNER.tokyo} alt="" city="Tokyo"
          line={`Breakfast included at ${tokyo.count} stays in Tokyo, from ${say(tokyo.price)} a night for ${shortRange(tokyo.checkin, tokyo.checkout)}`} cta="See stays" ghost
          href={`/hotels?place=tokyo&checkin=${tokyo.checkin}&checkout=${tokyo.checkout}&adults=2&children=0&rooms=1`}>
          <span className="m-banner__fine t-num">Per room per night, taxes and fees included</span>
        </Banner>
      )}
    </div>
  );
}

/* ---------- deal cards ---------- */
export function FlightDealCard({ d, dateLine, badge }: { d: FlightCard; dateLine?: string; badge?: boolean }) {
  const m = useMoney();
  const say = (n: number) => m.label(n * 100, true);
  const fig = (n: number) => m.show(n * 100, true);
  return (
    <RailCard href={d.href} photo={d.photo.name} alt="" label={`London to ${d.city}, ${dayLabel(d.depart)} to ${dayLabel(d.ret)}, ${stopsText(d.stops)}. Return from ${say(d.fare)} per traveler, taxes and fees included.${d.saving ? ` ${say(d.saving)} below this route’s usual fare.` : ''}`}>
      {badge && d.pct > 0 && <span className="m-railcard__badge t-micro">{d.pct}% below usual</span>}
      <span className="m-railcard__title">London to {d.city}</span>
      <span className="m-railcard__meta t-num">{/* FIX1: no airline on demo cards (the carriers in lib/mock/home.ts are invented) */}{dateLine || shortRange(d.depart, d.ret)}</span>
      <LandfallLine size="card" label={`${hm(d.minutes)}, ${stopsText(d.stops)}`} />
      <span className="m-railcard__rule" />
      {/* r4 fix (spec 6.5): a price after "Return from" takes the word, "Return from about €198", never "≈" */}
      <span className="m-railcard__price"><span className="m-railcard__unit">{m.isUsd ? 'Return from' : 'Return from about'}</span><span className="m-railcard__total t-num">{m.isUsd ? fig(d.fare) : m.plain(d.fare * 100, true)}</span><span className="m-railcard__unit">per traveler</span></span>
      {d.saving > 0 && <span className="m-railcard__reason">{say(d.saving)} below this route’s usual fare</span>}
    </RailCard>
  );
}

export function HotelDealCard({ h, badge }: { h: HotelCard; badge?: boolean }) {
  const m = useMoney();
  const say = (n: number) => m.label(n * 100, true);
  const fig = (n: number) => m.show(n * 100, true);
  const deal = h.deal;
  return (
    <RailCard href={h.href} photo={h.photo?.name} alt="" label={`${h.name}, ${h.area}, ${h.cityName}. ${say(h.nightly)} a night${deal ? `, usually ${say(deal.usualNightly)}. ${deal.reason}` : ''}. ${h.nights} nights for 2 adults, ${say(h.total)} total, taxes and fees included.`}>
      {badge && deal && deal.pct > 0 && <span className="m-railcard__badge t-micro">{deal.pct}% off usual rate</span>}
      {deal && <span className="m-railcard__tag">{deal.tag}</span>}
      <span className="m-railcard__title">{h.name}</span>
      <span className="m-railcard__meta">{h.area}, {h.cityName}</span>
      {h.score ? <ScoreBadge score={h.score} count={h.reviews ?? undefined} /> : null}
      <span className="m-railcard__meta t-num">{h.nights} nights, {shortRange(h.checkin, h.checkout)}, 2 adults</span>
      <span className="m-railcard__rule" />
      <span className="m-railcard__price"><span className="m-railcard__total t-num">{fig(h.total)} total</span><span className="m-railcard__unit">taxes and fees included</span></span>
      <span className="m-railcard__small t-num">{fig(h.nightly)} a night{deal ? `, usually ${say(deal.usualNightly)}` : ''}</span>
      {deal && <span className="m-railcard__reason">{deal.reason}</span>}
      {h.free && <span className="m-railcard__free">Free cancellation</span>}
    </RailCard>
  );
}

function Chips({ options, value, onChange, label, labels }: { options: string[]; value: string; onChange: (v: string) => void; label: string; labels?: Record<string, string> }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  function key(e: React.KeyboardEvent, i: number) {
    const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? options.length - 1 : -2;
    if (n === -2) return;
    e.preventDefault();
    const j = (n + options.length) % options.length;
    refs.current[j]?.focus();
  }
  return (
    <div className="m-chiprow" role="toolbar" aria-label={label}>
      {options.map((o, i) => (
        <button key={o} ref={(el) => { refs.current[i] = el; }} type="button" className="a-chip" aria-pressed={value === o} tabIndex={value === o ? 0 : -1}
          onClick={() => onChange(o)} onKeyDown={(e) => key(e, i)}>{labels?.[o] ?? o}</button>
      ))}
    </div>
  );
}

const F_CHIPS = ['All', 'Europe', 'Americas', 'Asia and Pacific', 'Africa and Middle East', 'Short flights'];
const H_CHIPS = ['All', 'Under $150 a night', 'Weekend rate', 'Breakfast included', 'Scored 8.5 or more'];

function DealRail({ mode, data }: { mode: 'flights' | 'hotels'; data: HomeData }) {
  const [f, setF] = useState('All');
  useEffect(() => {
    const all = () => setF('All');
    window.addEventListener(DEALS_ALL_EVENT, all);
    return () => window.removeEventListener(DEALS_ALL_EVENT, all);
  }, []);
  const m = useMoney();
  /* the filter is US$150 a night: said as US dollars once another currency is chosen */
  const hLabels = m.isUsd ? undefined : { 'Under $150 a night': 'Under US$150 a night' };
  const list = useMemo(() => {
    if (mode === 'flights') return data.flightRail.filter((d) => f === 'All' || (f === 'Short flights' ? d.weekend : d.region === f));
    return data.hotelDeals.filter((h) => f === 'All' || (f === 'Under $150 a night' ? h.nightly < 150 : f === 'Weekend rate' ? h.deal?.kind === 'weekend' : f === 'Breakfast included' ? h.breakfast : (h.score ?? 0) >= 8.5));
  }, [f, mode, data]);
  const flights = mode === 'flights';
  const head = <Chips options={flights ? F_CHIPS : H_CHIPS} labels={flights ? undefined : hLabels} value={f} onChange={setF} label={flights ? 'Filter fare deals' : 'Filter stay deals'} />;
  return (
    <>
      <SectionHead id={`deals-title-${mode}`} title={flights ? `Deals from ${DEFAULT_ORIGIN.city}` : 'Stay deals'}
        sub={flights ? 'Return fares below each route’s usual price, for one adult in economy. Prices are checked again before you pay.'
          : 'Rooms below their usual nightly rate, and places you can cancel for free. Prices are checked again before you pay.'} />
      <div className="o-deals__banners">{flights ? <FlightBanners data={data} /> : <StayBanners data={data} />}</div>
      <Rail head={head} label={flights ? 'Fare deals' : 'Stay deals'} key={f} className="is-filtered o-deals__rail">
        {flights ? (list as FlightCard[]).map((d) => <FlightDealCard key={d.code} d={d} badge />) : (list as HotelCard[]).map((h) => <HotelDealCard key={h.id} h={h} badge />)}
      </Rail>
      {list.length === 0 && (
        <p className="o-deals__empty">No deals in this group right now. <button type="button" className="a-textbtn" onClick={() => setF('All')}>Show all deals</button></p>
      )}
    </>
  );
}

export default function Deals({ data, staysOpen }: { data: HomeData; staysOpen: boolean }) {
  const mode = useMode();
  const shown = staysOpen ? mode : 'flights';
  return (
    <section className="o-sec o-deals" id="deals" aria-labelledby={`deals-title-${shown}`}>
      <div className="l-container">
        {staysOpen
          ? <ModeSwap flights={<DealRail mode="flights" data={data} />} hotels={<DealRail mode="hotels" data={data} />} />
          : <DealRail mode="flights" data={data} />}
      </div>
    </section>
  );
}
