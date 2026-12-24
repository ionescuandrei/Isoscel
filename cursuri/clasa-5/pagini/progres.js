/* Harta parcursului, pe pagina clasei a V-a: stelele fiecărei lecții, bara fiecărui capitol, „Continuă” și colecția de capcane prinse.
   Citește doar ce au scris lecțiile în acest browser (isoscel-curs, isoscel-joc); nu trimite nimic nicăieri.
   Fără date (prima vizită), pagina rămâne exact ca înainte. */
{
const citeste = k => { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch { return {}; } };
const P = citeste('isoscel-curs'), J = citeste('isoscel-joc');
const stele = log => !log || !log.length ? 0 : log.every(r => r === 'ok') ? 3 : log.includes('no') ? 1 : 2;
const steleDe = n => Math.max(J.stele?.[n] || 0, stele(P[n]));
const desen = s => `<span class="stele" role="img" aria-label="${s === 1 ? 'o stea' : s + ' stele'} din 3">${[1, 2, 3].map(i => `<span${i <= s ? ' class="da"' : ''}>★</span>`).join('')}</span>`;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const n = x => x === 1 ? 'o lecție' : `${x} lecții`, cp = x => x === 1 ? 'o capcană prinsă' : `${x} capcane prinse`;

/* Lecțiile publicate, cu titlul lor, în ordinea de pe pagină */
const lectii = [...document.querySelectorAll('.cuprins li')].map(li => ({ li, nr: +li.querySelector('b').textContent, a: li.querySelector('a') }));
const pub = lectii.filter(x => x.a), titlu = nr => lectii.find(x => x.nr === nr)?.a?.textContent || `Lecția ${nr}`;

/* Capcanele: cele cu nume (scrise de lecții după 24.12.2026) și, din rezultatele mai vechi, cele fără nume */
const capcane = {};
for (const [nr, log] of Object.entries(P)) if (Array.isArray(log)) log.forEach((r, k) => { if (r === 'rec') (capcane[nr] ||= {})[k] = `Exercițiul ${k + 1}`; });
for (const [nr, c] of Object.entries(J.capcane || {})) capcane[nr] = { ...capcane[nr], ...c };
const nrCapcane = Object.values(capcane).reduce((s, c) => s + Object.keys(c).length, 0);

const gata = pub.filter(x => steleDe(x.nr));
if (gata.length || J.ultima) {
  /* Stelele pe fiecare lecție terminată */
  for (const x of gata) { x.li.classList.add('gata'); x.li.insertAdjacentHTML('beforeend', desen(steleDe(x.nr))); }
  /* Bara fiecărui capitol */
  for (const ol of document.querySelectorAll('ol.cuprins')) {
    const din = [...ol.children], k = din.filter(li => li.classList.contains('gata')).length;
    if (k) ol.insertAdjacentHTML('beforebegin', `<p class="cap-prog"><progress max="${din.length}" value="${k}"></progress> <span>${k} din ${din.length} lecții</span></p>`);
  }
  /* Continuă: lecția deschisă și neterminată; altfel prima neterminată după ea; altfel prima neterminată */
  const ult = pub.find(x => x.nr === J.ultima), nu = x => !steleDe(x.nr);
  const urm = ult && nu(ult) ? ult : pub.find(x => nu(x) && x.nr > (J.ultima || 0)) || pub.find(nu);
  const total = gata.reduce((s, x) => s + steleDe(x.nr), 0);
  const h = document.getElementById('harta');
  h.innerHTML = `<div class="wrap"><div class="progres"><h2>Progresul tău</h2>
    <p class="cifre"><span><b>${gata.length}</b> din ${pub.length} lecții terminate</span><span><b>${total}</b> din ${3 * pub.length} stele</span><span><b>${nrCapcane}</b> ${nrCapcane === 1 ? 'capcană prinsă' : 'capcane prinse'}</span></p>
    ${urm ? `<p><a class="btn btn-ink" href="${esc(urm.a.getAttribute('href'))}">${urm === ult && !steleDe(ult.nr) ? 'Continuă' : 'Mai departe'}: lecția ${urm.nr} · ${esc(urm.a.textContent)}</a></p>` : `<p><strong>Ai terminat toate lecțiile publicate.</strong> Poți câștiga stelele care lipsesc reluând exercițiile.</p>`}
    <p class="mic">O stea pentru lecția terminată, două dacă nu rămâne niciun exercițiu „de reluat”, trei dacă le faci pe toate din prima. Progresul rămâne doar în acest browser.</p></div></div>`;
  h.hidden = false;
  /* Colecția de capcane */
  const c = document.getElementById('capcane'), nrs = Object.keys(capcane).map(Number).sort((a, b) => a - b);
  if (nrs.length) {
    c.innerHTML = `<div class="wrap"><h2>Colecția ta de capcane</h2><p>Exercițiile în care ai greșit, apoi ai găsit drumul bun. Acum le recunoști: ${cp(nrCapcane)} în ${n(nrs.length)}.</p>
      <ul class="capcane">${nrs.map(nr => `<li><b>${nr}</b><div><a href="${nr}">${esc(titlu(nr))}</a><span>${Object.values(capcane[nr]).map(esc).join(' · ')}</span></div></li>`).join('')}</ul></div>`;
    c.hidden = false;
  }
}
}
