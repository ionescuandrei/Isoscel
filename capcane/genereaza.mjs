// node capcane/genereaza.mjs → site/capcane/index.html, câte o pagină pentru fiecare clip din clipuri.mjs, miniaturile și imaginile pentru linkuri.
// Se oprește dacă pică un calcul, dacă lipsește auditul sau dacă apare întrebarea încă deschisă a unui clip. Clipurile cu data `public` în viitor sunt sărite.
import fs from 'fs';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import { launch } from '../recorder/browser.mjs';
import CLIPURI from './clipuri.mjs';
import { invitatie } from '../cursuri/clasa-5/invitatie.mjs';
const AICI = new URL('./', import.meta.url), RAD = new URL('../', AICI), SITE = new URL('site/', RAD), OUT = new URL('capcane/', SITE), cale = u => fileURLToPath(u);
const fail = m => { console.error('EROARE: ' + m); process.exit(1); };
const citeste = f => fs.readFileSync(new URL(f, RAD), 'utf8');
if (!/^VERDICT: APROBAT/m.test(citeste('capcane/02-audit.md'))) fail('capcane/02-audit.md nu are VERDICT: APROBAT');
// Întrebările de la finalul clipurilor, încă deschise în comentarii
const DESCHISE = [/3, 4 și 7/, /romb/i, /12 : 3 · 2/, /[-−]2⁴/, /40 − 2³/, /5 pixuri/, /8 : (\{1\/4\}|0,25)/, /0,5 · 0,2|0,2 · 0,5/, /\{1\/2\} \+ \{1\/4\}|\{1\/4\} \+ \{1\/2\}/, /0,61/, /1⁵/, /3² · 3/, /\{2\/3\}.{0,25}\{3\/4\}/, /20 : 2 · 5/, /5 \+ 5 · 2/,
  /2⁰ \+ 3⁰/, /(?<!\d)3 m²/, /\(10 − 4\)²/, /0,3²/, /2 h 15 min/, /3² \+ 3² \+ 3²/, /√\(36 \+ 64\)/];
const EXP = { '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁸': 8 }; // Lexend nu are toți exponenții ca semne, deci îi desenăm cu <sup>
const m = s => s.replace(/\[(.+?)\]/g, '<span class="nb">$1</span>').replace(/[²³⁴⁵⁶⁸]/g, e => `<sup class="put">${EXP[e]}</sup>`).replace(/~(.+?)~/g, '<s class="gresit">$1</s>').replace(/\{(\d+)\/(\d+)\}/g, '<span class="fr"><b>$1</b><i>$2</i></span>')
  .replace(/(\d|°|<\/span>|<\/sup>) ([·:=+−]) (?=\d|<)/g, '$1&nbsp;$2 ').replace(/([·:+−]) (?=\d|<span)/g, '$1&nbsp;').replace(/(\d) (?=(?:cm|kg|lei)\b)/g, '$1&nbsp;').replace(/(\d) (?=\d{3})/g, '$1&nbsp;');
