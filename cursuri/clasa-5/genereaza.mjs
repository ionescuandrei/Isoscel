// node cursuri/clasa-5/genereaza.mjs 14 → pagini/14.html (local); cu --site → site/curs/clasa-5/14.html, plus CSS, JS, video și paginile de cuprins (cuprins.mjs).
// Oprește la orice răspuns sau explicație incoerentă.
import fs from 'fs';
import { mk, html, iso, zero } from '../../fise/caiet-clasa-5/motor.mjs';
import cap1 from '../../fise/caiet-clasa-5/cap1.mjs';
import cap2 from '../../fise/caiet-clasa-5/cap2.mjs';
import cap3 from '../../fise/caiet-clasa-5/cap3.mjs';
import cap4 from '../../fise/caiet-clasa-5/cap4.mjs';
import CAPCANE from '../../capcane/clipuri.mjs';
import { DESCRIERI, og } from './descrieri.mjs';
import { invitatie, vecine } from './invitatie.mjs';
const AICI = new URL('./', import.meta.url), nr = process.argv[2] || '14', SITE = process.argv.includes('--site');
const CURS = new URL('../../site/curs/clasa-5/', AICI);
const BAZA = SITE ? '../../' : '../../../site/'; // pe site, lecția stă în site/curs/clasa-5/
// Video-ul lecției: apare în pagină doar dacă există MP4-ul randat (la publicare, calea se schimbă odată cu BAZA)
const VIDEO = SITE ? `video/${nr}.mp4` : `../lectii/${nr}/export/video-cu-voce.mp4`, POSTER = SITE ? `video/${nr}.jpg` : `../lectii/${nr}/export/qa/scena-01.jpg`, areVideo = fs.existsSync(new URL(`lectii/${nr}/export/video-cu-voce.mp4`, AICI));
// L.cap = capitolul din caiet (0 = Numere naturale, 1 = Fracții ordinare…), L.idx = lecția din capitol; numerotarea lecțiilor continuă de la un capitol la altul.
// L.video === false: lecție fără clip (se publică doar cu VERDICT: APROBAT, fără QA video).
const L = (await import(new URL(`lectii/${nr}/lectie.mjs`, AICI))).default, CAPS = [cap1, cap2, cap3, cap4], C = CAPS[L.cap], T = C.l[L.idx];
// Testul de final al capitolului: [pagina, dosarul din teste/]
const TEST = { 0: ['test-naturale', 'naturale'], 1: ['test-fractii', 'fractii'], 2: ['test-zecimale', 'zecimale'], 3: ['test-geometrie', 'geometrie'] };
const START = CAPS.slice(0, L.cap).reduce((n, c) => n + c.l.length, 1);
// Butoanele de la final: lecția dinainte și cea de după; după ultima lecție din capitol urmează testul lui (la fel ca butonul de după exerciții)
const TOATE = CAPS.flatMap(c => c.l), EXT = SITE ? '' : '.html';
const exista = (n, t) => fs.existsSync(SITE ? new URL(`${t ? t[0] : n}.html`, CURS) : new URL(t ? `teste/${t[1]}/test.mjs` : `lectii/${n}/lectie.mjs`, AICI));
const lec = n => TOATE[n - 1] && exista(n) ? { href: n + EXT, sus: `Lecția ${n}`, t: TOATE[n - 1].t } : null;
const urmT = L.idx === C.l.length - 1 && TEST[L.cap] && exista(0, TEST[L.cap]) ? { href: TEST[L.cap][0] + EXT, sus: 'Testul de final', t: C.t } : null;
const fail = m => { console.error('EROARE: ' + m); process.exit(1); };
// CSP-ul site-ului interzice stilurile inline: lățimea desenelor trece în atribut
const curat = h => h.replace(/\(<span class="nb">/g, '<span class="nb">(').replace(/<svg([^>]*?) ?style="[^"]*"([^>]*)>/g, '<svg$1$2>').replace(/<svg([^>]*)viewBox="0 0 (\d+) (\d+)"/g, '<svg$1width="$2" height="$3" viewBox="0 0 $2 $3"').replace(/ style="[^"]*"/g, '');
const m = s => curat(mk(s.replace(/\(\{([^}]+)\}\)/g, '{$1}').replace(/==<==/g, '⟨LT⟩')).replace(/==(.+?)==/g, '<mark>$1</mark>').replace('⟨LT⟩', '<mark>&lt;</mark>'));
// Notația din manual: «3)» înaintea fracției (amplificăm cu 3), «(2» după ea (simplificăm cu 2)
const R = x => m(x).replace(/«([^»]+)»/g, '<sup class="ns">$1</sup>');
if (L.pregatire && L.pregatire.ok !== true) fail('pregătirea: verificarea calculată a picat');
(L.rezolvate || []).forEach((x, i) => { if (x.ok !== true) fail(`exercițiul rezolvat ${i + 1}: verificarea calculată a picat`); });
const pregatire = L.pregatire ? `<div class="cutie prep"><h2>${L.pregatire.t}</h2>${L.pregatire.p.map(x => `<p>${R(x)}</p>`).join('')}<p class="et">Încearcă, apoi deschide răspunsul:</p>${L.pregatire.q.map(([a, b]) => `<details><summary>${R(a)}</summary><p>${R(b)}</p></details>`).join('')}<p class="et">Mai multe, în lecția ${L.pregatire.lectie} din <a href="${BAZA}fise/caiet-clasa-5.pdf">caietul PDF</a>.</p></div>` : '';
const rezolvate = L.rezolvate ? `<section class="paper" id="rezolvate"><div class="ingust"><h2>Exerciții rezolvate</h2><p>Încearcă singur fiecare pas, apoi apasă „Arată pasul următor” și compară.</p>${L.rezolvate.map((x, i) => `<div class="cutie rezolvat"><h3>${i + 1}. ${x.t}</h3><p class="enunt">${R(x.q)}</p>${x.f ? curat(x.f.h || x.f) : ''}<ol class="pas">${x.s.map(([a, b]) => `<li><b>${R(a)}</b><span>${R(b)}</span></li>`).join('')}</ol><div class="rand"></div></div>`).join('')}</div></section>` : '';
L.ex.forEach((g, i) => { if (g.v.length !== 2) fail(`ex ${i + 1}: lipsește varianta a doua`); g.v.forEach((x, k) => {
  const u = `ex ${i + 1}.${k + 1}`;
  if (x.ok !== true) fail(u + ': verificarea calculată a picat');
  if (x.w[x.r]) fail(u + ': răspunsul corect e trecut la greșeli');
  if (!x.w[x.z]) fail(u + ': răspunsul lui Zero nu are explicație');
  if (x.tip === 'alege' && !(x.o.includes(x.r) && Object.keys(x.w).length === x.o.length - 1)) fail(u + ': variantele nu se potrivesc');
}); });
const date = { nr: L.nr, ex: L.ex.map(g => ({ n: g.n, h: m(g.h), v: g.v.map(({ ok, ...x }) => ({ ...x, q: m(x.q), f: x.f ? curat(x.f) : '', w: Object.fromEntries(Object.entries(x.w).map(([a, b]) => [a, m(b)])), s: x.s.map(p => p.map(m)) })) })) };
// Teoria din caiet: implicit, primul paragraf e ideea, al doilea e desenul (doar dacă L.fig), al treilea e regula.
// O lecție poate alege altfel: teorie: { intro: [indici], regula: indice }; restul paragrafelor vin sub ele, în ordine.
const TB = T.b.map(b => curat(html(b))), TC = L.teorie || { intro: [0], regula: 2 };
const intro = TC.intro.map(i => TB[i]).join(''), regula = TB[TC.regula], fig = TB[1];
const rest = TB.filter((_, i) => !TC.intro.includes(i) && i !== TC.regula && (L.teorie || i !== 1));
const DESC = DESCRIERI[nr];
// Clipurile de pe pagina „Capcane” legate de lecția asta; apar doar dacă pagina lor există pe site
const capc = SITE ? CAPCANE.filter(c => c.lectie?.[0] === +nr && fs.existsSync(new URL(`../../capcane/${c.slug}.html`, CURS))) : [];
const titluC = c => c.titlu.replace(/[[\]]/g, '').replace(/\{(\d+)\/(\d+)\}/g, '<span class="fr"><b>$1</b><i>$2</i></span>');
if (SITE && !DESC) fail('lipsește descrierea lecției din descrieri.mjs');
const out = `<!DOCTYPE html>
<html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${T.t} · lecția ${L.nr}, clasa a V-a · isoscel</title>
<meta name="description" content="${DESC || ''}">
${SITE ? `${og(`${T.t} · clasa a V-a`, DESC, `curs/clasa-5/${nr}`, nr)}<link rel="canonical" href="https://isoscel.com/curs/clasa-5/${nr}">` : '<meta name="robots" content="noindex">'}<meta name="theme-color" content="#15171c">
<link rel="icon" type="image/png" href="${BAZA}img/favicon.png"><link rel="stylesheet" href="${BAZA}stil.css"><link rel="stylesheet" href="lectie.css"></head><body class="lectie">
<header class="board"><div class="wrap top"><a class="brand" href="${SITE ? BAZA : BAZA + "index.html"}"><img src="${BAZA}img/logo.webp" alt="" width="40" height="40">isoscel</a>${SITE ? '<nav class="fir" aria-label="Unde ești"><a href="../">Cursuri</a> › <a href="./">Clasa a V-a</a></nav>' : '<span>Clasa a V-a</span>'}</div>
<div class="wrap titlu"><h1>${T.t}</h1><p>Lecția ${L.nr} · ${C.t} · gratuit, fără cont</p></div></header>
<main>
<section class="paper"><div class="wrap">
<div class="dialog">${(L.dialog || T.d).map(([w, t]) => `<div class="say">${curat(w === 'z' ? zero('o') : iso(''))}<p>${m(t)}</p></div>`).join('')}</div>
${pregatire}${areVideo ? `<div class="doua clip"><div><h2>Vezi clipul</h2><video src="${VIDEO}" poster="${POSTER}" controls playsinline preload="metadata" aria-label="Lecția video: ${T.t}"></video></div>
<div>` : '<div class="doua"><div>'}<h2>Ideea</h2>${intro}${L.fig ? fig : ""}${regula}${areVideo ? '' : '</div>'}
<div class="cutie" id="activ" data-tip="${L.activ}"></div>${areVideo ? '</div>' : ''}</div>
<div class="rest">${rest.join('')}</div>
<div class="doua egal"><div class="cutie say">${curat(zero('x'))}<div><h3>Capcana lui Zero</h3><p>${m(T.z)}</p></div></div><div class="cutie say">${curat(iso(''))}<div><h3>Iso repară</h3><p>${m(T.i)}</p></div></div></div>
</div></section>
${rezolvate}<section class="lucru" id="exersez"><div class="ingust"><h2>Acum tu</h2><ol id="pasi" aria-hidden="true"></ol><div class="cutie" id="card"><noscript>Exercițiile au nevoie de JavaScript. Le găsești și în caietul PDF.</noscript></div></div></section>
<section class="final"><div class="wrap">${vecine(lec(START + L.idx - 1), urmT || lec(START + L.idx + 1))}
${invitatie(BAZA)}
<h2>${C.t}</h2><ol class="cuprins">${C.l.map((x, i) => `<li${i === L.idx ? ' class="on" aria-current="page"' : ''}><b>${START + i}</b><span>${i === L.idx ? x.t : fs.existsSync(SITE ? new URL(`${START + i}.html`, CURS) : new URL(`lectii/${START + i}/lectie.mjs`, AICI)) ? `<a href="${START + i}${SITE ? '' : '.html'}">${x.t}</a>` : `${x.t}<small>în pregătire</small>`}</span></li>`).join('')}</ol>
${TEST[L.cap] && fs.existsSync(SITE ? new URL(`${TEST[L.cap][0]}.html`, CURS) : new URL(`teste/${TEST[L.cap][1]}/test.mjs`, AICI)) ? `<p><a class="btn btn-ink" href="${TEST[L.cap][0]}${SITE ? '' : '.html'}">Testul de final: ${C.t}</a></p>` : ''}${capc.length ? `\n<p>Capcane din clipuri: ${capc.map(c => `<a href="../../capcane/${c.slug}">${titluC(c)}</a>`).join(' · ')}</p>` : ''}
<p>${SITE ? '<a href="./">Toate lecțiile clasei a V-a</a>. ' : ''}<a href="${BAZA}fise/caiet-clasa-5.pdf">Caietul întreg în PDF</a> are încă opt exerciții pentru fiecare lecție, de lucrat pe hârtie.</p></div></section>
</main><footer><div class="wrap"><span>© 2026 isoscel</span><span>Progresul rămâne doar în acest browser.</span></div></footer>
<template id="iso">${curat(iso(''))}</template>
<script type="application/json" id="date">${JSON.stringify(date).replace(/</g, '\\u003c')}</script><script src="lectie.js"></script></body></html>`;
if (/ style="|undefined|NaN/.test(out)) fail('stil inline sau valoare lipsă în pagină');
if (SITE) {
  if (!areVideo && L.video !== false) fail('lecția nu are video randat');
  if (!/^VERDICT: APROBAT/m.test(fs.readFileSync(new URL(`lectii/${nr}/02-audit.md`, AICI), 'utf8')) || (areVideo && !/^QA: TRECUT$/m.test(fs.readFileSync(new URL(`lectii/${nr}/05-qa-video.md`, AICI), 'utf8')))) fail('lipsește APROBAT sau QA: TRECUT');
  fs.mkdirSync(new URL('video/', CURS), { recursive: true });
  fs.writeFileSync(new URL(`${nr}.html`, CURS), out);
  for (const f of ['lectie.css', 'lectie.js']) fs.copyFileSync(new URL(`pagini/${f}`, AICI), new URL(f, CURS));
  if (areVideo) {
    fs.copyFileSync(new URL(`lectii/${nr}/export/video-cu-voce.mp4`, AICI), new URL(`video/${nr}.mp4`, CURS));
    fs.copyFileSync(new URL(`lectii/${nr}/export/qa/scena-01.jpg`, AICI), new URL(`video/${nr}.jpg`, CURS));
  }
} else fs.writeFileSync(new URL(`pagini/${nr}.html`, AICI), out);
console.log(`${SITE ? 'site/curs/clasa-5' : 'pagini'}/${nr}.html: ${L.ex.length} exerciții × 2 variante, verificate`);
if (SITE) await import('./cuprins.mjs');
