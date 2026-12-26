{
const $ = i => document.getElementById(i), D = JSON.parse($('date').textContent), E = D.ex, ISO = $('iso').innerHTML;
const el = (t, x, c) => { const e = document.createElement(t); if (x) e.textContent = x; if (c) e.className = c; return e; };
const pasi = a => a.map(([e, t]) => `<li><b>${e}</b><span>${t}</span></li>`).join('');

/* Activitatea „taie pizza” */
if ($('activ').dataset.tip === 'pizza') {
  let n = 8, k = 3;
  const felii = (din, luate) => { const P = i => [60 + 50 * Math.sin(2 * Math.PI * i / din), 60 - 50 * Math.cos(2 * Math.PI * i / din)].map(v => v.toFixed(1)); let b = '';
    for (let i = 0; i < din; i++) b += `<path d="M60 60L${P(i)}A50 50 0 0 1 ${P(i + 1)}Z" fill="${i < luate ? '#ffd92e' : '#fff'}" stroke="#15171c" stroke-width="2.4" stroke-linejoin="round"/>`;
    return `<svg viewBox="0 0 120 120" aria-hidden="true">${b}</svg>`; };
  $('activ').innerHTML = `<h3>Taie tu pizza</h3><div id="pz"></div>
    <div class="reglaj"><span>Felii luate (numărătorul)</span><button type="button" id="k-" aria-label="Mai puține felii luate">−</button><output id="ko"></output><button type="button" id="k+" aria-label="Mai multe felii luate">+</button></div>
    <div class="reglaj"><span>Felii într-o pizza (numitorul)</span><button type="button" id="n-" aria-label="Mai puține felii într-o pizza">−</button><output id="no"></output><button type="button" id="n+" aria-label="Mai multe felii într-o pizza">+</button></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { k = Math.min(k, 2 * n);
    $('pz').innerHTML = felii(n, Math.min(k, n)) + (k > n ? felii(n, k - n) : ''); $('ko').textContent = k; $('no').textContent = n;
    $('k-').disabled = k === 0; $('k+').disabled = k === 2 * n; $('n-').disabled = n === 2; $('n+').disabled = n === 12;
    $('spune').innerHTML = `<span class="fr"><b>${k}</b><i>${n}</i></span> ` + (k < n ? 'este <strong>subunitară</strong>: mai puțin decât o pizza.' : k === n ? 'este <strong>echiunitară</strong>: exact o pizza.' : 'este <strong>supraunitară</strong>: mai mult decât o pizza.'); };
  for (const [b, f] of [['k-', () => k--], ['k+', () => k++], ['n-', () => n--], ['n+', () => n++]]) $(b).onclick = () => { f(); arata(); };
  arata();
}

/* Activitatea „taie barele”: aceeași bară, cu fiecare parte tăiată în k bucăți */
if ($('activ').dataset.tip === 'bare') {
  const F = [[1, 2], [2, 3], [3, 4], [2, 5]]; let f = 0, k = 2;
  const bara = (n, c) => { let r = ''; for (let i = 0; i < n; i++) r += `<rect x="${2 + i * 396 / n}" y="2" width="${396 / n}" height="56" fill="${i < c ? '#1a5cff' : '#fff'}" stroke="#15171c" stroke-width="2.4"/>`; return `<svg viewBox="0 0 400 60" aria-hidden="true">${r}</svg>`; };
  const fr = (a, b) => `<span class="fr"><b>${a}</b><i>${b}</i></span>`;
  $('activ').innerHTML = `<h3>Taie fiecare parte</h3><div class="alege" role="group" aria-label="Fracția de pornire">${F.map(([a, b], i) => `<button type="button" data-f="${i}" aria-label="${a} supra ${b}">${fr(a, b)}</button>`).join('')}</div>
    <div id="br"></div><div class="reglaj"><span>Tai fiecare parte în</span><button type="button" id="k-" aria-label="Mai puține bucăți">−</button><output id="ko"></output><button type="button" id="k+" aria-label="Mai multe bucăți">+</button></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const [a, b] = F[f];
    $('br').innerHTML = bara(b, a) + bara(b * k, a * k); $('ko').textContent = k; $('k-').disabled = k === 1; $('k+').disabled = k === 6;
    for (const x of $('activ').querySelectorAll('[data-f]')) x.setAttribute('aria-pressed', String(+x.dataset.f === f));
    $('spune').innerHTML = k === 1 ? `Nu ai tăiat nimic: rămâne ${fr(a, b)}.` : `${fr(a, b)} = ${fr(a * k, b * k)}: am amplificat cu ${k}. Partea albastră a rămas la fel de mare.`; };
  $('activ').querySelectorAll('[data-f]').forEach(x => x.onclick = () => { f = +x.dataset.f; arata(); });
  $('k-').onclick = () => { k--; arata(); }; $('k+').onclick = () => { k++; arata(); };
  arata();
}

