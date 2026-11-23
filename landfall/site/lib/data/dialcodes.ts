/* =====================================================================
   Landfall: international calling codes (ITU-T E.164) for the phone
   field (components/ui/PhoneField.tsx). One row per place in
   lib/data/countries.ts COUNTRIES that has a code of its own or shares
   one; seven with no public numbering of their own are left out:
   Antarctica (AQ), Bouvet Island (BV), Heard & McDonald Islands (HM),
   French Southern Territories (TF), South Georgia & South Sandwich
   Islands (GS), U.S. Outlying Islands (UM) and the Pitcairn Islands (PN).
   - Where places share a code (+1, +7, +44, +47, +61, +212, +262, +358,
     +39, +590, +599) the first listed is the main one; the others carry
     the leading digits of their own numbers (area codes for the North
     American Numbering Plan), so a full number finds its place.
   - noTrunk: places whose national numbers begin with 0, so a leading 0
     is part of the number and is kept (Italy, San Marino, the Vatican,
     Côte d'Ivoire, Congo-Brazzaville, Gabon, Benin).
   ===================================================================== */
import { COUNTRIES } from './countries';

export type DialCode = {
  code: string;      /* ISO 3166-1 alpha-2 */
  name: string;      /* as lib/data/countries.ts names it */
  dial: string;      /* digits after the +, "44" */
  lead?: string[];   /* leading national digits that pick this place within a shared code */
  main?: boolean;    /* the fallback within a shared code */
  noTrunk?: boolean; /* a leading 0 is part of the number */
};

/* the leading digits of the places that share a code with a larger neighbour */
const LEAD: Record<string, string[]> = {
  /* North American Numbering Plan: Canada's area codes, then each Caribbean and Pacific member's */
  CA: ['204', '226', '236', '249', '250', '257', '263', '289', '306', '343', '354', '365', '367', '368', '382', '387', '403', '416', '418', '428', '431', '437', '438', '450', '460', '468', '474', '506', '514', '519', '548', '579', '581', '584', '587', '604', '613', '639', '647', '672', '683', '705', '709', '742', '753', '778', '780', '782', '807', '819', '825', '867', '873', '879', '902', '905', '942'],
  AS: ['684'], AI: ['264'], AG: ['268'], BS: ['242'], BB: ['246'], BM: ['441'], VG: ['284'], KY: ['345'], DM: ['767'], DO: ['809', '829', '849'],
  GD: ['473'], GU: ['671'], JM: ['876', '658'], MS: ['664'], MP: ['670'], PR: ['787', '939'], SX: ['721'], KN: ['869'], LC: ['758'], VC: ['784'],
  TT: ['868'], TC: ['649'], VI: ['340'],
  /* +7: Kazakhstan's numbers begin with 6 or 7 */
  KZ: ['6', '7'],
  /* +44: the Crown Dependencies' landline codes and mobile ranges */
  GG: ['1481', '7781', '7839'], JE: ['1534', '7509', '7797', '7829', '7937'], IM: ['1624', '7524', '7624', '7924'],
  /* +47, +358, +61, +262, +599, +39, +212 */
  SJ: ['79'], AX: ['18'], CX: ['89164'], CC: ['89162'], YT: ['269', '639'], BQ: ['3', '4', '7'], CW: ['9'], VA: ['06698'], EH: ['5288', '5289']
};

const MAIN = new Set(['US', 'RU', 'GB', 'NO', 'FI', 'AU', 'RE', 'CW', 'IT', 'MA', 'GP']);
const NO_TRUNK = new Set(['IT', 'SM', 'VA', 'CI', 'CG', 'GA', 'BJ']);

