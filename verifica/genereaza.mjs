// node verifica/genereaza.mjs → site/verifica/<nr>.html pentru fiecare întrebare din intrebari.mjs, plus adresele scurte /<nr> și /0<nr> din site/_redirects.
// Cu --proba <dosar>: copiază site-ul (fără video) în <dosar> și scrie acolo toate paginile, și pe cele cu `asteapta: true`; site/ rămâne neatins.
// O pagină intră în site/ doar odată cu publicarea: altfel meta.mjs pune în descrieri o adresă care nu merge încă.
// Se oprește dacă pică o probă, dacă lipsește un audit sau dacă întrebarea nu e cea din 01-script.md.
import fs from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import TOATE from './intrebari.mjs';
import CAPCANE from '../capcane/clipuri.mjs';
const AICI = new URL('./', import.meta.url), RAD = new URL('../', AICI), SURSA = new URL('site/', RAD), iP = process.argv.indexOf('--proba'), SITE = iP > 0 ? pathToFileURL(resolve(process.argv[iP + 1]) + '/') : SURSA, Q = TOATE.filter(q => iP > 0 || !q.asteapta), OUT = new URL('verifica/', SITE);
const fail = m => { console.error('EROARE: ' + m); process.exit(1); };
const citeste = f => fs.readFileSync(new URL(f, RAD), 'utf8');
if (!/^VERDICT: APROBAT/m.test(citeste('verifica/02-audit.md'))) fail('verifica/02-audit.md nu are VERDICT: APROBAT');
const m = s => s.replace(/\[(.+?)\]/g, '<span class="nb">$1</span>').replace(/\{(\d+)\/(\d+)\}/g, '<span class="fr"><b>$1</b><i>$2</i></span>').replace(/ ([·:=+−]) (?=[\d(a√<])/g, '&nbsp;$1 ').replace(/([·:=+−]) (?=[\d(a<])/g, '$1&nbsp;');
const simplu = s => s.replace(/[[\]]/g, '').replace(/\{(.+?)\}/g, '$1');
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
if (iP > 0) fs.cpSync(SURSA, SITE, { recursive: true, filter: f => !/[\\/]video$/.test(f) });
for (const q of Q) {
  const u = `clipul ${q.nr}`;
  if (q.proba !== true) fail(`${u}: proba calculată a picat`);
  if (!/^VERDICT: APROBAT/m.test(citeste(`clipuri/${q.dosar}/02-audit.md`))) fail(`${u}: clipul nu are audit aprobat`);
  // Expresia trebuie să fie chiar cea de pe ecran
  const expr = q.expr ?? simplu(q.intreb).replace(/^(Cât face|Care e mai mare:) /, '').replace(/\?$/, '').split(' sau '), script = citeste(`clipuri/${q.dosar}/01-script.md`);
  if (!expr.every(x => script.split('## Întrebarea de final')[1].includes(x))) fail(`${u}: „${expr}” nu e întrebarea din script`);
  if (q.tip === 'alege' && !(q.optiuni.includes(q.ok) && q.capcane.every(c => q.optiuni.includes(c[0])) && q.optiuni.length === q.capcane.length + 1)) fail(`${u}: opțiuni nepotrivite`);
  for (const [h] of q.linkuri) if (!fs.existsSync(new URL('.' + h + '.html', SITE))) fail(`${u}: lipsește ${h}`);
  const cap = CAPCANE.find(c => +c.nr === q.nr), linkuri = [...(cap && fs.existsSync(new URL(`capcane/${cap.slug}.html`, SITE)) ? [[`/capcane/${cap.slug}`, 'Capcana din clip, explicată']] : []), ...q.linkuri];
  const date = JSON.stringify({ tip: q.tip, ok: q.ok, sfat: m(q.sfat), cap: q.capcane.map(([v, t]) => [v, m(t)]) });
  const camp = q.tip === 'nr' ? '<label for="r">Răspunsul tău</label><input id="r" inputmode="decimal" autocomplete="off" maxlength="12"><button class="go">Verifică</button>'
    : q.tip === 'fr' ? '<span id="et">Răspunsul tău</span><span class="fin" role="group" aria-labelledby="et"><input id="r" inputmode="numeric" autocomplete="off" maxlength="4" aria-label="Numărătorul"><hr><input id="r2" inputmode="numeric" autocomplete="off" maxlength="4" aria-label="Numitorul"></span><button class="go">Verifică</button>'
    : q.optiuni.map(o => `<button type="button" class="opt" data-v="${o}">${m(o.replace(/^(\d+)\/(\d+)$/, '{$1/$2}'))}</button>`).join('');
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(new URL(`${q.nr}.html`, OUT), `<!DOCTYPE html>
<html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Verifică răspunsul · clipul ${q.nr} · isoscel</title><meta name="description" content="Întrebarea de la finalul clipului ${q.nr}. Scrie răspunsul tău și vezi dacă ai ocolit capcana.">
<meta name="robots" content="noindex"><meta name="theme-color" content="#15171c"><link rel="icon" type="image/png" href="/img/favicon.png"><link rel="stylesheet" href="/stil.css"><link rel="stylesheet" href="/curs/clasa-5/lectie.css"><link rel="stylesheet" href="/verifica/verifica.css"></head>
<body class="lectie verif">
<header class="board"><div class="wrap top"><a class="brand" href="/"><img src="/img/logo.webp" alt="" width="40" height="40">isoscel</a><span>Clipul ${q.nr} · ${q.clasa}</span></div></header>
<main class="paper"><div class="ingust">
<p class="sus">Întrebarea de la finalul clipului</p>
<h1${q.lung ? ' class="lung"' : ''}>${m(q.intreb)}</h1>
<form id="f" data-q="${esc(date)}">${camp}</form>
<noscript><p class="fb">Verificarea are nevoie de JavaScript. Pornește-l în browser și reîncarcă pagina.</p></noscript>
<div id="fb" class="fb" role="status" hidden></div>
<p id="arata" hidden><button type="button">Arată-mi rezolvarea</button></p>
<div id="rez" hidden>
<div class="cutie"><h2>Rezolvarea</h2><p class="mare">${m(q.rezultat)}</p>${q.explicatie.map(p => `<p>${m(p)}</p>`).join('')}</div>
<div class="rule"><p><strong>De ținut minte:</strong> ${m(q.regula)}</p></div>
<p class="com"><strong>Scrie în comentarii, la clip, cum te-ai gândit.</strong> Poate ajuți pe altcineva să vadă capcana.</p>
</div>
<nav class="mai" aria-label="Mai departe"><h2>Mai exersezi?</h2>${linkuri.map(([h, t]) => `<a class="usa" href="${h}"><b>${t}</b><span>Gratuit și fără cont</span></a>`).join('')}</nav>
<aside class="cutie invit" aria-labelledby="invit-t"><div><h2 id="invit-t">Ești părinte?</h2><p>O dată pe săptămână îți trimitem pe e-mail o greșeală frecventă de matematică, explicată scurt, și trei întrebări de pus copilului.</p></div><a class="btn btn-ink" href="/parinti/">Mă abonez gratuit</a></aside>
</div></main>
<footer><div class="wrap"><span>© 2026 isoscel</span><span><a href="/confidentialitate">Confidențialitate</a></span></div></footer>
<script src="/verifica/verifica.js" defer></script></body></html>`);
}
for (const f of ['verifica.css', 'verifica.js']) fs.copyFileSync(new URL(f, AICI), new URL(f, OUT));
// Adresele scurte de pe clipuri; blocul se rescrie la fiecare rulare
const R = new URL('_redirects', SITE), A = '# verifica: început (scris de verifica/genereaza.mjs)', B = '# verifica: sfârșit';
let r = fs.readFileSync(R, 'utf8').replace(/\r\n/g, '\n'); const i = r.indexOf(A), j = r.indexOf(B);
if (i >= 0) r = r.slice(0, i) + r.slice(j + B.length + 1);
fs.writeFileSync(R, r.trimEnd() + `\n\n${A}\n` + Q.map(q => `/${q.nr} /verifica/${q.nr} 302\n/${String(q.nr).padStart(3, '0')} /verifica/${q.nr} 302`).join('\n') + `\n${B}\n`);
console.log(`${Q.length} pagini: ${Q.map(q => q.nr).join(', ')}`);