/* Activitatea „mută punctul pe axă”: fracția k/n, între 0 și 3 */
if ($('activ').dataset.tip === 'axa') {
  let n = 4, k = 7;
  const fr = (a, b) => `<span class="fr"><b>${a}</b><i>${b}</i></span>`;
  $('activ').innerHTML = `<h3>Mută punctul pe axă</h3><div id="ax"></div>
    <div class="reglaj"><span>Părți luate (numărătorul)</span><button type="button" id="k-" aria-label="Mută punctul la stânga">−</button><output id="ko"></output><button type="button" id="k+" aria-label="Mută punctul la dreapta">+</button></div>
    <div class="reglaj"><span>Părți într-o unitate (numitorul)</span><button type="button" id="n-" aria-label="Mai puține părți într-o unitate">−</button><output id="no"></output><button type="button" id="n+" aria-label="Mai multe părți într-o unitate">+</button></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { k = Math.min(k, 3 * n); const X = v => 24 + v * 136; let b = '<path d="M10 46H452m-10-7l10 7l-10 7" fill="none" stroke="#15171c" stroke-width="3"/>';
    for (let j = 0; j <= 3 * n; j++) b += `<path d="M${X(j / n)} ${j % n ? 39 : 33}v${j % n ? 14 : 26}" stroke="#15171c" stroke-width="${j % n ? 2 : 3}"/>`;
    for (let u = 0; u <= 3; u++) b += `<text x="${X(u)}" y="84" text-anchor="middle" font-size="20" font-weight="800">${u}</text>`;
    b += `<circle cx="${X(k / n)}" cy="46" r="9" fill="#d7301f"/>`;
    $('ax').innerHTML = `<svg viewBox="0 0 460 94" aria-hidden="true">${b}</svg>`; $('ko').textContent = k; $('no').textContent = n;
    $('k-').disabled = k === 0; $('k+').disabled = k === 3 * n; $('n-').disabled = n === 2; $('n+').disabled = n === 6;
    const q = Math.floor(k / n), r = k % n;
    $('spune').innerHTML = k === 0 ? `${fr(0, n)} = 0: punctul cade exact pe 0.` : k < n ? `${fr(k, n)} e mai mică decât 1: punctul stă între 0 și 1.` : r === 0 ? `${fr(k, n)} = ${q}: punctul cade exact pe ${q}.`
      : `${fr(k, n)} = ${q}<span class="mx"></span>${fr(r, n)}: ${k} = ${n} · ${q} + ${r}, deci ${q === 1 ? 'un întreg' : q + ' întregi'} și încă ${r} ${r === 1 ? 'parte' : 'părți'}.`; };
  for (const [b, f] of [['k-', () => k--], ['k+', () => k++], ['n-', () => n--], ['n+', () => n++]]) $(b).onclick = () => { f(); arata(); };
  arata();
}

/* Activitatea „adună pe bandă”: două fracții aduse la același numitor (fără 1/4, ca să nu apară răspunsul din clipul 012) */
if ($('activ').dataset.tip === 'suma') {
  const F = [[1, 2], [1, 3], [2, 3], [1, 6], [5, 6], [3, 4]]; let x = 1, y = 3;
  const cmmdc = (p, q) => q ? cmmdc(q, p % q) : p, fr = (p, q) => `<span class="fr"><b>${p}</b><i>${q}</i></span>`;
  const alege = (id, et) => `<p class="et">${et}</p><div class="alege" role="group" aria-label="${et}" id="${id}">${F.map(([p, q], i) => `<button type="button" data-i="${i}" aria-label="${p} supra ${q}">${fr(p, q)}</button>`).join('')}</div>`;
  $('activ').innerHTML = `<h3>Adună pe bandă</h3>${alege('f1', 'Prima fracție')}${alege('f2', 'A doua fracție')}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const bara = (n, k1, k2) => { let r = ''; for (let i = 0; i < n; i++) r += `<rect x="${2 + i * 396 / n}" y="2" width="${396 / n}" height="56" fill="${i < k1 ? '#1a5cff' : i < k1 + k2 ? '#d7301f' : '#fff'}" stroke="#15171c" stroke-width="2.4"/>`; return `<svg viewBox="0 0 400 60" aria-hidden="true">${r}</svg>`; };
  const arata = () => { const [a, b] = F[x], [c, d] = F[y], L = b * d / cmmdc(b, d), A = a * L / b, C = c * L / d, S = A + C;
    $('br').innerHTML = S <= L ? bara(L, A, C) : bara(L, A, L - A) + bara(L, 0, S - L).replace(/#1a5cff/g, '#d7301f');
    for (const [g, v] of [['f1', x], ['f2', y]]) for (const e of $(g).querySelectorAll('button')) e.setAttribute('aria-pressed', String(+e.dataset.i === v));
    const pas = b === L && d === L ? '' : ` = ${fr(A, L)} + ${fr(C, L)}`;
    const g = cmmdc(S, L), simplu = g > 1 && S !== L ? ` = ${fr(S / g, L / g)}` : '';
    $('spune').innerHTML = `${fr(a, b)} + ${fr(c, d)}${pas} = ${fr(S, L)}${simplu}${S === L ? ' = 1: un întreg' : S > L ? ': mai mult decât un întreg' : ''}. ${b === d ? 'Numitorii erau deja egali.' : `Numitorul comun este ${L}.`}`; };
  $('f1').onclick = e => { const b = e.target.closest('button'); if (b) { x = +b.dataset.i; arata(); } };
  $('f2').onclick = e => { const b = e.target.closest('button'); if (b) { y = +b.dataset.i; arata(); } };
  arata();
}

/* Activitatea „ciocolata”: c/d din coloane, apoi a/b din rânduri; bucățile colorate de două ori dau produsul */
if ($('activ').dataset.tip === 'produs') {
  const R = [[1, 2], [1, 3], [2, 3], [3, 4]], K = [[1, 2], [2, 5], [3, 5], [4, 5]]; let x = 2, y = 3;
  const cmmdc = (p, q) => q ? cmmdc(q, p % q) : p, fr = (p, q) => `<span class="fr"><b>${p}</b><i>${q}</i></span>`;
  const alege = (id, et, F) => `<p class="et">${et}</p><div class="alege" role="group" aria-label="${et}" id="${id}">${F.map(([p, q], i) => `<button type="button" data-i="${i}" aria-label="${p} supra ${q}">${fr(p, q)}</button>`).join('')}</div>`;
  $('activ').innerHTML = `<h3>Ciocolata magică</h3>${alege('f1', 'Din rânduri iau', R)}${alege('f2', 'Din coloane iau', K)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const [a, b] = R[x], [c, d] = K[y], w = 396 / d, h = 220 / b; let o = '';
    for (let i = 0; i < b; i++) for (let j = 0; j < d; j++) o += `<rect x="${(2 + j * w).toFixed(1)}" y="${(2 + i * h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${i < a && j < c ? '#d7301f' : j < c ? '#b9cbff' : i < a ? '#f5c4bd' : '#fff'}" stroke="#15171c" stroke-width="2.4"/>`;
    $('br').innerHTML = `<svg viewBox="0 0 400 224" aria-hidden="true">${o}</svg>`;
    for (const [g, v] of [['f1', x], ['f2', y]]) for (const e of $(g).querySelectorAll('button')) e.setAttribute('aria-pressed', String(+e.dataset.i === v));
    const P = a * c, Q = b * d, g = cmmdc(P, Q);
    $('spune').innerHTML = `${fr(a, b)} · ${fr(c, d)} = ${fr(P, Q)}${g > 1 ? ` = ${fr(P / g, Q / g)}` : ''}: ${P} ${P === 1 ? 'bucată colorată' : 'bucăți colorate'} de două ori, din ${Q}.`; };
  $('f1').onclick = e => { const b = e.target.closest('button'); if (b) { x = +b.dataset.i; arata(); } };
  $('f2').onclick = e => { const b = e.target.closest('button'); if (b) { y = +b.dataset.i; arata(); } };
  arata();
}

/* Activitatea „bara cu părți”: a/b (sau p%) dintr-un număr n; bara are b părți de câte n : b */
if ($('activ').dataset.tip === 'parte') {
  const F = [[1, 2, ''], [3, 4, ''], [2, 5, ''], [1, 10, '10%'], [1, 5, '20%'], [1, 4, '25%']], N = [20, 40, 60, 80, 100, 120]; let x = 1, y = 0;
  const fr = (p, q) => `<span class="fr"><b>${p}</b><i>${q}</i></span>`, eti = ([p, q, c]) => c || fr(p, q);
  const alege = (id, et, A, f) => `<p class="et">${et}</p><div class="alege" role="group" aria-label="${et}" id="${id}">${A.map((v, i) => `<button type="button" data-i="${i}" aria-label="${typeof v === 'number' ? v : v[2] ? v[2].replace('%', ' la sută') : v[0] + ' supra ' + v[1]}">${f(v)}</button>`).join('')}</div>`;
  $('activ').innerHTML = `<h3>Bara cu părți</h3>${alege('f1', 'Cât iau', F, eti)}${alege('f2', 'Din numărul', N, String)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const [a, b, c] = F[x], n = N[y], u = n / b, w = 396 / b; let o = '';
    for (let i = 0; i < b; i++) o += `<rect x="${(2 + i * w).toFixed(1)}" y="2" width="${w.toFixed(1)}" height="56" fill="${i < a ? '#d7301f' : '#fff'}" stroke="#15171c" stroke-width="2.4"/><text x="${(2 + (i + .5) * w).toFixed(1)}" y="38" text-anchor="middle" font-size="${b > 5 ? 15 : 20}" font-weight="800" fill="${i < a ? '#fff' : '#15171c'}">${u}</text>`;
    $('br').innerHTML = `<svg viewBox="0 0 400 60" aria-hidden="true">${o}</svg>`;
    for (const [g, v] of [['f1', x], ['f2', y]]) for (const e of $(g).querySelectorAll('button')) e.setAttribute('aria-pressed', String(+e.dataset.i === v));
    $('spune').innerHTML = `${c ? `${c} = ${fr(a, b)}, deci ` : ''}${eti(F[x])} din ${n}: ${n} : ${b} = ${u}${a > 1 ? `, apoi ${a} · ${u} = ${a * u}` : ''}. ${a === 1 ? 'O parte' : `${a} părți`} din ${b} ${a === 1 ? 'valorează' : 'valorează împreună'} <strong>${a * u}</strong>.`; };
  $('f1').onclick = e => { const b = e.target.closest('button'); if (b) { x = +b.dataset.i; arata(); } };
  $('f2').onclick = e => { const b = e.target.closest('button'); if (b) { y = +b.dataset.i; arata(); } };
  arata();
}

/* Activitatea „tabla multiplilor”: multiplii lui a și ai lui b până la 60; cei comuni ies în evidență */
if ($('activ').dataset.tip === 'multipli') {
  const N = [2, 3, 4, 5, 6, 8, 9, 10]; let x = 0, y = 1;
  const cmmdc = (p, q) => q ? cmmdc(q, p % q) : p;
  const alege = (id, et) => `<p class="et">${et}</p><div class="alege" role="group" aria-label="${et}" id="${id}">${N.map((n, i) => `<button type="button" data-i="${i}">${n}</button>`).join('')}</div>`;
  $('activ').innerHTML = `<h3>Tabla multiplilor</h3>${alege('f1', 'Multiplii lui (albastru)')}${alege('f2', 'Multiplii lui (roșu)')}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const a = N[x], b = N[y]; let o = '';
    for (let n = 1; n <= 60; n++) { const i = (n - 1) % 10, j = Math.floor((n - 1) / 10), ma = n % a === 0, mb = n % b === 0;
      o += `<rect x="${2 + i * 39.6}" y="${2 + j * 39.6}" width="39.6" height="39.6" fill="${ma && mb ? '#ffd92e' : ma ? '#b9cbff' : mb ? '#f5c4bd' : '#fff'}" stroke="#15171c" stroke-width="1.5"/><text x="${21.8 + i * 39.6}" y="${28 + j * 39.6}" text-anchor="middle" font-size="16" font-weight="${ma && mb ? 800 : 600}">${n}</text>`; }
    $('br').innerHTML = `<svg viewBox="0 0 400 242" aria-hidden="true">${o}</svg>`;
    for (const [g, v] of [['f1', x], ['f2', y]]) for (const e of $(g).querySelectorAll('button')) e.setAttribute('aria-pressed', String(+e.dataset.i === v));
    const c = Array.from({ length: 60 }, (_, i) => i + 1).filter(n => n % a === 0 && n % b === 0);
    $('spune').innerHTML = a === b ? `Ai ales de două ori ${a}: toți multiplii lui sunt comuni.` : c.length ? `Multiplii comuni nenuli până la 60 (galben): ${c.join(', ')}. Cel mai mic: <strong>[${a}, ${b}] = ${c[0]}</strong>.` : `Până la 60 nu e niciun multiplu comun <strong>nenul</strong>. Primul nenul vine mai târziu: <strong>[${a}, ${b}] = ${a * b / cmmdc(a, b)}</strong>.`; };
  $('f1').onclick = e => { const b = e.target.closest('button'); if (b) { x = +b.dataset.i; arata(); } };
  $('f2').onclick = e => { const b = e.target.closest('button'); if (b) { y = +b.dataset.i; arata(); } };
  arata();
}

/* Activitatea „ciurul lui Eratostene”, de la 1 la 60: tai multiplii lui 2, 3, 5, 7 (fără numărul însuși); ce rămâne, în afară de 1, e prim */
if ($('activ').dataset.tip === 'ciur') {
  const P = [2, 3, 5, 7], taiat = new Set();
  $('activ').innerHTML = `<h3>Ciurul lui Eratostene</h3><p class="et">Taie multiplii (fără numărul însuși):</p><div class="alege" role="group" aria-label="Taie multiplii" id="f1">${P.map(p => `<button type="button" data-p="${p}">${p}</button>`).join('')}</div><div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { let o = '';
    const sters = n => [...taiat].some(p => n !== p && n % p === 0);
    for (let n = 1; n <= 60; n++) { const i = (n - 1) % 10, j = Math.floor((n - 1) / 10), t = sters(n), pr = taiat.size === 4 && n > 1 && !t;
      o += `<rect x="${2 + i * 39.6}" y="${2 + j * 39.6}" width="39.6" height="39.6" fill="${n === 1 ? '#e3e6ec' : pr ? '#ffd92e' : '#fff'}" stroke="#15171c" stroke-width="1.5"/><text x="${21.8 + i * 39.6}" y="${28 + j * 39.6}" text-anchor="middle" font-size="16" font-weight="${pr ? 800 : 600}" fill="${t ? '#a9aeb8' : '#15171c'}">${n}</text>${t ? `<line x1="${8 + i * 39.6}" y1="${36 + j * 39.6}" x2="${36 + i * 39.6}" y2="${8 + j * 39.6}" stroke="#d7301f" stroke-width="2.5"/>` : ''}`; }
    $('br').innerHTML = `<svg viewBox="0 0 400 242" aria-hidden="true">${o}</svg>`;
    for (const e of $('f1').querySelectorAll('button')) e.setAttribute('aria-pressed', String(taiat.has(+e.dataset.p)));
    const ramase = Array.from({ length: 59 }, (_, i) => i + 2).filter(n => !sters(n));
    $('spune').innerHTML = taiat.size === 4 ? `Au rămas netăiate ${ramase.length} numere: ${ramase.join(', ')}. Acestea sunt <strong>numerele prime</strong> până la 60. Ne-am oprit la 7: următorul număr prim este 11, iar 11 · 11 = 121 trece de 60.`
      : taiat.size ? `Au rămas netăiate ${ramase.length} numere de la 2 la 60. Mai taie multiplii lui ${P.filter(p => !taiat.has(p)).join(', ')}.` : 'Apasă pe 2 ca să tai multiplii lui 2: 4, 6, 8… Numărul 1 nu e nici prim, nici compus (gri).'; };
  $('f1').onclick = e => { const b = e.target.closest('button'); if (b) { const p = +b.dataset.p; taiat.has(p) ? taiat.delete(p) : taiat.add(p); arata(); } };
  arata();
}

/* Activitatea „suma și diferența pe segmente”: mic = (S − D) : 2, mare = mic + D */
if ($('activ').dataset.tip === 'segmente') {
  const SS = [20, 30, 40, 50, 60], DD = [2, 4, 6, 8, 10]; let x = 1, y = 1;
  const alege = (id, et, A) => `<p class="et">${et}</p><div class="alege" role="group" aria-label="${et}" id="${id}">${A.map((n, i) => `<button type="button" data-i="${i}">${n}</button>`).join('')}</div>`;
  $('activ').innerHTML = `<h3>Suma și diferența pe segmente</h3>${alege('f1', 'Suma numerelor', SS)}${alege('f2', 'Diferența lor', DD)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const S = SS[x], D = DD[y], m = (S - D) / 2, M = m + D, u = 250 / 35, X = 70;
    const lin = (yy, a, b, c, t) => `<path d="M${X + a * u} ${yy}H${X + b * u}" stroke="${c}" stroke-width="7"/><path d="M${X + a * u} ${yy - 9}v18M${X + b * u} ${yy - 9}v18" stroke="#15171c" stroke-width="2.4"/>${t ? `<text x="${X + (a + b) / 2 * u}" y="${yy - 14}" text-anchor="middle" font-size="15" font-weight="800" fill="${c}">${t}</text>` : ''}`;
    const o = `<text x="4" y="45" font-size="16" font-weight="700">mic</text><text x="4" y="95" font-size="16" font-weight="700">mare</text>` + lin(40, 0, m, '#1a5cff', m) + lin(90, 0, m, '#1a5cff', m) + lin(90, m, M, '#d7301f', D)
      + `<path d="M${X + 35 * u + 18} 30h8V100h-8" fill="none" stroke="#15171c" stroke-width="2.4"/><text x="${X + 35 * u + 32}" y="70" font-size="15" font-weight="700">${S}</text>`;
    $('br').innerHTML = `<svg viewBox="0 0 400 112" aria-hidden="true">${o}</svg>`;
    for (const [g, v] of [['f1', x], ['f2', y]]) for (const e of $(g).querySelectorAll('button')) e.setAttribute('aria-pressed', String(+e.dataset.i === v));
    $('spune').innerHTML = `Dăm la o parte diferența (roșu): ${S} − ${D} = ${S - D}. Rămân 2 segmente egale: ${S - D} : 2 = ${m}. Numerele sunt <strong>${m}</strong> și <strong>${M}</strong> (${m} + ${D}). Proba: ${m} + ${M} = ${S}.`; };
  $('f1').onclick = e => { const b = e.target.closest('button'); if (b) { x = +b.dataset.i; arata(); } };
  $('f2').onclick = e => { const b = e.target.closest('button'); if (b) { y = +b.dataset.i; arata(); } };
  arata();
}

/* Activitatea „ograda”: C capete, P picioare; copilul schimbă găini în iepuri până se potrivesc picioarele */
if ($('activ').dataset.tip === 'ograda') {
  const O = [[10, 32], [15, 46], [14, 44]]; let o = 0, k = 0;
  $('activ').innerHTML = `<h3>Ograda</h3><p class="et">Alege ograda:</p><div class="alege" role="group" aria-label="Ograda" id="f1">${O.map(([c, p], i) => `<button type="button" data-i="${i}">${c} capete, ${p} de picioare</button>`).join('')}</div>
    <div id="br"></div><div class="reglaj"><span>Iepuri</span><button type="button" id="k-" aria-label="Mai puțini iepuri">−</button><output id="ko"></output><button type="button" id="k+" aria-label="Mai mulți iepuri">+</button></div><p id="spune" aria-live="polite"></p>`;
  const gaina = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="#ffd92e" stroke="#15171c" stroke-width="2"/><path d="M${x - 4} ${y + 11}v9M${x + 4} ${y + 11}v9" stroke="#15171c" stroke-width="2.2"/>`;
  const iepure = (x, y) => `<path d="M${x - 5} ${y - 9}v-11M${x + 5} ${y - 9}v-11" stroke="#7b818c" stroke-width="4" stroke-linecap="round"/><ellipse cx="${x}" cy="${y}" rx="13" ry="11" fill="#e3e6ec" stroke="#15171c" stroke-width="2"/><path d="M${x - 9} ${y + 9}v10M${x - 3} ${y + 11}v9M${x + 3} ${y + 11}v9M${x + 9} ${y + 9}v10" stroke="#15171c" stroke-width="2.2"/>`;
  const arata = () => { const [C, P] = O[o]; k = Math.max(0, Math.min(k, C)); let s = '';
    for (let i = 0; i < C; i++) { const x = 22 + (i % 8) * 48, y = 34 + Math.floor(i / 8) * 54; s += i < k ? iepure(x, y) : gaina(x, y); }
    $('br').innerHTML = `<svg viewBox="0 0 400 ${30 + Math.ceil(C / 8) * 54}" aria-hidden="true">${s}</svg>`; $('ko').textContent = k;
    $('k-').disabled = k === 0; $('k+').disabled = k === C;
    for (const e of $('f1').querySelectorAll('button')) e.setAttribute('aria-pressed', String(+e.dataset.i === o));
    const L = 2 * (C - k) + 4 * k;
    $('spune').innerHTML = `${C - k} ${C - k === 1 ? 'găină' : 'găini'} și ${k} ${k === 1 ? 'iepure' : 'iepuri'}: ${2 * (C - k)} + ${4 * k} = ${L} de picioare. `
      + (L === P ? `<strong>Exact ${P}!</strong> Fiecare iepure a adus 2 picioare în plus: (${P} − ${2 * C}) : 2 = ${k}.` : L < P ? `Mai lipsesc ${P - L} picioare. Un iepure în locul unei găini aduce 2 în plus.` : `Sunt cu ${L - P} picioare prea multe. O găină în locul unui iepure scade 2.`); };
  $('f1').onclick = e => { const b = e.target.closest('button'); if (b) { o = +b.dataset.i; k = 0; arata(); } };
  $('k-').onclick = () => { k--; arata(); }; $('k+').onclick = () => { k++; arata(); };
  arata();
}

/* Activitățile capitolului „Numere naturale” (lecțiile 1–9). Ajutoare comune: butoane de ales și „de” după numerale de la 20 în sus. */
const alegeN = (id, et, A, f = String) => `<p class="et">${et}</p><div class="alege" role="group" aria-label="${et}" id="${id}">${A.map((v, i) => `<button type="button" data-i="${i}">${f(v)}</button>`).join('')}</div>`;
const apasat = (id, v) => { for (const e of $(id).querySelectorAll('button')) e.setAttribute('aria-pressed', String(+e.dataset.i === v)); };
const laClic = (id, f) => { $(id).onclick = e => { const b = e.target.closest('button'); if (b) f(+b.dataset.i); }; };
const de = n => n % 100 >= 20 || (n >= 100 && n % 100 === 0) ? ' de' : '';
const nr = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const tip = $('activ').dataset.tip;

/* L1 „rotunjirea pe axă” */
if (tip === 'rotunjire') {
  const N = [256, 3718, 6451, 9083], O = [[10, 'zeci', 'unităților'], [100, 'sute', 'zecilor'], [1000, 'mii', 'sutelor']]; let x = 1, y = 1;
  $('activ').innerHTML = `<h3>Rotunjirea pe axă</h3>${alegeN('f1', 'Numărul', N, nr)}${alegeN('f2', 'Rotunjesc la', O, o => o[1])}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const n = N[x], [o, nume, cif] = O[y], lo = Math.floor(n / o) * o, hi = lo + o, d = Math.floor(n / (o / 10)) % 10, r = d >= 5 ? hi : lo, X = v => 40 + (v - lo) / o * 320;
    let s = '<path d="M30 50H370" stroke="#15171c" stroke-width="3"/>';
    for (let i = 0; i <= 10; i++) s += `<path d="M${40 + i * 32} ${i % 5 ? 44 : 38}v${i % 5 ? 12 : 24}" stroke="#15171c" stroke-width="${i % 5 ? 1.5 : 2.5}"/>`;
    s += `<text x="40" y="86" text-anchor="middle" font-size="15" font-weight="700">${nr(lo)}</text><text x="360" y="86" text-anchor="middle" font-size="15" font-weight="700">${nr(hi)}</text>`
      + `<circle cx="${X(n)}" cy="50" r="7" fill="#d7301f"/><text x="${X(n)}" y="26" text-anchor="middle" font-size="15" font-weight="800" fill="#d7301f">${nr(n)}</text>`;
    $('br').innerHTML = `<svg viewBox="0 0 400 96" aria-hidden="true">${s}</svg>`; apasat('f1', x); apasat('f2', y);
    $('spune').innerHTML = `${nr(n)} este între ${nr(lo)} și ${nr(hi)}. Cifra ${cif} este ${d}: ${d >= 5 ? 'cel puțin 5, deci rotunjim în sus' : 'mai mică decât 5, deci rotunjim în jos'}. <strong>${nr(n)} ≈ ${nr(r)}</strong> (la ${nume}).`; };
  laClic('f1', i => { x = i; arata(); }); laClic('f2', i => { y = i; arata(); }); arata();
}

/* L2 „suma lui Gauss”: două scări de pătrățele formează un dreptunghi n × (n + 1) */
if (tip === 'gauss') {
  const N = [4, 5, 6, 8, 10]; let x = 2;
  $('activ').innerHTML = `<h3>Suma lui Gauss</h3>${alegeN('f1', '1 + 2 + … + n, cu n =', N)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const n = N[x], c = Math.min(30, 230 / (n + 1)); let s = '';
    for (let i = 1; i <= n; i++) for (let j = 0; j <= n; j++) s += `<rect x="${(i - 1) * c + 2}" y="${(n - j) * c + 2}" width="${c}" height="${c}" fill="${j < i ? '#1a5cff' : '#f5c4bd'}" stroke="#15171c" stroke-width="1.5"/>`;
    $('br').innerHTML = `<svg viewBox="0 0 ${n * c + 4} ${(n + 1) * c + 4}" aria-hidden="true">${s}</svg>`; apasat('f1', x);
    $('spune').innerHTML = `Scara albastră are 1 + 2 + … + ${n} pătrățele. Cu încă una la fel, întoarsă (roșu), face un dreptunghi de ${n} · ${n + 1} = ${n * (n + 1)} de pătrățele. Deci <strong>1 + 2 + … + ${n} = ${n * (n + 1)} : 2 = ${n * (n + 1) / 2}</strong>.`.replace(/(\d+) de pătrățele/, (m, k) => `${k}${de(+k)} pătrățele`); };
  laClic('f1', i => { x = i; arata(); }); arata();
}

/* L3 „dreptunghiul”: a · (b + c) = a · b + a · c */
if (tip === 'dreptunghi') {
  const A = [2, 3, 4, 5], B = [2, 3, 4, 5], Cc = [1, 2, 3]; let x = 2, y = 1, z = 1;
  $('activ').innerHTML = `<h3>Dreptunghiul cu pătrățele</h3>${alegeN('f1', 'Rânduri (a)', A)}${alegeN('f2', 'Coloane albastre (b)', B)}${alegeN('f3', 'Coloane roșii (c)', Cc)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const a = A[x], b = B[y], c = Cc[z], u = 36; let s = '';
    for (let i = 0; i < a; i++) for (let j = 0; j < b + c; j++) s += `<rect x="${2 + j * u}" y="${2 + i * u}" width="${u}" height="${u}" fill="${j < b ? '#b9cbff' : '#f5c4bd'}" stroke="#15171c" stroke-width="1.5"/>`;
    $('br').innerHTML = `<svg viewBox="0 0 ${(b + c) * u + 4} ${a * u + 4}" aria-hidden="true">${s}</svg>`; apasat('f1', x); apasat('f2', y); apasat('f3', z);
    $('spune').innerHTML = `Pe bucăți: ${a} · ${b} + ${a} · ${c} = ${a * b} + ${a * c} = ${a * b + a * c}. Tot dreptunghiul: ${a} · (${b} + ${c}) = ${a} · ${b + c} = ${a * (b + c)}. <strong>Același număr de pătrățele</strong>.`; };
  laClic('f1', i => { x = i; arata(); }); laClic('f2', i => { y = i; arata(); }); laClic('f3', i => { z = i; arata(); }); arata();
}

/* L4 „grupe egale”: D bile în grupe de câte Î; restul rămâne deoparte */
if (tip === 'grupe') {
  const D = [17, 22, 24, 31], I = [3, 4, 5, 6]; let x = 0, y = 1;
  $('activ').innerHTML = `<h3>Grupe egale</h3>${alegeN('f1', 'Câte bile (deîmpărțitul)', D)}${alegeN('f2', 'Câte într-o grupă (împărțitorul)', I)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const d = D[x], i = I[y], c = Math.floor(d / i), r = d % i; let s = '';
    for (let k = 0; k < d; k++) { const g = Math.floor(k / i), p = k % i, rest = g >= c; s += `<circle cx="${20 + p * 30}" cy="${16 + g * 24}" r="9" fill="${rest ? '#d7301f' : '#1a5cff'}"/>`; }
    for (let g = 0; g < c; g++) s += `<rect x="6" y="${4 + g * 24}" width="${i * 30 - 2}" height="24" rx="12" fill="none" stroke="#15171c" stroke-width="1.5"/>`;
    $('br').innerHTML = `<svg viewBox="0 0 200 ${Math.ceil(d / i) * 24 + 8}" aria-hidden="true">${s}</svg>`; apasat('f1', x); apasat('f2', y);
    $('spune').innerHTML = `${d} : ${i} dă <strong>câtul ${c}</strong> (grupe pline) și <strong>restul ${r}</strong> (${r === 1 ? 'bila roșie' : r ? 'bilele roșii' : 'nicio bilă rămasă'}). Proba: ${i} · ${c} + ${r} = ${d}. Restul ${r} e mai mic decât ${i}.`; };
  laClic('f1', i => { x = i; arata(); }); laClic('f2', i => { y = i; arata(); }); arata();
}

/* L5 „pătratul”: n² puncte așezate în pătrat */
if (tip === 'patrat') {
  const N = [1, 2, 3, 4, 5]; let x = 2;
  $('activ').innerHTML = `<h3>Pătratul unui număr</h3>${alegeN('f1', 'Latura (n)', N)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const n = N[x]; let s = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += `<circle cx="${22 + j * 36}" cy="${22 + i * 36}" r="12" fill="#ffd92e" stroke="#15171c" stroke-width="2"/>`;
    $('br').innerHTML = `<svg viewBox="0 0 188 188" width="188" height="188" aria-hidden="true">${s}</svg>`; apasat('f1', x);
    $('spune').innerHTML = `${n === 1 ? '1 rând a câte 1 punct' : `${n} rânduri a câte ${n} puncte`}: ${n}<sup>2</sup> = ${n} · ${n} = <strong>${n * n}</strong>. De aceea puterea a doua se numește „pătrat”.`; };
  laClic('f1', i => { x = i; arata(); }); arata();
}

/* L6 „numărăm factorii”: 2^m · 2^n = 2^(m + n) */
if (tip === 'factori') {
  const N = [1, 2, 3, 4, 5]; let x = 2, y = 1;
  $('activ').innerHTML = `<h3>Numărăm factorii</h3>${alegeN('f1', 'Primul exponent (albastru)', N)}${alegeN('f2', 'Al doilea exponent (roșu)', N)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const m = N[x], n = N[y]; let s = '';
    for (let k = 0; k < m + n; k++) s += `<rect x="${4 + k * 39}" y="6" width="34" height="34" rx="8" fill="${k < m ? '#1a5cff' : '#d7301f'}"/><text x="${21 + k * 39}" y="30" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">2</text>`;
    $('br').innerHTML = `<svg viewBox="0 0 400 46" aria-hidden="true">${s}</svg>`; apasat('f1', x); apasat('f2', y);
    $('spune').innerHTML = `2<sup>${m}</sup> · 2<sup>${n}</sup>: ${m} ${m === 1 ? 'factor' : 'factori'} și încă ${n}, în total ${m + n}. Deci 2<sup>${m}</sup> · 2<sup>${n}</sup> = <strong>2<sup>${m + n}</sup> = ${nr(2 ** (m + n))}</strong>. Exponenții se adună.`; };
  laClic('f1', i => { x = i; arata(); }); laClic('f2', i => { y = i; arata(); }); arata();
}

/* L7 „becurile”: patru locuri în baza 2 (8, 4, 2, 1) */
if (tip === 'binar') {
  const V = [8, 4, 2, 1], on = [true, false, true, false];
  $('activ').innerHTML = `<h3>Becurile bazei 2</h3><p class="et">Aprinde sau stinge becurile:</p><div class="alege" role="group" aria-label="Becurile" id="f1">${V.map((v, i) => `<button type="button" data-i="${i}">${v}</button>`).join('')}</div><div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { let s = '';
    V.forEach((v, i) => { s += `<circle cx="${50 + i * 100}" cy="34" r="24" fill="${on[i] ? '#ffd92e' : '#e3e6ec'}" stroke="#15171c" stroke-width="2.5"/><text x="${50 + i * 100}" y="42" text-anchor="middle" font-size="22" font-weight="800">${on[i] ? 1 : 0}</text><text x="${50 + i * 100}" y="84" text-anchor="middle" font-size="15" font-weight="700" fill="#7b818c">${v}</text>`; });
    $('br').innerHTML = `<svg viewBox="0 0 400 94" aria-hidden="true">${s}</svg>`;
    for (const e of $('f1').querySelectorAll('button')) e.setAttribute('aria-pressed', String(on[+e.dataset.i]));
    const n = V.reduce((a, v, i) => a + (on[i] ? v : 0), 0), apr = V.filter((_, i) => on[i]);
    $('spune').innerHTML = `${on.map(b => b ? 1 : 0).join('')}<sub>(2)</sub> = ${apr.length ? apr.join(' + ') : '0'} = <strong>${n}</strong> în baza 10. Fiecare bec aprins adaugă valoarea locului său.`; };
  laClic('f1', i => { on[i] = !on[i]; arata(); }); arata();
}

/* L8 „pas cu pas”: un calcul făcut în ordinea operațiilor */
if (tip === 'ordine') {
  const P = [[['7 + 2 · 5', ''], ['7 + 10', 'Înmulțirea înaintea adunării: 2 · 5 = 10.'], ['17', 'Apoi adunarea.']],
    [['(7 + 2) · 5', ''], ['9 · 5', 'Întâi paranteza: 7 + 2 = 9.'], ['45', 'Apoi înmulțirea.']],
    [['45 − 2<sup>2</sup> · 7', ''], ['45 − 4 · 7', 'Întâi puterea: 2<sup>2</sup> = 4.'], ['45 − 28', 'Apoi înmulțirea: 4 · 7 = 28.'], ['17', 'La urmă scăderea.']],
    [['20 : 4 · 3 − 1', ''], ['5 · 3 − 1', 'Împărțirea și înmulțirea, de la stânga: întâi 20 : 4 = 5.'], ['15 − 1', 'Apoi 5 · 3 = 15.'], ['14', 'La urmă scăderea.']]];
  let x = 0, k = 0;
  $('activ').innerHTML = `<h3>Calculul pas cu pas</h3>${alegeN('f1', 'Alege calculul', P, p => p[0][0])}<ol class="pas" id="br"></ol><div class="rand"><button type="button" class="go" id="urm">Pasul următor</button></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const p = P[x]; apasat('f1', x);
    $('br').innerHTML = p.slice(0, k + 1).map(([e, t]) => `<li><b>${e}</b><span>${t || 'Calculul de la care pornim.'}</span></li>`).join('');
    $('urm').hidden = k >= p.length - 1; $('spune').innerHTML = k >= p.length - 1 ? `Rezultatul: <strong>${p.at(-1)[0]}</strong>.` : ''; };
  laClic('f1', i => { x = i; k = 0; arata(); }); $('urm').onclick = () => { k++; arata(); }; arata();
}

