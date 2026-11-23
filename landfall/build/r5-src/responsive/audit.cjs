/* RESPONSIVE audit. node audit.cjs <widths comma> <routeFilterRegex|all> <shots 0|1> <tag> [cur]
   Writes resp/out-<tag>.json and screenshots under build/r5-shots/responsive/<width>/ */
const { chromium } = require('C:/Users/varun/node_modules/playwright');
const fs = require('fs');
const B = 'http://localhost:3003';
const SHOTS = 'c:/Users/varun/OneDrive/Desktop/s20/digital-heroes/travel-booking/landfall/build/r5-shots/responsive/';
const DIR = __dirname + '/';
const [, , WARG, FILTER = 'all', SHOT = '1', TAG = 'run', CUR = 'USD'] = process.argv;
const WIDTHS = WARG.split(',').map((w) => w.includes('x') ? w.split('x').map(Number) : [Number(w), Number(w) <= 430 ? 844 : Number(w) <= 1024 ? 1024 : 900]);
const st = JSON.parse(fs.readFileSync(DIR + 'state.json', 'utf8'));
const dyn = JSON.parse(fs.readFileSync(DIR + 'dyn.json', 'utf8'));

const ROUTES = [
  ['home', '/', 0], ['home-stays', '/?mode=hotels', 0], ['flights', dyn.results, 0], ['fare', dyn.fare, 0], ['travelers', dyn.pax, 0],
  ['checkout', dyn.checkout, 0], ['emails', '/emails', 0], ['email', '/emails/flight-confirmed', 0],
  ['trips', '/bookings', 1], ['account', '/account', 1], ['login', '/login', 0], ['register', '/register', 0], ['forgot', '/forgot-password', 0],
  ['help', '/help', 0], ['help-topic', '/help/flights', 0], ['help-article', '/help/flights/bags', 0], ['help-search', '/help?q=refund', 0],
  ['contact', '/contact', 0], ['about', '/about', 0], ['terms', '/terms', 0], ['privacy', '/privacy', 0], ['404', '/no-such-page', 0],
  ['stays', '/hotels?place=lisbon&checkin=2026-12-10&checkout=2026-12-13&adults=2&children=0&rooms=1', 0], ['stay', '/hotels/casa-lanterna?place=lisbon&checkin=2026-12-10&checkout=2026-12-13&adults=2&children=0&rooms=1', 0],
  ['picker', '/', 0],
].filter((r) => FILTER === 'all' || new RegExp(FILTER).test(r[0]));

