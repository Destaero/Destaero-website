/* Rewrites components/chrome/Sprite.tsx: fill weight for object glyphs, Landfall spot art for the -duo ids. */
const fs = require('fs');
delete require.cache[require.resolve('./spots.js')];
const G = require('./gen.js');
const SITE = 'c:/Users/varun/OneDrive/Desktop/s20/digital-heroes/travel-booking/landfall/site';
const SRC = 'c:/Users/varun/OneDrive/Desktop/s20/digital-heroes/travel-booking/landfall/build/r5-src';
const FILE = `${SITE}/components/chrome/Sprite.tsx`;
const MAP = { takeoff: 'airplane-takeoff', land: 'airplane-landing', plane: 'airplane-tilt', bed: 'bed', building: 'buildings', deal: 'seal-percent', pin: 'map-pin', calendar: 'calendar-dots', user: 'user', users: 'users', baby: 'baby', seat: 'armchair', bag: 'briefcase', suitcase: 'suitcase-rolling', ticket: 'ticket', card: 'credit-card', clock: 'clock', doc: 'file-text', door: 'door-open', help: 'question', check: 'check-circle', alert: 'warning', info: 'info', error: 'warning-octagon', lock: 'lock-simple', mail: 'envelope-simple', phone: 'phone', globe: 'globe-simple', map: 'map-trifold', coffee: 'coffee', gym: 'barbell', pool: 'swimming-pool', spa: 'flower-lotus', glass: 'martini', parking: 'letter-circle-p', snow: 'snowflake', paw: 'paw-print', access: 'wheelchair', moon: 'moon-stars', sunrise: 'sun-horizon', sun: 'sun', sunset: 'moon', 'thumbs-up': 'thumbs-up', 'thumbs-down': 'thumbs-down', chat: 'chat-circle-text', headset: 'headset' };
const BOLD = { wifi: 'wifi-high' };
const only = process.argv[2] === 'spots-only';
let src = fs.readFileSync(FILE, 'utf8');
const lines = src.split('\n');
const out = [];
let spotsDone = false;
for (const line of lines) {
  const m = line.match(/^(\s*)<symbol id="i-([a-z0-9-]+)" viewBox="0 0 (?:256 256|48 48)">/);
  if (m && m[2].endsWith('-duo')) {
    if (!spotsDone) {
      spotsDone = true;
      for (const id of G.ids) out.push(`${m[1]}${G.jsx(id)} {/* ${G.S[id].name} */}`);
    }
    continue;
  }
  if (line.includes('{/* ---- round 5: duotone spot icons') || line.includes('{/* ---- round 5: Landfall spot art')) {
    out.push(line.replace(/\{\/\* ---- round 5: duotone spot icons.*\*\/\}/, '{/* ---- round 5: Landfall spot art (48 grid, flat tones from --spot-*, see the header comment) ---- */}'));
    continue;
  }
  if (m && BOLD[m[2]]) {
    const svg = fs.readFileSync(`${SRC}/bold/${BOLD[m[2]]}-bold.svg`, 'utf8');
    const paths = [...svg.matchAll(/<path d="([^"]+)"\/?>/g)].map((x) => `<path d="${x[1]}" />`).join('');
    out.push(`${m[1]}<symbol id="i-${m[2]}" viewBox="0 0 256 256">${paths}</symbol> {/* ${BOLD[m[2]]} */}`);
    continue;
  }
  if (m && MAP[m[2]] && !only) {
    const name = MAP[m[2]];
    const svg = fs.readFileSync(`${SRC}/fill/${name}-fill.svg`, 'utf8');
    const paths = [...svg.matchAll(/<path d="([^"]+)"\/?>/g)].map((x) => `<path d="${x[1]}" />`).join('');
    if (!paths) throw new Error('no path in ' + name);
    out.push(`${m[1]}<symbol id="i-${m[2]}" viewBox="0 0 256 256">${paths}</symbol> {/* ${name} (fill) */}`);
    continue;
  }
  out.push(line);
}
src = out.join('\n');
if (!spotsDone) throw new Error('duo block not found');
fs.writeFileSync(FILE, src);
console.log('ok', G.ids.length, 'spots');
