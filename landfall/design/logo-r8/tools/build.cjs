// Builds round 8 of the Destaero logo: SVG files, the HTML sheet and its PNGs.
// node tools/build.cjs            (from landfall/design/logo-r8)
// Measures Graphik in a real browser first, so the lockup files place the live
// text exactly (cap height centred on the mark, 11px gap at header size).
const fs = require('fs');
const path = require('path');
const { chromium } = require('C:/Users/varun/node_modules/playwright');
const CONCEPTS = require('./concepts.cjs');

const ROOT = path.resolve(__dirname, '..');
const SITE = path.resolve(ROOT, '../../site');
const FONT_DIR = '../../site/app/fonts'; // relative to the sheet in logo-r8/
const PHOTO = '../../site/public/images/hero/lisbon-alfama-river-1600.jpg';
const LOWER = new Set(['window-seat', 'glidepath']); // lowercase wordmark shown for these
const PAL = {
  light: { ink: '#0E2357', land: '#0A8DB8', action: '#1A5FD6' },
  dark: { ink: '#FFFFFF', land: '#4CCFF2', action: '#1A5FD6' },
};
const WORD = { caps: { text: 'DESTAERO', size: 26.67, track: 3.73 }, lower: { text: 'destaero', size: 32, track: -0.32 } };
const GAP = 14.67; // 11px at the 36px header size, in 48-grid units
const fontFace = (dir) => `@font-face{font-family:Graphik;src:url('${dir}/graphik-regular.woff2') format('woff2');font-weight:400;font-display:block}
@font-face{font-family:Graphik;src:url('${dir}/graphik-medium.woff2') format('woff2');font-weight:500;font-display:block}
@font-face{font-family:Graphik;src:url('${dir}/graphik-semibold.woff2') format('woff2');font-weight:600;font-display:block}`;

const n = (v) => String(Math.round(v * 100) / 100);
const paths = (parts, mode) => parts.map(p => `<path d="${p.d}" fill="${PAL[mode][p.c]}"${p.rule ? ` fill-rule="${p.rule}"` : ''}/>`).join('');

async function measure(page) {
  const html = `<!doctype html><meta charset=utf-8><style>${fontFace('file:///' + path.join(SITE, 'app/fonts').replace(/\\/g, '/'))}</style>
  <svg id=m width=480 height=480 viewBox="0 0 48 48">${CONCEPTS.map(c => `<g data-k="${c.slug}">${paths(c.parts, 'light')}</g><g data-k="${c.slug}-fav">${paths(c.fav, 'light')}</g>`).join('')}</svg>`;
  const tmp = path.join(require('os').tmpdir(), 'destaero-r8-measure.html');
  fs.writeFileSync(tmp, html);
  await page.goto('file:///' + tmp.replace(/\\/g, '/'));
  return page.evaluate(async (WORD) => {
    await document.fonts.load('600 26.67px Graphik');
    await document.fonts.ready;
    const faces = []; document.fonts.forEach(f => faces.push(`${f.family} ${f.weight} ${f.status}`));
    const box = {}; document.querySelectorAll('g[data-k]').forEach(g => { const b = g.getBBox(); box[g.dataset.k] = { x: b.x, y: b.y, w: b.width, h: b.height }; });
    const ctx = document.createElement('canvas').getContext('2d');
    const met = {};
    const Z = 20; // measure 20 times larger: canvas rounds glyph bounds to whole pixels
    for (const [k, w] of Object.entries(WORD)) {
      ctx.font = `600 ${w.size * Z}px Graphik`; ctx.letterSpacing = `${w.track * Z}px`;
      const m = ctx.measureText(w.text); ctx.letterSpacing = '0px';
      met[k] = { right: m.actualBoundingBoxRight / Z, left: m.actualBoundingBoxLeft / Z, cap: ctx.measureText('H').actualBoundingBoxAscent / Z, x: ctx.measureText('x').actualBoundingBoxAscent / Z, asc: ctx.measureText('d').actualBoundingBoxAscent / Z };
    }
    // fallback check: the same word in Arial must measure differently
    ctx.font = '600 26.67px Arial'; ctx.letterSpacing = '3.73px'; const arial = ctx.measureText('DESTAERO').actualBoundingBoxRight;
    return { faces, box, met, arial, graphikReady: document.fonts.check('600 26.67px Graphik') };
  }, WORD);
}