function check() {
  const W = window.innerWidth, H = window.innerHeight, touch = W <= 1024;
  const sig = (el) => { let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; const c = (el.getAttribute('class') || '').trim().split(/\s+/).filter(Boolean).slice(0, 3); if (c.length) s += '.' + c.join('.'); return s; };
  const path = (el) => { const p = []; let e = el; for (let i = 0; e && e !== document.body && i < 3; i++, e = e.parentElement) p.unshift(sig(e)); return p.join(' > '); };
  const visible = (el) => { const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) return false; const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const hiddenUp = (el) => { for (let e = el; e; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none' || e.inert || e.getAttribute('aria-hidden') === 'true' && cs.opacity === '0') return true; } return false; };
  const clippedX = (el) => { for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) { const ox = getComputedStyle(p).overflowX; if (ox !== 'visible') { const r = p.getBoundingClientRect(); if (r.right <= W + 1 && r.left >= -1) return true; } if (getComputedStyle(p).position === 'fixed') return true; } return false; };
  const out = { sw: document.documentElement.scrollWidth, W, wide: [], tap: [], inp: [], clip: [], cover: [], rails: [], grids: [], img: [] };
  const all = [...document.querySelectorAll('body *')];
  const seen = new Set();
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (!r.width || (r.right <= W + 1 && r.left >= -1)) continue;
    if (getComputedStyle(el).position === 'fixed' || clippedX(el) || hiddenUp(el)) continue;
    const k = path(el); if (seen.has(k)) continue; seen.add(k);
    out.wide.push(`${k} [${Math.round(r.left)}..${Math.round(r.right)}]`); if (out.wide.length > 10) break;
  }
  if (touch) {
    const seenT = new Map();
    for (const el of document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[role=button],[role=tab],summary,[tabindex="0"]')) {
      if (!visible(el) || hiddenUp(el) || el.closest('.sr-only')) continue;
      const r = el.getBoundingClientRect();
      if (r.bottom < -5000) continue;
      if (r.width >= 43.5 && r.height >= 43.5) continue;
      const cs = getComputedStyle(el);
      const pseudo = ['::before', '::after'].some((ps) => { const q = getComputedStyle(el, ps); if (q.content === 'none' || q.position !== 'absolute' || q.display === 'none') return false; const L = parseFloat(q.left) || 0, R = parseFloat(q.right) || 0, T = parseFloat(q.top) || 0, Bm = parseFloat(q.bottom) || 0; const w = q.left !== 'auto' && q.right !== 'auto' ? r.width - L - R : parseFloat(q.width); const h = q.top !== 'auto' && q.bottom !== 'auto' ? r.height - T - Bm : parseFloat(q.height); return w >= 43.5 && h >= 43.5; });
      if (pseudo) continue;
      if ((el.type === 'checkbox' || el.type === 'radio') && (r.width < 4 || cs.opacity < 0.05)) continue;
      if (el.tagName === 'A' && cs.display === 'inline') { const blk = el.closest('p,li,dd,td,figcaption,span.t-small'); if (blk && blk.textContent.trim().length > el.textContent.trim().length + 3) continue; }
      /* a label or a wrapper may give the hit area: check the label */
      if (el.tagName === 'INPUT' && el.id) { const l = document.querySelector(`label[for="${el.id}"]`); if (l) { const lr = l.getBoundingClientRect(); if (lr.height >= 43.5 && lr.width >= 43.5) continue; } }
      const pl = el.closest('label'); if (pl) { const lr = pl.getBoundingClientRect(); if (lr.height >= 43.5 && lr.width >= 43.5) continue; }
      const k = path(el); const e = seenT.get(k); if (e) { e.n++; continue; }
      seenT.set(k, { k, n: 1, w: Math.round(r.width), h: Math.round(r.height), t: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30) });
    }
    out.tap = [...seenT.values()].map((e) => `${e.k} ${e.w}x${e.h} x${e.n} "${e.t}"`);
    for (const el of document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),select,textarea')) {
      if (!visible(el)) continue; const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 16) out.inp.push(`${path(el)} ${fs}px`);
    }
  }
  for (const el of all) {
    const cs = getComputedStyle(el);
    if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    if (!visible(el) || hiddenUp(el) || el.classList.contains('sr-only')) continue;
    const ellipsis = cs.textOverflow === 'ellipsis' || cs.webkitLineClamp !== 'none' && cs.webkitLineClamp;
    if (!ellipsis && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 3) && cs.overflowX !== 'auto' && cs.overflowY !== 'auto') out.clip.push(`${path(el)} sw${el.scrollWidth}/${el.clientWidth} sh${el.scrollHeight}/${el.clientHeight}`);
    if (ellipsis && el.scrollWidth > el.clientWidth + 1) out.clip.push(`ELLIPSIS ${path(el)} "${el.textContent.trim().slice(0, 40)}"`);
  }
  for (const el of all) {
    const cs = getComputedStyle(el);
    if (!/(auto|scroll)/.test(cs.overflowX) || el.scrollWidth <= el.clientWidth + 2 || !visible(el) || hiddenUp(el)) continue;
    const r = el.getBoundingClientRect(); if (r.height < 60) continue;
    const kids = [...el.children].filter(visible);
    const peek = kids.some((k) => { const kr = k.getBoundingClientRect(); return kr.left < r.right - 8 && kr.right > r.right + 2; });
    out.rails.push(`${path(el)} snap:${cs.scrollSnapType} peek:${peek} kids:${kids.length} w${Math.round(r.width)}`);
  }
  for (const el of all) {
    const cs = getComputedStyle(el);
    if (!(cs.display === 'grid' || cs.display === 'flex' && cs.flexWrap === 'wrap') || !visible(el) || hiddenUp(el)) continue;
    const kids = [...el.children].filter((k) => visible(k) && getComputedStyle(k).position !== 'absolute');
    if (kids.length < 3) continue;
    const rows = new Map(); for (const k of kids) { const t = Math.round(k.getBoundingClientRect().top / 4); rows.set(t, (rows.get(t) || 0) + 1); }
    const counts = [...rows.values()];
    const wmin = Math.min(...kids.map((k) => k.getBoundingClientRect().width));
    if (counts.length >= 2 && counts[counts.length - 1] === 1 && counts[0] >= 2 && wmin > 120 && !/(chip|tag|pill|crumb|link|nav|meta|row|list|opts|fact|stat)/.test(el.className)) out.grids.push(`ORPHAN ${path(el)} rows:${counts.join('/')} w${Math.round(wmin)}`);
    if (W <= 430 && counts[0] >= 3 && wmin < 96 && cs.display === 'grid' && kids.some((k) => k.querySelector('img,h3,h2'))) out.grids.push(`TINY ${path(el)} rows:${counts.join('/')} w${Math.round(wmin)}`);
  }
  for (const im of document.querySelectorAll('img')) {
    if (!visible(im) || !im.naturalWidth) continue; const cs = getComputedStyle(im); if (cs.objectFit === 'cover' || cs.objectFit === 'contain') continue;
    const r = im.getBoundingClientRect(); const a = r.width / r.height, n = im.naturalWidth / im.naturalHeight;
    if (Math.abs(a / n - 1) > 0.03) out.img.push(`${path(im)} ${Math.round(r.width)}x${Math.round(r.height)} nat ${im.naturalWidth}x${im.naturalHeight}`);
  }
  return out;
}

