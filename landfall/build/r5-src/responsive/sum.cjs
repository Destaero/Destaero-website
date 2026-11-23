const d = require('./' + process.argv[2]);
const skip = /ORPHAN.*o-hero|TINY.*m-board|Failed to load resource|duffel.access_denied/;
for (const [k, r] of Object.entries(d)) {
  if (r.fail) { console.log(k, 'FAIL', r.fail); continue; }
  const lines = [];
  for (const x of ['wide', 'tap', 'inp', 'clip', 'grids', 'img', 'errs']) for (const l of (r[x] || []).slice(0, 12)) if (!skip.test(l)) lines.push('  ' + x + ': ' + l);
  for (const c of r.cover || []) if (c.startsWith('COVERED')) lines.push('  cover: ' + c);
  if (r.sw > r.W) lines.unshift('  SCROLL sw ' + r.sw);
  if (process.argv[3] && r.sheet) lines.push('  sheet: ' + r.sheet);
  if (lines.length) console.log('== ' + k + ' ' + r.url + '\n' + lines.join('\n'));
}
