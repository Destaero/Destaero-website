/* Specimen from the live site: the real sprite and the real CSS on http://localhost:3003. */
const { chromium } = require('C:/Users/varun/node_modules/playwright');
const OUT = 'c:/Users/varun/OneDrive/Desktop/s20/digital-heroes/travel-booking/landfall/build/r5-shots/icons';
const palette = process.argv[2] || '';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const errs = [];
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:3003/' + (palette ? `?palette=${palette}` : ''), { waitUntil: 'networkidle' });
  if (palette) await p.evaluate((pl) => { document.documentElement.dataset.palette = pl; }, palette);
  await p.evaluate(() => {
    const ids = [...document.querySelectorAll('svg.a-sprite symbol')].map((s) => s.id.slice(2));
    const spots = ids.filter((i) => i.endsWith('-duo'));
    const glyphs = ids.filter((i) => !i.endsWith('-duo'));
    const use = (id, cls, px) => `<svg class="a-svg ${cls}" style="width:${px}px;height:${px}px" aria-hidden="true"><use href="#i-${id}"/></svg>`;
    const grounds = [['#FFFFFF', '', 'White'], ['var(--c-shade)', '', 'Shade'], ['var(--c-navy)', '-on-dark', 'Navy']];
    let h = '<div id="spec" style="position:fixed;inset:0;z-index:99999;overflow:auto;background:#fff;color:var(--c-ink);font:500 13px/1.3 var(--f-ui);padding:24px 32px">';
    h += '<h1 style="font:600 24px var(--f-ui);margin:0 0 4px">Landfall icons</h1><p style="margin:0 0 16px;color:var(--c-muted)">Spot art at 32, 48 and 64 on white, shade and navy. UI glyphs (Phosphor 2.1.1, fill for things, bold for actions) at 16, 20 and 24.</p>';
    h += '<table style="border-collapse:collapse"><tr><th></th>' + grounds.map((g) => `<th style="text-align:left;padding:4px 16px">${g[2]}</th>`).join('') + '</tr>';
    for (const id of spots) {
      h += `<tr><td style="padding:6px 16px 6px 0;width:110px">${id}</td>` + grounds.map(([bg, cls]) => `<td class="${cls}" style="background:${bg};padding:8px 16px">` + [32, 48, 64].map((s) => `<span style="display:inline-block;margin-right:18px;vertical-align:middle">${use(id, '-duo', s)}</span>`).join('') + '</td>').join('') + '</tr>';
    }
    h += '</table><h2 style="font:600 18px var(--f-ui);margin:24px 0 8px">UI glyphs</h2><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px 12px">';
    for (const id of glyphs) h += `<div style="display:flex;align-items:center;gap:10px">${[16, 20, 24].map((s) => use(id, '', s)).join('')}<span style="color:var(--c-muted);font-size:12px">${id}</span></div>`;
    h += '</div></div>';
    document.body.insertAdjacentHTML('beforeend', h);
  });
  await p.waitForTimeout(400);
  const el = await p.$('#spec');
  const size = await el.evaluate((e) => ({ w: e.scrollWidth, h: e.scrollHeight }));
  await p.setViewportSize({ width: 1440, height: size.h + 10 });
  await p.waitForTimeout(300);
  await p.screenshot({ path: `${OUT}/specimen${palette ? '-' + palette : ''}.png`, fullPage: false });
  console.log(errs.join('\n') || 'no console errors');
  await b.close();
})();
