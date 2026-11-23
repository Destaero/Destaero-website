const { chromium } = require('C:/Users/varun/node_modules/playwright');
const G = require('./gen.js');
const light = '--spot-d:#0E2357;--spot-m:#1A5FD6;--spot-s:color-mix(in srgb,#1A5FD6 36%,#fff);--spot-l:#E2572B;--spot-w:#fff;';
const syms = G.ids.map((id) => `<symbol id="i-${id}" viewBox="0 0 48 48">${G.svg(id)}</symbol>`).join('');
const cells = G.ids.map((id) => `<div style="padding:10px;text-align:center"><svg width=96 height=96 style="background:#F3F5F9"><use href="#i-${id}"/></svg><div>${id}</div></div>`).join('');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ deviceScaleFactor: 1, viewport: { width: 820, height: 400 } });
  await p.setContent(`<body style="margin:0;font:12px sans-serif;${light}"><svg width=0 height=0 style="position:absolute">${syms}</svg><div style="display:grid;grid-template-columns:repeat(6,130px)">${cells}</div></body>`);
  await p.screenshot({ path: process.argv[2], fullPage: true });
  await b.close();
})();
