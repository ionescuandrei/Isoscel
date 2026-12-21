// Fișă PDF A4 din HTML: node recorder/fisa.mjs <fise/nume/fisa.html> [--pdf <cale.pdf>]
// Scrie PDF-ul (implicit lângă HTML, ca fisa.pdf) și câte un PNG pe pagină în <dosar>/previzualizare/, pentru QA vizual.
import { launch } from './browser.mjs';
import { pathToFileURL } from 'url';
import path from 'path';
import fs from 'fs';

const args = process.argv.slice(2);
const html = args.find(a => !a.startsWith('--'));
if (!html || !fs.existsSync(html)) { console.error('Folosire: node recorder/fisa.mjs <fisa.html> [--pdf <cale.pdf>]'); process.exit(1); }
const i = args.indexOf('--pdf');
const dir = path.dirname(path.resolve(html));
const pdf = path.resolve(i >= 0 ? args[i + 1] : path.join(dir, 'fisa.pdf'));
const prev = path.join(dir, 'previzualizare');
fs.mkdirSync(path.dirname(pdf), { recursive: true });
fs.mkdirSync(prev, { recursive: true });

const browser = await launch();
const page = await browser.newPage();
// A4 la 96 dpi: 794 x 1123 px
await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 2 });
await page.goto(pathToFileURL(path.resolve(html)).href, { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);

const check = await page.evaluate(() => ({
  font: document.fonts.check('800 12px Lexend'),
  pagini: [...document.querySelectorAll('.page')].map(p => ({ h: p.scrollHeight, c: p.clientHeight })),
  imagini: [...document.images].filter(im => !im.complete || !im.naturalWidth).length,
  // Un radical sau o fracție pe al doilea rând al unui paragraf se desenează greșit (bara apare cu un rând mai sus).
  randuri: [...document.querySelectorAll('.rad, .frac')].map(el => {
    let b = el.parentElement;
    while (b && /^inline/.test(getComputedStyle(b).display)) b = b.parentElement;
    const cs = getComputedStyle(b), lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5;
    const r = Math.floor((el.getBoundingClientRect().top - b.getBoundingClientRect().top - parseFloat(cs.paddingTop)) / lh) + 1;
    const pag = [...document.querySelectorAll('.page')].findIndex(p => p.contains(el)) + 1;
    return r > 1 ? `pagina ${pag}, rândul ${r}: „${el.textContent.trim()}” în „${b.textContent.trim().slice(0, 40)}…”` : null;
  }).filter(Boolean),
}));
const prea = check.pagini.map((p, k) => p.h > p.c + 1 ? k + 1 : 0).filter(Boolean);
console.log(`Font Lexend: ${check.font ? 'da' : 'NU'} · pagini: ${check.pagini.length} · imagini lipsă: ${check.imagini}` +
  (prea.length ? ` · CONȚINUT TĂIAT pe pagina ${prea.join(', ')}` : ' · nimic tăiat'));
for (const r of check.randuri) console.log(`RADICAL PE RÂNDUL 2+ (se desenează greșit; mută-l pe primul rând sau scurtează paragraful): ${r}`);

await page.pdf({ path: pdf, format: 'A4', printBackground: true, preferCSSPageSize: true });
// Capturile: rămâne afișată doar pagina fotografiată; la documentele lungi, captura din tot documentul e foarte lentă.
for (let k = 0; k < check.pagini.length; k++) {
  await page.evaluate(k => document.querySelectorAll('.page').forEach((p, i) => { p.style.display = i === k ? '' : 'none'; }), k);
  await (await page.$$('.page'))[k].screenshot({ path: path.join(prev, `pagina-${k + 1}.png`) });
}
await browser.close();

console.log(`PDF: ${pdf} (${Math.round(fs.statSync(pdf).size / 1024)} KB)`);
console.log(`Previzualizare: ${prev}`);
if (!check.font || check.imagini || prea.length || check.randuri.length) process.exit(2);
