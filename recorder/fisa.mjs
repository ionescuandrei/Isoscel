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
}));
const prea = check.pagini.map((p, k) => p.h > p.c + 1 ? k + 1 : 0).filter(Boolean);
console.log(`Font Lexend: ${check.font ? 'da' : 'NU'} · pagini: ${check.pagini.length} · imagini lipsă: ${check.imagini}` +
  (prea.length ? ` · CONȚINUT TĂIAT pe pagina ${prea.join(', ')}` : ' · nimic tăiat'));

await page.pdf({ path: pdf, format: 'A4', printBackground: true, preferCSSPageSize: true });
const els = await page.$$('.page');
for (const [k, el] of els.entries()) await el.screenshot({ path: path.join(prev, `pagina-${k + 1}.png`) });
await browser.close();

console.log(`PDF: ${pdf} (${Math.round(fs.statSync(pdf).size / 1024)} KB)`);
console.log(`Previzualizare: ${prev}`);
if (!check.font || check.imagini || prea.length) process.exit(2);