function lockupSVG(c, M, mode, kind, { standalone = false, cssHeight } = {}) {
  const s = c.lockScale || 1;
  const b = M.box[c.slug];
  const x0 = b.x, markW = b.w * s, H = 48 * s;
  const w = WORD[kind], met = M.met[kind];
  const tx = markW + GAP;
  // caps: cap height centred on the mark. lowercase: x-height centred, nudged up a little for the ascenders
  const base = c.baseline != null && s === 1 ? c.baseline
    : kind === 'caps' ? H / 2 + met.cap / 2 : H / 2 + met.x / 2 + (met.asc - met.x) * 0.18;
  const W = tx + met.right + 0.5;
  const fill = PAL[mode].ink;
  const text = `<text x="${n(tx)}" y="${n(base)}" font-family="Graphik, 'Helvetica Neue', Arial, sans-serif" font-weight="600" font-size="${w.size}" letter-spacing="${w.track}" fill="${fill}">${w.text}</text>`;
  const mark = `<g transform="translate(${n(-x0 * s)} 0)${s !== 1 ? ` scale(${s})` : ''}">${paths(c.parts, mode)}</g>`;
  if (standalone) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(W)} ${n(H)}" width="${n(W * 2)}" height="${n(H * 2)}">
  <!-- Destaero lockup, ${c.name}, ${mode === 'light' ? 'for white and light grounds' : 'for the hero photo and navy grounds (transparent: view it on navy)'}. The word is live text in Graphik 600 (the licence covers live web text only: never convert it to outlines). ${kind === 'caps' ? 'Capitals, +0.14em, cap height centred on the mark.' : 'Lowercase, -0.01em, x-height centred on the mark.'} At header size: mark ${n(36 * s)}px tall, word ${kind === 'caps' ? '20' : '24'}px, gap 11px. -->
  ${mark}
  ${text}
</svg>
`;
  }
  return `<svg class="lk" viewBox="0 0 ${n(W)} ${n(H)}" style="height:${n(cssHeight * s)}px;width:${n((cssHeight * s) * W / H)}px" aria-hidden="true">${mark}${text}</svg>`;
}

const markSVG = (parts, mode, size, cls = '') => `<svg class="${cls}" viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">${paths(parts, mode)}</svg>`;

function fileSVG(c, which, mode) {
  const parts = which === 'fav' ? c.fav : c.parts;
  const what = mode === 'light' ? 'for white and light grounds' : 'reversed, for the hero photo and navy grounds (transparent: view it on navy)';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="192" height="192">
  <!-- Destaero logo concept, round 8: ${c.name}, ${what}. -->
  ${parts.map(p => `<path d="${p.d}" fill="${PAL[mode][p.c]}"${p.rule ? ` fill-rule="${p.rule}"` : ''}/>`).join('\n  ')}
</svg>
`;
}
function faviconFile(c) {
  const cls = { ink: 'k', land: 'l', action: 'a' };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="32" height="32">
  <!-- Destaero tab icon, ${c.name} (round 8). ${c.favNote} A favicon is its own document and cannot read the site's tokens, so the palette is written here; in a dark browser the navy turns white and the cyan bright cyan. -->
  <style>.k{fill:#0E2357}.l{fill:#0A8DB8}.a{fill:#1A5FD6}@media (prefers-color-scheme:dark){.k{fill:#FFFFFF}.l{fill:#4CCFF2}}</style>
  ${c.fav.map(p => `<path class="${cls[p.c]}" d="${p.d}"${p.rule ? ` fill-rule="${p.rule}"` : ''}/>`).join('\n  ')}
</svg>
`;
}

