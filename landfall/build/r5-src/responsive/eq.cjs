/* Equal card heights in a row: siblings on one row whose visible box (border/background/shadow) differs in height. */
const { chromium } = require('C:/Users/varun/node_modules/playwright');
const fs = require('fs'); const dyn = JSON.parse(fs.readFileSync(__dirname + '/dyn.json', 'utf8'));
const R = [['home', '/'], ['home-stays', '/?mode=hotels'], ['help', '/help'], ['help-topic', '/help/flights'], ['flights', dyn.results], ['contact', '/contact'], ['trips', '/bookings']];
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 768, 1024, 1440]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    for (const [n, u] of R) {
      await p.goto('http://localhost:3003' + u, { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(n === 'flights' ? 9000 : 1800);
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 800) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
      const res = await p.evaluate(() => {
        const boxed = (e) => { const cs = getComputedStyle(e); return cs.borderTopWidth !== '0px' && cs.borderTopStyle !== 'none' || (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== getComputedStyle(e.parentElement).backgroundColor) || cs.boxShadow !== 'none'; };
        const out = [];
        for (const c of document.querySelectorAll('main *')) {
          const cs = getComputedStyle(c); if (!(cs.display === 'grid' || cs.display === 'flex') || /(auto|scroll)/.test(cs.overflowX) && c.scrollWidth > c.clientWidth) continue;
          const kids = [...c.children].filter((k) => k.getBoundingClientRect().height > 60);
          if (kids.length < 2) continue;
          const rows = new Map();
          for (const k of kids) { const card = boxed(k) ? k : [...k.children].find((x) => boxed(x) && x.getBoundingClientRect().height > k.getBoundingClientRect().height * .8); if (!card) continue; const t = Math.round(k.getBoundingClientRect().top / 3); (rows.get(t) || rows.set(t, []).get(t)).push(card.getBoundingClientRect().height); }
          for (const hs of rows.values()) if (hs.length > 1 && Math.max(...hs) - Math.min(...hs) > 3) { out.push(`${c.tagName.toLowerCase()}.${String(c.className).split(' ').slice(0, 2).join('.')} heights ${hs.map(Math.round).join('/')}`); break; }
        }
        return [...new Set(out)];
      });
      if (res.length) console.log(w, n, res.join(' ; '));
    }
    await p.close();
  }
  await b.close();
})();