/* L9 „reducerea la unitate”: prețul unei bucăți, apoi al mai multora */
if (tip === 'unitate') {
  const P = [[3, 24, 'caiete', 'caiet'], [2, 22, 'bilete', 'bilet'], [4, 52, 'mingi', 'minge']]; let x = 0, k = 5;
  $('activ').innerHTML = `<h3>Reducerea la unitate</h3>${alegeN('f1', 'Știu că', P, ([q, p, pl]) => `${q} ${pl} costă ${p}${de(p)} lei`)}<div class="reglaj"><span>Vreau să cumpăr</span><button type="button" id="k-" aria-label="Mai puține">−</button><output id="ko"></output><button type="button" id="k+" aria-label="Mai multe">+</button></div><ol class="pas" id="br"></ol>`;
  const arata = () => { const [q, p, pl, sg] = P[x], u = p / q, buc = n => n === 1 ? `1 ${sg}` : `${n} ${pl}`; apasat('f1', x); $('ko').textContent = k; $('k-').disabled = k === 1; $('k+').disabled = k === 10;
    $('br').innerHTML = [[`${buc(q)} … ${p}${de(p)} lei`, 'Ce știm.'], [`1 ${sg} … ${p} : ${q} = ${u} lei`, 'Reducem la unitate: împărțim.'], [`${buc(k)} … ${u} · ${k} = ${u * k}${de(u * k)} lei`, 'Apoi înmulțim cu câte vrem.']].map(([e, t]) => `<li><b>${e}</b><span>${t}</span></li>`).join(''); };
  laClic('f1', i => { x = i; arata(); }); $('k-').onclick = () => { k--; arata(); }; $('k+').onclick = () => { k++; arata(); }; arata();
}