// ---------------------------------------------------------------- the sheet
function css() {
  return `${fontFace(FONT_DIR)}
:root{--navy:#0E2357;--ink:#111A3E;--action:#1A5FD6;--cyan:#0A8DB8;--bright:#4CCFF2;--band:#0B1A42;--muted:#5B6585;--line:#E3E6EE;--shade:#F4F6FA}
*{box-sizing:border-box}
body{margin:0;background:#E9ECF2;color:var(--ink);font-family:Graphik,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased}
.sheet{width:1440px;margin:0 auto;background:#fff}
.c-head{display:flex;align-items:baseline;gap:16px;padding:40px 56px 8px}
.num{font-size:15px;font-weight:600;color:var(--muted);letter-spacing:.06em}
.c-head h2{margin:0;font-size:34px;font-weight:600;letter-spacing:-.01em}
.tag{font-size:13px;font-weight:500;color:var(--action);border:1px solid #C9D7F3;border-radius:999px;padding:4px 10px;transform:translateY(-6px)}
.idea{margin:0;padding:0 56px 28px;font-size:18px;line-height:1.45;color:#3A4466;max-width:980px}
.lbl{font-size:12px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 10px}
.lbl.on-dark{color:rgba(255,255,255,.62)}
.marks{display:grid;grid-template-columns:300px 300px 1fr;gap:16px;padding:0 56px 28px}
.tile{margin:0;border-radius:14px;display:grid;place-items:center;height:300px;position:relative}
.tile.w{background:#fff;box-shadow:inset 0 0 0 1px var(--line)}
.tile.n{background:var(--band)}
.tile .lbl{position:absolute;left:16px;top:14px;margin:0}
.sizes{border-radius:14px;overflow:hidden;display:grid;grid-template-rows:1fr 1fr}
.sizes .r{display:flex;align-items:stretch;gap:30px;padding:14px 24px 12px}
.sizes .r.w{background:var(--shade)}.sizes .r.n{background:var(--band)}
.sizes .col{display:flex;flex-direction:column;justify-content:space-between}
.sizes .col .lbl{margin:0}
.sizes .sep{width:1px;margin:4px 0;background:rgba(127,137,170,.35)}
.sizes .r .grp{display:flex;align-items:flex-end;gap:22px}
.sizes .r .grp span{display:block;font-size:11px;color:var(--muted);text-align:center;margin-top:6px}
.sizes .r.n .grp span{color:rgba(255,255,255,.55)}
.ctx{padding:0 56px 18px}
.photo{position:relative;height:300px;border-radius:14px;overflow:hidden;background:#3C6E9B url('${PHOTO}') 50% 38%/cover no-repeat}
.photo::before{content:"";position:absolute;inset:0;background:radial-gradient(76% 66% at 0% 100%,rgba(11,26,66,.72),rgba(11,26,66,0) 72%),linear-gradient(to top,rgba(11,26,66,.30),rgba(11,26,66,0) 26%),linear-gradient(rgba(11,26,66,.66),rgba(11,26,66,.30) 38%,rgba(11,26,66,0) 62%),rgba(11,26,66,.16)}
.photo h3{position:absolute;left:0;right:0;top:120px;margin:0;text-align:center;color:#FDFDFB;font-size:40px;font-weight:600;letter-spacing:-.015em}
.hdr{position:relative;height:72px;display:flex;align-items:center;gap:40px;padding:0 40px;font-size:15px;font-weight:500}
.hdr nav{display:flex;gap:28px}
.hdr .right{margin-left:auto;display:flex;gap:28px;align-items:center}
.hdr .pill{border-radius:999px;padding:9px 16px;font-weight:500}
.hdr.ph{color:#FDFDFB}.hdr.ph .pill{box-shadow:inset 0 0 0 1.5px rgba(253,253,251,.7)}
.hdr.wh{background:#fff;color:var(--ink);box-shadow:inset 0 -1px 0 var(--line);border-radius:14px;border:1px solid var(--line)}
.hdr.wh .pill{background:var(--action);color:#fff}
.ftr{background:var(--band);border-radius:14px;padding:40px 40px 34px;display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;gap:24px;color:rgba(255,255,255,.72);font-size:14px;line-height:2}
.ftr b{display:block;color:#fff;font-weight:500;font-size:14px;line-height:1.8}
.ftr p{margin:14px 0 0;max-width:300px;line-height:1.5}
.tabs{display:grid;grid-template-columns:1fr 1fr 400px;gap:16px;padding:0 56px 22px}
.strip{border-radius:12px;padding:10px 10px 0;height:96px;position:relative}
.strip.l{background:#DEE1E6}.strip.d{background:#202124}
.tab{display:flex;align-items:center;gap:10px;height:38px;width:250px;padding:0 14px;border-radius:9px 9px 0 0;font:13px/1 system-ui,'Segoe UI',sans-serif}
.strip.l .tab{background:#fff;color:#1F1F1F}.strip.d .tab{background:#35363A;color:#E8EAED}
.tab .t2{opacity:.0}
.bar{height:38px;display:flex;align-items:center;padding:0 12px}
.strip.l .bar{background:#fff;border-radius:0 9px 0 0}.strip.d .bar{background:#35363A;border-radius:0 9px 0 0}
.bar i{display:block;height:24px;flex:1;border-radius:999px}
.strip.l .bar i{background:#F1F3F4}.strip.d .bar i{background:#202124}
.app{display:flex;gap:16px;align-items:center;justify-content:flex-start}
.app .t{width:56px;height:56px;border-radius:12px;display:grid;place-items:center}
.app .t.l{background:#fff;box-shadow:inset 0 0 0 1px var(--line)}.app .t.d{background:#202124}
.pix{display:flex;gap:16px;align-items:center}
.pix figure{margin:0;text-align:center;font-size:11px;color:var(--muted)}
.pix canvas{display:block;image-rendering:pixelated;border-radius:6px}
.lower{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:0 56px 22px}
.lower .p{border-radius:14px;height:150px;display:grid;grid-template-rows:auto 1fr;padding:14px 24px}
.lower .p.w{background:#fff;box-shadow:inset 0 0 0 1px var(--line)}.lower .p.n{background:var(--band)}
.lower .pair{display:flex;align-items:center;gap:56px}
.foot{height:34px}
.concept{border-top:8px solid #E9ECF2}
/* overview */
#overview{width:1880px;background:#fff;padding:40px 44px 34px}
#overview h1{margin:0 0 4px;font-size:32px;font-weight:600;letter-spacing:-.01em}
#overview .sub{margin:0 0 24px;color:#3A4466;font-size:16px}
.ov{display:grid;grid-template-columns:250px 132px 430px 430px 340px 1fr;gap:12px;align-items:stretch}
.ov .hd{font-size:12px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);padding:0 0 2px}
.ov .nm{padding:14px 8px 14px 0;border-top:1px solid var(--line)}
.ov .nm b{display:block;font-size:20px;font-weight:600;margin:2px 0 6px}
.ov .nm span{font-size:13.5px;line-height:1.4;color:#3A4466;display:block}
.ov .nm i{font-style:normal;font-size:12px;font-weight:500;color:var(--muted);letter-spacing:.06em}
.ov .cell{border-radius:12px;display:flex;align-items:center;margin:10px 0;min-height:132px}
.ov .cell.mk{justify-content:center;background:#fff;box-shadow:inset 0 0 0 1px var(--line)}
.ov .cell.ph{position:relative;overflow:hidden;background:#3C6E9B url('${PHOTO}') 50% 8%/cover no-repeat;align-items:flex-start;padding:0 26px}
.ov .cell.ph::before{content:"";position:absolute;inset:0;background:linear-gradient(rgba(11,26,66,.66),rgba(11,26,66,.30) 38%,rgba(11,26,66,0) 62%),rgba(11,26,66,.16)}
.ov .cell.ph .lk,.ov .cell.ph .hb{position:relative}
.ov .cell .hb{height:72px;display:flex;align-items:center}
.ov .cell.wh{background:#fff;box-shadow:inset 0 0 0 1px var(--line);padding:0 26px}
.ov .cell.ft{background:var(--band);padding:0 26px}
.ov .cell.fv{flex-direction:column;align-items:stretch;justify-content:center;gap:8px;background:transparent}
.ov .mini{display:flex;align-items:center;gap:8px;height:34px;padding:0 12px;border-radius:8px;font:12px system-ui,'Segoe UI',sans-serif}
.ov .mini.l{background:#fff;color:#1F1F1F;box-shadow:0 0 0 6px #DEE1E6}.ov .mini.d{background:#35363A;color:#E8EAED;box-shadow:0 0 0 6px #202124}
.ov .mini .gap{flex:1}
.ov .fvrow{display:flex;gap:14px;align-items:center;margin-top:6px}
`;
}

