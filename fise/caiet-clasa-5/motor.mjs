// Motorul caietului: notație, personaje, desene SVG. Conținutul stă în cap1…cap4.mjs, iar genereaza.mjs scrie fisa.html.
// Notație în texte: {3/4} fracție, {2 3/4} număr mixt, 2^5 sau 2^{n + 1} putere, [[…]] expresie care nu se rupe, **…** îngroșat.
const N = '&nbsp;';
export function mk(s) {
  return s
    .replace(/ < /g, ' &lt; ').replace(/ > /g, ' &gt; ')
    .replace(/\{(?:(\d+) (?=\d+\/))?([^{}\/]+)\/([^{}\/]+)\}/g, (_, m, a, b) => `<span class="nb">${m ? m + '<span style="margin-left:.4mm"></span>' : ''}<span class="fr"><b>${a}</b><i>${b}</i></span></span>`)
    .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>').replace(/\^(\w+)/g, '<sup>$1</sup>')
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + N)
    .replace(/ - /g, ' − ')
    .replace(/\b([a-d]\)) /g, '$1' + N).replace(/(^|[ („])(∢?[A-Z]{1,3}|[a-zA-Z]|1 [cdm]?m³) = /g, `$1$2${N}=${N}`)
    .replace(/ (·|:|\+|−|&lt;|&gt;|=|≈) /g, (_, o) => (o === '=' ? ' ' : N) + o + N)
    .replace(/(\d) (cm|mm|m|km|dm|dam|hm|kg|g|l|dl|ml|lei|ha|ore|min|s|t)(?![\wăâîșț])/g, '$1' + N + '$2')
    .replace(/\[\[(.+?)\]\](?!\])/g, (_, e) => `<span class="${e.replace(/<[^>]+>/g, '').replace(/&\w+;/g, ' ').length > 36 ? '' : 'nb '}ex1">${e}</span>`)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}
const raw = h => ({ h });
export const html = b => typeof b === 'string' ? `<p>${mk(b)}</p>` : b.h;
const ps = t => t.map(x => `<p>${mk(x)}</p>`).join('');
export const rule = (...t) => raw(`<div class="rule">${ps(t)}</div>`);
export const eg = (...t) => raw(`<div class="eg"><b class="tag">Exemplu</b>${ps(t)}</div>`);
export const ul = (...t) => raw(`<ul>${t.map(x => `<li>${mk(x)}</li>`).join('')}</ul>`);
export const fig = (...s) => raw(`<div class="fig">${s.join('')}</div>`);
export const table = (rows, cls = '') => raw(`<table class="${cls}">${rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${mk(String(c))}</td>` : `<th>${mk(String(c))}</th>`).join('')}</tr>`).join('')}</table>`);

/* Personajele */
const face = (x, y, m) => {
  const s = 'fill="none" stroke="#15171c" stroke-width="2.8" stroke-linecap="round"';
  const eye = m === 'x' ? `<path d="M${x - 13} ${y - 4}l7 7m0-7l-7 7M${x + 6} ${y - 4}l7 7m0-7l-7 7" ${s}/>`
    : m === 'w' ? `<circle cx="${x - 9}" cy="${y}" r="3.6"/><path d="M${x + 5} ${y}q4-5 8 0" ${s}/>`
    : `<circle cx="${x - 9}" cy="${y}" r="3.6"/><circle cx="${x + 9}" cy="${y}" r="3.6"/>`;
  const mouth = m === 'o' ? `<ellipse cx="${x}" cy="${y + 13}" rx="4" ry="5"/>`
    : m === 'x' ? `<path d="M${x - 8} ${y + 15}q4-6 8 0t8 0" ${s}/>` : `<path d="M${x - 9} ${y + 9}q9 11 18 0" ${s}/>`;
  return eye + mouth;
};
export const iso = (m = '', w = 15) => `<svg class="pers" style="width:${w}mm" viewBox="0 0 100 100"><path d="M50 12L90 84H10Z" fill="#ffd92e" stroke="#15171c" stroke-width="6" stroke-linejoin="round"/>${face(50, 56, m)}<path d="M24 46l-9-5M76 46l9-5" stroke="#15171c" stroke-width="4" stroke-linecap="round"/></svg>`;
export const zero = (m = 'o', w = 15) => `<svg class="pers" style="width:${w}mm" viewBox="0 0 100 100"><ellipse cx="50" cy="51" rx="33" ry="41" fill="#cfe0ff" stroke="#15171c" stroke-width="6"/>${face(50, 44, m)}</svg>`;

