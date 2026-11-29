/* =====================================================================
   Landfall: fare rules (round 6, FARES)
   One structured shape for what a fare includes and what happens if
   plans change, whichever supplier priced it:
   - bags per traveler type and per flight leg (personal item, cabin bag,
     checked bags), with the weight and size when the airline gives them;
   - extra bags the airline sells, with their price and limits (Duffel's
     available_services, fetched on the fares page; the simulated
     catalogue's own sample prices);
   - changes and cancellation before departure, with the airline's fee;
   - seat choice, cabin, fare brand and priority boarding.
   Nothing here invents a number: a limit or fee the airline doesn't send
   stays null and the text says who sets it. Amounts are minor units in
   the airline's currency (Fee); the pages format them (feeFormat).
   Text helpers are shared by the pages, the booking email and checkout.
   Isomorphic: no server imports.
   ===================================================================== */
import { fromMinor } from '@/lib/travel/money';
import { plural } from '@/lib/format';

/* ===== Shape ===== */
export type Fee = { amount: number; currency: string };
export type BagKind = 'personal' | 'cabin' | 'checked';
/* cm, as the airline lists them (length, width, height) */
export type Dims = [number, number, number];
export type Bag = {
  kind: BagKind;
  /* included: comes with the fare; fee: the airline sells it; none: not included; unknown: the airline doesn't say */
  status: 'included' | 'fee' | 'none' | 'unknown';
  quantity: number;          /* pieces included (0 unless included) */
  kg?: number | null;        /* per piece, when the airline gives it */
  dims?: Dims | null;        /* per piece */
  linear?: number | null;    /* length + width + height, cm, when the airline gives a total instead */
};
export type PaxKind = 'adult' | 'child' | 'infant';
/* the allowance on some legs (slice indexes); child and infant only when they differ from adult */
export type LegBags = { legs: number[]; adult: Bag[]; child?: Bag[]; infant?: Bag[] };
export type ExtraBag = {
  kind: 'cabin' | 'checked';
  price: Fee;                /* one bag, one traveler, for the legs listed */
  max: number;               /* most a traveler can add */
  kg?: number | null; dims?: Dims | null;
  legs: number[];            /* slice indexes it covers */
};
/* free: allowed with no airline fee; fee: allowed for a known fee; allowed: allowed, fee not given;
   no: not allowed; unknown: the airline doesn't say */
export type Rule = { status: 'free' | 'fee' | 'allowed' | 'no' | 'unknown'; fee?: Fee | null; perTraveler?: boolean };
/* included: free seat choice; choose: can choose before check-in (price not given); assigned: given at
   check-in (fee: the price to choose earlier, when known); unknown: not said */
export type SeatRule = { status: 'included' | 'choose' | 'assigned' | 'unknown'; fee?: Fee | null; extraLegroom?: boolean };
export type FareRules = {
  sample?: 'demo' | 'test';  /* demo: the simulated catalogue; test: a supplier's test system */
  carrier: string;           /* the airline code whose rules apply */
  rulesUrl?: string | null;  /* the airline's conditions of carriage */
  cabin: string;             /* "Economy", or the airline's own name for it */
  brand?: string | null;
  bags: LegBags[];
  /* undefined: not checked yet (the fares page asks the airline); [] none offered */
  extras?: ExtraBag[];
  change: Rule;
  /* a leg changed on its own, when the airline says it differs from changing the whole trip */
  legChange?: (Rule | null)[];
  refund: Rule;
  seat: SeatRule;
  priority?: boolean | null;
  /* what the airline says about the cabin across every flight (Duffel's cabin amenities) */
  onboard?: { wifi?: 'free' | 'paid' | 'available' | 'some' | 'none'; power?: 'all' | 'some' | 'none'; pitch?: number | null };
};

/* ===== Formatting ===== */
/* "Kittiwake Air’s", "Duffel Airways’" */
export const possessive = (name: string) => (/s$/i.test(name) ? `${name}’` : `${name}’s`);
/* a fee in words: US dollars through the page's own helper, anything else as "GBP 100.00" */
export type FeeFormat = (f: Fee) => string;
export const feeFormat = (usd: (cents: number) => string): FeeFormat => (f) => (f.currency === 'USD' ? usd(f.amount) : `${f.currency} ${fromMinor(f.amount, f.currency)}`);

