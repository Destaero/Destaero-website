/* =====================================================================
   Destaero: the seasonal layer's still art
   Writes the SVG files in public/season/ that app/styles/season.css lays
   over cards and panels (the moving parts are React: components/season/).
   Seeded, so a re-run writes the same files. Run: node tools/season-art.mjs
   - frost-bl, frost-br            frost creeping in from a corner, like a
                                   window on a cold morning (Christmas: the
                                   destination cards' lower
                                   corners)
   - sill                          a thin ridge of settled snow along a
                                   card's bottom edge (a tile, repeats)
   - ribbon                        a red satin ribbon and bow across the
                                   lead deal's top right corner (Christmas)
   - flakes                        a faint scatter of snowflakes for the grey
                                   Recommended panel
   Round 8b: only Christmas uses still art; the other themes have none.
   ===================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'season');
fs.mkdirSync(out, { recursive: true });
const write = (name, body) => fs.writeFileSync(path.join(out, name), body.replace(/\n\s*/g, '').trim() + '\n');

function rng(seed) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => (Math.round(n * 10) / 10).toString();

/* ---- frost: fern-like feathers growing out of a corner, as frost grows on glass. Each feather is a fine stem with
   short barbs either side, longest near its base; the barbs carry smaller barbs. Thin, soft, and fading out ---- */