/* Desene */
export const T = (x, y, s, o = '') => `<text x="${x}" y="${y}" text-anchor="middle" ${o}>${s}</text>`;
export const svg = (w, h, body, mm) => `<svg viewBox="0 0 ${w} ${h}" style="width:${mm || w / 4}mm">${body}</svg>`;
export const RED = '#d7301f', BLUE = '#1a5cff', YEL = '#ffd92e', GREY = '#7b818c';
// axa numerelor; marks = [[valoare, etichetă, culoare]]
export function axis(from, to, step, marks = [], lab = v => String(v).replace('.', ','), W = 620) {
  const X = v => 24 + (v - from) / (to - from) * (W - 64), k = Math.round((to - from) / step);
  let b = `<path d="M10 40H${W - 8}m-9-6l9 6l-9 6" class="ln"/>`;
  for (let i = 0; i <= k; i++) { const v = +(from + i * step).toFixed(6); b += `<path d="M${X(v)} 33v14" class="ln"/>` + T(X(v), 66, lab(v, i)); }
  for (const [v, l, c = RED] of marks) b += `<circle cx="${X(v)}" cy="40" r="6" fill="${c}"/>` + T(X(v), 22, l, `fill="${c}" font-weight="800"`);
  return svg(W, 76, b);
}
export function bar(n, k, c = RED, W = 200, l = '') {
  let b = '';
  for (let i = 0; i < n; i++) b += `<rect x="${2 + i * (W - 4) / n}" y="3" width="${(W - 4) / n}" height="34" fill="${i < k ? c : '#fff'}" stroke="#15171c" stroke-width="2.4"/>`;
  return svg(W, l ? 62 : 40, b + (l ? T(W / 2, 58, l) : ''));
}
export function pizza(n, k, l = '', c = YEL) {
  const P = i => [60 + 50 * Math.sin(2 * Math.PI * i / n), 58 - 50 * Math.cos(2 * Math.PI * i / n)].map(v => v.toFixed(1));
  let b = '';
  for (let i = 0; i < n; i++) b += `<path d="M60 58L${P(i)}A50 50 0 0 1 ${P(i + 1)}Z" fill="${i < k ? c : '#fff'}" stroke="#15171c" stroke-width="2.4" stroke-linejoin="round"/>`;
  return svg(120, l ? 136 : 116, b + (l ? T(60, 130, l) : ''));
}
// metoda figurativă: rânduri [etichetă, segmente egale, adaos, notă]
export function seg(rows, W = 520, u = 70, total = '') {
  let b = '';
  rows.forEach(([l, k, add, note], i) => {
    const y = 26 + i * 46;
    b += `<text x="4" y="${y + 5}">${l}</text>`;
    for (let j = 0; j < k; j++) b += `<path d="M${130 + j * u} ${y}h${u}" stroke="${BLUE}" stroke-width="6"/><path d="M${130 + j * u} ${y - 9}v18M${130 + (j + 1) * u} ${y - 9}v18" class="ln"/>`;
    let x = 130 + k * u;
    if (add) { b += `<path d="M${x} ${y}h46" stroke="${RED}" stroke-width="6"/><path d="M${x + 46} ${y - 9}v18" class="ln"/>` + T(x + 23, y - 9, add, `fill="${RED}" font-weight="800"`); x += 46; }
    if (note) b += `<text x="${x + 16}" y="${y + 5}" fill="${GREY}">${note}</text>`;
  });
  if (total) { const y2 = 26 + (rows.length - 1) * 46; b += `<path d="M390 14h10V${y2 + 12}h-10" class="ln"/><text x="412" y="${(26 + y2) / 2 + 5}" fill="${GREY}">${total}</text>`; }
  return svg(W, rows.length * 46 + 6, b);
}
export function angle(d, l, c = RED) {
  const r = d * Math.PI / 180, ox = d > 90 ? 95 : 25, oy = 98, L = 85, ex = ox + L * Math.cos(r), ey = oy - L * Math.sin(r), q = 26;
  const arc = d === 90 ? `<path d="M${ox + 16} ${oy}v-16h-16" fill="none" stroke="${c}" stroke-width="3"/>`
    : d ? `<path d="M${ox + q} ${oy}A${q} ${q} 0 0 0 ${ox + q * Math.cos(r)} ${oy - q * Math.sin(r)}" fill="none" stroke="${c}" stroke-width="3"/>` : '';
  return svg(190, 128, `<path d="M${ox} ${oy}h${L}M${ox} ${oy}L${ex} ${ey}" class="ln"/><circle cx="${ox}" cy="${oy}" r="4"/>${arc}` + T(95, 122, l));
}
export function bars(data, max, step, W = 420, unit = '') {
  const H = 190, Y = v => H - 34 - v / max * (H - 54), w = (W - 60) / data.length;
  let b = '';
  for (let v = 0; v <= max; v += step) b += `<path d="M44 ${Y(v)}H${W - 6}" stroke="#c9ced8"/><text x="38" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
  data.forEach(([l, v], i) => { b += `<rect x="${54 + i * w}" y="${Y(v)}" width="${w - 20}" height="${Y(0) - Y(v)}" fill="${BLUE}"/>` + T(54 + i * w + (w - 20) / 2, H - 14, l); });
  return svg(W, H, b + (unit ? `<text x="44" y="12" fill="${GREY}">${unit}</text>` : ''));
}

// grafic cu linii: puncte unite
export function linie(data, min, max, step, W = 250, unit = '') {
  const H = 190, Y = v => H - 34 - (v - min) / (max - min) * (H - 54), X = i => 58 + i * (W - 80) / (data.length - 1);
  let b = '';
  for (let v = min; v <= max; v += step) b += `<path d="M44 ${Y(v)}H${W - 6}" stroke="#c9ced8"/><text x="38" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
  b += `<path d="M${data.map(([, v], i) => X(i) + ' ' + Y(v)).join('L')}" fill="none" stroke="${RED}" stroke-width="3"/>`;
  data.forEach(([l, v], i) => { b += `<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="${RED}"/>` + T(X(i), H - 14, l); });
  return svg(W, H, b + `<text x="44" y="12" fill="${GREY}">${unit}</text>`);
}

/* Verificări */
export const eq = (a, b) => Math.abs(a - b) < 1e-9;
export const cmmdc = (a, b) => b ? cmmdc(b, a % b) : a;
export const cmmmc = (a, b) => a * b / cmmdc(a, b);
export const prim = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
export const div = n => Array.from({ length: n }, (_, i) => i + 1).filter(i => n % i === 0).join();