/* Activitățile capitolului „Fracții zecimale” (lecțiile 20–26). vg: zecimala cu virgulă; zec(a, b): a : b cu perioada în paranteză și împărțirile făcute. */
const vg = s => String(s).replace('.', ',');
const frc = (a, b) => `<span class="fr"><b>${a}</b><i>${b}</i></span>`;
const cmmdc = (a, b) => b ? cmmdc(b, a % b) : a;
const zec = (a, b) => { const q = Math.floor(a / b), vaz = new Map(), c = [], pasi = [[a, b, q, a % b]]; let r = a % b;
  while (r && !vaz.has(r)) { vaz.set(r, c.length); const d = Math.floor(r * 10 / b), r2 = r * 10 % b; pasi.push([r * 10, b, d, r2]); c.push(d); r = r2; }
  const p = r ? vaz.get(r) : -1, s = !c.length ? String(q) : r ? `${q},${c.slice(0, p).join('')}(${c.slice(p).join('')})` : `${q},${c.join('')}`;
  return { s, c, pasi, rep: r || 0, p }; };

/* L20 „pătratul cu 100 de căsuțe”: zecimi = rânduri, sutimi = căsuțe */
if (tip === 'sutimi') {
  const Z = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; let x = 3, y = 5;
  $('activ').innerHTML = `<h3>Pătratul cu 100 de căsuțe</h3>${alegeN('f1', 'Zecimi (rânduri întregi, albastru)', Z)}${alegeN('f2', 'Sutimi (căsuțe în plus, roșu)', Z)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const n = 10 * x + y, u = 22, z = `0,${x}${y}`; let s = '';
    for (let k = 0; k < 100; k++) s += `<rect x="${2 + k % 10 * u}" y="${2 + Math.floor(k / 10) * u}" width="${u}" height="${u}" fill="${k < 10 * x ? '#b9cbff' : k < n ? '#f5c4bd' : '#fff'}" stroke="#15171c" stroke-width="1"/>`;
    $('br').innerHTML = `<svg viewBox="0 0 224 224" width="224" height="224" aria-hidden="true">${s}</svg>`; apasat('f1', x); apasat('f2', y);
    $('spune').innerHTML = !n ? 'Nicio căsuță colorată: 0.' : `${x} ${x === 1 ? 'zecime' : 'zecimi'} și ${y} ${y === 1 ? 'sutime' : 'sutimi'} înseamnă ${n}${de(n)} ${n === 1 ? 'sutime' : 'sutimi'} din 100: ${frc(n, 100)} = <strong>${z}</strong>.`
      + (n && y === 0 ? ` Zeroul de la coadă nu schimbă valoarea: ${z} = 0,${x}.` : n && x === 0 ? ` Fără zecimi, pe locul lor stă 0: 0,0${y} nu este 0,${y}.` : ''); };
  laClic('f1', i => { x = i; arata(); }); laClic('f2', i => { y = i; arata(); }); arata();
}

/* L21 „cifră cu cifră”: completăm cu zerouri (gri), apoi căutăm prima diferență (roșu) */
if (tip === 'compara') {
  const P = [['3,5', '3,14'], ['0,12', '0,9'], ['2,08', '2,3'], ['0,407', '0,41'], ['6,40', '6,4']], LOC = ['zecimi', 'sutimi', 'miimi']; let x = 0;
  $('activ').innerHTML = `<h3>Cifră cu cifră</h3>${alegeN('f1', 'Compară', P, p => `${p[0]} și ${p[1]}`)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const N = P[x].map(t => t.split(',')), d = Math.max(...N.map(n => n[1].length)), I = Math.max(...N.map(n => n[0].length)), W = 76;
    const L = N.map(([a, b]) => ({ a: a.padStart(I, ' '), b: b.padEnd(d, '0'), z: d - b.length })), ia = +N[0][0], ib = +N[1][0];
    let k = -1, semn = '=';
    if (ia !== ib) { k = 'i'; semn = ia < ib ? '&lt;' : '&gt;'; } else for (let j = 0; j < d; j++) if (L[0].b[j] !== L[1].b[j]) { k = j; semn = L[0].b[j] < L[1].b[j] ? '&lt;' : '&gt;'; break; }
    let s = `<text x="${40 + (I - 1) * W / 2}" y="22" text-anchor="middle" font-size="18" fill="#7b818c">întregi</text>`;
    for (let j = 0; j < d; j++) s += `<text x="${40 + (I + 1 + j) * W}" y="22" text-anchor="middle" font-size="18" fill="#7b818c">${LOC[j]}</text>`;
    L.forEach((l, r) => [...l.a, ',', ...l.b].forEach((c, j) => { if (c === ' ') return; const zc = j - I - 1, pad = zc >= d - l.z, dif = (k === 'i' && j < I) || zc === k;
      s += `<text x="${40 + j * W}" y="${76 + r * 60}" text-anchor="middle" class="c" fill="${dif ? '#d7301f' : pad ? '#9aa1ad' : '#15171c'}">${c}</text>`; }));
    $('br').innerHTML = `<svg viewBox="0 0 400 150" aria-hidden="true">${s}</svg>`; apasat('f1', x);
    const T = L.map(l => `${l.a.trim()},${l.b}`);
    $('spune').innerHTML = `${L.some(l => l.z) ? `Completăm cu zerouri (gri): ${T[0]} și ${T[1]}. ` : ''}${k === 'i' ? `Întregii diferă: ${ia} ${semn} ${ib}.` : k === -1 ? 'Toate cifrele sunt la fel.' : `Întregii sunt egali; prima diferență e la ${LOC[k]}: ${L[0].b[k]} ${semn} ${L[1].b[k]}.`} Deci <strong>${P[x][0]} ${semn} ${P[x][1]}</strong>.`; };
  laClic('f1', i => { x = i; arata(); }); arata();
}

