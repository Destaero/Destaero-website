/* Menus, search panels and dialogs fit the screen and scroll inside. */
const { chromium } = require('C:/Users/varun/node_modules/playwright');
const OUT = 'c:/Users/varun/OneDrive/Desktop/s20/digital-heroes/travel-booking/landfall/build/r5-shots/responsive/dialogs/';
require('fs').mkdirSync(OUT, { recursive: true });
const fit = () => {
  const W = innerWidth, H = innerHeight;
  const open = [...document.querySelectorAll('[role=dialog], .m-panel, .o-menu, .o-header__dd, [role=menu]')].filter((e) => { const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); return cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.5 && r.height > 60 && r.width > 100; });
  return { sw: document.documentElement.scrollWidth, W, open: open.map((e) => { const r = e.getBoundingClientRect(); const sc = [e, ...e.querySelectorAll('*')].find((x) => /(auto|scroll)/.test(getComputedStyle(x).overflowY) && x.scrollHeight > x.clientHeight + 2); const wide = [...e.querySelectorAll('*')].filter((x) => { const q = x.getBoundingClientRect(); return q.width > 0 && (q.right > W + 1 || q.left < -1); }).length; return `${String(e.className).slice(0, 28)} [${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}] fits:${r.left >= -1 && r.right <= W + 1 && r.top >= -1 && r.bottom <= H + 1} scroll:${sc ? String(sc.className).slice(0, 20) : 'none'} wideKids:${wide}`; }) };
};
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[320, 568], [390, 844], [844, 390], [768, 1024], [1024, 768]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1025 });
    const p = await ctx.newPage();
    await p.goto('http://localhost:3003/', { waitUntil: 'load' }); await p.waitForTimeout(1500);
    const tag = `${w}x${h}`;
    const menu = p.locator('.o-header__menu');
    if (await menu.isVisible()) { await menu.click(); await p.waitForTimeout(700); console.log(tag, 'menu', JSON.stringify(await p.evaluate(fit))); await p.screenshot({ path: `${OUT}${tag}-menu.png` }); await p.keyboard.press('Escape'); await p.waitForTimeout(600); }
    for (const [i, label] of [[1, 'to'], [2, 'dates'], [3, 'party']]) {
      await p.locator('.m-search__form .m-search__field').nth(i).click(); await p.waitForTimeout(900);
      console.log(tag, label, JSON.stringify(await p.evaluate(fit)));
      await p.screenshot({ path: `${OUT}${tag}-${label}.png` });
      await p.keyboard.press('Escape'); await p.waitForTimeout(600);
    }
    await ctx.close();
  }
  await b.close();
})();