const DIAL: Record<string, string> = {
  AF: '93', AX: '358', AL: '355', DZ: '213', AS: '1', AD: '376', AO: '244', AI: '1', AG: '1', AR: '54', AM: '374', AW: '297', AU: '61', AT: '43', AZ: '994',
  BS: '1', BH: '973', BD: '880', BB: '1', BY: '375', BE: '32', BZ: '501', BJ: '229', BM: '1', BT: '975', BO: '591', BA: '387', BW: '267', BR: '55', IO: '246',
  VG: '1', BN: '673', BG: '359', BF: '226', BI: '257', KH: '855', CM: '237', CA: '1', CV: '238', BQ: '599', KY: '1', CF: '236', TD: '235', CL: '56', CN: '86',
  CX: '61', CC: '61', CO: '57', KM: '269', CG: '242', CD: '243', CK: '682', CR: '506', CI: '225', HR: '385', CU: '53', CW: '599', CY: '357', CZ: '420', DK: '45',
  DJ: '253', DM: '1', DO: '1', EC: '593', EG: '20', SV: '503', GQ: '240', ER: '291', EE: '372', SZ: '268', ET: '251', FK: '500', FO: '298', FJ: '679', FI: '358',
  FR: '33', GF: '594', PF: '689', GA: '241', GM: '220', GE: '995', DE: '49', GH: '233', GI: '350', GR: '30', GL: '299', GD: '1', GP: '590', GU: '1', GT: '502',
  GG: '44', GN: '224', GW: '245', GY: '592', HT: '509', HN: '504', HK: '852', HU: '36', IS: '354', IN: '91', ID: '62', IR: '98', IQ: '964', IE: '353', IM: '44',
  IL: '972', IT: '39', JM: '1', JP: '81', JE: '44', JO: '962', KZ: '7', KE: '254', KI: '686', KW: '965', KG: '996', LA: '856', LV: '371', LB: '961', LS: '266',
  LR: '231', LY: '218', LI: '423', LT: '370', LU: '352', MO: '853', MG: '261', MW: '265', MY: '60', MV: '960', ML: '223', MT: '356', MH: '692', MQ: '596', MR: '222',
  MU: '230', YT: '262', MX: '52', FM: '691', MD: '373', MC: '377', MN: '976', ME: '382', MS: '1', MA: '212', MZ: '258', MM: '95', NA: '264', NR: '674', NP: '977',
  NL: '31', NC: '687', NZ: '64', NI: '505', NE: '227', NG: '234', NU: '683', NF: '672', KP: '850', MK: '389', MP: '1', NO: '47', OM: '968', PK: '92', PW: '680',
  PS: '970', PA: '507', PG: '675', PY: '595', PE: '51', PH: '63', PL: '48', PT: '351', PR: '1', QA: '974', RE: '262', RO: '40', RU: '7', RW: '250', WS: '685',
  SM: '378', ST: '239', SA: '966', SN: '221', RS: '381', SC: '248', SL: '232', SG: '65', SX: '1', SK: '421', SI: '386', SB: '677', SO: '252', ZA: '27', KR: '82',
  SS: '211', ES: '34', LK: '94', BL: '590', SH: '290', KN: '1', LC: '1', MF: '590', PM: '508', VC: '1', SD: '249', SR: '597', SJ: '47', SE: '46', CH: '41',
  SY: '963', TW: '886', TJ: '992', TZ: '255', TH: '66', TL: '670', TG: '228', TK: '690', TO: '676', TT: '1', TN: '216', TR: '90', TM: '993', TC: '1', TV: '688',
  VI: '1', UG: '256', UA: '380', AE: '971', GB: '44', US: '1', UY: '598', UZ: '998', VU: '678', VA: '39', VE: '58', VN: '84', WF: '681', EH: '212', YE: '967',
  ZM: '260', ZW: '263'
};

/* every place with a code, A to Z by name (the order of COUNTRIES) */
export const DIAL_CODES: DialCode[] = COUNTRIES.filter(([c]) => DIAL[c]).map(([code, name]) => ({
  code, name, dial: DIAL[code],
  ...(LEAD[code] ? { lead: LEAD[code] } : {}),
  ...(MAIN.has(code) ? { main: true } : {}),
  ...(NO_TRUNK.has(code) ? { noTrunk: true } : {})
}));

const BY_CODE = new Map(DIAL_CODES.map((d) => [d.code, d]));
export const dialOf = (code: string | null | undefined): DialCode | null => BY_CODE.get((code || '').toUpperCase()) ?? null;

/* the codes in use, longest first, for prefix matching */
const DIALS = [...new Set(DIAL_CODES.map((d) => d.dial))].sort((a, b) => b.length - a.length);

/* Other names people search by (comma separated). Hand written. */
export const DIAL_ALSO: Record<string, string> = {
  US: 'usa, us, america, united states of america', GB: 'uk, great britain, britain, england, scotland, wales, northern ireland',
  AE: 'uae, emirates, dubai, abu dhabi', NL: 'holland', KR: 'korea, republic of korea', KP: 'dprk', CZ: 'czech republic', CI: 'ivory coast, cote d ivoire',
  CV: 'cabo verde', SZ: 'swaziland', MK: 'macedonia', MM: 'burma', TR: 'turkey, turkiye', CD: 'drc, dr congo, democratic republic of the congo',
  CG: 'republic of the congo', VA: 'holy see', TL: 'east timor', PS: 'palestine', RU: 'russian federation', LA: 'lao', VN: 'viet nam', HK: 'hong kong',
  MO: 'macau', BA: 'bosnia, herzegovina', TT: 'trinidad, tobago', AG: 'antigua, barbuda', KN: 'st kitts, saint kitts, nevis', LC: 'saint lucia',
  VC: 'saint vincent, grenadines', BL: 'saint barthelemy, st barts', MF: 'saint martin', PM: 'saint pierre, miquelon', SH: 'saint helena',
  SX: 'st maarten', VI: 'us virgin islands', VG: 'bvi', DE: 'deutschland', ES: 'espana', IE: 'eire', IN: 'bharat', JP: 'nippon', NZ: 'aotearoa',
  SA: 'ksa', ZA: 'rsa', CH: 'swiss', FM: 'micronesia', ST: 'sao tome', WF: 'futuna', SJ: 'svalbard, jan mayen', BQ: 'bonaire, saba, sint eustatius',
  CW: 'curacao', RE: 'reunion', AX: 'aland', TC: 'turks, caicos', FK: 'falklands, malvinas'
};