/* L22 „în coloană”: virgula sub virgulă, zerourile completate (albastru), rezultatul (roșu) */
if (tip === 'coloana') {
  const P = [['12,7', '+', '3,45'], ['2,5', '+', '1,25'], ['8', '−', '2,36'], ['9,4', '−', '5,75']]; let x = 0, k = 0;
  $('activ').innerHTML = `<h3>În coloană</h3>${alegeN('f1', 'Alege calculul', P, p => p.join(' '))}<div id="br"></div><div class="rand"><button type="button" class="go" id="urm">Pasul următor</button></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const [a, op, b] = P[x], N = [a, b].map(t => t.split(',')), d = Math.max(...N.map(n => (n[1] || '').length)), u = 10 ** d;
    const V = N.map(([i, f = '']) => +i * u + +(f.padEnd(d, '0'))), R = op === '+' ? V[0] + V[1] : V[0] - V[1], rez = `${Math.floor(R / u)},${String(R % u).padStart(d, '0')}`;
    const I = Math.max(...N.map(n => n[0].length), rez.split(',')[0].length), W = 60; let s = '';
    const rand = (i, f, y, cul, plin) => { [...i.padStart(I, ' ')].forEach((c, j) => { if (c !== ' ') s += `<text x="${70 + j * W}" y="${y}" text-anchor="middle" class="c" fill="${cul}">${c}</text>`; });
      if (f.length || plin) s += `<text x="${70 + I * W}" y="${y}" text-anchor="middle" class="c" fill="${f.length ? cul : '#1a5cff'}">,</text>`;
      for (let j = 0; j < (plin ? d : f.length); j++) s += `<text x="${70 + (I + 1 + j) * W}" y="${y}" text-anchor="middle" class="c" fill="${j < f.length ? cul : '#1a5cff'}">${j < f.length ? f[j] : 0}</text>`; };
    rand(N[0][0], N[0][1] || '', 50, '#15171c', k >= 1); rand(N[1][0], N[1][1] || '', 110, '#15171c', k >= 1);
    s += `<text x="14" y="110" class="c">${op}</text><path d="M6 132H${70 + (I + d) * W + 26}" stroke="#15171c" stroke-width="3"/>`;
    if (k >= 2) rand(rez.split(',')[0], rez.split(',')[1], 186, '#d7301f', true);
    $('br').innerHTML = `<svg viewBox="0 0 400 200" aria-hidden="true">${s}</svg>`; apasat('f1', x); $('urm').hidden = k >= 2;
    const nat = N.find(n => !n[1]);
    $('spune').innerHTML = [`Scriem numerele cu virgula sub virgulă: unitățile sub unități, zecimile sub zecimi${nat ? `. Numărul natural ${nat[0]} are virgula ascunsă la coadă` : ''}.`,
      `Completăm cu zerouri (albastru), ca amândouă să aibă ${d} zecimale. Zerourile de la coadă nu schimbă valoarea.`,
      `${op === '+' ? 'Adunăm' : 'Scădem'} ca la numerele naturale (${nr(V[0])} ${op} ${nr(V[1])} = ${nr(R)}), iar virgula coboară dreaptă: <strong>${a} ${op} ${b} = ${rez}</strong>.`][k]; };
  laClic('f1', i => { x = i; k = 0; arata(); }); $('urm').onclick = () => { k++; arata(); }; arata();
}

/* L23 „virgula rătăcită”: 27 · 14 = 378; zecimalele factorilor se adună */
if (tip === 'virgula') {
  const A = ['27', '2,7', '0,27'], B = ['14', '1,4', '0,14']; let x = 1, y = 1;
  $('activ').innerHTML = `<h3>Virgula rătăcită</h3><p class="et">Știm că 27 · 14 = 378.</p>${alegeN('f1', 'Primul factor', A)}${alegeN('f2', 'Al doilea factor', B)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const n = x + y, c = String(378).padStart(n + 1, '0'), rez = n ? `${c.slice(0, -n)},${c.slice(-n)}` : c, W = 78; let s = '', j = 0;
    [...rez].forEach(ch => { if (ch === ',') { s += `<text x="${8 + j * W - 9}" y="68" text-anchor="middle" class="c" fill="#d7301f">,</text>`; return; }
      const z = j >= rez.replace(',', '').length - n; s += `<rect x="${8 + j * W}" y="8" width="${W - 18}" height="70" rx="8" fill="${z ? '#ffd92e' : '#fff'}" stroke="#15171c" stroke-width="2"/><text x="${8 + j * W + (W - 18) / 2}" y="57" text-anchor="middle" class="c" fill="${j < c.length - 3 ? '#9aa1ad' : '#15171c'}">${ch}</text>`; j++; });
    $('br').innerHTML = `<svg viewBox="0 0 400 86" aria-hidden="true">${s}</svg>`; apasat('f1', x); apasat('f2', y);
    $('spune').innerHTML = `Fără virgule: 27 · 14 = 378. Zecimale: ${x} + ${y} = ${n}. ${n ? `Despărțim ${n === 1 ? 'o cifră' : `${n} cifre`} de la dreapta (galben)${c.length > 3 ? `, completând cu ${c.length === 4 ? 'un zero' : 'zerouri'} în față (gri)` : ''}` : 'Niciun factor nu are zecimale, deci nici rezultatul'}: <strong>${A[x]} · ${B[y]} = ${rez}</strong>.`; };
  laClic('f1', i => { x = i; arata(); }); laClic('f2', i => { y = i; arata(); }); arata();
}

/* L24 „media”: barele se nivelează la aceeași înălțime (linia roșie) */
if (tip === 'media') {
  const S = [[6, 9, 12], [4, 6, 11], [10, 4], [7, 8, 9, 10]]; let x = 0;
  $('activ').innerHTML = `<h3>Media, ca nivelare</h3>${alegeN('f1', 'Numerele', S, v => v.join(', '))}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const v = S[x], t = v.reduce((a, b) => a + b, 0), m = t / v.length, h = 13, y0 = 176; let s = `<path d="M10 ${y0}H310" stroke="#15171c" stroke-width="2"/>`;
    v.forEach((n, i) => { const X = 30 + i * 70; s += `<rect x="${X}" y="${y0 - n * h}" width="50" height="${n * h}" fill="#b9cbff" stroke="#15171c" stroke-width="1.5"/><text x="${X + 25}" y="${y0 - n * h - 6}" text-anchor="middle" font-size="15" font-weight="800">${n}</text>`; });
    s += `<path d="M10 ${y0 - m * h}H310" stroke="#d7301f" stroke-width="3" stroke-dasharray="8 6"/>`;
    $('br').innerHTML = `<svg viewBox="0 0 320 186" aria-hidden="true">${s}</svg>`; apasat('f1', x);
    $('spune').innerHTML = `(${v.join(' + ')}) : ${v.length} = ${t} : ${v.length} = <strong>${vg(m)}</strong>. Dacă toate barele ar avea aceeași înălțime (linia roșie), fiecare ar avea ${vg(m)}: ce e peste linie umple exact ce lipsește sub ea.`; };
  laClic('f1', i => { x = i; arata(); }); arata();
}

/* L25 „restul care se repetă”: împărțirea pas cu pas, până revine un rest sau rămâne 0 */
if (tip === 'perioada') {
  const F = [[1, 3], [5, 6], [3, 11], [1, 7], [7, 20]]; let x = 0, k = 0;
  $('activ').innerHTML = `<h3>Restul care se repetă</h3>${alegeN('f1', 'Fracția', F, ([a, b]) => `${a}/${b}`)}<ol class="pas" id="br"></ol><div class="rand"><button type="button" class="go" id="urm">Următoarea cifră</button></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const [a, b] = F[x], Z = zec(a, b), P = Z.pasi, gata = k >= P.length - 1; apasat('f1', x);
    $('br').innerHTML = P.slice(0, k + 1).map(([d, i, q, r], j) => { const rr = Z.rep && gata && (j === Z.p || j === P.length - 1) ? `<mark>rest ${r}</mark>` : `rest ${r}`;
      return `<li><b>${d} : ${i} = ${q}, ${rr}</b><span>${!j ? (q ? 'Întâi întregii.' : `${i} nu încape în ${d}: scriem 0 și virgula.`) : 'Adăugăm un zero la rest și împărțim.'}${gata && j === P.length - 1 ? (Z.rep ? ` Restul ${r} a mai apărut: de aici cifrele se repetă la nesfârșit.` : ' Restul 0: împărțirea s-a terminat.') : ''}</span></li>`; }).join('');
    $('urm').hidden = gata;
    $('spune').innerHTML = gata ? `${frc(a, b)} = <strong>${Z.s}</strong>: ${!Z.rep ? 'zecimală finită.' : Z.p ? 'periodică mixtă (o parte nu se repetă).' : 'periodică simplă (perioada începe imediat după virgulă).'}` : `Până acum: ${P[0][2]},${Z.c.slice(0, k).join('')}…`; };
  laClic('f1', i => { x = i; k = 0; arata(); }); $('urm').onclick = () => { k++; arata(); }; arata();
}

