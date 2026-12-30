// node en/genereaza.mjs → site/evaluare-nationala/subiectul-1.html și subiectul-2.html (plus test-en.js, en.css). Doar cu VERDICT: APROBAT în en/<subiect>/02-audit.md.
import fs from 'fs';
import { og } from '../cursuri/clasa-5/descrieri.mjs';
import { invitatie } from '../cursuri/clasa-5/invitatie.mjs';
import T1 from './subiectul-1/test.mjs';
import T2 from './subiectul-2/test.mjs';
const AICI = new URL('./', import.meta.url), OUT = new URL('../site/evaluare-nationala/', AICI);
const HARTIE = (t, f) => `<h2>Vrei să lucrezi pe hârtie?</h2><p>${t}</p><p class="cta"><a class="btn btn-ink" href="/fise/${f}.pdf" download>Descarcă fișa PDF</a><a class="btn btn-alb" href="/capcane/">Capcane din clipuri</a></p>`;
const TESTE = [
  { T: T1, id: 'subiectul-1', nume: 'Subiectul I', alt: ['subiectul-2', 'Subiectul al II-lea', 'geometrie'], desc: 'Test online gratuit de tip Evaluarea Națională la matematică, Subiectul I: 6 itemi grilă, corectați pe loc, cu explicația fiecărei greșeli.', hartie: HARTIE('Fișa are alți 10 itemi de tipul celor din Subiectul I, cu rezolvări la final.', 'en-subiectul-1') },
  { T: T2, id: 'subiectul-2', nume: 'Subiectul al II-lea', alt: ['subiectul-1', 'Subiectul I', 'calcule, procente, diagrame'], desc: 'Test online gratuit de geometrie, ca la Subiectul al II-lea de la Evaluarea Națională: 6 itemi grilă cu figuri, corectați pe loc și explicați.', hartie: HARTIE('Fișa „Capcane de geometrie” are figuri de completat pentru clasele 6–8, cu rezolvări la final.', 'capcane-geometrie') },
];
const fail = m => { console.error('EROARE: ' + m); process.exit(1); };
for (const t of TESTE) if (!/^VERDICT: APROBAT/m.test(fs.readFileSync(new URL(`${t.id}/02-audit.md`, AICI), 'utf8'))) fail(`${t.id}: lipsește VERDICT: APROBAT`);
// Întrebările încă deschise din clipuri nu apar în test
const DESCHISE = [/40 − 2³/, /5 pixuri/, /12 : 3 · 2 =/, /20 : 2 · 5/, /5 \+ 5 · 2/, /[-−]2⁴/, /0,61/, /1⁵/, /3² · 3(?!\d)/, /2⁰ \+ 3⁰/, /\(10 − 4\)²/, /0,3²/, /√\(36 \+ 64\)/, /3 m²/];
const EXP = { '²': 2, '³': 3, '⁴': 4 };
const m = s => String(s).replace(/\{([^{}/]+)\/([^{}/]+)\}/g, '<span class="fr"><b>$1</b><i>$2</i></span>').replace(/[²³⁴]/g, e => `<sup class="put">${EXP[e]}</sup>`)
  .replace(/√\(([^)]+)\)/g, '√<span class="rad">$1</span>').replace(/√(\d+)/g, '√<span class="rad">$1</span>').replace(/(?<![a-zăâîșț])x(?![a-zăâîșț])/g, '<i>x</i>')
  .replace(/(\d|°|\)|<\/sup>|<\/span>) ([·:+−]) (?=[\d(<|])/g, '$1&nbsp;$2&nbsp;').replace(/(\d) (?=(?:kg|lei|de lei|cm)\b)/g, '$1&nbsp;');
