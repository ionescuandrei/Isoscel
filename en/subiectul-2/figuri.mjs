// Figurile testului pentru Subiectul al II-lea. Punctele se calculează din măsurile din enunț; corpurile sunt în perspectivă, ca pe foaia de examen.
const N = '#15171c', A = '#1a5cff', R = '#d7301f', f = v => +v.toFixed(1), rad = g => g * Math.PI / 180;
export const pol = (o, r, g) => [o[0] + r * Math.cos(rad(g)), o[1] - r * Math.sin(rad(g))];
export const lin = (p, q, c = N, d = '') => `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
export const int = (p, q) => lin(p, q, '#7b818c', '7 7');
export const pol2 = (ps, c = N) => `<path d="M${ps.map(p => `${f(p[0])} ${f(p[1])}`).join('L')}Z" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"/>`;
export const pct = (p, t, dx = 0, dy = -14) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="4.5" fill="${N}"/>` + txt([p[0] + dx, p[1] + dy], t);
export const txt = (p, t, c = N) => `<text x="${f(p[0])}" y="${f(p[1] + 7)}" text-anchor="middle" fill="${c}">${t}</text>`;
export const cerc = (o, r) => `<circle cx="${f(o[0])}" cy="${f(o[1])}" r="${r}" fill="none" stroke="${N}" stroke-width="2.6"/>`;
// Arcul unghiului cu vârful v, între direcțiile spre p și q; eticheta stă pe bisectoare
export const ung = (v, p, q, r, t = '', c = A, dist = r + 22) => { const a = Math.atan2(p[1] - v[1], p[0] - v[0]), b = Math.atan2(q[1] - v[1], q[0] - v[0]); let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; const m = a + d / 2;
  return `<path d="M${f(v[0] + r * Math.cos(a))} ${f(v[1] + r * Math.sin(a))}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${f(v[0] + r * Math.cos(b))} ${f(v[1] + r * Math.sin(b))}" fill="none" stroke="${c}" stroke-width="2.6"/>` + (t ? txt([v[0] + dist * Math.cos(m), v[1] + dist * Math.sin(m)], t, c) : ''); };
export const drept = (v, p, q, s = 14) => { const u = z => { const l = Math.hypot(z[0] - v[0], z[1] - v[1]); return [(z[0] - v[0]) / l * s, (z[1] - v[1]) / l * s]; }, a = u(p), b = u(q); return `<path d="M${f(v[0] + a[0])} ${f(v[1] + a[1])}l${f(b[0])} ${f(b[1])}l${f(-a[0])} ${f(-a[1])}" fill="none" stroke="${R}" stroke-width="2.4"/>`; };
export const mij = (p, q, t = .5) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
// Măsurile din figură, pentru verificarea cu enunțul
export const masura = (v, p, q) => { let d = Math.abs(Math.atan2(p[1] - v[1], p[0] - v[0]) - Math.atan2(q[1] - v[1], q[0] - v[0])) * 180 / Math.PI; return d > 180 ? 360 - d : d; };
export const lung = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
export const fig = (w, h, alt, ...x) => `<svg class="dia geo" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${x.join('')}</svg>`;
