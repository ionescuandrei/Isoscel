// node cursuri/clasa-5/og.mjs → site/img/og/<pagina>.jpg (1200×630): imaginea arătată când cineva trimite linkul unei lecții, al unui test sau al cursului.
// Se rulează după ce apare o lecție nouă sau se schimbă un titlu.
import fs from 'fs';
import { launch } from '../../recorder/browser.mjs';
import { iso, zero } from '../../fise/caiet-clasa-5/motor.mjs';
const AICI = new URL('./', import.meta.url), SITE = new URL('../../site/', AICI), OUT = new URL('img/og/', SITE);
const cap = await Promise.all([1, 2, 3, 4].map(async k => (await import(new URL(`../../fise/caiet-clasa-5/cap${k}.mjs`, AICI))).default));
let n = 0;
const P = cap.flatMap(c => c.l.map(x => [`${++n}`, x.t, `Clasa a V-a · Lecția ${n}`, 'Video + exerciții · gratuit']));
for (const t of ['naturale', 'fractii', 'zecimale', 'geometrie']) { const T = (await import(new URL(`teste/${t}/test.mjs`, AICI))).default; P.push([T.slug, T.titlu, 'Clasa a V-a · Test de capitol', '10 itemi · cu rezolvări · gratuit']); }
P.push(['en-subiectul-1', 'Test: Subiectul I', 'Evaluarea Națională · Matematică', '6 itemi · cu rezolvări · gratuit']);
P.push(['en-subiectul-2', 'Test: Subiectul al II-lea', 'Evaluarea Națională · Geometrie', '6 itemi cu figuri · gratuit']);
P.push(['clasa-5', 'Matematica lui Iso și Zero', 'Toată clasa a V-a', `${n} de lecții video · gratuit`], ['cursuri', 'Cursuri online de matematică', 'isoscel.com', 'Gratuit, fără cont']);
const b64 = f => fs.readFileSync(new URL(f, SITE)).toString('base64');
const css = fs.readFileSync(new URL('stil.css', SITE), 'utf8').match(/@font-face\{[^}]+\}/g).join('').replace(/url\(([^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${b64(f)})`);
fs.mkdirSync(OUT, { recursive: true });
const b = await launch(), g = await b.newPage();
await g.setViewport({ width: 1200, height: 630 });
await g.setContent(`<style>${css}*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;font-family:Lexend;color:#15171c;background:#fdfdfb;background-image:linear-gradient(#cfdcee 1.5px,transparent 1.5px),linear-gradient(90deg,#cfdcee 1.5px,transparent 1.5px);background-size:60px 60px;padding:56px 64px;display:flex;flex-direction:column}
.et{align-self:flex-start;background:#15171c;color:#fff;border-radius:99px;padding:12px 30px;font-size:32px;font-weight:600}
.mij{flex:1;display:flex;align-items:center;gap:40px}h1{flex:1;margin:0;font-size:82px;line-height:1.1;font-weight:800;text-wrap:balance}
.p{display:flex;flex:none}.p svg{width:180px!important;height:180px!important}
.jos{display:flex;justify-content:space-between;align-items:center;font-size:34px;font-weight:800}.jos span:last-child{background:#ffd92e;border-radius:12px;padding:12px 26px;font-weight:600;font-size:30px}</style>
<div class="et" id="e"></div><div class="mij"><h1 id="t"></h1><div class="p">${iso('')}${zero('o')}</div></div><div class="jos"><span>isoscel.com</span><span id="j"></span></div>`);
await g.evaluate(() => document.fonts.ready);
for (const [f, t, e, j] of P) {
  const ok = await g.evaluate((t, e, j) => {
    for (const [i, x] of [['t', t], ['e', e], ['j', j]]) document.getElementById(i).textContent = x;
    const h = document.getElementById('t'); let s = 82; h.style.fontSize = s + 'px';
    while ((h.scrollHeight > 350 || h.scrollWidth > h.clientWidth) && s > 44) h.style.fontSize = (s -= 4) + 'px';
    return h.scrollHeight <= 350 && h.scrollWidth <= h.clientWidth && document.documentElement.scrollHeight <= 630;
  }, t, e, j);
  if (!ok) { console.error(`EROARE: titlul nu încape: ${t}`); process.exitCode = 1; }
  await g.screenshot({ path: decodeURIComponent(new URL(`${f}.jpg`, OUT).pathname.slice(1)), type: 'jpeg', quality: 82 });
}
await b.close();
console.log(`${P.length} imagini în site/img/og/`);