export const BAG_LABEL: Record<BagKind, string> = { personal: 'Personal item', cabin: 'Cabin bag', checked: 'Checked bags' };
const ONE: Record<BagKind, [string, string]> = { personal: ['personal item', 'personal items'], cabin: ['cabin bag', 'cabin bags'], checked: ['checked bag', 'checked bags'] };

export const dimsText = (d: Dims) => `${d[0]} x ${d[1]} x ${d[2]} cm`;
/* "up to 23 kg", "up to 23 kg each", "" */
export function kgText(b: Pick<Bag, 'kg' | 'quantity'>): string {
  return b.kg ? `up to ${b.kg} kg${b.quantity > 1 ? ' each' : ''}` : '';
}
/* the size: "55 x 40 x 23 cm", "158 cm in total (length, width and height)" */
export function sizeText(b: Pick<Bag, 'dims' | 'linear'>): string {
  if (b.dims) return dimsText(b.dims);
  if (b.linear) return `${b.linear} cm in total (length + width + height)`;
  return '';
}
export const hasLimits = (b: Bag) => !!(b.kg || b.dims || b.linear);

/* the bag in a few words: "1 cabin bag, up to 10 kg", "2 checked bags, up to 23 kg each", "Not included" */
export function bagShort(b: Bag): string {
  if (b.status === 'included') return [plural(b.quantity, ...ONE[b.kind]), kgText(b)].filter(Boolean).join(', ');
  if (b.status === 'fee') return 'For a fee';
  if (b.status === 'none') return 'Not included';
  return 'Not listed';
}
/* the line under it: the size, or who sets the limits */
export function bagSub(b: Bag, airline: string): string {
  if (b.status === 'included') {
    const size = sizeText(b);
    if (b.kind === 'personal') return size ? `Fits under the seat in front, ${size}` : 'Fits under the seat in front';
    if (size) return size;
    return b.kg ? `Size limits are set by ${airline}` : `Size and weight limits are set by ${airline}`;
  }
  if (b.status === 'fee') return 'You can add one for a fee';
  if (b.status === 'none') return '';
  return b.kind === 'personal'
    ? `${airline} doesn’t list it. Airlines usually allow one small bag under the seat.`
    : `${airline} doesn’t list it. Check with the airline before you fly.`;
}
export const bagOf = (bags: Bag[], kind: BagKind): Bag | undefined => bags.find((b) => b.kind === kind);

/* ---------- legs ---------- */
export type LegName = (leg: number) => string;
/* "Every flight", "London to New York", "Both flights" */
export function legsText(legs: number[], total: number, name: LegName): string {
  if (total <= 1) return '';
  if (legs.length >= total) return total === 2 ? 'Each way' : 'Every flight';
  return legs.map(name).join(', ');
}
/* the price unit of an extra bag: "per traveler, each way", "per traveler, London to New York" */
export function extraUnit(x: ExtraBag, total: number, name: LegName): string {
  if (total <= 1) return 'per traveler';
  if (x.legs.length === 1) return `per traveler, ${name(x.legs[0])}`;
  if (x.legs.length >= total) return 'per traveler, for the whole trip';
  return `per traveler, ${x.legs.map(name).join(' and ')}`;
}
export function extraLine(x: ExtraBag): string {
  const word = x.kind === 'checked' ? 'Extra checked bag' : 'Cabin bag';
  return [word, x.kg ? `up to ${x.kg} kg` : '', x.dims ? dimsText(x.dims) : ''].filter(Boolean).join(', ');
}
/* the cheapest extra of a kind: the "from" price in summaries */
export function cheapestExtra(r: FareRules, kind: 'cabin' | 'checked'): ExtraBag | undefined {
  return (r.extras ?? []).filter((x) => x.kind === kind).sort((a, b) => a.price.amount - b.price.amount)[0];
}

