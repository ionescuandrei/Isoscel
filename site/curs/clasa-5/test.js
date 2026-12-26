{
/* Testul de final al unui capitol: înțelegerea cu părintele → testul (fără ajutor) → nota, rezolvările, diploma și codul de verificare.
   Totul rămâne în acest browser (localStorage); nimic nu se trimite nicăieri. */
const $ = i => document.getElementById(i), D = JSON.parse($('date').textContent), K = 'isoscel-' + D.slug;
const citeste = () => { try { return JSON.parse(localStorage.getItem(K) || '{}'); } catch { return {}; } };
const scrie = s => { try { localStorage.setItem(K, JSON.stringify(s)); } catch { /* fără stocare, testul merge la fel */ } };
const pasi = a => a.map(([e, t]) => `<li><b>${e}</b><span>${t}</span></li>`).join('');
const ziua = () => { const d = new Date(); return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 864e5); }; // ziua după ora locală
const data = z => new Date(Date.UTC(2026, 0, 1) + z * 864e5).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const nota = p => String(p).replace('.', ',');
const puncte = p => p === 1 ? 'un punct' : p === .5 ? 'jumătate de punct' : nota(p) + ' puncte', din10 = p => (p === 1 ? '1 punct' : nota(p) + ' puncte') + ' din 10';
const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* Codul pentru părinte: punctajul (în jumătăți), încercarea și ziua, cu o cifră de control. Nu e o protecție puternică, dar un cod scris la întâmplare aproape sigur nu trece. */
const ctrl = n => (n * 7919 + 104729) % 997;
const cod = (p2, inc, z) => { const n = (z * 100 + inc) * 21 + p2; return (n.toString(36) + '-' + ctrl(n).toString(36).padStart(2, '0')).toUpperCase(); };
const decod = t => { const m = /^([0-9A-Z]+)-([0-9A-Z]{2})$/.exec(t.trim().toUpperCase().replace(/\s/g, '')); if (!m) return null;
  const n = parseInt(m[1], 36); if (ctrl(n) !== parseInt(m[2], 36)) return null; const p2 = n % 21, r = (n - p2) / 21; return { p: p2 / 2, inc: r % 100, z: Math.floor(r / 100) }; };

/* Valoarea unui răspuns: „3/4”, „5 3/4”, „21”, „0,5” */
const val = t => { const s = t.trim().replace(',', '.').replace(/\s+/g, ' '); let m;
  if ((m = /^(\d+) (\d+)\/(\d+)$/.exec(s)) && +m[3]) return +m[1] + m[2] / m[3];
  if ((m = /^(\d+)\/(\d+)$/.exec(s)) && +m[2]) return m[1] / m[2];
  return s !== '' && !isNaN(s) ? +s : NaN; };
const camp = (id, x) => x.tip === 'mixt' ? `<span class="mixt"><input id="${id}i" inputmode="numeric" autocomplete="off" aria-label="Întregii"><span class="fin"><input id="${id}a" inputmode="numeric" autocomplete="off" aria-label="Numărătorul"><hr><input id="${id}b" inputmode="numeric" autocomplete="off" aria-label="Numitorul"></span></span>`
  : x.tip === 'frac' ? `<span class="fin"><input id="${id}a" inputmode="numeric" autocomplete="off" aria-label="Numărătorul"><hr><input id="${id}b" inputmode="numeric" autocomplete="off" aria-label="Numitorul"></span>`
  : `<input id="${id}a" class="nr" inputmode="decimal" autocomplete="off" aria-label="Răspunsul">${x.u ? `<span class="unit">${x.u}</span>` : ''}`;
const raspuns = (id, x) => { const v = k => ($(id + k)?.value || '').trim();
  return x.tip === 'mixt' ? (v('i') || v('a') || v('b') ? `${v('i') || 0} ${v('a')}/${v('b')}` : '') : x.tip === 'frac' ? (v('a') || v('b') ? `${v('a')}/${v('b')}` : '') : v('a').replace(/\s*(°|[a-zăâîșşțţ][a-zăâîșşțţ\s.²³23]*)\.?$/i, ''); }; // „120 lei”, „90 de pagini”, „2,55 cărți pe elev”, „81°”, „31,5 m²” → 120, 90, 2,55, 81, 31,5
