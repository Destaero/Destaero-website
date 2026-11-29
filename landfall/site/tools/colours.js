// Landfall brand pass: lists every colour literal in app/, components/, lib/ and public/ (not public/images,
// public/flags) with its hue, saturation and lightness, and labels each one.
// Usage (from landfall/site): node tools/colours.js . [--warm]   (--warm: only the warm and non-blue rows)
// Labels: ok (blue, cyan, navy or neutral), WARM (hue 0-60 or 300-360, saturation > 25%), NONBLUE (other hues
// outside 185-262 with saturation > 25%, e.g. green), plus the allowed exceptions: error (the error red family),
// harbour (the alternate palette, allowed to stay), mark (third-party card marks in their own colours).
const fs = require('fs'), path = require('path');
const root = process.argv[2]; const warmOnly = process.argv.includes('--warm');
const dirs = ['app', 'components', 'lib', 'public'];
const skip = [path.join('public', 'images'), path.join('public', 'flags'), path.join('app', 'fonts')];
const exts = new Set(['.css', '.ts', '.tsx', '.js', '.svg', '.json', '.webmanifest', '.html']);
const NAMED = { red: '#FF0000', orange: '#FFA500', yellow: '#FFFF00', gold: '#FFD700', coral: '#FF7F50', tomato: '#FF6347', salmon: '#FA8072', orangered: '#FF4500', crimson: '#DC143C', pink: '#FFC0CB', brown: '#A52A2A', chocolate: '#D2691E', sienna: '#A0522D', goldenrod: '#DAA520', darkorange: '#FF8C00', magenta: '#FF00FF', purple: '#800080', green: '#008000', lime: '#00FF00', olive: '#808000', maroon: '#800000', teal: '#008080', peru: '#CD853F' };
const ERROR = new Set(['#B3261E', '#FBEAE8']);
function walk(d, out) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); const rel = path.relative(root, p); if (skip.some(s => rel.startsWith(s))) continue; if (e.isDirectory()) walk(p, out); else if (exts.has(path.extname(e.name))) out.push(p); } return out; }
function hexToRgb(h) { h = h.replace('#', ''); if (h.length === 3 || h.length === 4) h = h.slice(0, 3).split('').map(c => c + c).join(''); else h = h.slice(0, 6); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); }
function hsl([r, g, b]) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); const l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [Math.round(h), Math.round(s * 100), Math.round(l * 100)]; }
// strip comments but keep line numbers
function stripComments(src, ext) {
  let out = src.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));
  if (ext !== '.css') out = out.replace(/(^|[^:'"`])\/\/[^\n]*/g, (m, a) => a + ' '.repeat(m.length - a.length));
  out = out.replace(/<!--[\s\S]*?-->/g, m => m.replace(/[^\n]/g, ' '));
  // prose attributes (alt, aria-label, title, description) and long strings are not colours
  out = out.replace(/\b(alt|aria-label|title|description|caption|credit|note|line|body|text)\s*[:=]\s*(["'`])(?:\\.|(?!\2).)*\2/g, m => ' '.repeat(m.length));
  return out;
}
const rows = [];
for (const dir of dirs) { const full = path.join(root, dir); if (!fs.existsSync(full)) continue; for (const f of walk(full, [])) {
  const ext = path.extname(f); const raw = fs.readFileSync(f, 'utf8');
  const lines = stripComments(raw, ext).split(/\r?\n/); const rawLines = raw.split(/\r?\n/);
  const isData = ext === '.json';
  let inHarbour = false, depth = 0;
  lines.forEach((ln, i) => {
    if (/data-palette="harbour"\]\s*\{/.test(ln)) { inHarbour = true; depth = 0; }
    const harbourLine = inHarbour || /^\s*harbour\s*:/.test(ln);
    // the seasonal layer's named exception (tokens.css, "Seasonal themes"): its stylesheet, its drawings (React and
    // the still art in public/season), the staff page, and the --c-season and --c-promo tokens under data-season
    const rel = path.relative(root, f).split(path.sep).join('/');
    const seasonFile = /(^|\/)app\/styles\/seasons?\.css$/.test(rel) || /(^|\/)components\/season\//.test(rel) || /(^|\/)app\/seasons\//.test(rel) || /(^|\/)public\/season\//.test(rel);
    const seasonLine = seasonFile || /data-season="[a-z-]+"\]/.test(ln) || (/^\s*--c-(season|promo)(-[a-z]+)?\s*:/.test(ln) && /tokens\.css$/.test(f));
    const found = [];
    for (const m of ln.matchAll(/(?<![&\w])#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g)) { if (/^[0-9]+$/.test(m[1]) && m[1].length === 3 && !/(fill|color|background|stroke|#\w{3}\b\s*[;,'"])/i.test(ln)) continue; found.push([m[0], hexToRgb(m[0])]); }
    for (const m of ln.matchAll(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/g)) found.push([m[0] + ')', [+m[1], +m[2], +m[3]]]);
    for (const m of ln.matchAll(/--c-scrim-rgb:\s*(\d+),\s*(\d+),\s*(\d+)/g)) found.push([m[0], [+m[1], +m[2], +m[3]]]);
    for (const m of ln.matchAll(/hsla?\(\s*(\d+)\s*,?\s*(\d+)%?\s*,?\s*(\d+)/g)) found.push([m[0] + '...)', null, [+m[1], +m[2], +m[3]]]);
    if (!isData) for (const m of ln.matchAll(/(?:color|fill|stroke|background(?:-color)?|border(?:-[a-z]+)?|outline|stop-color|colorPrimary|color[A-Z]\w*)\s*[:=]\s*['"{]?\s*(red|orange|yellow|gold|coral|tomato|salmon|orangered|crimson|pink|brown|chocolate|sienna|goldenrod|darkorange|magenta|purple|green|lime|olive|maroon|teal|peru)\b/g)) found.push([m[1] + ' (named)', hexToRgb(NAMED[m[1]])]);
    for (const [lit, rgb, hslv] of found) {
      const [h, s, l] = rgb ? hsl(rgb) : hslv;
      const warm = s > 25 && (h <= 60 || h >= 300) && l > 3 && l < 98;
      const nonblue = !warm && s > 25 && (h < 185 || h > 262) && l > 3 && l < 98;
      let label = warm ? 'WARM' : nonblue ? 'NONBLUE' : 'ok';
      if (label !== 'ok') {
        if (ERROR.has(lit.toUpperCase())) label = 'error';
        else if (harbourLine) label = 'harbour';
        else if (seasonLine) label = 'season';
        else if (/aria-label="(Visa|Mastercard)"/.test(rawLines[i])) label = 'mark';
      }
      rows.push({ file: path.relative(root, f).split(path.sep).join('/'), line: i + 1, lit, h, s, l, label });
    }
    if (inHarbour) { depth += (ln.match(/\{/g) || []).length - (ln.match(/\}/g) || []).length; if (depth <= 0 && /\}/.test(ln)) inHarbour = false; }
  });
} }
const show = warmOnly ? rows.filter(r => r.label !== 'ok') : rows;
for (const r of show) console.log(`${r.label.padEnd(8)}\t${r.file}:${r.line}\t${r.lit}\th${r.h} s${r.s} l${r.l}`);
const count = k => rows.filter(r => r.label === k).length;
console.log(`\n${rows.length} colour literals. WARM ${count('WARM')}, NONBLUE ${count('NONBLUE')}; allowed: error red ${count('error')}, harbour palette ${count('harbour')}, seasonal hints ${count('season')}, card marks ${count('mark')}; blue, cyan, navy or neutral ${count('ok')}.`);