function header(c, M, mode, cls) {
  return `<div class="hdr ${cls}">${lockupSVG(c, M, mode, 'caps', { cssHeight: 36 })}<nav><span>Flights</span><span>Stays</span></nav><div class="right"><span>USD</span><span>Support</span><span>Trips</span><span class="pill">Sign in</span></div></div>`;
}

function conceptSection(c, i, M) {
  const sizes = [96, 64, 48, 32, 24, 16];
  const dk = mode => (mode === 'dark' ? ' on-dark' : '');
  const sizeRow = (mode) => `<div class="r ${mode === 'light' ? 'w' : 'n'}">
    <div class="col"><p class="lbl${dk(mode)}">${mode === 'light' ? 'Sizes on light' : 'Sizes on navy'}</p><div class="grp">${sizes.map(s => `<div>${markSVG(c.parts, mode, s)}<span>${s}</span></div>`).join('')}</div></div><div class="sep"></div>
    <div class="col"><p class="lbl${dk(mode)}">16px cut</p><div class="grp">${[32, 16].map(s => `<div>${markSVG(c.fav, mode, s)}<span>${s}</span></div>`).join('')}</div></div></div>`;
  const tab = (mode) => `<div class="strip ${mode === 'light' ? 'l' : 'd'}"><div class="tab">${markSVG(c.fav, mode, 16)}<span>Destaero: flights and stays</span></div><div class="bar"><i></i></div></div>`;
  const lower = LOWER.has(c.slug) ? `<p class="lbl" style="padding:6px 56px 0">Wordmark: capitals tracked, or lowercase</p><div class="lower">
    <div class="p w"><p class="lbl">On white</p><div class="pair">${lockupSVG(c, M, 'light', 'caps', { cssHeight: 54 })}${lockupSVG(c, M, 'light', 'lower', { cssHeight: 54 })}</div></div>
    <div class="p n"><p class="lbl on-dark">On navy</p><div class="pair">${lockupSVG(c, M, 'dark', 'caps', { cssHeight: 54 })}${lockupSVG(c, M, 'dark', 'lower', { cssHeight: 54 })}</div></div></div>` : '';
  return `<section class="concept" id="c-${c.slug}">
  <div class="c-head"><span class="num">${String(i + 1).padStart(2, '0')}</span><h2>${c.name}</h2><span class="tag">${c.tag}</span></div>
  <p class="idea">${c.idea}</p>
  <div class="marks">
    <figure class="tile w"><p class="lbl">Light</p>${markSVG(c.parts, 'light', 224)}</figure>
    <figure class="tile n"><p class="lbl on-dark">Reversed</p>${markSVG(c.parts, 'dark', 224)}</figure>
    <div class="sizes">${sizeRow('light')}${sizeRow('dark')}</div>
  </div>
  <p class="lbl" style="padding:0 56px">Header over the hero photo, 72px</p>
  <div class="ctx"><div class="photo">${header(c, M, 'dark', 'ph')}<h3>Where to next?</h3></div></div>
  <p class="lbl" style="padding:0 56px">Header on white</p>
  <div class="ctx">${header(c, M, 'light', 'wh')}</div>
  <p class="lbl" style="padding:0 56px">Footer band</p>
  <div class="ctx"><div class="ftr"><div>${lockupSVG(c, M, 'dark', 'caps', { cssHeight: 36 })}<p>Flights and stays, every fare priced up front.</p></div><div><b>Book</b>Flights<br>Stays<br>Deals</div><div><b>Help</b>Support<br>Find your booking<br>Contact</div><div><b>Company</b>About<br>Terms<br>Privacy</div></div></div>
  <p class="lbl" style="padding:0 56px">Browser tab, 16px (light and dark), app icon 32px, and the 16px and 32px pixels enlarged</p>
  <div class="tabs">${tab('light')}${tab('dark')}
    <div class="app"><div class="t l">${markSVG(c.fav, 'light', 32)}</div><div class="t d">${markSVG(c.fav, 'dark', 32)}</div>
      <div class="pix"><figure><canvas data-slug="${c.slug}" data-px="16" data-mode="light" width="64" height="64"></canvas>16</figure><figure><canvas data-slug="${c.slug}" data-px="16" data-mode="dark" width="64" height="64"></canvas>16</figure><figure><canvas data-slug="${c.slug}" data-px="32" data-mode="light" width="64" height="64"></canvas>32</figure></div></div>
  </div>
  ${lower}
  <div class="foot"></div>
</section>`;
}