/* ---------- changes and refunds ---------- */
const per = (r: Rule) => (r.perTraveler ? ' per traveler' : '');
export type RuleKind = 'yes' | 'fee' | 'no' | 'unknown';
export function ruleKind(r: Rule): RuleKind {
  return r.status === 'free' ? 'yes' : r.status === 'fee' || r.status === 'allowed' ? 'fee' : r.status === 'no' ? 'no' : 'unknown';
}
/* short, for cells and chips */
export function changeShort(r: Rule, fee: FeeFormat): string {
  if (r.status === 'free') return 'Free changes';
  if (r.status === 'fee' && r.fee) return `Changes for ${fee(r.fee)}${per(r)}`;
  if (r.status === 'allowed') return 'Changes for a fee';
  if (r.status === 'no') return 'No changes';
  return 'Changes not stated';
}
export function changeDetail(r: Rule, fee: FeeFormat): string {
  if (r.status === 'free') return 'No change fee from the airline. You pay only any difference in fare.';
  if (r.status === 'fee' && r.fee) return `The airline charges ${fee(r.fee)}${per(r)} to change, plus any difference in fare.`;
  if (r.status === 'allowed') return 'Changes are allowed. The airline charges a fee it hasn’t shared with us, plus any difference in fare. Ask us for the cost before you change.';
  if (r.status === 'no') return 'Once booked, these flights can’t be changed.';
  return 'The airline hasn’t said. Treat this fare as not changeable.';
}
export function refundShort(r: Rule, fee: FeeFormat): string {
  if (r.status === 'free') return 'Fully refundable';
  if (r.status === 'fee' && r.fee) return `Refundable, minus ${fee(r.fee)}${per(r)}`;
  if (r.status === 'allowed') return 'Refundable, minus a fee';
  if (r.status === 'no') return 'Non-refundable';
  return 'Refunds not stated';
}
export function refundDetail(r: Rule, fee: FeeFormat): string {
  if (r.status === 'free') return 'Cancel before the first flight and you get the full fare back.';
  if (r.status === 'fee' && r.fee) return `Cancel before the first flight and you get the fare back, minus a ${fee(r.fee)}${per(r)} cancellation fee.`;
  if (r.status === 'allowed') return 'Cancel before the first flight and you get the fare back, minus a cancellation fee the airline hasn’t shared with us.';
  if (r.status === 'no') return 'If you cancel, the airline keeps the fare. Some airport taxes may still be refunded; ask us.';
  return 'The airline hasn’t said. Treat this fare as not refundable.';
}
/* what comes back on the whole booking, when it can be worked out from this fare's own numbers */
export function refundBack(r: Rule, total: number, currency: string, seated: number): number | null {
  if (r.status === 'free') return total;
  /* Duffel doesn't say whether its penalty is per traveler or per booking: no estimate for a party then */
  if (r.status === 'fee' && r.fee && r.fee.currency === currency && (r.perTraveler !== undefined || seated <= 1)) {
    const back = total - r.fee.amount * (r.perTraveler ? Math.max(1, seated) : 1);
    return back > 0 ? back : 0;
  }
  return null;
}

/* ---------- seats ---------- */
export function seatShort(s: SeatRule, fee: FeeFormat): string {
  if (s.status === 'included') return s.extraLegroom ? 'Any seat, extra legroom too' : 'Seat choice included';
  if (s.status === 'choose') return 'Choose before check-in';
  if (s.status === 'assigned') return s.fee ? `Seat choice from ${fee(s.fee)}` : 'Assigned at check-in';
  return 'Seats not stated';
}
export function seatDetail(s: SeatRule, fee: FeeFormat, airline: string): string {
  if (s.status === 'included') return s.extraLegroom ? 'Choose any seat before check-in, extra legroom seats included.' : 'Choose a standard seat with the airline before check-in, at no extra cost.';
  if (s.status === 'choose') return `You can choose your seat with ${airline} before check-in. The airline may charge for some seats.`;
  if (s.status === 'assigned') return s.fee
    ? `${airline} gives you a seat at check-in. To choose one earlier, the airline charges from ${fee(s.fee)} per traveler, per flight.`
    : `${airline} gives you a seat at check-in. Choosing one earlier may cost extra.`;
  return `The airline hasn’t said whether you can choose a seat before check-in.`;
}
export const seatKind = (s: SeatRule): RuleKind => (s.status === 'included' ? 'yes' : s.status === 'choose' ? 'yes' : s.status === 'assigned' ? (s.fee ? 'fee' : 'no') : 'unknown');