const tabel = t => t && `<table class="rasp"><tr>${t.cap.map(x => `<th scope="col">${x}</th>`).join('')}</tr><tr>${t.l.map(x => `<td>${m(x)}</td>`).join('')}</tr></table>`;
const MAX = 40, Y = v => 240 - v * 5;
const diagrama = d => d && `<svg class="dia" width="520" height="290" viewBox="0 0 520 290" role="img" aria-label="${d.t}: ${d.l.map((x, i) => `${x} ${d.v[i]}`).join(', ')}"><text x="8" y="20" font-size="22" font-weight="600">${d.t}</text>${Array.from({ length: MAX / 5 + 1 }, (_, i) => i * 5).map(v => `<line x1="44" x2="512" y1="${Y(v)}" y2="${Y(v)}" stroke="${v ? '#cfdcee' : '#15171c'}" stroke-width="${v ? 1.5 : 2.5}"/><text x="36" y="${Y(v) + 7}" font-size="21" text-anchor="end">${v % 10 ? "" : v}</text>`).join('')}${d.v.map((v, i) => `<rect x="${70 + i * 113}" y="${Y(v)}" width="64" height="${v * 5}" fill="#1a5cff" stroke="#15171c" stroke-width="2"/><text x="${102 + i * 113}" y="268" font-size="21" text-anchor="middle">${d.l[i]}</text>`).join('')}</svg>`;
for (const { T, id, nume, alt, desc, hartie } of TESTE) {
const slug = `en-${id}`, fig = f => f && f.replace(/<text([^>]*)>([^<]*)'<\/text>/g, '<text$1>$2′</text>');
if (T.itemi.length !== 6) fail('trebuie 6 itemi');
const itemi = T.itemi.map((it, i) => { if (it.v.length !== 3) fail(`itemul ${i + 1}: trebuie 3 variante`); return { v: it.v.map((x, k) => {
  const u = `itemul ${i + 1}.${k + 1}`, gresite = x.o.filter(o => o !== x.r);
  if (x.ok !== true) fail(u + ': verificarea calculată a picat');
  if (x.o.length !== (x.dia ? 2 : 4) || new Set(x.o).size !== x.o.length || gresite.length !== x.o.length - 1) fail(u + ': variantele nu sunt bune');
  if (gresite.some(o => !x.w[o]) || Object.keys(x.w).length !== gresite.length) fail(u + ': fiecare răspuns greșit are nevoie de explicație');
  if (x.fig && x.figok !== true) fail(u + ': figura nu are măsurile din enunț');
  if (x.dia && x.dia.v.some(v => v % 5 || v > MAX)) fail(u + ': coloanele trebuie să cadă pe liniile diagramei');
  const tot = JSON.stringify({ ...x, fig: '' }); for (const r of DESCHISE) if (r.test(tot)) fail(`${u}: apare întrebarea deschisă a unui clip (${r})`);
  const link = x.link || it.link; if (link && !fs.existsSync(new URL('../site' + link[0] + '.html', AICI))) fail(`${u}: lipsește pagina ${link[0]}`);
  return { q: m(x.q), ...(x.q2 ? { q2: m(x.q2) } : {}), ...(x.tab ? { tab: tabel(x.tab) } : {}), ...(x.dia ? { dia: diagrama(x.dia) } : x.fig ? { dia: fig(x.fig) } : {}), o: x.o.map(m), r: x.o.indexOf(x.r), w: x.o.map(o => x.w[o] ? m(x.w[o]) : ''), s: x.s.map(p => p.map(m)), ...(link ? { link } : {}) };
}) }; });
const out = `<!DOCTYPE html>
<html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Test Evaluarea Națională la matematică: ${nume} · isoscel</title><meta name="description" content="${desc}">
${og(`Test Evaluarea Națională la matematică: ${nume}`, desc, `evaluare-nationala/${id}`, slug)}<link rel="canonical" href="https://isoscel.com/evaluare-nationala/${id}"><meta name="theme-color" content="#15171c"><link rel="icon" type="image/png" href="/img/favicon.png"><link rel="stylesheet" href="/stil.css"><link rel="stylesheet" href="/curs/clasa-5/lectie.css"><link rel="stylesheet" href="en.css"></head><body class="lectie">
<header class="board"><div class="wrap top"><a class="brand" href="/"><img src="/img/logo.webp" alt="" width="40" height="40">isoscel</a><nav class="fir" aria-label="Unde ești"><a href="/">Acasă</a> › <a href="/#en">EN 2027</a></nav></div>
<div class="wrap titlu"><h1>Test: ${nume}</h1><p>Evaluarea Națională, clasa a VIII-a · 6 itemi · gratuit, fără cont</p></div></header>
<main><section class="lucru"><div class="ingust"><div class="cutie" id="start"><noscript>Testul are nevoie de JavaScript. Pentru lucru pe hârtie, ai fișa PDF de mai jos.</noscript></div>
<div id="test" class="test" hidden></div><div id="rez" class="test" hidden></div></div></section>
<section class="paper"><div class="ingust"><h2>Celălalt test</h2><p><a class="btn btn-ink" href="/evaluare-nationala/${alt[0]}">${alt[1]}: ${alt[2]}</a></p>${hartie}
<p class="mic">Testul e făcut de isoscel, cu numere noi, după forma ${id === 'subiectul-1' ? 'Subiectului I' : 'Subiectului al II-lea'}. Nu e un subiect oficial. După el, exersează și pe modelul publicat de minister.</p>
${invitatie('/')}</div></section>
</main><footer><div class="wrap"><span>© 2026 isoscel</span><span>Punctajul rămâne doar în acest browser. <a href="/confidentialitate">Confidențialitate</a></span></div></footer>
<script type="application/json" id="date">${JSON.stringify({ slug, itemi }).replace(/</g, '\\u003c')}</script><script src="test-en.js"></script></body></html>`;
if (/ style="|undefined|NaN/.test(out)) fail('stil inline sau valoare lipsă în pagină');
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(new URL(`${id}.html`, OUT), out);
console.log(`evaluare-nationala/${id}.html: 6 itemi × 3 variante, verificate; literele: ` + [0, 1, 2].map(k => itemi.map(i => 'abcd'[i.v[k].r]).join('')).join(' '));
}
for (const f of ['test-en.js', 'en.css']) fs.copyFileSync(new URL(f, AICI), new URL(f, OUT));
await import('../cursuri/clasa-5/cuprins.mjs');
