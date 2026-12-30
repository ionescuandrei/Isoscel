// Paginile de cuprins de pe site: site/curs/index.html (Cursuri) și site/curs/clasa-5/index.html (clasa a V-a).
// Le scrie genereaza.mjs --site după fiecare lecție, ca lista lecțiilor publicate să nu rămână în urmă.
// Tot aici se scrie site/sitemap.xml.
// O lecție e „publicată” dacă există site/curs/clasa-5/NN.html.
import fs from 'fs';
import { og } from './descrieri.mjs';
const AICI = new URL('./', import.meta.url), CURS = new URL('../../site/curs/', AICI), CLASA = new URL('clasa-5/', CURS);
const cap = await Promise.all([1, 2, 3, 4].map(async k => (await import(new URL(`../../fise/caiet-clasa-5/cap${k}.mjs`, AICI))).default));
let n = 0;
const lectii = cap.map(c => ({ t: c.t, l: c.l.map(x => ({ nr: ++n, t: x.t })) }));
const pub = lectii.flatMap(c => c.l).filter(x => fs.existsSync(new URL(`${x.nr}.html`, CLASA)));
// Testele de final ale capitolelor: apar în cuprins după capitolul lor, dacă pagina există pe site.
const TESTE = { 0: { slug: 'test-naturale', t: 'Testul de final: Numere naturale' }, 1: { slug: 'test-fractii', t: 'Testul de final: Fracții ordinare' }, 2: { slug: 'test-zecimale', t: 'Testul de final: Fracții zecimale și date' }, 3: { slug: 'test-geometrie', t: 'Testul de final: Geometrie și unități de măsură' } };
const test = k => TESTE[k] && fs.existsSync(new URL(`${TESTE[k].slug}.html`, CLASA)) ? `<p><a class="btn btn-ink" href="${TESTE[k].slug}">${TESTE[k].t}</a></p><p class="note">10 itemi, ca la o evaluare, cu rezolvări după predare. Părintele poate pune o recompensă.</p>` : '';
// Capitolele cu toate lecțiile publicate, pentru textul de pe pagina „Cursuri”
const gata = lectii.filter(c => c.l.every(x => pub.includes(x))).map(c => c.t);
const toate = pub.length === n;
const ram = x => x === 1 ? '1 lecție' : `${x} lecții`;
const pagina = (baza, titlu, desc, canon, img, fir, cap, corp) => `<!DOCTYPE html>
<html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titlu} · isoscel</title><meta name="description" content="${desc}">
${og(titlu, desc, canon, img)}<link rel="canonical" href="https://isoscel.com/${canon}">
<meta name="theme-color" content="#15171c"><link rel="icon" type="image/png" href="${baza}img/favicon.png"><link rel="stylesheet" href="${baza}stil.css"><link rel="stylesheet" href="${baza}curs/curs.css"></head><body>
<header class="board"><div class="wrap top"><a class="brand" href="${baza}"><img src="${baza}img/logo.webp" alt="" width="40" height="40">isoscel</a>${fir}</div>
<div class="wrap titlu">${cap}</div></header>
<main>${corp}</main>
<footer><div class="wrap"><span>© 2026 isoscel</span><span><a href="${baza}confidentialitate">Confidențialitate</a> · Font: Lexend (<a href="${baza}fonts/OFL.txt">SIL Open Font License</a>)</span></div></footer></body></html>`;

const cursuri = pagina('../', 'Cursuri online', 'Cursuri online gratuite de matematică, fără cont: clipuri scurte, teorie pe înțeles și exerciții care îți explică greșeala.', 'curs/', 'cursuri', '<nav class="fir" aria-label="Unde ești"><a href="../">Acasă</a> › Cursuri</nav>',
  '<h1>Cursuri online</h1><p>Lecții gratuite, fără cont: un clip scurt, teoria pe înțeles și exerciții care îți arată unde ai greșit.</p>',
  `<section class="paper"><div class="wrap"><div class="grid">
  <article class="card"><span class="tag tag-blue">Clasa a V-a</span><h3>Matematica lui Iso și Zero</h3>
  <p>Toată materia clasei a V-a, în ${n} de lecții cu video și exerciții${toate ? ', plus câte un test la finalul fiecărui capitol' : ''}. ${toate ? '' : gata.length ? `${gata.length === 1 ? 'Este online capitolul' : 'Sunt online capitolele'} ${gata.map(t => `„${t}”`).join(gata.length === 2 ? ' și ' : ', ')}; celelalte urmează.` : 'Le publicăm pe rând.'}</p>
  <div class="foot"><span class="meta">${toate ? `${n} de lecții` : `${ram(pub.length)} din ${n}`} · gratuit</span><a class="btn btn-ink" href="clasa-5/">Vezi lecțiile</a></div></article>
</div><p class="note">Pentru clasele 6–8 și pentru Evaluarea Națională găsești deocamdată <a href="../#fise">fișele gratuite în PDF</a> și testele pentru <a href="/evaluare-nationala/subiectul-1">Subiectul I</a> și <a href="/evaluare-nationala/subiectul-2">Subiectul al II-lea</a>.</p></div></section>`);