function overview(M) {
  const rows = CONCEPTS.map((c, i) => `
    <div class="nm"><i>${String(i + 1).padStart(2, '0')} ${c.tag.toUpperCase()}</i><b>${c.name}</b><span>${c.idea}</span></div>
    <div class="cell mk">${markSVG(c.parts, 'light', 104)}</div>
    <div class="cell ph"><div class="hb">${lockupSVG(c, M, 'dark', 'caps', { cssHeight: 36 })}</div></div>
    <div class="cell wh"><div class="hb">${lockupSVG(c, M, 'light', 'caps', { cssHeight: 36 })}</div></div>
    <div class="cell ft">${lockupSVG(c, M, 'dark', 'caps', { cssHeight: 36 })}</div>
    <div class="cell fv"><div class="mini l">${markSVG(c.fav, 'light', 16)}<span>Destaero</span><span class="gap"></span></div><div class="mini d">${markSVG(c.fav, 'dark', 16)}<span>Destaero</span><span class="gap"></span></div>
      <div class="fvrow">${markSVG(c.fav, 'light', 32)}${markSVG(c.fav, 'light', 16)}<span style="width:10px"></span><span style="background:#202124;border-radius:8px;padding:6px;display:flex;gap:10px;align-items:center">${markSVG(c.fav, 'dark', 32)}${markSVG(c.fav, 'dark', 16)}</span></div></div>`).join('');
  return `<section id="overview"><h1>Destaero logo concepts</h1><p class="sub">Round 8. Each mark with the name in Graphik 600, capitals, +0.14em, at header size. Blue and cyan only.</p>
  <div class="ov"><div class="hd">Concept</div><div class="hd">Mark</div><div class="hd">Header over the photo</div><div class="hd">Header on white</div><div class="hd">Footer band</div><div class="hd">Tab icon, 16 and 32</div>${rows}</div></section>`;
}

