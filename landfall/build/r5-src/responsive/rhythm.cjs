/* Section rhythm: gaps between section content, head-to-content gap, container alignment. node rhythm.cjs <width> <route...> */
const { chromium } = require('C:/Users/varun/node_modules/playwright');
const fs = require('fs');
const B = 'http://localhost:3003', DIR = __dirname + '/';
const dyn = JSON.parse(fs.readFileSync(DIR + 'dyn.json', 'utf8'));
const R = { home: '/', 'home-stays': '/?mode=hotels', flights: dyn.results, fare: dyn.fare, travelers: dyn.pax, checkout: dyn.checkout, help: '/help', about: '/about', contact: '/contact' };
const [, , W, ...names] = process.argv;
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: +W, height: 900 } });
  await ctx.addInitScript((d) => { try { if (!sessionStorage.getItem('landfall:drafts:v2')) sessionStorage.setItem('landfall:drafts:v2', d); } catch {} }, dyn.draft);
  const p = await ctx.newPage();
  for (const n of names) {
    await p.goto(B + R[n], { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(n === 'flights' ? 9000 : 2500);
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 800) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } });
    const out = await p.evaluate(() => {
      const secs = [...document.querySelectorAll('main section, main .o-sec, footer')].filter((s) => { const r = s.getBoundingClientRect(); return r.height > 80 && !s.parentElement.closest('main section'); });
      const res = []; let prevBottom = null;
      const content = (s) => { const kids = [...s.querySelectorAll('*')].filter((e) => { const r = e.getBoundingClientRect(); return r.height > 0 && r.width > 0 && getComputedStyle(e).visibility !== 'hidden' && (e.children.length === 0 || e.tagName === 'IMG' || e.tagName === 'PICTURE'); }); if (!kids.length) return null; const t = Math.min(...kids.map((e) => e.getBoundingClientRect().top)), bt = Math.max(...kids.map((e) => e.getBoundingClientRect().bottom)); return [t + scrollY, bt + scrollY]; };
      for (const s of secs) {
        const c = content(s); if (!c) continue;
        const r = s.getBoundingClientRect(); const cs = getComputedStyle(s);
        const h = s.querySelector('h2, h1'); let hg = '';
        if (h) { const head = h.closest('.a-head') || h; const nx = head.nextElementSibling; const hr = head.getBoundingClientRect(); if (nx) hg = ` head>content ${Math.round(nx.getBoundingClientRect().top - hr.bottom)}`; }
        const hl = h ? Math.round(h.getBoundingClientRect().left) : '';
        res.push(`${(s.className || s.tagName).toString().slice(0, 34).padEnd(34)} gapAbove ${prevBottom == null ? '-' : Math.round(c[0] - prevBottom)} pad ${cs.paddingTop}/${cs.paddingBottom} hLeft ${hl}${hg} "${h ? h.textContent.trim().slice(0, 28) : ''}"`);
        prevBottom = c[1];
      }
      return res;
    });
    console.log(`--- ${W} ${n}`); console.log(out.join('\n'));
  }
  await b.close();
})();