/* L26 „ora are 60 de minute”: minutele ca fracție de oră, apoi cu virgulă */
if (tip === 'ceas') {
  const M = [6, 12, 15, 20, 30, 45, 50]; let x = 2;
  $('activ').innerHTML = `<h3>Ora are 60 de minute</h3>${alegeN('f1', 'Minute', M)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const m = M[x], g = cmmdc(m, 60), a = m / g, b = 60 / g, z = zec(a, b).s, W = 5; let s = `<rect x="20" y="20" width="${m * W}" height="36" fill="#ffd92e"/>`;
    for (let i = 0; i <= 12; i++) s += `<path d="M${20 + i * 25} ${i % 3 ? 20 : 12}V${i % 3 ? 56 : 64}" stroke="#15171c" stroke-width="${i % 3 ? 1 : 2.5}"/>`;
    s += `<rect x="20" y="20" width="300" height="36" fill="none" stroke="#15171c" stroke-width="2.5"/>` + [0, 15, 30, 45, 60].map((t, i) => `<text x="${20 + i * 75}" y="82" text-anchor="middle" font-size="14" font-weight="700">${t}</text>`).join('');
    $('br').innerHTML = `<svg viewBox="0 0 340 90" aria-hidden="true">${s}</svg>`; apasat('f1', x);
    $('spune').innerHTML = `${m} min = ${frc(m, 60)} h = ${frc(a, b)} h = <strong>${z} h</strong>. Deci 1 h ${m} min = 1${z.slice(1)} h, nu 1,${m} h.${z.includes('(') ? ' Zecimala e periodică: la calcule păstrează fracția.' : ''}`; };
  laClic('f1', i => { x = i; arata(); }); arata();
}

/* L27 „numărătoarea”: răspunsurile intră unul câte unul în tabelul de frecvență și în bare; la final, media cu frecvențe */
if (tip === 'frecventa') {
  const S = [['Câți frați ai?', [1, 0, 2, 1, 1, 3, 0, 1, 2, 1], 'numărul de frați'], ['Ce notă ai luat?', [9, 10, 8, 9, 7, 9, 10, 9, 8, 9], 'nota'], ['Câte minute faci până la școală?', [10, 5, 15, 10, 20, 10, 5, 15], 'minute']]; let x = 0, k = 1;
  $('activ').innerHTML = `<h3>Numărătoarea</h3>${alegeN('f1', 'Întrebarea', S, s => s[0])}<p class="et" id="lista"></p><div id="br"></div><div class="rand"><button type="button" class="go" id="urm">Următorul răspuns</button><button type="button" id="tot">Toate odată</button></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const [, D, u] = S[x], V = [...new Set(D)].sort((a, b) => a - b), n = D.length, gata = k >= n, F = V.map(v => D.slice(0, k).filter(d => d === v).length), h = 26, y0 = 160, W = 400 / V.length; let s = `<path d="M8 ${y0}H392" stroke="#15171c" stroke-width="2"/>`;
    V.forEach((v, i) => { const X = i * W + W / 2, nou = D[k - 1] === v; s += `<rect x="${X - 26}" y="${y0 - F[i] * h}" width="52" height="${F[i] * h}" fill="${nou && !gata ? '#f5c4bd' : '#b9cbff'}" stroke="#15171c" stroke-width="1.5"/><text x="${X}" y="${y0 - F[i] * h - 6}" text-anchor="middle" font-weight="800">${F[i]}</text><text x="${X}" y="${y0 + 22}" text-anchor="middle">${v}</text>`; }); s += `<text x="392" y="${y0 + 44}" text-anchor="end" fill="#7b818c">${u} →</text><text x="8" y="16" fill="#7b818c">câți elevi ↑</text>`;
    $('br').innerHTML = `<svg viewBox="0 0 400 212" aria-hidden="true">${s}</svg>`; apasat('f1', x); $('urm').hidden = $('tot').hidden = gata;
    $('lista').innerHTML = 'Răspunsurile: ' + D.map((d, i) => i < k - 1 || (gata && i === k - 1) ? `<strong>${d}</strong>` : i === k - 1 ? `<mark>${d}</mark>` : `<span class="gri">${d}</span>`).join(', ');
    const t = V.reduce((a, v, i) => a + v * F[i], 0), fals = V.reduce((a, v) => a + v, 0) / V.length;
    $('spune').innerHTML = !gata ? `Răspunsul ${k} din ${n}: ${D[k - 1]}. Bara lui crește cu 1. Frecvența fiecărei valori e înălțimea barei.`
      : `Frecvențele: ${V.map((v, i) => `${v} → ${F[i]}`).join('; ')}. Suma lor: ${F.join(' + ')} = ${n}, cât toate răspunsurile. Media: (${V.map((v, i) => `${v} · ${F[i]}`).join(' + ')}) : ${n} = ${t} : ${n} = <strong>${vg(t / n)}</strong>. Fără frecvențe ar ieși (${V.join(' + ')}) : ${V.length} = ${vg(fals)}: greșit, fiecare valoare ar conta o singură dată.`; };
  laClic('f1', i => { x = i; k = 1; arata(); }); $('urm').onclick = () => { k++; arata(); }; $('tot').onclick = () => { k = S[x][1].length; arata(); }; arata();
}

/* L28 „Câte drepte?”: n puncte pe un cerc, deci oricare trei necoliniare; fiecare pereche de puncte dă o dreaptă, prelungită până la marginea desenului */
if (tip === 'drepte') {
  const N = [2, 3, 4, 5, 6], C = ['#1a5cff', '#d7301f', '#15171c', '#7b818c']; let x = 2;
  $('activ').innerHTML = `<h3>Câte drepte?</h3>${alegeN('f1', 'Câte puncte pun (când sunt cel puțin 3, oricare trei necoliniare)', N)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const n = N[x], u = 2 * Math.PI / n, P = Array.from({ length: n }, (_, i) => [200 + 100 * Math.sin(u * i + .4), 130 - 100 * Math.cos(u * i + .4)]); let s = '', k = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const [a, b] = P[i], [c, d] = P[j], l = Math.hypot(c - a, d - b), dx = (c - a) / l * 500, dy = (d - b) / l * 500;
      s += `<path d="M${(a - dx).toFixed(1)} ${(b - dy).toFixed(1)}L${(c + dx).toFixed(1)} ${(d + dy).toFixed(1)}" stroke="${C[k++ % C.length]}" stroke-width="2" opacity=".75"/>`; }
    P.forEach(([a, b], i) => { const ea = 200 + 122 * Math.sin(u * i + .4), eb = 136 - 122 * Math.cos(u * i + .4);
      s += `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="6" fill="#15171c"/><text x="${ea.toFixed(1)}" y="${eb.toFixed(1)}" text-anchor="middle" font-weight="800">${'ABCDEF'[i]}</text>`; });
    $('br').innerHTML = `<svg viewBox="0 0 400 260" aria-hidden="true">${s}</svg>`; apasat('f1', x);
    $('spune').innerHTML = n === 2 ? 'Prin două puncte distincte trece <strong>o singură dreaptă</strong>.'
      : `Fiecare dintre cele ${n} puncte se unește cu celelalte ${n - 1}: ${n} · ${n - 1} = ${n * (n - 1)}. Așa, fiecare dreaptă e numărată de două ori (AB și BA sunt aceeași dreaptă), deci <strong>${n * (n - 1)} : 2 = ${n * (n - 1) / 2} drepte</strong>.`; };
  laClic('f1', i => { x = i; arata(); }); arata();
}

/* Activitățile capitolului „Geometrie” (lecțiile 29–35). vgG: număr cu virgulă; mii: grupele de trei cifre. */
const vgG = n => String(+n.toFixed(6)).replace('.', ','), mii = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/* L29 „pe riglă”: AB = B − A (scădem gradațiile), mijlocul M la (A + B) : 2 */
if (tip === 'rigla') {
  const A = [0, 1, 2, 3], B = [6, 8, 10]; let x = 1, y = 1;
  $('activ').innerHTML = `<h3>Pe riglă</h3>${alegeN('f1', 'Capătul A, la gradația (cm)', A)}${alegeN('f2', 'Capătul B, la gradația (cm)', B)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const a = A[x], b = B[y], L = b - a, m = (a + b) / 2, X = v => 18 + v * 33; let s = '<rect x="6" y="62" width="388" height="52" rx="4" fill="#fffbe3" stroke="#15171c" stroke-width="2"/>';
    for (let k = 0; k <= 22; k++) s += `<path d="M${X(k / 2)} 62v${k % 2 ? 10 : 18}" stroke="#15171c" stroke-width="${k % 2 ? 1.2 : 2}"/>` + (k % 2 ? '' : `<text x="${X(k / 2)}" y="100" text-anchor="middle" font-size="14">${k / 2}</text>`);
    s += `<path d="M${X(a)} 34H${X(b)}" stroke="#1a5cff" stroke-width="4"/>` + [[a, 'A', '#15171c'], [m, 'M', '#d7301f'], [b, 'B', '#15171c']].map(([v, l, c]) => `<circle cx="${X(v)}" cy="34" r="6" fill="${c}"/><text x="${X(v)}" y="20" text-anchor="middle" font-weight="800" fill="${c}">${l}</text><path d="M${X(v)} 40V62" stroke="${c}" stroke-dasharray="3 3"/>`).join('');
    $('br').innerHTML = `<svg viewBox="0 0 400 120" aria-hidden="true">${s}</svg>`; apasat('f1', x); apasat('f2', y);
    $('spune').innerHTML = `${a ? `A nu e la 0, deci nu citești doar unde se termină segmentul: scazi gradațiile. AB = ${b} − ${a} = ${L} cm.` : `A e chiar la gradația 0, deci lungimea se citește direct: AB = ${L} cm.`} Mijlocul M e la jumătatea drumului: <strong>AM = MB = ${L} : 2 = ${vgG(L / 2)} cm</strong>, adică la gradația ${vgG(m)}.`; };
  laClic('f1', i => { x = i; arata(); }); laClic('f2', i => { y = i; arata(); }); arata();
}

/* L30 „raportorul”: latura OA pe 0°, latura OB la măsura aleasă; felul unghiului */
if (tip === 'raportor') {
  const M = [20, 50, 90, 120, 160, 180]; let x = 1;
  $('activ').innerHTML = `<h3>Raportorul</h3>${alegeN('f1', 'Măsura unghiului AOB', M, v => v + '°')}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const d = M[x], P = (g, r) => [200 + r * Math.cos(g * Math.PI / 180), 176 - r * Math.sin(g * Math.PI / 180)].map(v => v.toFixed(1)); let s = `<path d="M50 176A150 150 0 0 1 350 176Z" fill="#fffbe3" stroke="#15171c" stroke-width="2"/>`;
    for (let g = 0; g <= 180; g += 10) { const [a, b] = P(g, 150), [c, e] = P(g, g % 30 ? 140 : 132); s += `<path d="M${a} ${b}L${c} ${e}" stroke="#15171c" stroke-width="${g % 30 ? 1.2 : 2}"/>`; if (g % 30 === 0) { const [t, u] = P(g, 118); s += `<text x="${t}" y="${(+u + 5).toFixed(1)}" text-anchor="middle" font-size="13">${g}</text>`; } }
    const [bx, by] = P(d, 170), [ax2, ay2] = P(d, 34), arc = d === 90 ? '<path d="M222 176V154H200" fill="none" stroke="#d7301f" stroke-width="3"/>' : `<path d="M234 176A34 34 0 0 0 ${ax2} ${ay2}" fill="none" stroke="#d7301f" stroke-width="3"/>`;
    s += `<path d="M200 176H376M200 176L${bx} ${by}" stroke="#1a5cff" stroke-width="3.5" stroke-linecap="round"/>${arc}<circle cx="200" cy="176" r="5"/><text x="200" y="196" text-anchor="middle" font-weight="800">O</text><text x="384" y="181" font-weight="800">A</text><text x="${(+bx + (d > 150 ? -4 : 8)).toFixed(1)}" y="${Math.max(16, +by - 8).toFixed(1)}" font-weight="800">B</text>`;
    $('br').innerHTML = `<svg viewBox="0 0 400 204" aria-hidden="true">${s}</svg>`; apasat('f1', x);
    const fel = d < 90 ? ['ascuțit', 'mai mic decât unghiul drept (90°)'] : d === 90 ? ['drept', 'exact cât colțul unei foi'] : d < 180 ? ['obtuz', 'mai mare decât 90°, dar mai mic decât 180°'] : ['alungit', 'laturile sunt în prelungire, ca o linie dreaptă'];
    $('spune').innerHTML = `Centrul raportorului e în vârful O, iar latura OA trece prin 0°. Latura OB ajunge la ${d}°, deci <strong>∢AOB = ${d}°</strong>: unghi <strong>${fel[0]}</strong>, ${fel[1]}. Laturile pot fi desenate oricât de lungi: măsura nu se schimbă.`; };
  laClic('f1', i => { x = i; arata(); }); arata();
}

/* L31 „schimbul de minute”: fiecare 60′ se schimbă într-un grad; restul rămân minute */
if (tip === 'minute') {
  const M = [70, 95, 125, 150, 185]; let x = 0;
  $('activ').innerHTML = `<h3>Schimbul de minute</h3>${alegeN('f1', 'Câte minute de unghi am', M, v => v + '′')}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const m = M[x], q = Math.floor(m / 60), r = m % 60; let s = '';
    for (let i = 0; i < q; i++) s += `<rect x="${6 + i * 122}" y="20" width="118" height="44" fill="#b9cbff" stroke="#15171c" stroke-width="2"/><text x="${65 + i * 122}" y="48" text-anchor="middle" font-weight="800">60′ = 1°</text>`;
    if (r) s += `<rect x="${6 + q * 122}" y="20" width="${r * 2}" height="44" fill="#f5c4bd" stroke="#15171c" stroke-width="2"/><text x="${6 + q * 122 + r}" y="86" text-anchor="middle" font-weight="800" fill="#d7301f">${r}′</text>`;
    $('br').innerHTML = `<svg viewBox="0 0 400 96" aria-hidden="true">${s}</svg>`; apasat('f1', x);
    $('spune').innerHTML = `${m}′ = ${q === 1 ? '60′' : `${q} · 60′`} + ${r}′. Fiecare 60′ (albastru) se schimbă într-un grad, iar cele ${r}′ (roșu) sunt mai puțin de 60, deci rămân minute: <strong>${m}′ = ${q}°${r}′</strong>${m >= 100 ? `, nu ${Math.floor(m / 100)}°${m % 100}′: gradul are 60 de minute, nu 100` : ''}.`; };
  laClic('f1', i => { x = i; arata(); }); arata();
}

