// node cursuri/clasa-5/genereaza-test.mjs fractii → pagini/test-fractii.html (local); cu --site → site/curs/clasa-5/test-fractii.html, plus test.js și lectie.css.
// Pe site doar cu VERDICT: APROBAT în teste/<nume>/02-audit.md. Oprește la orice verificare calculată picată.
import fs from 'fs';
import { mk } from '../../fise/caiet-clasa-5/motor.mjs';
import { og } from './descrieri.mjs';
import { invitatie, vecine } from './invitatie.mjs';
const CAPS = await Promise.all([1, 2, 3, 4].map(async k => (await import(new URL(`../../fise/caiet-clasa-5/cap${k}.mjs`, import.meta.url))).default));
const AICI = new URL('./', import.meta.url), nume = process.argv[2] || 'fractii', SITE = process.argv.includes('--site');
const CURS = new URL('../../site/curs/clasa-5/', AICI), BAZA = SITE ? '../../' : '../../../site/';
const T = (await import(new URL(`teste/${nume}/test.mjs`, AICI))).default;
const fail = x => { console.error('EROARE: ' + x); process.exit(1); };
const curat = h => h.replace(/\(<span class="nb">/g, '<span class="nb">(').replace(/ style="[^"]*"/g, '');
const m = s => curat(mk(s));
const o = {}, arata = (r, tip) => { o[r] = m(tip === 'frac' || tip === 'mixt' ? `{${r}}` : r); };
T.itemi.forEach((it, i) => { if (it.v.length !== 3) fail(`itemul ${i + 1}: trebuie 3 variante`); it.v.forEach((x, k) => {
  const u = `itemul ${i + 1}.${k + 1}`;
  if (x.ok !== true) fail(u + ': verificarea calculată a picat');
  if (x.tip === 'alege') { if (x.o.length !== 4 || !x.o.includes(x.r) || new Set(x.o).size !== 4) fail(u + ': variantele nu sunt bune'); x.o.forEach(v => arata(v)); }
  else if (x.parti) x.parti.forEach(p => arata(p.r, p.tip)); else arata(x.r, x.tip);
  if (/1\/2\} \+ \{1\/4|1\/4\} \+ \{1\/2/.test(x.q + JSON.stringify(x.s))) fail(u + ': apare 1/2 + 1/4 (întrebarea clipului 012)');
  const tot = x.q + JSON.stringify(x.s) + JSON.stringify(x.o || []) + JSON.stringify(x.parti || []);
  (T.evita || []).forEach(re => { if (re.test(tot)) fail(`${u}: apare ${re} (întrebarea deschisă a unui clip)`); });
}); });
const date = { slug: T.slug, o, itemi: T.itemi.map(it => ({ p: it.p, v: it.v.map(({ ok, ...x }) => ({ ...x, q: m(x.q), s: x.s.map(p => p.map(m)), ...(x.parti ? { parti: x.parti.map(p => ({ ...p, q: m(p.q) })) } : {}) })) })) };
const TOATE = CAPS.flatMap(c => c.l), lec = n => TOATE[n - 1] && fs.existsSync(SITE ? new URL(`${n}.html`, CURS) : new URL(`lectii/${n}/lectie.mjs`, AICI)) ? { href: n + (SITE ? '' : '.html'), sus: `Lecția ${n}`, t: TOATE[n - 1].t } : null;
const DESC = `Test gratuit de matematică pentru clasa a V-a, ca la o evaluare: ${T.capitol}. Cu rezolvări și cu o recompensă stabilită de părinte.`;
const out = `<!DOCTYPE html>
<html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${T.titlu} · clasa a V-a · isoscel</title>
<meta name="description" content="${DESC}">
${SITE ? `${og(`${T.titlu} · clasa a V-a`, DESC, `curs/clasa-5/${T.slug}`, T.slug)}<link rel="canonical" href="https://isoscel.com/curs/clasa-5/${T.slug}">` : '<meta name="robots" content="noindex">'}<meta name="theme-color" content="#15171c">
<link rel="icon" type="image/png" href="${BAZA}img/favicon.png"><link rel="stylesheet" href="${BAZA}stil.css"><link rel="stylesheet" href="lectie.css"></head><body class="lectie">
<header class="board"><div class="wrap top"><a class="brand" href="${SITE ? BAZA : BAZA + 'index.html'}"><img src="${BAZA}img/logo.webp" alt="" width="40" height="40">isoscel</a>${SITE ? '<nav class="fir" aria-label="Unde ești"><a href="../">Cursuri</a> › <a href="./">Clasa a V-a</a></nav>' : '<span>Clasa a V-a</span>'}</div>
<div class="wrap titlu"><h1>${T.titlu}</h1><p>Lecțiile ${T.lectii[0]}–${T.lectii[1]} · ca la o evaluare · gratuit, fără cont</p></div></header>
<main>
<section class="lucru"><div class="ingust">
<div class="cutie" id="start"><noscript>Testul are nevoie de JavaScript.</noscript></div>
<div id="test" class="test" hidden></div><div id="rez" class="test" hidden></div>
</div></section>
<section class="paper"><div class="ingust"><div class="cutie" id="parinte"><h2>Pentru părinte: verifică un cod</h2>
<p>Copilul primește la final un cod. Scrie-l aici, pe telefonul tău, și vezi punctajul, încercarea și ziua. Un cod scris la întâmplare aproape sigur nu trece.</p>
<form id="verif" class="rand-f"><input id="codv" autocomplete="off" aria-label="Codul" placeholder="de exemplu 1A2B3-4C"><button class="go">Verifică</button></form><p id="codr" aria-live="polite"></p>
<p class="mic">Recompensa o stabiliți și o dați voi. Robux, V-Bucks și celelalte sunt mărcile proprietarilor lor; isoscel nu are nicio legătură cu ele și nu vinde nimic. Totul rămâne în acest browser: nu trimitem nicăieri nici recompensa, nici rezultatele.</p></div>
${invitatie(BAZA)}
${vecine(lec(T.lectii[1]), lec(T.lectii[1] + 1))}
<p>${SITE ? '<a href="./">Toate lecțiile clasei a V-a</a>. ' : ''}Recapitulează înainte: lecțiile ${Array.from({ length: T.lectii[1] - T.lectii[0] + 1 }, (_, i) => T.lectii[0] + i).map(n => `<a href="${n}${SITE ? '' : '.html'}">${n}</a>`).join(', ')}.</p></div></section>
</main><footer><div class="wrap"><span>© 2026 isoscel</span><span>Rezultatele rămân doar în acest browser.</span></div></footer>
<script type="application/json" id="date">${JSON.stringify(date).replace(/</g, '\\u003c')}</script><script src="test.js"></script></body></html>`;
if (/ style="|undefined|NaN/.test(out)) fail('stil inline sau valoare lipsă în pagină');
if (SITE) {
  if (!/^VERDICT: APROBAT/m.test(fs.readFileSync(new URL(`teste/${nume}/02-audit.md`, AICI), 'utf8'))) fail('lipsește VERDICT: APROBAT');
  fs.writeFileSync(new URL(`${T.slug}.html`, CURS), out);
  for (const f of ['lectie.css', 'test.js']) fs.copyFileSync(new URL(`pagini/${f}`, AICI), new URL(f, CURS));
} else fs.writeFileSync(new URL(`pagini/${T.slug}.html`, AICI), out);
console.log(`${SITE ? 'site/curs/clasa-5' : 'pagini'}/${T.slug}.html: ${T.itemi.length} itemi × 3 variante, verificate`);