export const NANP = (code: string) => dialOf(code)?.dial === '1';

/* The place for a national number within its calling code: a member whose leading digits match wins; then the
   preferred place if it shares the code and has no leading digits of its own (or the number is still too short to
   tell); then the code's main place. For +1 that means area codes first, then the default if it is in the plan,
   then the United States. */
export function placeFor(dial: string, national: string, prefer?: string | null): DialCode | null {
  const group = DIAL_CODES.filter((d) => d.dial === dial);
  if (!group.length) return null;
  if (group.length === 1) return group[0];
  const hit = group.filter((d) => d.lead?.some((l) => national.startsWith(l))).sort((a, b) => longest(b, national) - longest(a, national))[0];
  if (hit) return hit;
  const p = prefer ? group.find((d) => d.code === prefer.toUpperCase()) : undefined;
  const leadLen = Math.max(0, ...group.flatMap((d) => d.lead ?? []).map((l) => l.length));
  if (p && (!p.lead || national.length < Math.min(leadLen, 3))) return p;
  return group.find((d) => d.main) ?? group[0];
}
const longest = (d: DialCode, n: string) => Math.max(0, ...(d.lead ?? []).filter((l) => n.startsWith(l)).map((l) => l.length));

/* the calling code at the start of a string of digits (no +), longest first */
export function dialPrefix(digits: string): string | null {
  for (const d of DIALS) if (digits.startsWith(d)) return d;
  return null;
}

/* the national part as E.164 wants it: digits only, the trunk prefix taken off (a leading 0; a leading 1 or 8
   on an 11-digit number for +1 and +7) */
export function nationalDigits(text: string, place: DialCode | null): string {
  let n = text.replace(/\D/g, '');
  if (!place) return n;
  if (place.dial === '1' && n.length === 11 && n.startsWith('1')) n = n.slice(1);
  else if (place.dial === '7' && n.length === 11 && n.startsWith('8')) n = n.slice(1);
  else if (!place.noTrunk) n = n.replace(/^0+/, '');
  return n;
}

/* split an E.164 number ("+442079460000") into its place and national digits */
export function splitPhone(e164: string, prefer?: string | null): { place: DialCode; national: string } | null {
  const digits = (e164 || '').replace(/^\s*(\+|00)/, '').replace(/\D/g, '');
  if (!digits) return null;
  const dial = dialPrefix(digits);
  if (!dial) return null;
  const national = digits.slice(dial.length);
  const place = placeFor(dial, national, prefer);
  return place ? { place, national } : null;
}

/* the national digits in readable groups: NANP 3 3 4, others by length ("20 7946 0000" style, kept simple) */
export function groupNational(n: string, dial?: string): string {
  if (dial === '1' && n.length === 10) return `${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}`;
  const at = (...sizes: number[]) => { const out: string[] = []; let i = 0; for (const s of sizes) { if (i >= n.length) break; out.push(n.slice(i, i + s)); i += s; } if (i < n.length) out.push(n.slice(i)); return out.join(' '); };
  switch (n.length) {
    case 0: case 1: case 2: case 3: case 4: return n;
    case 5: return at(2, 3);
    case 6: return at(3, 3);
    case 7: return at(3, 4);
    case 8: return at(4, 4);
    case 9: return at(3, 3, 3);
    case 10: return at(3, 3, 4);
    case 11: return at(3, 4, 4);
    case 12: return at(4, 4, 4);
    default: return at(3, 3, 3, 3);
  }
}

/* an E.164 number for display: "+44 207 946 0000"; anything that does not parse comes back as given */
export function formatPhone(e164: string | null | undefined): string {
  const s = (e164 || '').trim();
  const sp = splitPhone(s);
  if (!sp || !/^\+\d+$/.test(s.replace(/[\s().-]/g, ''))) return s;
  return `+${sp.place.dial} ${groupNational(sp.national, sp.place.dial)}`.trim();
}