/* L32 „îndoaie foaia”: fiecare pătrățel trece de partea cealaltă a axei roșii, la aceeași distanță de ea (coloana c → 11 − c) */
if (tip === 'oglinda') {
  const F = [['litera L', [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [3, 5]]], ['scara', [[2, 5], [3, 5], [4, 5], [5, 5], [3, 4], [4, 4], [5, 4], [4, 3], [5, 3], [5, 2]]], ['steagul', [[3, 1], [4, 1], [3, 2], [4, 2], [5, 1], [5, 2], [5, 3], [5, 4], [5, 5], [5, 6]]]]; let x = 0, k = false;
  $('activ').innerHTML = `<h3>Îndoaie foaia</h3>${alegeN('f1', 'Figura', F, f => f[0])}<div id="br"></div><div class="rand"><button type="button" class="go" id="indoaie"></button></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const C = F[x][1], u = 30; let s = '';
    for (let i = 0; i <= 12; i++) s += `<path d="M${i * u} 0V240" stroke="#c4d2e6"/>`; for (let j = 0; j <= 8; j++) s += `<path d="M0 ${j * u}H360" stroke="#c4d2e6"/>`;
    s += C.map(([c, r]) => `<rect x="${c * u}" y="${r * u}" width="${u}" height="${u}" fill="#1a5cff" stroke="#15171c"/>`).join('');
    if (k) s += C.map(([c, r]) => `<rect x="${(11 - c) * u}" y="${r * u}" width="${u}" height="${u}" fill="#f5c4bd" stroke="#d7301f"/>`).join('');
    s += '<path d="M180 0V240" stroke="#d7301f" stroke-width="3" stroke-dasharray="8 6"/>';
    $('br').innerHTML = `<svg viewBox="0 0 360 240" aria-hidden="true">${s}</svg>`; apasat('f1', x); $('indoaie').textContent = k ? 'Desfă foaia' : 'Îndoaie foaia';
    $('spune').innerHTML = !k ? 'Unde ajunge fiecare pătrățel albastru după ce îndoi foaia pe axa roșie? Gândește-te, apoi apasă „Îndoaie foaia”.'
      : 'Fiecare pătrățel a trecut de partea cealaltă a axei, <strong>la aceeași distanță de ea</strong> și pe același rând: cel mai apropiat de axă a rămas la fel de aproape, iar cel mai depărtat a rămas la fel de departe. Figura roșie se suprapune peste cea albastră prin îndoire: sunt simetrice față de axă, deci congruente.'; };
  laClic('f1', i => { x = i; k = false; arata(); }); $('indoaie').onclick = () => { k = !k; arata(); }; arata();
}

/* L33 „scara unităților”: fiecare treaptă înseamnă de 10 ori; valoarea = mantisa · 10^exp, în unitatea u (0 = km … 6 = mm) */
if (tip === 'scara') {
  const U = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], V = [[25, -1, 3, '2,5 m'], [47, 0, 5, '47 cm'], [12, -1, 0, '1,2 km']]; let x = 0, y = 5;
  const scrie = (n, e) => { let s = String(n); if (e >= 0) return mii(s + '0'.repeat(e)); s = s.padStart(-e + 1, '0'); const i = s.slice(0, s.length + e), d = s.slice(s.length + e).replace(/0+$/, ''); return mii(i) + (d ? ',' + d : ''); };
  $('activ').innerHTML = `<h3>Scara unităților</h3>${alegeN('f1', 'Lungimea', V, v => v[3])}${alegeN('f2', 'O scriu în', U)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const [n, e, u, et] = V[x], p = y - u, w = 54; let s = '';
    U.forEach((t, i) => { s += `<rect x="${6 + i * w}" y="${10 + i * 10}" width="${w - 4}" height="34" fill="${i === u ? '#b9cbff' : i === y ? '#f5c4bd' : '#fff'}" stroke="#15171c" stroke-width="2"/><text x="${6 + i * w + (w - 4) / 2}" y="${33 + i * 10}" text-anchor="middle" font-weight="${t === 'm' ? 800 : 400}">${t}</text>`; });
    $('br').innerHTML = `<svg viewBox="0 0 390 112" aria-hidden="true">${s}</svg>`; apasat('f1', x); apasat('f2', y);
    $('spune').innerHTML = p === 0 ? `E aceeași unitate: ${et} rămâne ${et}.` : `De la ${U[u]} (albastru) la ${U[y]} (roșu) ${Math.abs(p) === 1 ? 'este o treaptă' : `sunt ${Math.abs(p)} trepte`} spre ${p > 0 ? 'unități mai mici, deci <strong>înmulțești</strong>' : 'unități mai mari, deci <strong>împarți</strong> la'}${p > 0 ? ' cu' : ''} ${mii('1' + '0'.repeat(Math.abs(p)))}: virgula se mută cu ${Math.abs(p)} ${Math.abs(p) === 1 ? 'loc' : 'locuri'} spre ${p > 0 ? 'dreapta' : 'stânga'}. <strong>${et} = ${scrie(n, e + p)} ${U[y]}</strong>.`; };
  laClic('f1', i => { x = i; arata(); }); laClic('f2', i => { y = i; arata(); }); arata();
}