/* Corect = aceeași valoare. La numărul mixt, restul trebuie să fie mai mic decât numitorul. */
const corect = (x, t) => { if (x.tip === 'alege') return t === x.r; const a = val(t), b = val(x.r); if (!(Math.abs(a - b) < 1e-9)) return false;
  if (x.tip === 'mixt') { const m = /^\d+ (\d+)\/(\d+)$/.exec(t.trim()); return !!m && +m[1] < +m[2]; } return true; };

let S = citeste(), V = [];
/* Litera răspunsului corect: rândul încercare mod 4, coloana itemului. În orice 4 încercări, fiecare item are răspunsul o dată pe fiecare literă,
   iar litera unui item nu se deduce din a vecinului. */
const LIT = ['bdacd', 'cbdab', 'acbda', 'dacbc'];
const amestec = (x, k, i) => { const alt = x.o.filter(v => v !== x.r), n = 'abcd'.indexOf(LIT[k % 4][i]); return [...alt.slice(0, n), x.r, ...alt.slice(n)]; };

function intelegere() {
  $('test').hidden = true; $('rez').hidden = true; $('start').hidden = false;
  const inc = (S.incercari || []).length;
  $('start').innerHTML = `<h2>Înțelegerea cu părintele</h2>
    <p>Completați împreună, înainte de test. <strong>Recompensa o dă părintele</strong>; pagina arată doar dacă a fost câștigată și îi dă un cod pe care îl poate verifica.</p>
    <label class="rand-f"><span>Recompensa</span><input id="premiu" maxlength="80" placeholder="de exemplu: o oră de joc, o ieșire la film, 400 Robux" value="${esc(S.premiu || '')}"></label>
    <label class="rand-f"><span>Dacă iau cel puțin</span><select id="prag">${[5, 6, 7, 8, 9, 10].map(n => `<option${n === (S.prag || 8) ? ' selected' : ''}>${n}</option>`).join('')}</select><span>puncte din 10</span></label>
    <p class="mic">Testul are 10 itemi, ca la o evaluare, și durează în jur de 30 de minute. Explicațiile apar abia după ce îl predai. ${inc ? `Ai dat testul ${inc === 1 ? 'o dată' : `de ${inc} ori`}; o reluare vine cu alte numere.` : 'La o reluare, primești alte numere.'}</p>
    <button type="button" class="go" id="pornesc">Pornesc testul</button>`;
  $('pornesc').onclick = () => { S.premiu = $('premiu').value.trim(); S.prag = +$('prag').value; scrie(S); porneste(); };
}

function porneste() {
  const k = (S.incercari || []).length; V = D.itemi.map(it => it.v[k % it.v.length]);
  const parti = [['Partea I', 'Alege răspunsul corect. (1 punct fiecare)'], ['Partea a II-a', 'Scrie răspunsul. (1 punct fiecare)'], ['Partea a III-a', 'Rezolvă problemele. (a și b, câte 0,5 puncte)']];
  let h = `<p class="mic">Încercarea ${k + 1}${S.premiu ? ` · Recompensa: <strong>${esc(S.premiu)}</strong> de la ${S.prag} puncte` : ''}</p>`;
  D.itemi.forEach((it, i) => { const x = V[i];
    if (!i || it.p !== D.itemi[i - 1].p) h += `<h2>${parti[it.p - 1][0]}</h2><p class="mic">${parti[it.p - 1][1]}</p>`;
    h += `<fieldset class="cutie item" id="it${i}"><legend>${i + 1}.</legend><p class="enunt">${x.q}</p>`;
    if (x.tip === 'alege') h += `<div class="grila">${amestec(x, k, i).map((o, j) => `<label><input type="radio" name="g${i}" value="${encodeURIComponent(o)}"><b>${'abcd'[j]})</b> <span>${D.o[o] || o}</span></label>`).join('')}</div>`;
    else if (x.parti) h += x.parti.map((p, j) => `<div class="parte"><p>${p.q}</p>${camp(`r${i}_${j}`, p)}</div>`).join('');
    else h += camp(`r${i}`, x);
    h += '</fieldset>'; });
  $('test').innerHTML = h + '<p id="lipsa" class="mic" aria-live="polite"></p><button type="button" class="go" id="predau">Predau testul</button>';
  $('start').hidden = true; $('rez').hidden = true; $('test').hidden = false; $('test').scrollIntoView({ block: 'start' });
  $('predau').onclick = () => { const goale = V.filter((x, i) => x.tip === 'alege' ? !document.querySelector(`[name=g${i}]:checked`) : x.parti ? x.parti.some((p, j) => !raspuns(`r${i}_${j}`, p)) : !raspuns(`r${i}`, x)).length;
    if (goale && $('predau').dataset.sigur !== '1') { $('lipsa').textContent = `Ai ${goale === 1 ? 'un item necompletat' : goale + ' itemi necompletați'}. Apasă încă o dată ca să predai așa.`; $('predau').dataset.sigur = '1'; return; }
    corecteaza(); };
}

