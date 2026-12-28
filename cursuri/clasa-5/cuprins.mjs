// Paginile de cuprins de pe site: site/curs/index.html (Cursuri) și site/curs/clasa-5/index.html (clasa a V-a).
// Le scrie genereaza.mjs --site după fiecare lecție, ca lista lecțiilor publicate să nu rămână în urmă.
// O lecție e „publicată” dacă există site/curs/clasa-5/NN.html.
import fs from 'fs';
const AICI = new URL('./', import.meta.url), CURS = new URL('../../site/curs/', AICI), CLASA = new URL('clasa-5/', CURS);
const cap = await Promise.all([1, 2, 3, 4].map(async k => (await import(new URL(`../../fise/caiet-clasa-5/cap${k}.mjs`, AICI))).default));
let n = 0;
const lectii = cap.map(c => ({ t: c.t, l: c.l.map(x => ({ nr: ++n, t: x.t })) }));
const pub = lectii.flatMap(c => c.l).filter(x => fs.existsSync(new URL(`${x.nr}.html`, CLASA)));
// Testele de final ale capitolelor: apar în cuprins după capitolul lor, dacă pagina există pe site.
const TESTE = { 0: { slug: 'test-naturale', t: 'Testul de final: Numere naturale' }, 1: { slug: 'test-fractii', t: 'Testul de final: Fracții ordinare' } };
const test = k => TESTE[k] && fs.existsSync(new URL(`${TESTE[k].slug}.html`, CLASA)) ? `<p><a class="btn btn-ink" href="${TESTE[k].slug}">${TESTE[k].t}</a></p><p class="note">10 itemi, ca la o evaluare, cu rezolvări după predare. Părintele poate pune o recompensă.</p>` : '';
// Capitolele cu toate lecțiile publicate, pentru textul de pe pagina „Cursuri”
const gata = lectii.filter(c => c.l.every(x => pub.includes(x))).map(c => c.t);
const ram = x => x === 1 ? '1 lecție' : `${x} lecții`;
const pagina = (baza, titlu, desc, canon, fir, cap, corp) => `<!DOCTYPE html>
<html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titlu} · isoscel</title><meta name="description" content="${desc}"><link rel="canonical" href="https://isoscel.com/${canon}">
<meta name="theme-color" content="#15171c"><link rel="icon" type="image/png" href="${baza}img/favicon.png"><link rel="stylesheet" href="${baza}stil.css"><link rel="stylesheet" href="${baza}curs/curs.css"></head><body>
<header class="board"><div class="wrap top"><a class="brand" href="${baza}"><img src="${baza}img/logo.webp" alt="" width="40" height="40">isoscel</a>${fir}</div>
<div class="wrap titlu">${cap}</div></header>
<main>${corp}</main>
<footer><div class="wrap"><span>© 2026 isoscel</span><span><a href="${baza}confidentialitate">Confidențialitate</a> · Font: Lexend (<a href="${baza}fonts/OFL.txt">SIL Open Font License</a>)</span></div></footer></body></html>`;

const cursuri = pagina('../', 'Cursuri online', 'Cursuri online gratuite de matematică, fără cont: clipuri scurte, teorie pe înțeles și exerciții care îți explică greșeala.', 'curs/', '<nav class="fir" aria-label="Unde ești"><a href="../">Acasă</a> › Cursuri</nav>',
  '<h1>Cursuri online</h1><p>Lecții gratuite, fără cont: un clip scurt, teoria pe înțeles și exerciții care îți arată unde ai greșit.</p>',
  `<section class="paper"><div class="wrap"><div class="grid">
  <article class="card"><span class="tag tag-blue">Clasa a V-a</span><h3>Matematica lui Iso și Zero</h3>
  <p>Toată materia clasei a V-a, în ${n} de lecții. ${gata.length ? `${gata.length === 1 ? 'Este online capitolul' : 'Sunt online capitolele'} ${gata.map(t => `„${t}”`).join(gata.length === 2 ? ' și ' : ', ')}; celelalte urmează.` : 'Le publicăm pe rând.'}</p>
  <div class="foot"><span class="meta">${ram(pub.length)} din ${n} · gratuit</span><a class="btn btn-ink" href="clasa-5/">Vezi lecțiile</a></div></article>
</div><p class="note">Pentru clasele 6–8 și pentru Evaluarea Națională găsești deocamdată <a href="../#fise">fișele gratuite în PDF</a>.</p></div></section>`);

const clasa = pagina('../../', 'Clasa a V-a · cursuri online', 'Lecții online gratuite de matematică pentru clasa a V-a: clip, teorie și exerciții care îți explică greșeala.', 'curs/clasa-5/', '<nav class="fir" aria-label="Unde ești"><a href="../">Cursuri</a> › Clasa a V-a</nav>',
  `<h1>Clasa a V-a</h1><p>${n} de lecții după programa clasei a V-a, cu Iso și Zero. Publicate până acum: ${ram(pub.length)}.</p>`,
  `<section class="harta" id="harta" hidden></section><section class="paper"><div class="wrap"><h2>Cum lucrezi o lecție</h2><ol class="steps">
  <li><h3>Vezi clipul sau citește ideea</h3><p>Clipul are în jur de un minut; unele lecții au doar teorie. Încearcă să răspunzi la întrebare înainte de explicație.</p></li>
  <li><h3>Înțelege regula</h3><p>Teoria e scurtă, cu desene și cu capcana în care cade Zero.</p></li>
  <li><h3>Exersează</h3><p>Întâi cinci exerciții rezolvate pas cu pas, apoi cinci de lucrat. Dacă greșești, îți arătăm unde și primești unul asemănător.</p></li></ol></div></section>
<section><div class="wrap">${lectii.map((c, k) => `<h2>${c.t}</h2><ol class="cuprins">${c.l.map(x => pub.includes(x)
    ? `<li class="pub"><b>${x.nr}</b><span><a href="${x.nr}">${x.t}</a></span></li>`
    : `<li><b>${x.nr}</b><span>${x.t}<small>în pregătire</small></span></li>`).join('')}</ol>${test(k)}`).join('')}
<p class="note">Până apar toate lecțiile online, <a href="../../fise/caiet-clasa-5.pdf">caietul în PDF</a> are toată materia, cu 296 de exerciții și răspunsuri.</p>
<p class="note"><b>Ești părinte?</b> O dată pe săptămână, un e-mail scurt cu greșeala de matematică a săptămânii și trei întrebări de pus copilului. <a href="../../parinti/">Abonează-te gratuit</a></p></div></section>
<section class="paper" id="capcane" hidden></section><script src="progres.js"></script>`);

fs.mkdirSync(CLASA, { recursive: true });
fs.writeFileSync(new URL('index.html', CURS), cursuri);
fs.writeFileSync(new URL('index.html', CLASA), clasa);
fs.copyFileSync(new URL('pagini/curs.css', AICI), new URL('curs.css', CURS));
fs.copyFileSync(new URL('pagini/progres.js', AICI), new URL('progres.js', CLASA));
console.log(`cuprins: ${pub.length} din ${n} lecții publicate (${pub.map(x => x.nr).join(', ')})`);
