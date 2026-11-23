const { chromium } = require('C:/Users/varun/node_modules/playwright');
const fs = require('fs'); const dyn = JSON.parse(fs.readFileSync(__dirname + '/dyn.json', 'utf8'));
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
  await ctx.addInitScript((d) => { try { if (!sessionStorage.getItem('landfall:drafts:v2')) sessionStorage.setItem('landfall:drafts:v2', d); } catch {} }, dyn.draft);
  const p = await ctx.newPage();
  for (const [n, u] of [['home', '/'], ['flights', dyn.results], ['fare', dyn.fare], ['travelers', dyn.pax], ['checkout', dyn.checkout], ['help', '/help']]) {
    await p.goto('http://localhost:3003' + u, { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(n === 'flights' ? 9000 : 3000);
    await p.evaluate(() => window.scrollTo(0, 900)); await p.waitForTimeout(800);
    const r = await p.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => { const cs = getComputedStyle(e); if (!/fixed|sticky/.test(cs.position) || cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) return false; const r = e.getBoundingClientRect(); return r.height > 10 && r.bottom > 0 && r.top < innerHeight && r.width > 200; }).map((e) => { const r = e.getBoundingClientRect(); return `${e.className.toString().slice(0, 30)} ${Math.round(r.top)}-${Math.round(r.bottom)}`; }));
    console.log(n, r.join(' | '));
    await p.screenshot({ path: `c:/Users/varun/OneDrive/Desktop/s20/digital-heroes/travel-booking/landfall/build/r5-shots/responsive/844x390-${n}.png` });
  }
  await b.close();
})();