function corecteaza() {
  let p2 = 0; const lista = V.map((x, i) => { let ok, dat, pct;
    if (x.tip === 'alege') { const c = document.querySelector(`[name=g${i}]:checked`); dat = c ? decodeURIComponent(c.value) : ''; ok = corect(x, dat); pct = ok ? 2 : 0; }
    else if (x.parti) { const r = x.parti.map((p, j) => corect(p, raspuns(`r${i}_${j}`, p))); pct = r.filter(Boolean).length; ok = r.every(Boolean); dat = r; }
    else { dat = raspuns(`r${i}`, x); ok = corect(x, dat); pct = ok ? 2 : 0; }
    p2 += pct; return { x, ok, pct }; });
  const z = ziua(), inc = (S.incercari || []).length + 1, p = p2 / 2;
  S.incercari = [...(S.incercari || []), { z, p }]; scrie(S);
  const castig = S.premiu && p >= S.prag, c = cod(p2, inc, z);
  $('rez').innerHTML = `<div class="cutie diploma ${p >= S.prag ? 'da' : ''}">${p >= S.prag ? '<p class="mic">Diplomă</p>' : ''}<h2>${din10(p)}</h2>
    <p>${p >= S.prag ? (castig ? `Ai câștigat: <strong>${esc(S.premiu)}</strong>` : 'Ai trecut pragul. Bravo!') : `Pragul era ${S.prag}. Îți mai trebuia${S.prag - p > 1 ? 'u' : ''} ${puncte(S.prag - p)}.`}</p>
    <p class="mic">Încercarea ${inc} · ${data(z)}</p><p class="cod">Codul pentru părinte: <b>${c}</b></p></div>
    <h2>Rezolvările</h2>${lista.map(({ x, ok, pct }, i) => `<details class="cutie item ${ok ? 'bun' : 'gresit'}"${ok ? '' : ' open'}><summary><b>${i + 1}.</b> ${ok ? 'Corect' : pct ? 'Parțial' : 'Greșit'} · ${nota(pct / 2)} p</summary><p class="enunt">${x.q}</p>
      ${x.parti ? x.parti.map(q => `<p>${q.q} Răspuns: <strong>${D.o[q.r] || q.r}</strong>${q.u ? (q.u === '°' ? '' : ' ') + q.u : ''}</p>`).join('') : `<p>Răspunsul corect: <strong>${D.o[x.r] || x.r}</strong>${x.u ? (x.u === '°' ? '' : ' ') + x.u : ''}</p>`}<ol class="pas">${pasi(x.s)}</ol></details>`).join('')}
    <button type="button" class="go" id="reiau">Reiau testul cu alte numere</button>`;
  $('test').hidden = true; $('rez').hidden = false; $('rez').scrollIntoView({ block: 'start' });
  $('reiau').onclick = intelegere;
}

/* Pentru părinte: verifică un cod */
$('verif').onsubmit = e => { e.preventDefault(); const r = decod($('codv').value);
  $('codr').innerHTML = r && r.inc ? `<strong>Cod bun:</strong> ${din10(r.p)}, la încercarea ${r.inc}, pe ${data(r.z)}.` : 'Codul nu e bun. Verifică literele și cifrele.'; };
intelegere();
}