function frost(seed, W, H) {
  const rand = rng(seed);
  const lines = [];
  function feather(x, y, ang, len, depth) {
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    lines.push({ d: `M${f(x)} ${f(y)}L${f(x2)} ${f(y2)}`, w: [0.9, 0.6, 0.42][depth], o: [0.62, 0.48, 0.36][depth] });
    if (depth >= 2 || len < 5) return;
    const step = depth === 0 ? 3.2 : 2.4;
    for (let s = step; s < len - 1; s += step * (0.8 + rand() * 0.4)) {
      const px = x + Math.cos(ang) * s, py = y + Math.sin(ang) * s;
      const rest = (len - s) / len;
      for (const side of [1, -1]) {
        if (rand() < 0.12) continue;
        const barb = len * (depth === 0 ? 0.3 : 0.42) * rest * (0.6 + rand() * 0.5);
        feather(px, py, ang + side * (Math.PI / 180) * (52 + rand() * 12), barb, depth + 1);
      }
    }
  }
  /* feathers start close to the corner (0, H), along both edges, and reach in */
  const S = Math.min(W, H);
  for (let i = 0; i < 7; i++) {
    const onBottom = i % 2 === 0;
    const x = onBottom ? rand() * S * 0.22 : 0;
    const y = onBottom ? H : H - rand() * S * 0.22;
    const ang = -(Math.PI / 180) * (onBottom ? 50 + rand() * 38 : 6 + rand() * 38);
    feather(x, y, ang, S * (0.26 + rand() * 0.3), 0);
  }
  /* a few loose crystals */
  const dots = Array.from({ length: 30 }, () => {
    const r = Math.pow(rand(), 1.4) * S * 0.6, a = -rand() * Math.PI / 2;
    return `<circle cx="${f(Math.cos(a) * r)}" cy="${f(H + Math.sin(a) * r)}" r="${f(0.4 + rand() * 0.8)}"/>`;
  }).join('');
  return { lines, dots, S };
}
function frostSvg(seed, W, H, corner) {
  const { lines, dots, S } = frost(seed, W, H);
  const flip = corner === 'bl' ? '' : `translate(${W} 0) scale(-1 1)`;
  const byOpacity = {};
  for (const l of lines) { const k = `${f(l.w)}|${l.o.toFixed(2)}`; (byOpacity[k] ||= []).push(l.d); }
  const strokes = Object.entries(byOpacity).map(([k, ds]) => { const [w, o] = k.split('|'); return `<path d="${ds.join('')}" stroke-width="${w}" stroke-opacity="${o}"/>`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <defs>
      <radialGradient id="h" cx="0" cy="${H}" r="${f(S * 0.95)}" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#fff" stop-opacity=".66"/><stop offset=".35" stop-color="#F2F9FF" stop-opacity=".34"/><stop offset=".7" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="fade" cx="0" cy="${H}" r="${f(S * 0.92)}" gradientUnits="userSpaceOnUse">
        <stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#000"/>
      </radialGradient>
      <mask id="m"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
      <filter id="soft"><feGaussianBlur stdDeviation=".35"/></filter>
    </defs>
    <g transform="${flip}">
      <rect width="${W}" height="${H}" fill="url(#h)"/>
      <g mask="url(#m)" filter="url(#soft)">
        <g fill="none" stroke="#fff" stroke-linecap="round">${strokes}</g>
        <g fill="#fff" fill-opacity=".75">${dots}</g>
      </g>
    </g>
  </svg>`;
}
write('frost-bl.svg', frostSvg(4, 300, 200, 'bl'));
write('frost-br.svg', frostSvg(9, 260, 180, 'br'));

/* ---- the sill: a ridge of snow, periodic over the tile's width so it repeats without a seam ---- */
{
  const W = 240, H = 22;
  const top = (x) => 10 - 2.6 * Math.sin((x / W) * Math.PI * 2 * 3 + 0.6) - 1.6 * Math.sin((x / W) * Math.PI * 2 * 5 + 2.1) - 0.8 * Math.sin((x / W) * Math.PI * 2 * 11);
  let d = `M0 ${H}L0 ${f(top(0))}`;
  for (let x = 4; x <= W; x += 4) d += `L${x} ${f(top(x))}`;
  d += `L${W} ${H}Z`;
  let crest = `M0 ${f(top(0) + 1.2)}`;
  for (let x = 4; x <= W; x += 4) crest += `L${x} ${f(top(x) + 1.2)}`;
  write('sill.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="none">
    <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="#fff"/><stop offset=".6" stop-color="#EEF4FA"/><stop offset="1" stop-color="#D6E2EF"/></linearGradient></defs>
    <path d="${d}" fill="#0B1A42" fill-opacity=".22" transform="translate(0 -1.6)"/>
    <path d="${d}" fill="url(#s)"/>
    <path d="${crest}" fill="none" stroke="#fff" stroke-width="1.2" stroke-opacity=".9"/>
  </svg>`);
}

/* ---- the ribbon: a satin sash across the corner at 45 degrees, a bow on it, tails falling into the card ---- */
write('ribbon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <defs>
    <linearGradient id="sash" x1="0" y1="-13" x2="0" y2="13" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#7A0B16"/><stop offset=".18" stop-color="#B8162A"/><stop offset=".42" stop-color="#F0475A"/><stop offset=".55" stop-color="#D21E33"/><stop offset=".85" stop-color="#9C1020"/><stop offset="1" stop-color="#6E0913"/>
    </linearGradient>
    <radialGradient id="loopL" cx="-30" cy="-16" r="30" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#F45A6C"/><stop offset=".45" stop-color="#D01F34"/><stop offset="1" stop-color="#7C0B17"/>
    </radialGradient>
    <radialGradient id="loopR" cx="30" cy="-16" r="30" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#F45A6C"/><stop offset=".45" stop-color="#D01F34"/><stop offset="1" stop-color="#7C0B17"/>
    </radialGradient>
    <linearGradient id="tail" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8E0E1B"/><stop offset=".45" stop-color="#E23A4D"/><stop offset="1" stop-color="#8A0D1A"/>
    </linearGradient>
    <radialGradient id="knot" cx="-2" cy="-3" r="11" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#F45A6C"/><stop offset=".6" stop-color="#C0182C"/><stop offset="1" stop-color="#7A0B16"/>
    </radialGradient>
    <filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="1.5" dy="3" stdDeviation="2.6" flood-color="#0B1A42" flood-opacity=".38"/></filter>
  </defs>
  <g transform="translate(124 76) rotate(45)">
    <g filter="url(#sh)">
      <rect x="-110" y="-12" width="220" height="24" fill="url(#sash)"/>
      <path d="M-110 -8.5H110M-110 8.5H110" stroke="#fff" stroke-opacity=".12" stroke-width=".8"/>
    </g>
    <g filter="url(#sh)">
      <path d="M-4 7C-8 20-14 34-22 46L-15 43-12 52C-5 38 0 24 3 9Z" fill="url(#tail)"/>
      <path d="M3 7C8 19 13 31 22 41L14 40 13 49C5 36 0 22-3 9Z" fill="url(#tail)"/>
      <path d="M-5 -2C-14 -16-34 -30-46 -22-56 -15-48 6-34 7-22 8-12 5-5 3Z" fill="url(#loopL)"/>
      <path d="M-9 -3C-18 -12-32 -20-40 -15-44 -11-40 -4-33 -2" fill="none" stroke="#5E0710" stroke-opacity=".45" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M-40 -19C-33 -24-22 -20-14 -12" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M5 -2C14 -16 34 -30 46 -22 56 -15 48 6 34 7 22 8 12 5 5 3Z" fill="url(#loopR)"/>
      <path d="M9 -3C18 -12 32 -20 40 -15 44 -11 40 -4 33 -2" fill="none" stroke="#5E0710" stroke-opacity=".45" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M38 -21C31 -24 22 -20 14 -12" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.6" stroke-linecap="round"/>
      <rect x="-8" y="-9" width="16" height="17" rx="5" fill="url(#knot)"/>
      <path d="M-4 -6C-2 -2-2 3-4 6" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" stroke-linecap="round"/>
    </g>
  </g>
</svg>`);

/* ---- faint scatters for the Recommended panel ---- */
function flakePath(x, y, s) {
  let d = '';
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 3) * k, c = Math.cos(a), sn = Math.sin(a);
    const P = (u, v) => `${f(x + c * u - sn * v)} ${f(y + sn * u + c * v)}`;
    d += `M${P(0, 0)}L${P(s, 0)}M${P(s * 0.45, 0)}L${P(s * 0.68, s * 0.2)}M${P(s * 0.45, 0)}L${P(s * 0.68, -s * 0.2)}M${P(s * 0.72, 0)}L${P(s * 0.86, s * 0.12)}M${P(s * 0.72, 0)}L${P(s * 0.86, -s * 0.12)}`;
  }
  return d;
}
{
  const rand = rng(21);
  const flakes = [[300, 40, 22], [236, 96, 12], [338, 128, 9], [168, 34, 9], [270, 162, 15], [120, 120, 7], [204, 150, 6], [350, 76, 6], [80, 58, 5]]
    .map(([x, y, s]) => `<path d="${flakePath(x, y, s)}" stroke-opacity="${f(0.08 + rand() * 0.07)}"/>`).join('');
  write('flakes.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 200" width="380" height="200"><g fill="none" stroke="#0B1A42" stroke-width="1.4" stroke-linecap="round">${flakes}</g></svg>`);
}
console.log('wrote', fs.readdirSync(out).join(', '));