function coverCheck() {
  /* bottom fixed or sticky bars: at the end of the page, is the last action under one? */
  const W = window.innerWidth, H = window.innerHeight; const res = [];
  const bars = [...document.querySelectorAll('body *')].filter((el) => { const cs = getComputedStyle(el); if (cs.position !== 'fixed' && cs.position !== 'sticky') return false; const r = el.getBoundingClientRect(); return r.height > 20 && r.height < H * 0.5 && r.bottom >= H - 2 && r.top > H * 0.4 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0; });
  if (!bars.length) return res;
  const acts = [...document.querySelectorAll('main a[href], main button, footer a[href], footer button')].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2 && !bars.some((b) => b.contains(el)); });
  for (const el of acts.slice(-6)) {
    const r = el.getBoundingClientRect(); if (r.top < 0 || r.bottom > H) continue;
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (hit && bars.some((b) => b.contains(hit))) res.push(`COVERED ${el.textContent.trim().slice(0, 30)} by ${bars.map((b) => b.className).join('|').slice(0, 60)}`);
  }
  res.push(`bars: ${bars.map((b) => (b.className || b.tagName) + ' h' + Math.round(b.getBoundingClientRect().height)).join(', ').slice(0, 160)}`);
  return res;
}

(async () => {
  const b = await chromium.launch();
  const cookies = [{ name: 'currency', value: CUR, url: B }, ...(CUR === 'VND' ? [{ name: 'currency_country', value: 'VN', url: B }] : [])];
  const anon = await b.newContext({ storageState: { cookies: st.cookies.filter((c) => c.name === 'lf_vid'), origins: [] } });
  const sign = await b.newContext({ storageState: st });
  if (dyn.draft) for (const c of [anon, sign]) await c.addInitScript((d) => { try { if (!sessionStorage.getItem('landfall:drafts:v2')) sessionStorage.setItem('landfall:drafts:v2', d); } catch {} }, dyn.draft);
  await anon.addCookies(cookies); await sign.addCookies(cookies);
  const pa = await anon.newPage(), ps = await sign.newPage();
  const results = {};
  for (const page of [pa, ps]) { page._errs = []; page.on('console', (m) => { if (m.type() === 'error' && !/Download the React DevTools|stripe/i.test(m.text())) page._errs.push(m.text().slice(0, 180)); }); page.on('pageerror', (e) => page._errs.push('PAGEERR ' + e.message.slice(0, 180))); }
  for (const [w, h] of WIDTHS) {
    const wk = h === 390 ? `${w}x${h}` : String(w);
    if (SHOT === '1') fs.mkdirSync(SHOTS + wk, { recursive: true });
    for (const page of [pa, ps]) await page.setViewportSize({ width: w, height: h });
    for (const [name, url, signed] of ROUTES) {
      const p = signed ? ps : pa; p._errs = [];
      try {
        for (let t = 0; ; t++) { try { await p.goto(B + url, { waitUntil: 'load', timeout: 90000 }); break; } catch (e) { if (t >= 2) throw e; await p.waitForTimeout(2500); } }
        await p.waitForTimeout(/^(flights|fare|travelers|checkout|stays)$/.test(name) ? 4500 : 1200);
        if (name === 'flights') await p.locator('.f-card').first().waitFor({ timeout: 45000 }).catch(() => {});
        if (name === 'picker') {
          const t = p.locator('button.c-trigger').locator('visible=true').first();
          if (await t.count()) await t.click(); else { await p.locator('.o-header__menu').click(); await p.waitForTimeout(500); await p.locator('#menu button.c-trigger').first().click(); }
          await p.waitForTimeout(900);
        }
        /* reveal lazy content and settle */
        if (name !== 'picker') { await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, document.body.scrollHeight); }); await p.waitForTimeout(500); }
        const r = await p.evaluate(check);
        r.cover = name === 'picker' ? [] : await p.evaluate(coverCheck);
        if (name === 'picker') r.sheet = await p.evaluate(() => { const d = [...document.querySelectorAll('dialog[open], [role=dialog]')].find((e) => e.getBoundingClientRect().height > 50); if (!d) return 'no dialog'; const rr = d.getBoundingClientRect(); const sc = [...d.querySelectorAll('*')].find((e) => /(auto|scroll)/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight); return `dialog ${d.className} ${Math.round(rr.left)},${Math.round(rr.top)} ${Math.round(rr.width)}x${Math.round(rr.height)} vh${innerHeight} scroller:${sc ? sc.className : getComputedStyle(d).overflowY}`; });
        if (name !== 'picker') await p.evaluate(() => window.scrollTo(0, 0));
        r.url = p.url().replace(B, '').slice(0, 80); r.errs = p._errs.slice(0, 5);
        results[`${wk}/${name}`] = r;
        if (SHOT === '1') await p.screenshot({ path: `${SHOTS}${wk}/${name}${CUR === 'USD' ? '' : '-' + CUR}.png`, fullPage: name !== 'picker', timeout: 60000 }).catch((e) => { r.errs.push('shot ' + e.message.slice(0, 80)); });
        const bad = r.sw > w || r.wide.length || r.tap.length || r.inp.length || r.clip.length || r.cover.some((c) => c.startsWith('COVERED')) || r.grids.length || r.img.length || r.errs.length;
        console.log(`${wk} ${name}: sw${r.sw}${bad ? ' ISSUES' : ' ok'}`);
      } catch (e) { results[`${wk}/${name}`] = { fail: e.message.slice(0, 200) }; console.log(`${wk} ${name}: FAIL ${e.message.slice(0, 120)}`); }
    }
  }
  fs.writeFileSync(DIR + `out-${TAG}.json`, JSON.stringify(results, null, 1));
  await b.close();
})();