/* L34 „pătrățelele”: aria = câte pătrățele de 1 cm² acoperă dreptunghiul; perimetrul = conturul */
if (tip === 'patratele') {
  const L = [3, 4, 5, 6], l = [2, 3]; let x = 1, y = 1;
  $('activ').innerHTML = `<h3>Numărăm pătrățele</h3>${alegeN('f1', 'Lungimea (cm)', L)}${alegeN('f2', 'Lățimea (cm)', l)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const a = L[x], b = l[y], u = 44; let s = '';
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) s += `<rect x="${8 + i * u}" y="${8 + j * u}" width="${u}" height="${u}" fill="#b9cbff" stroke="#15171c" stroke-width="1.2"/>`;
    s += `<rect x="8" y="8" width="${a * u}" height="${b * u}" fill="none" stroke="#d7301f" stroke-width="4"/>`;
    $('br').innerHTML = `<svg viewBox="0 0 ${a * u + 16} ${b * u + 16}" aria-hidden="true">${s}</svg>`; apasat('f1', x); apasat('f2', y);
    $('spune').innerHTML = `Aria: ${b} rânduri a câte ${a} pătrățele de 1 cm², adică <strong>A = ${a} · ${b} = ${a * b} cm²</strong>. Perimetrul (conturul roșu): P = 2 · (${a} + ${b}) = ${2 * (a + b)} cm. Aria numără pătrățelele dinăuntru, perimetrul măsoară marginea.`; };
  laClic('f1', i => { x = i; arata(); }); laClic('f2', i => { y = i; arata(); }); arata();
}

/* L35 „pe straturi”: un strat are L · l cuburi, iar h straturi au L · l · h */
if (tip === 'straturi') {
  const L = [2, 3, 4], l = [2, 3], h = [1, 2, 3]; let x = 1, y = 0, z = 1;
  $('activ').innerHTML = `<h3>Cuburi pe straturi</h3>${alegeN('f1', 'Lungimea (cuburi)', L)}${alegeN('f2', 'Lățimea (cuburi)', l)}${alegeN('f3', 'Câte straturi (înălțimea)', h)}<div id="br"></div><p id="spune" aria-live="polite"></p>`;
  const arata = () => { const a = L[x], b = l[y], c = h[z], u = 24, W = a * u + 24; let s = '';
    for (let k = 0; k < c; k++) { for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) s += `<rect x="${8 + k * W + i * u}" y="${8 + j * u}" width="${u}" height="${u}" fill="${k === c - 1 ? '#f5c4bd' : '#b9cbff'}" stroke="#15171c" stroke-width="1.2"/>`;
      s += `<text x="${8 + k * W + a * u / 2}" y="${b * u + 30}" text-anchor="middle" font-size="14">stratul ${k + 1}</text>`; }
    $('br').innerHTML = `<svg viewBox="0 0 ${c * W} ${b * u + 40}" aria-hidden="true">${s}</svg>`; apasat('f1', x); apasat('f2', y); apasat('f3', z);
    $('spune').innerHTML = `Un strat (văzut de sus) are ${a} · ${b} = ${a * b} cuburi. ${c === 1 ? 'Este un singur strat' : `Sunt ${c} straturi, unul peste altul`}: ${a * b} · ${c} = ${a * b * c} ${a * b * c >= 20 ? 'de ' : ''}cuburi. Dacă fiecare cub are muchia de 1 cm: <strong>V = ${a} · ${b} · ${c} = ${a * b * c} cm³</strong>.`; };
  laClic('f1', i => { x = i; arata(); }); laClic('f2', i => { y = i; arata(); }); laClic('f3', i => { z = i; arata(); }); arata();
}

/* Exercițiile rezolvate: pașii apar unul câte unul (fără JavaScript se văd toți) */
for (const r of document.querySelectorAll('.rezolvat')) {
  const li = [...r.querySelectorAll('.pas li')], urm = el('button', '', 'go'), tot = el('button', 'Arată tot'); let k = 0;
  urm.type = tot.type = 'button';
  const arata = () => { li.forEach((l, i) => { l.hidden = i >= k; }); urm.textContent = k ? 'Arată pasul următor' : 'Arată primul pas'; urm.hidden = tot.hidden = k >= li.length; };
  urm.onclick = () => { k++; arata(); }; tot.onclick = () => { k = li.length; arata(); };
  r.querySelector('.rand').append(urm, tot); arata();
}

/* Exercițiile: greșeala 1 → indiciu; greșeala 2 → rezolvare pas cu pas → unul la fel */
const TXT = { ok: 'Știe', rec: 'A greșit, apoi a reușit', no: 'De reluat' };
let S = { i: 0, v: 0, t: 0, log: [] };
const salveaza = () => { try { const p = JSON.parse(localStorage.getItem('isoscel-curs') || '{}'); p[D.nr] = S.log; localStorage.setItem('isoscel-curs', JSON.stringify(p)); } catch { /* fără stocare, lecția merge la fel */ } };
/* Jocul: stelele (se păstrează cel mai bun rezultat), capcanele prinse (greșit, apoi reușit) și ultima lecție deschisă.
   Totul rămâne în acest browser, lângă rezultatele lecțiilor; pagina cu toate lecțiile (progres.js) le citește de aici. */
const citeste = k => { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch { return {}; } };
const scrieJoc = j => { try { localStorage.setItem('isoscel-joc', JSON.stringify(j)); } catch { /* fără stocare, lecția merge la fel */ } };
const stele = log => !log || !log.length ? 0 : log.every(r => r === 'ok') ? 3 : log.includes('no') ? 1 : 2;
const steleDe = n => Math.max(citeste('isoscel-joc').stele?.[n] || 0, stele(citeste('isoscel-curs')[n]));
const desen = s => `<span class="stele" role="img" aria-label="${s === 1 ? 'o stea' : s + ' stele'} din 3">${[1, 2, 3].map(i => `<span${i <= s ? ' class="da"' : ''}>★</span>`).join('')}</span>`;
const cuprins = () => { for (const li of document.querySelectorAll('.cuprins li')) { const s = steleDe(+li.querySelector('b')?.textContent); li.querySelector('.stele')?.remove(); if (s) li.insertAdjacentHTML('beforeend', desen(s)); } };
{ const j = citeste('isoscel-joc'); j.ultima = D.nr; scrieJoc(j); cuprins(); }
const bara = () => { $('pasi').innerHTML = E.map((_, k) => `<li class="${S.log[k] || (k === S.i ? 'now' : '')}"></li>`).join(''); };
const fb = (c, h) => { $('fb').innerHTML = `<div class="fb ${c}"><div class="say">${ISO}<div>${h}</div></div><ol class="pas" id="rezolvare"></ol><div class="rand" id="rand"></div></div>`; };
const buton = (t, f) => { const b = el('button', t, 'go'); b.type = 'button'; b.onclick = f; $('rand').append(b); b.focus({ preventScroll: true }); };
const gata = r => { S.log[S.i] = r; bara(); };
const inainte = () => { S = { ...S, i: S.i + 1, v: 0, t: 0 }; deseneaza(true); };
const mai = () => buton(S.i === E.length - 1 ? 'Vezi rezultatul' : 'Mai departe', inainte);
const NUM = (id, l, m = 'decimal') => `<input id="${id}" inputmode="${m}" autocomplete="off" aria-label="${l}">`;

function deseneaza(focus) {
  bara(); if (S.i >= E.length) return final();
  const g = E[S.i], x = g.v[S.v];
  const camp = x.tip === 'mixt' ? `<span class="mixt">${NUM('i', 'Întregii')}<span class="fin">${NUM('a', 'Numărătorul')}<hr>${NUM('b', 'Numitorul')}</span></span>` : x.tip === 'frac' ? `<span class="fin">${NUM('a', 'Numărătorul')}<hr>${NUM('b', 'Numitorul')}</span>` : x.tip === 'num' ? NUM('a', 'Răspunsul tău', x.fr ? 'text' : 'decimal') + (x.u ? `<span class="unit">${x.u}</span>` : '') : '';
  $('card').innerHTML = `<h3>${S.v ? 'Unul la fel' : `Exercițiul ${S.i + 1} din ${E.length}`}</h3><p class="enunt">${x.q}</p>${x.f}<form id="f">${camp}</form><div id="fb" aria-live="polite"></div>`;
  if (x.tip === 'alege') for (const o of x.o) { const b = el('button', o); b.type = 'button'; b.onclick = () => verifica(o); $('f').append(b); }
  else $('f').append(el('button', 'Verifică', 'go'));
  $('f').onsubmit = e => { e.preventDefault(); const v = [$('i'), $('a'), $('b')].filter(Boolean).map(i => i.value.trim().replace(/\s/g, '').replace(',', '.'));
    if (x.fr && /^\d+\/\d+$/.test(v[0])) return +v[0].split('/')[1] === 0 ? fb('', '<p>Numitorul nu poate fi 0: nu putem împărți un întreg în 0 părți.</p>') : verifica(v[0].split('/').map(Number).join('/'));
    if (v.some(q => q === '' || isNaN(q))) return fb('', x.tip === 'mixt' ? '<p>Completează toate cele trei căsuțe: întregii, numărătorul și numitorul.</p>' : x.tip === 'frac' ? '<p>Completează cu numere și numărătorul, și numitorul.</p>' : '<p>Scrie un număr, apoi apasă Verifică.</p>');
    if (x.tip === 'mixt' || x.tip === 'frac') { if (!v.every(q => /^\d+$/.test(q))) return fb('', '<p>În căsuțe scrie numere naturale.</p>'); if (+v.at(-1) === 0) return fb('', '<p>Numitorul nu poate fi 0: nu putem împărți un întreg în 0 părți.</p>'); }
    if (x.tip === 'mixt') return verifica(`${+v[0]} ${+v[1]}/${+v[2]}`);
    if (x.tip === 'frac' && !v.every(q => /^\d+$/.test(q))) return fb('', '<p>La numărător și la numitor scrie numere naturale.</p>');
    if (x.tip === 'frac' && +v[1] === 0) return fb('', '<p>Numitorul nu poate fi 0: nu putem împărți un întreg în 0 părți.</p>');
    verifica(v.map(Number).join('/')); };
  if (focus) ($('a') || $('f').querySelector('button')).focus({ preventScroll: true });
}
function verifica(q) {
  const g = E[S.i], x = g.v[S.v], [a, b] = q.split('/').map(Number), [c, d] = x.r.split('/').map(Number);
  if (q === x.r) { $('f').hidden = true; const ajutat = S.v || S.t; gata(ajutat ? 'rec' : 'ok'); fb('bun', `<p><strong>Corect!</strong> ${ajutat ? 'Ai găsit capcana și ai ocolit-o.' : 'Din prima încercare.'}</p>`); return mai(); }
  if (x.tip === 'mixt') { const [i, m] = q.split(' '), [p, n] = m.split('/').map(Number), [ri, rm] = x.r.split(' '), [rp, rn] = rm.split('/').map(Number);
    if ((+i * n + p) * rn === (+ri * rn + rp) * n) return fb('', `<p>${p >= n ? 'Valoarea e bună, dar restul trebuie să fie mai mic decât numitorul: mai poți scoate întregi.' : x.e}</p>`); }
  if (x.tip === 'frac' && b > 0 && a * d === b * c) return fb('', `<p>${x.e || 'Fracția ta are aceeași valoare. Scrie-o fără să înmulțești sau să împarți sus și jos: jos pui totalul, sus partea cerută.'}</p>`);
  /* La 'num' cu fr: true se poate scrie și o fracție: valoarea egală cu răspunsul nu e greșeală, iar greșelile se recunosc după valoare (2/20 = 1/10) */
  const val = t => t.split('/').reduce((p, n) => p / n), k = x.w[q] ? q : x.fr ? Object.keys(x.w).find(t => Math.abs(val(t) - val(q)) < 1e-9) : null;
  if (x.fr && Math.abs(val(q) - val(x.r)) < 1e-9) return fb('', '<p>Valoarea e bună: scrie rezultatul ca număr, fără fracție.</p>');
  S.t++; if (S.t > 1) return rezolva(x);
  fb('', `<p><strong>Nu încă.</strong> ${x.w[k] || g.h}</p><p>Mai încearcă o dată.</p>`);
  const arata = el('button', 'Arată-mi rezolvarea'); arata.type = 'button'; arata.onclick = () => rezolva(x); $('rand').append(arata);
}
function rezolva(x) {
  $('f').hidden = true; let k = 0; fb('', '<p><strong>Hai să rezolvăm împreună.</strong></p>');
  const pas = () => { k++; $('rezolvare').innerHTML = pasi(x.s.slice(0, k)); $('rand').innerHTML = '';
    if (k < x.s.length) buton('Pasul următor', pas);
    else if (!S.v) buton('Încearcă unul la fel', () => { S = { ...S, v: 1, t: 0 }; deseneaza(true); });
    else { gata('no'); mai(); } };
  pas();
}
function final() {
  const vechi = steleDe(D.nr), s = stele(S.log), bune = Math.max(vechi, s); salveaza();
  const j = citeste('isoscel-joc'), prinse = { ...j.capcane?.[D.nr] }, noi = E.map((g, k) => S.log[k] === 'rec' && !prinse[k] ? g.n : '').filter(Boolean);
  E.forEach((g, k) => { if (S.log[k] === 'rec') prinse[k] = g.n; });
  j.stele = { ...j.stele, [D.nr]: bune }; if (Object.keys(prinse).length) j.capcane = { ...j.capcane, [D.nr]: prinse }; scrieJoc(j); cuprins();
  const urm = [...document.querySelectorAll('.cuprins li')].find(li => +li.querySelector('b')?.textContent === D.nr + 1)?.querySelector('a') || document.querySelector('a.btn-ink[href^="test-"]'), harta = document.querySelector('a[href="./"]');
  const pas = b => b === 3 ? 'Toate exercițiile din prima, fără ajutor.' : b === 2 ? 'Pentru a treia stea: reia exercițiile peste o zi sau două și fă-le pe toate din prima.' : 'Pentru a doua stea: reia exercițiile până nu mai rămâne niciunul „de reluat”.';
  const sfat = bune > s ? `De data asta: ${s === 1 ? 'o stea' : s + ' stele'}. Păstrezi ${bune === 3 ? 'cele trei stele' : bune + ' stele'}, cel mai bun rezultat al tău.${bune < 3 ? ' ' + pas(bune) : ''}` : pas(s);
  const joc = `<div class="joc">${desen(bune)}<p>${sfat}</p>
    ${noi.length ? `<p class="prinse"><strong>${noi.length === 1 ? 'Ai prins o capcană' : `Ai prins ${noi.length} capcane`}:</strong> ${noi.map(n => n.toLowerCase()).join(', ')}. Ai greșit, apoi ai găsit drumul bun${harta ? '; le găsești în colecția ta, pe pagina cu toate lecțiile' : ''}.</p>` : ''}</div>`;
  const nume = r => E.filter((_, k) => S.log[k] === r).map(g => g.n.toLowerCase()).join(', '), no = nume('no'), rec = nume('rec');
  $('card').innerHTML = `<h3>Ai terminat lecția: ${S.log.filter(x => x === 'ok').length} din ${E.length} din prima încercare</h3>${joc}<ul class="rez">${E.map((g, k) => `<li><span>${g.n}</span><strong>${TXT[S.log[k]]}</strong></li>`).join('')}</ul>
    <div class="say">${ISO}<p><strong>Pentru părinți:</strong> ${no ? `merită reluat pe hârtie: ${no}.` : rec ? `a avut nevoie de ajutor la: ${rec}. Peste câteva zile, mai încercați câte un exercițiu.` : 'a rezolvat totul fără ajutor.'}</p></div><p class="rand">${urm ? `<a class="btn btn-ink" href="${urm.getAttribute('href')}">${/^test-/.test(urm.getAttribute('href')) ? 'Testul de final' : 'Lecția următoare'}</a>` : ''}<button type="button" id="iar">Reia exercițiile</button>${harta ? '<a href="./">Toate lecțiile și stelele tale</a>' : ''}</p>`;
  $('iar').onclick = () => { S = { i: 0, v: 0, t: 0, log: [] }; deseneaza(true); };
}
deseneaza();
}