const expr = s => `<span class="nb">${m(s).replace(/ /g, '&nbsp;').replace(/&nbsp;class/g, ' class')}</span>`;
const text = c => c.titlu.replace(/[[\]]/g, '').replace(/\{(.+?)\}/g, '$1');
const GRUPURI = ['Calcule', 'Fracții și zecimale', 'Geometrie', 'Tip Evaluarea Națională'];
const acum = new Date(), pub = CLIPURI.filter(c => new Date(c.public.replace(' ', 'T')) <= acum);
for (const c of pub) {
  const u = `clipul ${c.nr}`;
  if (c.ex.length !== 3) fail(`${u}: trebuie 3 exerciții`);
  c.ex.forEach((x, i) => { if (x.ok !== true) fail(`${u}, exercițiul ${i + 1}: verificarea calculată a picat`); });
  if (!/^VERDICT: APROBAT/m.test(citeste(`clipuri/${c.dosar}/02-audit.md`))) fail(`${u}: clipul nu are audit aprobat`);
  if (!GRUPURI.includes(c.grup) || !(c.lectie || c.fisa)) fail(`${u}: lipsește grupul sau linkul spre lecție ori fișă`);
  for (const f of [`video/${c.nr}.mp4`, `coperte/${c.nr}.jpg`, c.lectie && `curs/clasa-5/${c.lectie[0]}.html`, c.test && `curs/clasa-5/${c.test[0]}.html`, c.fisa && `fise/${c.fisa[0]}.pdf`].filter(Boolean)) if (!fs.existsSync(new URL(f, SITE))) fail(`${u}: lipsește site/${f}`);
  if (c.lectie && !fs.readFileSync(new URL(`curs/clasa-5/${c.lectie[0]}.html`, SITE), 'utf8').includes(`<h1>${c.lectie[1]}</h1>`)) fail(`${u}: titlul lecției nu se potrivește`);
  const tot = JSON.stringify(c); if (c.evita?.test(tot)) fail(`${u}: apare întrebarea lui deschisă`); for (const r of DESCHISE) if (r.test(tot)) fail(`${u}: apare o întrebare încă deschisă (${r})`);
}
const pagina = (titlu, desc, canon, img, fir, cap, corp) => `<!DOCTYPE html>
<html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titlu} · isoscel</title><meta name="description" content="${desc}">
<meta property="og:title" content="${titlu}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:url" content="https://isoscel.com/${canon}"><meta property="og:image" content="https://isoscel.com/${img}"><meta property="og:locale" content="ro_RO"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="https://isoscel.com/${canon}"><meta name="theme-color" content="#15171c"><link rel="icon" type="image/png" href="/img/favicon.png"><link rel="stylesheet" href="/stil.css"><link rel="stylesheet" href="/curs/clasa-5/lectie.css"><link rel="stylesheet" href="/capcane/capcane.css"></head><body class="lectie">
<header class="board"><div class="wrap top"><a class="brand" href="/"><img src="/img/logo.webp" alt="" width="40" height="40">isoscel</a><nav class="fir" aria-label="Unde ești">${fir}</nav></div>
<div class="wrap titlu">${cap}</div></header>
<main>${corp}</main>
<footer><div class="wrap"><span>© 2026 isoscel</span><span><a href="/confidentialitate">Confidențialitate</a></span></div></footer></body></html>`;
const card = c => `<li><a href="/capcane/${c.slug}"><img src="/img/capcane/${c.nr}.jpg" alt="" width="480" height="600" loading="lazy"><span class="ce"><small>${c.tema} · ${c.clasa}</small><strong>${m(c.titlu)}</strong></span></a></li>`;
fs.mkdirSync(OUT, { recursive: true });
pub.forEach((c, i) => {
  const rest = [...pub.slice(i + 1), ...pub.slice(0, i)], alte = [...rest.filter(x => x.grup === c.grup), ...rest.filter(x => x.grup !== c.grup)].slice(0, 2);
  fs.writeFileSync(new URL(`${c.slug}.html`, OUT), pagina(text(c), c.desc, `capcane/${c.slug}`, `img/og/capcana-${c.nr}.jpg`, '<a href="/">Acasă</a> › <a href="/capcane/">Capcane</a>',
    `<h1>${m(c.titlu)}</h1><p>${c.tema} · ${c.clasa}</p>`,
    `<section class="paper"><div class="wrap doua clip"><div><video src="/video/${c.nr}.mp4" poster="/coperte/${c.nr}.jpg" controls playsinline preload="metadata" aria-label="Clipul: ${text(c)}"></video><p class="mic">La finalul clipului e o întrebare nouă. Scrie răspunsul pe <a href="https://www.tiktok.com/@isoscel.mate" rel="noopener">TikTok</a>, în comentarii.</p></div>
<div class="expl"><div class="cutie"><h2>Capcana</h2>${c.gresit ? `<p class="mare">${m(c.gresit)}</p>` : ''}${c.capcana.map(p => `<p>${m(p)}</p>`).join('')}</div>
<div class="cutie"><h2>Cum e corect</h2><p class="mare">${m(c.corect)}</p>${c.explicatie.map(p => `<p>${m(p)}</p>`).join('')}</div>
<div class="rule"><p><strong>De ținut minte:</strong> ${m(c.regula)}</p></div></div></div></section>
<section class="lucru"><div class="ingust"><h2>Acum tu</h2><p>Rezolvă pe hârtie, apoi deschide răspunsul.</p>${c.ex.map((x, k) => `<details class="cutie"><summary><span>${k + 1}. ${m(x.q)}</span><small>Vezi răspunsul</small></summary><p><strong>${m(x.r)}</strong></p><p>${m(x.z)}</p></details>`).join('')}</div></section>
<section><div class="ingust"><h2>Vrei să exersezi mai mult?</h2><p>${c.lectie ? 'Lecția are un alt clip, teoria și exerciții care îți arată unde ai greșit.' : 'Fișa în PDF are alte exerciții cu aceeași capcană, cu rezolvări la final.'} Gratuit, fără cont.</p><p class="cta">${[c.lectie && [`/curs/clasa-5/${c.lectie[0]}`, `Lecția ${c.lectie[0]}: ${c.lectie[1]}`], c.test && [`/curs/clasa-5/${c.test[0]}`, `Test: ${c.test[1]}`], c.fisa && [`/fise/${c.fisa[0]}.pdf`, `Fișa PDF: ${c.fisa[1]}`]].filter(Boolean).map(([h, t], k) => `<a class="btn ${k ? 'btn-alb' : 'btn-ink'}" href="${h}"${h.endsWith('.pdf') ? ' download' : ''}>${t}</a>`).join('')}</p></div></section>
<div class="ingust">${invitatie('/')}</div>
${alte.length ? `<section class="paper"><div class="wrap"><h2>Alte capcane</h2><ul class="capc">${alte.map(card).join('')}</ul><p><a href="/capcane/">Toate capcanele</a></p></div></section>` : ''}`));
});
fs.writeFileSync(new URL('index.html', OUT), pagina('Capcane de matematică', 'Greșelile de matematică din clipurile isoscel, explicate pe scurt: clipul, regula corectă și exerciții rezolvate. Gratuit, pentru gimnaziu.', 'capcane/', 'img/og.jpg', '<a href="/">Acasă</a> › Capcane',
  '<h1>Capcane de matematică</h1><p>Ai văzut clipul? Aici găsești explicația, regula și trei exerciții noi pentru fiecare capcană.</p>',
  `<section class="paper"><div class="wrap">${GRUPURI.map(t => [t, pub.filter(c => c.grup === t)]).filter(([, l]) => l.length).map(([t, l]) => `<h2>${t}</h2><ul class="capc">${l.map(card).join('')}</ul>`).join('')}${invitatie('/')}</div></section>`));