// Pașii stau sub listă: pe telefon, lista lecțiilor trebuie să se vadă din primul ecran.
const CUM = `<section class="paper"><div class="wrap"><h2>Cum lucrezi o lecție</h2><ol class="steps">
  <li><h3>Vezi clipul</h3><p>Are în jur de un minut. Încearcă să răspunzi la întrebare înainte de explicație.</p></li>
  <li><h3>Înțelege regula</h3><p>Teoria e scurtă, cu desene și cu capcana în care cade Zero.</p></li>
  <li><h3>Exersează</h3><p>Întâi cinci exerciții rezolvate pas cu pas, apoi cinci de lucrat. Dacă greșești, îți arătăm unde și primești unul asemănător.</p></li></ol></div></section>`;
const clasa = pagina('../../', 'Clasa a V-a · cursuri online', `Toată matematica de clasa a V-a, gratuit: ${n} de lecții cu video, teorie și exerciții care îți explică greșeala, plus teste de capitol.`, 'curs/clasa-5/', 'clasa-5', '<nav class="fir" aria-label="Unde ești"><a href="../">Cursuri</a> › Clasa a V-a</nav>',
  `<h1>Clasa a V-a</h1><p>${n} de lecții cu Iso și Zero, după programa școlară. Fiecare are video, teorie și exerciții.${toate ? ' Alege lecția la care ești acum la școală.' : ` Publicate până acum: ${ram(pub.length)}.`}</p>`,
  `<section class="harta" id="harta" hidden></section><section><div class="wrap">${lectii.map((c, k) => `<h2 id="cap-${k + 1}">${c.t}</h2><ol class="cuprins">${c.l.map(x => pub.includes(x)
    ? `<li class="pub"><b>${x.nr}</b><span><a href="${x.nr}">${x.t}</a></span></li>`
    : `<li><b>${x.nr}</b><span>${x.t}<small>în pregătire</small></span></li>`).join('')}</ol>${test(k)}`).join('')}
<p class="note">Vrei să lucrezi și pe hârtie? <a href="../../fise/caiet-clasa-5.pdf">Caietul în PDF</a> are toată materia, cu 296 de exerciții și răspunsuri.</p>
<p class="note"><b>Ești părinte?</b> O dată pe săptămână, un e-mail scurt cu greșeala de matematică a săptămânii și trei întrebări de pus copilului. <a href="../../parinti/">Abonează-te gratuit</a></p></div></section>
${CUM}
<section class="paper" id="capcane" hidden></section><script src="progres.js"></script>`);

fs.mkdirSync(CLASA, { recursive: true });
fs.writeFileSync(new URL('index.html', CURS), cursuri);
fs.writeFileSync(new URL('index.html', CLASA), clasa);
fs.copyFileSync(new URL('pagini/curs.css', AICI), new URL('curs.css', CURS));
fs.copyFileSync(new URL('pagini/progres.js', AICI), new URL('progres.js', CLASA));
const URLURI = ['', 'curs/', 'curs/clasa-5/', ...pub.map(x => `curs/clasa-5/${x.nr}`), ...Object.values(TESTE).filter(t => fs.existsSync(new URL(`${t.slug}.html`, CLASA))).map(t => `curs/clasa-5/${t.slug}`), ...(fs.existsSync(new URL('../capcane/index.html', CURS)) ? fs.readdirSync(new URL('../capcane/', CURS)).filter(f => f.endsWith('.html')).map(f => `capcane/${f === 'index.html' ? '' : f.slice(0, -5)}`).sort() : []), ...(fs.existsSync(new URL('../evaluare-nationala/subiectul-1.html', CURS)) ? ['evaluare-nationala/subiectul-1'] : []), ...(fs.existsSync(new URL('../evaluare-nationala/subiectul-2.html', CURS)) ? ['evaluare-nationala/subiectul-2'] : []), ...(fs.existsSync(new URL('../test.html', CURS)) ? ['test'] : []), ...(fs.existsSync(new URL('../parinti/index.html', CURS)) ? ['parinti/'] : []), 'confidentialitate'];
fs.writeFileSync(new URL('../sitemap.xml', CURS), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${URLURI.map(u => `<url><loc>https://isoscel.com/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`cuprins: ${pub.length} din ${n} lecții publicate (${pub.map(x => x.nr).join(', ')})`);