/* ---------- general lines (airline practice, not this fare's data, so worded with "may") ---------- */
export const REFUND_PAID = 'Refunds go back to the card you paid with. Once the airline approves one, banks usually show it within 5 to 10 business days.';
export const NO_SHOW = 'If you miss a flight without canceling first, the airline may cancel the rest of the trip, including the return, and keep the fare.';
export const HOW_TO_CHANGE = 'To change or cancel, contact us with your booking reference before the first flight. We ask the airline for you.';
export const BEFORE_DEPARTURE = 'These rules apply until the first flight leaves.';
export const EXTRAS_NOTE = 'Prices the airline quoted for this search. Destaero can’t add bags yet; you may be able to add them with the airline after you book.';

/* ---------- plain text, for emails and print ---------- */
export function bagsText(r: FareRules, airline: string): string {
  const first = r.bags[0];
  if (!first) return '';
  const parts = (['personal', 'cabin', 'checked'] as BagKind[]).map((k) => bagOf(first.adult, k)).filter((b): b is Bag => !!b && b.status === 'included')
    .map((b) => [plural(b.quantity, ...ONE[b.kind]), kgText(b), sizeText(b)].filter(Boolean).join(', '));
  const none = (['cabin', 'checked'] as BagKind[]).map((k) => bagOf(first.adult, k)).filter((b): b is Bag => !!b && b.status !== 'included' && b.status !== 'unknown')
    .map((b) => (b.status === 'fee' ? `${ONE[b.kind][0]} for a fee` : `no ${ONE[b.kind][0]} included`));
  const list = [...parts, ...none];
  if (!list.length) return `Bags as ${airline} allows.`;
  return `Per traveler${r.bags.length > 1 ? ' on the outbound flight' : ''}: ${list.join('; ')}.`;
}
export function rulesText(r: FareRules, airline: string, fee: FeeFormat): { bags: string; changes: string; refund: string } {
  return { bags: bagsText(r, airline), changes: changeDetail(r.change, fee), refund: refundDetail(r.refund, fee) };
}

/* the same bags on every leg read once */
export function sameBags(a: Bag[], b: Bag[]): boolean { return JSON.stringify(a) === JSON.stringify(b); }

/* ---------- reading lists ---------- */
/* extras for reading: the same bag at the same price on each leg reads once ("each way") */
export type ExtraRow = { x: ExtraBag; unit: string };
const extraKey = (x: ExtraBag) => JSON.stringify([x.kind, x.kg ?? null, x.dims ?? null, x.price, x.max]);
export function extraRows(list: ExtraBag[], total: number, name: LegName): ExtraRow[] {
  const groups: { x: ExtraBag; legs: number[]; single: boolean }[] = [];
  for (const x of list) {
    const g = x.legs.length === 1 ? groups.find((y) => y.single && extraKey(y.x) === extraKey(x)) : undefined;
    if (g) g.legs.push(...x.legs); else groups.push({ x, legs: [...x.legs], single: x.legs.length === 1 });
  }
  return groups.map((g) => {
    const x = { ...g.x, legs: g.legs };
    if (!g.single || g.legs.length === 1) return { x, unit: extraUnit(x, total, name) };
    return { x, unit: g.legs.length >= total ? (total === 2 ? 'per traveler, each way' : 'per traveler, per flight') : `per traveler, per flight: ${g.legs.map(name).join(', ')}` };
  });
}

/* the cabin, as the airline describes it across every flight */
export function onboardLines(o: FareRules['onboard']): string[] {
  if (!o) return [];
  const out: string[] = [];
  const wifi = { free: 'Free Wi-Fi on board', paid: 'Wi-Fi on board, for a fee', available: 'Wi-Fi on board', some: 'Wi-Fi on some of the flights', none: 'No Wi-Fi on board' } as const;
  const power = { all: 'Power outlets at the seats', some: 'Power outlets on some of the flights', none: 'No power outlets' } as const;
  if (o.wifi) out.push(wifi[o.wifi]);
  if (o.power) out.push(power[o.power]);
  if (o.pitch) out.push(`Seat pitch about ${o.pitch} inches (the space from your seat to the one in front)`);
  return out;
}
