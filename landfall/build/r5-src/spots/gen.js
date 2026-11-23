const S = require('./spots.js');
function svgEl(e) {
  if (e.s) {
    const st = `fill="none" stroke="var(--spot-${e.s})" stroke-width="${e.w}" stroke-linecap="round" stroke-linejoin="round"`;
    return e.c ? `<circle cx="${e.c[0]}" cy="${e.c[1]}" r="${e.c[2]}" ${st}/>` : `<path d="${e.d}" ${st}/>`;
  }
  const st = `style="fill:var(--spot-${e.t})"`;
  if (e.r) return `<rect x="${e.r[0]}" y="${e.r[1]}" width="${e.r[2]}" height="${e.r[3]}" rx="${e.r[4]}" ${st}/>`;
  if (e.c) return `<circle cx="${e.c[0]}" cy="${e.c[1]}" r="${e.c[2]}" ${st}/>`;
  return `<path d="${e.d}" ${st}/>`;
}
function jsxEl(e) {
  if (e.s) {
    const st = `style={ln('${e.s}', ${e.w})}`;
    return e.c ? `<circle cx="${e.c[0]}" cy="${e.c[1]}" r="${e.c[2]}" ${st} />` : `<path d="${e.d}" ${st} />`;
  }
  const st = `style={F.${e.t}}`;
  if (e.r) return `<rect x="${e.r[0]}" y="${e.r[1]}" width="${e.r[2]}" height="${e.r[3]}"${e.r[4] ? ` rx="${e.r[4]}"` : ''} ${st} />`;
  if (e.c) return `<circle cx="${e.c[0]}" cy="${e.c[1]}" r="${e.c[2]}" ${st} />`;
  return `<path d="${e.d}" ${st} />`;
}
exports.svg = (id) => { const s = S[id]; const b = s.els.map(svgEl).join(''); return s.g ? `<g transform="${s.g}">${b}</g>` : b; };
exports.jsx = (id) => { const s = S[id]; const b = s.els.map(jsxEl).join(''); return `<symbol id="i-${id}" viewBox="0 0 48 48">${s.g ? `<g transform="${s.g}">${b}</g>` : b}</symbol>`; };
exports.ids = Object.keys(S);
exports.S = S;
