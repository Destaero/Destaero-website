/* =====================================================================
   Landfall, round 6 (FARES): fare rules on every page that shows a fare
   One reading of lib/travel/rules.ts for the whole flight flow:
   - FareChips: the compact line on a result card and in summaries
     (cabin bag, checked bag, changes, refund), each with its state;
   - fareCell: one comparison-table cell (Details' fare families);
   - FareRulesPanel: the full rules, in four parts: Baggage (per leg and
     traveler type, with weights, sizes and the airline's extra bag
     prices), Changes, Cancellation and refunds, Seats and cabin;
   - FareRulesDialog: the panel in a dialog (a sheet below 1025);
   - useExtras: the extra bags each fare can add, asked from the airline
     once per itinerary (GET /api/flights/offers/<id>/extras).
   States read the same everywhere: a tick is included, a plus costs
   extra, a minus is not part of the fare, an i means the airline doesn't
   say. Limits the airline doesn't send are never made up: the line says
   who sets them. Fees are the airline's, in US dollars ("US$" once
   another display currency is chosen), like the charged total.
   ===================================================================== */
'use client';
import { useEffect, useId, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { airlineName, cityOf, type Fare, type FareId, type Offer, type Slice } from '@/lib/travel/flights';
import {
  BAG_LABEL, BEFORE_DEPARTURE, EXTRAS_NOTE, HOW_TO_CHANGE, NO_SHOW, REFUND_PAID,
  bagOf, bagShort, bagSub, changeDetail, hasLimits, possessive, changeShort, cheapestExtra, extraLine, extraRows, feeFormat, legsText, onboardLines,
  refundBack, refundDetail, refundShort, ruleKind, seatDetail, seatKind, seatShort,
  type Bag, type BagKind, type ExtraBag, type FareRules, type FeeFormat, type LegBags, type RuleKind
} from '@/lib/travel/rules';
import { useMoney } from '@/components/chrome/Currency';
import { api } from '@/lib/api';
import Icon from '@/components/ui/Icon';
import Dialog from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
import type { IconName } from '@/components/chrome/Sprite';

/* ---------- formatting ---------- */
export function useFee(whole = false): FeeFormat {
  const m = useMoney();
  return feeFormat((c) => m.usd(c, whole && c % 100 === 0));
}
export const legNamer = (slices: Slice[]) => (i: number) => (slices[i] ? `${cityOf(slices[i].from)} to ${cityOf(slices[i].to)}` : `Flight ${i + 1}`);
const MARK: Record<RuleKind, IconName> = { yes: 'tick', fee: 'plus', no: 'minus', unknown: 'info' };
const SAID: Record<RuleKind, string> = { yes: 'Included', fee: 'Costs extra', no: 'Not included', unknown: 'Not stated' };
const BAG_ICON: Record<BagKind, IconName> = { personal: 'backpack', cabin: 'bag', checked: 'suitcase' };
const bagKind = (b: Bag | undefined, extra?: ExtraBag): RuleKind =>
  !b ? 'unknown' : b.status === 'included' ? 'yes' : b.status === 'fee' || extra ? 'fee' : b.status === 'none' ? 'no' : 'unknown';
/* the sample-data line, kept with the rules wherever they show */
export function sourceLine(r: FareRules, airline: string): string {
  if (r.sample === 'demo') return 'Demo mode: sample fare rules made up for testing, not a real airline’s.';
  if (r.sample === 'test') return `Test mode: these rules come from the supplier’s test system, so they may not match ${possessive(airline)} real fare.`;
  return `These rules come from ${airline}. We show them as the airline sends them.`;
}

/* ---------- extras ---------- */
export type ExtrasState = { status: 'loading' } | { status: 'ok'; fares: Partial<Record<FareId, ExtraBag[] | null>> } | { status: 'failed' };
/* the extra bags of every fare on this itinerary: the stored ones when the supplier priced them, else asked once */
/* only: just this fare (a result card's dialog); enabled: wait until the rules are shown */
export function useExtras(offer: Offer | null, enabled = true, only?: FareId): ExtrasState {
  const known = !!offer && offer.fares.every((f) => f.rules?.extras);
  const [state, setState] = useState<ExtrasState>({ status: 'loading' });
  const id = offer?.id;
  useEffect(() => {
    if (!id || known || !enabled) return;
    let live = true;
    setState((s) => (s.status === 'ok' && (!only || s.fares[only] !== undefined) ? s : { status: 'loading' }));
    api<{ fares: Partial<Record<FareId, ExtraBag[] | null>> }>(`/api/flights/offers/${encodeURIComponent(id)}/extras${only ? `?fare=${only}` : ''}`).then((r) => {
      if (live) setState((s) => (r.data ? { status: 'ok', fares: { ...(s.status === 'ok' ? s.fares : {}), ...r.data.fares } } : s.status === 'ok' ? s : { status: 'failed' }));
    });
    return () => { live = false; };
  }, [id, known, enabled, only]);
  if (known && offer) return { status: 'ok', fares: Object.fromEntries(offer.fares.map((f) => [f.id, f.rules!.extras!])) };
  return state;
}
/* one fare's rules with its extras filled in when they're known */
export function withExtras(f: Fare, s: ExtrasState): { rules: FareRules | undefined; extras: 'loading' | 'failed' | ExtraBag[] } {
  const r = f.rules;
  if (r?.extras) return { rules: r, extras: r.extras };
  if (s.status === 'ok') {
    const x = s.fares[f.id];
    return x ? { rules: r && { ...r, extras: x }, extras: x } : { rules: r, extras: 'failed' };
  }
  return { rules: r, extras: s.status };
}

/* ---------- compact chips (result cards, summaries) ---------- */
type Chip = { key: string; icon: IconName; kind: RuleKind; text: string };
export function fareChips(r: FareRules, fee: FeeFormat): Chip[] {
  const first = r.bags[0]?.adult ?? [];
  const cabin = bagOf(first, 'cabin'), checked = bagOf(first, 'checked');
  const bagChip = (b: Bag | undefined, kind: 'cabin' | 'checked'): Chip => {
    const x = cheapestExtra(r, kind);
    const k = bagKind(b, x);
    const word = kind === 'cabin' ? 'cabin bag' : 'checked bag';
    const text = k === 'yes' ? `${b!.quantity > 1 ? `${b!.quantity} ${word}s` : kind === 'cabin' ? 'Cabin bag' : `1 ${word}`}${b!.kg ? ` ${b!.kg} kg` : ''}`
      : k === 'fee' ? `${kind === 'cabin' ? 'Cabin bag' : 'Checked bag'} ${x ? `from ${fee(x.price)}` : 'for a fee'}`
      : k === 'no' ? `No ${word}` : `${kind === 'cabin' ? 'Cabin bag' : 'Checked bag'} not listed`;
    return { key: kind, icon: k === 'yes' || k === 'fee' ? BAG_ICON[kind] : MARK[k], kind: k, text };
  };
  const ck = ruleKind(r.change), rk = ruleKind(r.refund);
  return [
    bagChip(cabin, 'cabin'), bagChip(checked, 'checked'),
    { key: 'change', icon: ck === 'no' ? 'minus' : ck === 'unknown' ? 'info' : 'change', kind: ck,
      text: r.change.status === 'fee' && r.change.fee ? `Change fee ${fee(r.change.fee)}` : r.change.status === 'unknown' ? 'Change rules not stated' : changeShort(r.change, fee) },
    { key: 'refund', icon: rk === 'no' ? 'minus' : rk === 'unknown' ? 'info' : 'refund', kind: rk,
      text: r.refund.status === 'fee' && r.refund.fee ? `Refund minus ${fee(r.refund.fee)}` : r.refund.status === 'free' ? 'Refundable' : r.refund.status === 'unknown' ? 'Refund rules not stated' : refundShort(r.refund, fee) }
  ];
}
export function FareChips({ rules, className, label = 'In this fare' }: { rules: FareRules; className?: string; label?: string }) {
  const fee = useFee(true);
  return (
    <ul className={['fr-chips', className || ''].filter(Boolean).join(' ')} aria-label={label}>
      {fareChips(rules, fee).map((c) => (
        <li key={c.key} className={`-${c.kind}`}><Icon name={c.icon} size="sm" /><span>{c.text}</span>{c.kind !== 'yes' && <span className="sr-only"> ({SAID[c.kind].toLowerCase()})</span>}</li>
      ))}
    </ul>
  );
}

/* ---------- comparison cells (fare families side by side) ---------- */
export type CellKey = 'personal' | 'cabin' | 'checked' | 'extra' | 'seat' | 'changes' | 'refunds';
export type CellOut = { kind: RuleKind; text: string; sub?: string };
export function fareCell(r: FareRules, key: CellKey, fee: FeeFormat, airline: string, extras: 'loading' | 'failed' | ExtraBag[], slices: Slice[] = []): CellOut | null {
  const g = r.bags[0];
  const varies = r.bags.length > 1;
  if (key === 'personal' || key === 'cabin' || key === 'checked') {
    const b = g && bagOf(g.adult, key);
    const x = key === 'personal' ? undefined : cheapestExtra({ ...r, extras: Array.isArray(extras) ? extras : r.extras }, key);
    const k = bagKind(b, x);
    if (!b) return null;
    /* an included bag without limits says nothing more here: the table's note names who sets them */
    const sub = varies ? 'Differs by flight: see the fare rules' : k === 'fee' && x ? `From ${fee(x.price)} per traveler${x.kg ? `, up to ${x.kg} kg` : ''}`
      : b.status === 'included' && !hasLimits(b) && b.kind !== 'personal' ? undefined : bagSub(b, airline) || undefined;
    return { kind: k, text: k === 'fee' ? 'For a fee' : bagShort(b), sub };
  }
  if (key === 'extra') {
    if (extras === 'loading') return { kind: 'unknown', text: 'Checking with the airline' };
    if (extras === 'failed') return { kind: 'unknown', text: 'Couldn’t check just now' };
    const rows = extraRows(extras.filter((e) => e.kind === 'checked'), slices.length, legNamer(slices)).sort((a, b) => a.x.price.amount - b.x.price.amount);
    const x = rows[0];
    if (!x) return { kind: 'no', text: 'None offered online' };
    return { kind: 'fee', text: `${rows.length > 1 ? 'From ' : ''}${fee(x.x.price)}`, sub: `${x.x.kg ? `Up to ${x.x.kg} kg, ` : ''}${x.unit}` };
  }
  if (key === 'seat') return { kind: seatKind(r.seat), text: seatShort(r.seat, fee) };
  if (key === 'changes') return { kind: ruleKind(r.change), text: changeShort(r.change, fee), sub: r.change.status === 'fee' || r.change.status === 'free' || r.change.status === 'allowed' ? 'Plus any difference in fare' : undefined };
  return { kind: ruleKind(r.refund), text: refundShort(r.refund, fee) };
}
export function Cell({ c }: { c: CellOut | null }) {
  if (!c) return <span className="t-muted">Not listed</span>;
  return (
    <p className={`fr-cell -${c.kind}`}>
      <span className="fr-cell__mark" aria-hidden="true"><Icon name={MARK[c.kind]} size="sm" /></span>
      <span className="fr-cell__body"><span className="sr-only">{SAID[c.kind]}: </span><span>{c.text}</span>{c.sub && <span className="fr-cell__sub">{c.sub}</span>}</span>
    </p>
  );
}

/* ---------- the full panel ---------- */
function Row({ kind, label, value, sub, icon }: { kind: RuleKind; label: string; value: ReactNode; sub?: ReactNode; icon?: IconName }) {
  return (
    <li className={`fr-row -${kind}`}>
      <span className="fr-row__icon" aria-hidden="true"><Icon name={icon ?? MARK[kind]} /></span>
      <span className="fr-row__body">
        <span className="fr-row__label">{label}</span>
        <span className="fr-row__value"><span className={`fr-dot -${kind}`} aria-hidden="true"><Icon name={MARK[kind]} size="sm" /></span><span className="sr-only">{SAID[kind]}: </span>{value}</span>
        {sub && <span className="fr-row__sub">{sub}</span>}
      </span>
    </li>
  );
}
function BagRows({ bags, extras, airline, fee }: { bags: Bag[]; extras: ExtraBag[]; airline: string; fee: FeeFormat }) {
  return (
    <ul className="fr-list">
      {(['personal', 'cabin', 'checked'] as BagKind[]).map((k) => {
        const b = bagOf(bags, k);
        if (!b) return null;
        const x = k !== 'personal' && extras.some((e) => e.kind === k);
        const kind = bagKind(b);
        const value = kind === 'fee' ? 'Not included, the airline sells it' : bagShort(b);
        const sub = b.status !== 'included' && x ? `${k === 'cabin' ? 'Cabin bag' : 'Extra bag'} prices are under Extra bags.` : bagSub(b, airline);
        return <Row key={k} kind={kind} icon={BAG_ICON[k]} label={BAG_LABEL[k]} value={value} sub={sub || undefined} />;
      })}
    </ul>
  );
}
function Extras({ list, slices, fee }: { list: 'loading' | 'failed' | ExtraBag[]; slices: Slice[]; fee: FeeFormat }) {
  const name = legNamer(slices);
  if (list === 'loading') return <p className="fr-note t-small t-muted" role="status"><span className="a-skel fr-wait" aria-hidden="true" />Checking extra bag prices with the airline</p>;
  if (list === 'failed') return <p className="fr-note t-small t-muted">We couldn’t check extra bag prices just now. The airline may sell them after you book.</p>;
  if (!list.length) return <p className="fr-note t-small t-muted">The airline doesn’t offer extra bags online with this fare. It may sell them at the airport.</p>;
  return (
    <>
      <ul className="fr-extras">
        {extraRows(list, slices.length, name).map(({ x, unit }, i) => (
          <li key={i}><Icon name={x.kind === 'checked' ? 'suitcase' : 'bag'} size="sm" /><span><b>{extraLine(x)}</b><span className="t-num">{fee(x.price)} {unit}{x.max > 1 ? `, up to ${x.max}` : ''}</span></span></li>
        ))}
      </ul>
      <p className="fr-note t-small t-muted">{EXTRAS_NOTE}</p>
    </>
  );
}

export type PanelProps = {
  rules: FareRules; slices: Slice[];
  extras?: 'loading' | 'failed' | ExtraBag[];
  /* the booking's own numbers, so "what you get back" can be worked out (confirmation and Trips) */
  paid?: { total: number; currency: string; seated: number };
  booked?: boolean;          /* as booked: no extra bag quote */
  headingLevel?: 3 | 4;
};
export function FareRulesPanel({ rules: r, slices, extras, paid, booked, headingLevel = 3 }: PanelProps) {
  const fee = useFee();
  const base = useId();
  const airline = airlineName(r.carrier);
  const H = (headingLevel === 3 ? 'h3' : 'h4') as 'h3';
  const H2 = (headingLevel === 3 ? 'h4' : 'h5') as 'h4';
  const name = legNamer(slices);
  const list = extras ?? r.extras ?? 'failed';
  const known = Array.isArray(list) ? list : [];
  const one = r.bags.length === 1;
  const operated = [...new Set(slices.flatMap((s) => s.segments).filter((g) => g.operatedBy).map((g) => g.operatedBy!))];
  const back = paid ? refundBack(r.refund, paid.total, paid.currency, paid.seated) : null;
  const group = (g: LegBags, i: number) => (
    <div className="fr-group" key={i}>
      {!one && <H2 className="fr-group__title">{legsText(g.legs, slices.length, name)}</H2>}
      {(g.child || g.infant) && <p className="fr-group__who">Each adult{g.child ? '' : ' and child'}</p>}
      <BagRows bags={g.adult} extras={known} airline={airline} fee={fee} />
      {g.child && <><p className="fr-group__who">Each child</p><BagRows bags={g.child} extras={[]} airline={airline} fee={fee} /></>}
      {g.infant && <><p className="fr-group__who">Each infant on a lap</p><BagRows bags={g.infant} extras={[]} airline={airline} fee={fee} /></>}
    </div>
  );
  return (
    <div className="fr">
      <section className="fr-sec -bags" aria-labelledby={`${base}-bags`}>
        <H className="fr-sec__title" id={`${base}-bags`}><Icon name="suitcase" />Baggage</H>
        <p className="fr-sec__lead">Per traveler{slices.length > 1 ? (one ? ', on every flight' : ', by flight') : ''}.</p>
        {r.bags.map(group)}
        {!booked && (
          <div className="fr-group">
            <H2 className="fr-group__title">Extra bags</H2>
            <Extras list={list} slices={slices} fee={fee} />
          </div>
        )}
        {booked && <p className="fr-note t-small t-muted">Need more bags? You may be able to add them with {airline} using your airline reference.</p>}
        {r.rulesUrl && <p className="fr-link"><a className="a-link" href={r.rulesUrl} target="_blank" rel="noopener noreferrer">{possessive(airline)} bag and travel rules<span className="sr-only"> (opens the airline’s site)</span></a></p>}
      </section>

      <section className="fr-sec -change" aria-labelledby={`${base}-chg`}>
        <H className="fr-sec__title" id={`${base}-chg`}><Icon name="change" />Changes</H>
        <p className={`fr-state -${ruleKind(r.change)}`}><Icon name={MARK[ruleKind(r.change)]} size="sm" />{changeShort(r.change, fee)}</p>
        <p className="fr-text">{changeDetail(r.change, fee)}</p>
        {r.legChange?.map((lc, i) => lc && JSON.stringify(lc) !== JSON.stringify(r.change)
          ? <p className="fr-text" key={i}><b>Changing only {name(i)}:</b> {changeShort(lc, fee).replace(/^\w/, (c) => c.toLowerCase())}. {lc.status === 'fee' || lc.status === 'free' ? 'Plus any difference in fare.' : ''}</p>
          : null)}
        {r.change.status !== 'no' && r.change.status !== 'unknown' && <p className="fr-note t-small t-muted">{BEFORE_DEPARTURE} {HOW_TO_CHANGE}</p>}
      </section>

      <section className="fr-sec -refund" aria-labelledby={`${base}-ref`}>
        <H className="fr-sec__title" id={`${base}-ref`}><Icon name="refund" />Cancellation and refunds</H>
        <p className={`fr-state -${ruleKind(r.refund)}`}><Icon name={MARK[ruleKind(r.refund)]} size="sm" />{refundShort(r.refund, fee)}</p>
        <p className="fr-text">{refundDetail(r.refund, fee)}</p>
        {back !== null && paid && <p className="fr-text t-num"><b>On this booking:</b> about {fee({ amount: back, currency: paid.currency })} back if you cancel before the first flight.</p>}
        <ul className="fr-notes">
          {r.refund.status !== 'no' && r.refund.status !== 'unknown' && <li>{REFUND_PAID}</li>}
          <li>{NO_SHOW}</li>
          <li>{r.refund.status === 'no' ? 'To cancel, contact us with your booking reference before the first flight.' : HOW_TO_CHANGE}</li>
        </ul>
      </section>

      <section className="fr-sec -seat" aria-labelledby={`${base}-seat`}>
        <H className="fr-sec__title" id={`${base}-seat`}><Icon name="seat" />Seats and cabin</H>
        <ul className="fr-list">
          <Row kind={seatKind(r.seat)} icon="seat" label="Seat choice" value={seatShort(r.seat, fee)} sub={seatDetail(r.seat, fee, airline)} />
          <Row kind="yes" icon="plane" label="Cabin" value={[r.cabin, r.brand ? `${r.brand} fare` : ''].filter(Boolean).join(', ')} />
          {r.priority === true && <Row kind="yes" icon="ticket" label="Boarding" value="Priority boarding included" />}
          {onboardLines(r.onboard).length > 0 && (
            <li className="fr-row -yes">
              <span className="fr-row__icon" aria-hidden="true"><Icon name="wifi" /></span>
              <span className="fr-row__body">
                <span className="fr-row__label">On board, as the airline lists it</span>
                <ul className="fr-row__lines">{onboardLines(r.onboard).map((l) => <li key={l} className="fr-row__sub">{l}</li>)}</ul>
              </span>
            </li>
          )}
        </ul>
        {operated.length > 0 && <p className="fr-note t-small t-muted">Some flights are operated by {operated.map(airlineName).join(' and ')}. Its check-in and bag rules may apply on those flights.</p>}
      </section>

      <p className="fr-source t-small t-muted">{sourceLine(r, airline)} <Link prefetch={false} className="a-link" href="/help/changes/change-or-cancel">How changes and refunds work</Link></p>
    </div>
  );
}

/* the panel in a dialog; a full-screen sheet below 1025. With offer and fare (before booking), the
   fare's extra bags are asked from the airline when it opens. */
export function FareRulesDialog({ open, onClose, title, offer, fare, ...panel }: PanelProps & { open: boolean; onClose: () => void; title: string; offer?: Offer; fare?: FareId }) {
  const f = offer && fare ? offer.fares.find((x) => x.id === fare) : undefined;
  const ex = useExtras(f ? offer! : null, open && !!f && !panel.booked, fare);
  const extras = panel.extras ?? (f ? withExtras(f, ex).extras : undefined);
  return (
    <Dialog open={open} onClose={onClose} title={title} sheet closeLabel="Close fare rules" footer={<Button variant="outline" onClick={onClose}>Close</Button>}>
      {open && <FareRulesPanel {...panel} extras={extras} headingLevel={3} />}
    </Dialog>
  );
}
