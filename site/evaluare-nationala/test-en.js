{
/* Test de tip Evaluarea Națională: 6 itemi grilă a câte 5 puncte, fără ajutor pe parcurs; la final, punctajul, greșelile explicate și ce e de repetat.
   În acest browser rămân doar punctajul și ziua fiecărei încercări; nimic nu se trimite nicăieri. */
const $ = i => document.getElementById(i), D = JSON.parse($('date').textContent), K = 'isoscel-' + D.slug, L = 'abcd';
const citeste = () => { try { const s = JSON.parse(localStorage.getItem(K) || '[]'); return Array.isArray(s) ? s : []; } catch { return []; } };
const scrie = s => { try { localStorage.setItem(K, JSON.stringify(s)); } catch { /* fără stocare, testul merge la fel */ } };
const M = D.itemi.length * 5; let S = citeste(), V = [], T0 = 0;

function inceput() {
  $('test').hidden = $('rez').hidden = true; $('start').hidden = false;
  const max = S.length ? Math.max(...S.map(x => x.p)) : 0;
  $('start').innerHTML = `<h2>Înainte să începi</h2><ul><li>${D.itemi.length} itemi, câte 5 puncte fiecare: în total ${M} de puncte.</li><li>Un singur răspuns e corect la fiecare item.</li><li>Lucrează pe hârtie, fără calculator.</li><li>Rezolvările apar după ce predai testul.</li></ul>
    ${S.length ? `<p class="mic">Ai dat testul ${S.length === 1 ? 'o dată' : `de ${S.length} ori`}. Cel mai bun punctaj: <strong>${max} din ${M}</strong>. ${S.length % 3 ? 'Acum primești alte numere.' : 'Ai văzut toate cele 3 seturi de numere, deci urmează primul set.'}</p>` : ''}
    <button type="button" class="go" id="pornesc">Încep testul</button>`;
  $('pornesc').onclick = porneste;
}
function enunt(x) { return `<p class="enunt">${x.q}</p>${x.tab || ''}${x.dia || ''}${x.q2 ? `<p class="enunt">${x.q2}</p>` : ''}`; }
function porneste() {
  const k = S.length; V = D.itemi.map(it => it.v[k % it.v.length]); T0 = Date.now();
  $('test').innerHTML = D.itemi.map((it, i) => `<fieldset class="cutie item"><legend>${i + 1}. <small>5 puncte</small></legend>${enunt(V[i])}<div class="grila">${V[i].o.map((o, j) => `<label><input type="radio" name="g${i}" value="${j}"><b>${L[j]})</b> <span>${o}</span></label>`).join('')}</div></fieldset>`).join('')
    + '<p id="lipsa" class="mic" aria-live="polite"></p><button type="button" class="go" id="predau">Predau testul</button>';
  $('start').hidden = $('rez').hidden = true; $('test').hidden = false; $('test').scrollIntoView({ block: 'start' });
  $('predau').onclick = () => { const goale = V.filter((_, i) => !document.querySelector(`[name=g${i}]:checked`)).length;
    if (goale && $('predau').dataset.sigur !== String(goale)) { $('lipsa').textContent = `Ai ${goale === 1 ? 'un item necompletat' : goale + ' itemi necompletați'}. Apasă încă o dată ca să predai așa.`; $('predau').dataset.sigur = String(goale); return; }
    corecteaza(); };
}
function corecteaza() {
  const r = V.map((x, i) => { const c = document.querySelector(`[name=g${i}]:checked`), j = c ? +c.value : -1; return { x, j, ok: j === x.r }; });
  const b = r.filter(q => q.ok).length, p = b * 5, min = Math.max(1, Math.round((Date.now() - T0) / 6e4)), d = new Date();
  S = [...S, { z: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, p }]; scrie(S);
  const rep = [...new Map(r.filter(q => !q.ok && q.x.link).map(q => [q.x.link[0], q.x.link])).values()];
  $('rez').innerHTML = `<div class="cutie diploma ${p === M ? 'da' : ''}"><p class="mic">Punctajul tău</p><h2>${p} din ${M}</h2><p>${b === r.length ? 'Toate răspunsurile sunt corecte. Bravo!' : `${b === 1 ? 'Un răspuns corect' : `${b} răspunsuri corecte`} din ${r.length}. Vezi mai jos de unde vine fiecare greșeală.`}</p><p class="mic">Timp: ${min === 1 ? 'cel mult un minut' : `în jur de ${min}${min % 100 > 19 || (min > 99 && min % 100 < 1) ? ' de' : ''} minute`}</p></div>
    ${rep.length ? `<div class="cutie"><h2>Ce poți repeta</h2><ul>${rep.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>` : ''}
    <h2>Rezolvările</h2>${r.map(({ x, j, ok }, i) => `<details class="cutie item ${ok ? 'bun' : 'gresit'}"${ok ? '' : ' open'}><summary><b>${i + 1}.</b> ${ok ? 'Corect · 5 puncte' : j < 0 ? 'Necompletat · 0 puncte' : 'Greșit · 0 puncte'}</summary>${enunt(x)}
      ${!ok && j >= 0 ? `<p>Ai ales <strong>${L[j]}) ${x.o[j]}</strong>. ${x.w[j]}</p>` : ''}<p>Răspunsul corect: <strong>${L[x.r]}) ${x.o[x.r]}</strong></p><ol class="pas">${x.s.map(([e, t]) => `<li><b>${e}</b><span>${t}</span></li>`).join('')}</ol></details>`).join('')}
    <button type="button" class="go" id="reiau">Mai dau un test, cu alte numere</button>`;
  $('test').hidden = true; $('rez').hidden = false; $('rez').scrollIntoView({ block: 'start' }); $('reiau').onclick = () => { inceput(); $('start').scrollIntoView({ block: 'start' }); };
}
inceput();
}