function sheetHTML(M) {
  const fsvg = (c, m) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">${paths(c.fav, m)}</svg>`;
  const favData = Object.fromEntries(CONCEPTS.map(c => [c.slug, { light: fsvg(c, 'light'), dark: fsvg(c, 'dark') }]));
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Destaero logo concepts, round 8</title>
<style>${css()}</style></head>
<body>
${overview(M)}
<div class="sheet">
${CONCEPTS.map((c, i) => conceptSection(c, i, M)).join('\n')}
</div>
<script>
// the 16px and 32px rasters, drawn small and then enlarged without smoothing
const FAV = ${JSON.stringify(favData)};
window.pixDone = Promise.all([...document.querySelectorAll('canvas[data-slug]')].map(cv => new Promise(res => {
  const px = +cv.dataset.px, img = new Image();
  img.onload = () => { const t = document.createElement('canvas'); t.width = t.height = px; const x = t.getContext('2d'); x.fillStyle = cv.dataset.mode === 'dark' ? '#35363A' : '#fff'; x.fillRect(0, 0, px, px); x.drawImage(img, 0, 0, px, px);
    const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(t, 0, 0, 64, 64); res(); };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(FAV[cv.dataset.slug][cv.dataset.mode]);
})));
</script>
</body></html>`;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const M = await measure(page);
  console.log('fonts:', M.faces.join(' | '), '| check:', M.graphikReady);
  console.log('DESTAERO width, Graphik vs Arial:', M.met.caps.right.toFixed(2), M.arial.toFixed(2));
  console.log('cap/x/asc:', M.met.caps.cap.toFixed(2), M.met.lower.x.toFixed(2), M.met.lower.asc.toFixed(2));
  for (const [k, b] of Object.entries(M.box)) console.log('bbox', k, Object.values(b).map(v => v.toFixed(2)).join(' '));
  if (!M.graphikReady || Math.abs(M.met.caps.right - M.arial) < 0.5) throw new Error('Graphik did not load');

  // files
  for (const c of CONCEPTS) {
    fs.writeFileSync(path.join(ROOT, `${c.slug}-light.svg`), fileSVG(c, 'mark', 'light'));
    fs.writeFileSync(path.join(ROOT, `${c.slug}-reversed.svg`), fileSVG(c, 'mark', 'dark'));
    fs.writeFileSync(path.join(ROOT, `${c.slug}-favicon.svg`), faviconFile(c));
    fs.writeFileSync(path.join(ROOT, `${c.slug}-lockup-light.svg`), lockupSVG(c, M, 'light', 'caps', { standalone: true }));
    fs.writeFileSync(path.join(ROOT, `${c.slug}-lockup-reversed.svg`), lockupSVG(c, M, 'dark', 'caps', { standalone: true }));
    if (LOWER.has(c.slug)) {
      fs.writeFileSync(path.join(ROOT, `${c.slug}-lockup-lower-light.svg`), lockupSVG(c, M, 'light', 'lower', { standalone: true }));
      fs.writeFileSync(path.join(ROOT, `${c.slug}-lockup-lower-reversed.svg`), lockupSVG(c, M, 'dark', 'lower', { standalone: true }));
    }
  }
  const sheet = path.join(ROOT, 'destaero-logo-sheet.html');
  fs.writeFileSync(sheet, sheetHTML(M));

  // screenshots
  const shot = await browser.newPage({ viewport: { width: 1960, height: 1200 }, deviceScaleFactor: 2 });
  shot.on('console', m => console.log('page:', m.text()));
  shot.on('requestfailed', r => console.log('FAILED', r.url()));
  await shot.goto('file:///' + sheet.replace(/\\/g, '/'));
  await shot.evaluate(async () => { await document.fonts.ready; await window.pixDone; });
  const st = await shot.evaluate(() => { const o = []; document.fonts.forEach(f => o.push(f.weight + ':' + f.status)); return o.join(' '); });
  console.log('sheet fonts:', st);
  await shot.waitForTimeout(300);
  await shot.locator('#overview').screenshot({ path: path.join(ROOT, 'png', '00-overview.png') });
  for (const [i, c] of CONCEPTS.entries()) {
    await shot.locator(`#c-${c.slug}`).screenshot({ path: path.join(ROOT, 'png', `${String(i + 1).padStart(2, '0')}-${c.slug}.png`) });
  }
  await browser.close();
  console.log('done');
})().catch(e => { console.error(e); process.exit(1); });