fs.copyFileSync(new URL('capcane.css', AICI), new URL('capcane.css', OUT));
// Miniaturile (din copertă) și imaginile pentru linkuri
fs.mkdirSync(new URL('img/capcane/', SITE), { recursive: true });
const ff = cale(new URL('recorder/node_modules/ffmpeg-static/ffmpeg.exe', RAD));
for (const c of pub) execFileSync(ff, ['-v', 'error', '-y', '-i', cale(new URL(`coperte/${c.nr}.jpg`, SITE)), '-vf', 'crop=1080:1350:0:290,scale=480:600', '-q:v', '5', cale(new URL(`img/capcane/${c.nr}.jpg`, SITE))]);
const fontCss = fs.readFileSync(new URL('stil.css', SITE), 'utf8').match(/@font-face\{[^}]+\}/g).join('').replace(/url\(([^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${fs.readFileSync(new URL(f, SITE)).toString('base64')})`);
const b = await launch(), g = await b.newPage();
await g.setViewport({ width: 1200, height: 630 });
for (const c of pub) {
  await g.setContent(`<style>${fontCss}:root{--ink:#15171c;--red:#d7301f}${fs.readFileSync(new URL('capcane.css', AICI), 'utf8')}*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;padding:56px 64px;font-family:Lexend;color:#15171c;background:#fdfdfb linear-gradient(#cfdcee 1.5px,transparent 1.5px) 0 0/60px 60px;display:flex;flex-direction:column;align-items:center;justify-content:space-between}
.nb{white-space:nowrap}.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.1}.fr b,.fr i{font-style:normal;font-weight:800;padding:0 .15em}.fr b{border-bottom:.08em solid}
.e{font-weight:800}.t{background:#15171c;color:#fff;border-radius:99px;padding:14px 34px;font-size:38px;font-weight:800}.j{display:flex;justify-content:space-between;width:100%;font-size:34px;font-weight:800;align-items:center}.j span+span{background:#ffd92e;border-radius:12px;padding:12px 26px;font-size:30px}</style><div class="t">${c.og?.[0] || 'De ce e greșit?'}</div><div class="e" id="e">${expr(c.og?.[1] || c.gresit)}</div><div class="j"><span>isoscel.com</span><span>Clip + exerciții · gratuit</span></div>`);
  await g.evaluate(async () => { await document.fonts.ready; const e = document.getElementById('e'); let s = 180; do e.style.fontSize = (s -= 4) + 'px'; while (e.offsetWidth > 1040 || e.offsetHeight > 330); });
  await g.screenshot({ path: cale(new URL(`img/og/capcana-${c.nr}.jpg`, SITE)), type: 'jpeg', quality: 82 });
}
await b.close();
// Lecțiile legate de capcane (linkul „Capcana din clip”), cuprinsul și sitemap-ul
for (const nr of new Set(pub.filter(c => c.lectie).map(c => c.lectie[0]))) execFileSync(process.execPath, [cale(new URL('cursuri/clasa-5/genereaza.mjs', RAD)), String(nr), '--site'], { stdio: ['ignore', 'ignore', 'inherit'] });
console.log(`capcane: ${pub.length} pagini (${pub.map(c => c.nr).join(', ')}); ${CLIPURI.length - pub.length} așteaptă publicarea`);
