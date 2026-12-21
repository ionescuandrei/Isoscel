// node fise/caiet-clasa-5/genereaza.mjs  → fisa.html (apoi: node recorder/fisa.mjs fise/caiet-clasa-5/fisa.html)
// Recalculează verificările din exerciții, împarte rezolvările pe pagini după înălțimea măsurată și caută texte care ies din casete.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from '../../recorder/browser.mjs';
import { mk, html, iso, zero } from './motor.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const caps = [];
for (const n of [1, 2, 3, 4]) if (fs.existsSync(path.join(dir, `cap${n}.mjs`))) caps.push((await import(`./cap${n}.mjs`)).default);
const final = fs.existsSync(path.join(dir, 'final.mjs')) ? (await import('./final.mjs')).default : null;

let nr = 0, bad = 0, cu = 0, total = 0;
for (const c of caps) for (const l of c.l) { l.n = ++nr; l.c = c; }
const check = (ex, unde) => ex.forEach((e, k) => { total++; if (e.length > 3) { cu++; if (e[3] !== true) { bad++; console.log(`VERIFICARE PICATĂ: ${unde}, ${k + 1}: ${e[1]} → ${e[2]}`); } } });
caps.forEach(c => c.l.forEach(l => check(l.ex, `lecția ${l.n}`)));
if (final) check(final.ex, 'testul final');
console.log(`Lecții: ${nr} · exerciții: ${total} · verificate prin calcul: ${cu} · picate: ${bad}`);

const sablon = fs.readFileSync(path.join(dir, '../../sabloane/fisa.html'), 'utf8');
const fonturi = sablon.match(/@font-face\{.+\}/g).join('\n');
const css = `${fonturi}
@page{size:A4;margin:0}
:root{--ink:#15171c;--soft:#555b66;--red:#d7301f;--blue:#1a5cff;--yel:#ffd92e;--grey:#6b717c;--grid:#dde6f2}
*{box-sizing:border-box}html,body{margin:0}
body{font:10.6pt/1.5 Lexend,system-ui,sans-serif;color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;padding:12mm 15mm 10mm;position:relative;break-after:page;overflow:hidden;display:flex;flex-direction:column}
.page:last-child{break-after:auto}
p{margin:0 0 2mm}strong{font-weight:800}
.head{display:flex;align-items:center;gap:4mm;border-bottom:2.5px solid var(--ink);padding-bottom:2.5mm;margin-bottom:4mm}
.head .n{width:13mm;height:13mm;border-radius:50%;background:var(--yel);display:grid;place-items:center;font-weight:800;font-size:15pt;flex:none}
.head b{display:block;font-size:17pt;font-weight:800;line-height:1.15}
.head small{font-size:9pt;color:var(--soft)}
.head .t{flex:1}
.dlg{margin:0 0 4mm;display:grid;gap:1.6mm}
.dlg div{display:flex;align-items:center;gap:3mm}
.dlg .z{flex-direction:row-reverse}
.pers{height:auto;flex:none;display:block}
.dlg .pers{width:11mm!important}
.dlg p{margin:0;border:1.6px solid var(--ink);border-radius:4mm;padding:1.4mm 4mm;background:#fffbe3}
.dlg .z p{background:#eef4ff}
.rule{border-left:5px solid var(--yel);background:#fffbe3;padding:2.2mm 4mm;margin:1mm 0 3mm;border-radius:0 3mm 3mm 0}
.rule p,.eg p{margin:0 0 1mm}.rule p:last-child,.eg p:last-child{margin:0}
.eg{border:1.5px solid #b9bfca;border-radius:3mm;padding:3.4mm 4mm 2.2mm;margin:3.4mm 0 3mm;position:relative}
.eg .tag{position:absolute;top:-2.6mm;left:4mm;background:#fff;padding:0 2mm;font-size:8.6pt;font-weight:800;color:var(--blue)}
ul{margin:0 0 2.5mm;padding-left:5.5mm}li{margin-bottom:.8mm}
.fig{display:flex;justify-content:center;align-items:flex-end;gap:5mm;margin:1.5mm 0 3mm;flex-wrap:wrap}
svg text{font:15px Lexend,sans-serif}
.ln{stroke:var(--ink);stroke-width:2.4;fill:none;stroke-linecap:round}
table{border-collapse:collapse;margin:1mm auto 3mm;font-size:9.8pt}
th,td{border:1.4px solid var(--ink);padding:1mm 3mm;text-align:left}th{background:#eef1f6;font-weight:600}
table.c td,table.c th{text-align:center}
.trap{display:grid;grid-template-columns:13mm 1fr;gap:1.6mm 3.5mm;align-items:center;border:2px solid var(--red);border-radius:3mm;padding:2.6mm 4mm;margin:1mm 0 3.5mm}
.trap h4{grid-column:1/-1;margin:0;font-size:9pt;font-weight:800;color:var(--red)}
.trap p{margin:0}.trap .gr{color:var(--soft)}.trap .pers{width:11mm!important}
.joc{border:2px dashed var(--blue);border-radius:3mm;padding:2.6mm 4mm;margin:0 0 3mm}
.joc h4{margin:0 0 .8mm;font-size:9pt;font-weight:800;color:var(--blue)}.joc p{margin:0}
.note{flex:1;min-height:0;border:1px solid var(--grid);border-radius:2mm;position:relative}
.grid{background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:5mm 5mm}
.note span{background:#fff;font-size:8.6pt;color:var(--grey);padding:0 2mm;position:absolute;top:1mm;left:2mm}
.foot{margin-top:auto;padding-top:2mm;border-top:1px solid #c9ced8;display:flex;justify-content:space-between;font-size:8pt;color:var(--grey)}
.ex{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:3mm 4mm}
.it{border:1.5px solid var(--ink);border-radius:3mm;padding:2.2mm 3.2mm 2.6mm;display:flex;flex-direction:column;min-width:0;min-height:0}
.it .q{display:flex;gap:2.2mm}.it .q>div{min-width:0}
.it .k{font-weight:800;color:var(--red)}
.it .s{margin-left:auto;font-size:8pt;color:#c99700;white-space:nowrap;letter-spacing:.3mm}
.it .w{flex:1;min-height:8mm;border:1px solid var(--grid);border-radius:2mm;margin-top:2mm}
.it svg{display:block;margin:1.5mm auto 0;max-width:100%}
.nb{white-space:nowrap}.ex1{font-weight:600}
sup,sub{font-size:.68em;line-height:0}
.fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.12;font-size:.86em;margin:.15mm .4mm}
.fr b{font-weight:inherit}.fr>i{font-style:normal;border-top:1.3px solid currentColor;padding:0 .7mm;align-self:stretch;text-align:center}
.sol{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;column-gap:7mm;align-items:start;font-size:9pt;line-height:1.5}
.blk{padding-bottom:3mm}.blk h3{font-size:9.8pt;font-weight:800;margin:0 0 .8mm;border-bottom:3px solid var(--yel)}
.blk p{margin:0 0 .6mm}.blk .k{font-weight:800;color:var(--red)}.blk .jr{color:var(--soft)}
.cov{background:#fffbe3;align-items:center;text-align:center;border:7mm solid var(--yel);padding:14mm 12mm 10mm}
.cov h1{font-size:47pt;line-height:1.02;font-weight:800;margin:3mm 0 4mm}.cov h2{text-wrap:balance;font-size:17pt;font-weight:600;margin:0 0 5mm}
.cov .who{display:flex;gap:14mm;align-items:flex-end;margin:auto 0}
.cov .bub{border:2px solid var(--ink);border-radius:5mm;background:#fff;padding:2.5mm 5mm;margin-bottom:4mm;font-size:12pt}
.cov .nume{font-size:13pt;margin:0 0 5mm}.cov .nume i{display:inline-block;width:80mm;border-bottom:1.6px solid var(--ink)}
.note,.ex,.sol{margin-bottom:3mm}
.page.t1{font-size:10pt;line-height:1.42}.page.t2{font-size:9.6pt;line-height:1.36}.t2 .dlg{gap:1mm;margin-bottom:3mm}.t2 p{margin-bottom:1.5mm}.t2 .fig{margin:.5mm 0 2mm;zoom:.85}.t2 .dlg .pers,.t2 .trap .pers{width:9mm!important}.t2 .dlg p{padding:1mm 4mm}.t2 .rule{margin-bottom:2mm;padding:1.6mm 4mm}.t2 .trap,.t2 .joc{margin-bottom:2.4mm;padding:2mm 4mm}
.toc h3{font-size:11.5pt;line-height:1.2;font-weight:800;margin:0 0 .6mm;padding-left:3mm;border-left:5px solid var(--yel)}
.toc ol{list-style:none;margin:0 0 2.6mm;padding:0}
.toc li{display:flex;gap:3mm;align-items:center;margin:0;padding:.25mm 0;border-bottom:1px solid #e4e7ed;font-size:9.6pt;line-height:1.25}
.toc li b{width:8mm;font-weight:800;color:var(--red)}.toc li span{flex:1}.toc li i{font-style:normal;color:var(--soft)}
.toc li u{width:3.8mm;height:3.8mm;border:1.4px solid var(--ink);border-radius:1mm}
.card{display:flex;gap:5mm;align-items:center;margin-bottom:5mm}.card p{margin:0}
.dip{align-items:center;text-align:center;border:5mm solid var(--yel);padding:20mm 16mm}
.dip h1{font-size:44pt;font-weight:800;margin:6mm 0}.dip p{font-size:13pt}
.dip .line{width:120mm;border-bottom:2px solid var(--ink);height:16mm;margin:4mm auto}`;

const stele = s => '★'.repeat(s) + '☆'.repeat(3 - s);
const items = ex => `<div class="ex">${ex.map(([s, q], k) => { const [t, fig = ''] = q.split('¦'); return `<div class="it"><div class="q"><span class="k">${k + 1}.</span><div>${mk(t)}</div><span class="s">${stele(s)}</span></div>${fig}<div class="w grid"></div></div>`; }).join('')}</div>`;
const pages = [];
const page = (h, cls = '', foot = '') => { pages.push(h); return `<section class="page ${cls}">${h}${foot === null ? '' : `<div class="foot"><span>isoscel · Matematica lui Iso și Zero · clasa a V-a${foot ? ' · ' + foot : ''}</span><span>${pages.length}</span></div>`}</section>`; };
const head = (n, t, s) => `<div class="head"><span class="n">${n}</span><div class="t"><b>${t}</b><small>${s}</small></div></div>`;
const PRIMA = 4; // pagina primei lecții
const zmood = ['o', 'x', ''], imood = ['', 'w'];

const lectie = l => page(`${head(l.n, l.t, `${l.c.t} · lecția ${l.n}`)}
<div class="dlg">${l.d.map(([w, t], k) => `<div class="${w}">${w === 'z' ? zero(k === l.d.length - 1 ? '' : 'o') : iso(imood[k % 2])}<p>${mk(t)}</p></div>`).join('')}</div>
${l.b.map(html).join('\n')}
<div class="trap"><h4>CAPCANA LUI ZERO</h4>${zero('x')}<p class="gr">${mk(l.z)}</p>${iso('')}<p>${mk(l.i)}</p></div>
<div class="joc"><h4>JOC</h4><p>${mk(l.j)}</p></div>
<div class="note grid"><span>Notițele mele</span></div>`, 'teorie', l.c.t)
  + page(`${head(l.n, `Exersăm: ${l.t.charAt(0).toLowerCase() + l.t.slice(1)}`, '★ încălzire · ★★ antrenament · ★★★ campionat · răspunsurile sunt la final')}${items(l.ex)}`, 'exercitii', l.c.t);

const coperta = page(`<h1>Matematica lui Iso și Zero</h1><h2>Caiet de clasa a V-a: teorie pe înțelesul tuturor, jocuri și exerciții</h2>
<div class="who"><div><div class="bub">Gata de matematică?</div>${iso('w', 72)}</div><div><div class="bub">Eu am adus sandvișuri.</div>${zero('', 62)}</div></div>
<p class="nume">Caietul meu. Mă numesc <i></i></p><p>${nr} de lecții · ${total} de exerciții cu răspunsuri · isoscel.com</p>`, 'cov', null);
const cuprins = page(`${head('≡', 'Cuprins', 'Bifează pătrățelul după ce ai terminat o lecție.')}<div class="toc">${caps.map(c => `<h3>${c.t}</h3><ol>${c.l.map(l => `<li><b>${l.n}</b><span>${l.t}</span><i>pag. ${PRIMA + 2 * (l.n - 1)}</i><u></u></li>`).join('')}</ol>`).join('')}@@FINAL@@</div>`);
const ghid = page(`${head('!', 'Cum folosești caietul', 'Citește o dată, apoi treci la treabă.')}
<div class="card">${iso('', 34)}<p><strong>Iso</strong> este un triunghi isoscel. Are două laturi egale și răbdare cât pentru trei. Explică totul pas cu pas și face mereu proba.</p></div>
<div class="card">${zero('o', 34)}<p><strong>Zero</strong> are inimă mare și se grăbește. Cade în toate capcanele, ca să nu mai cazi tu. Dacă ai greșit ca el, felicitări: ai găsit o capcană și data viitoare o recunoști.</p></div>
<p><strong>Fiecare lecție are două pagini.</strong></p>
${html({ h: '<ul>' + ['**Prima pagină** e pentru înțeles: o glumă, ideea explicată, regula pe fond galben, exemple, capcana lui Zero și un joc.', '**A doua pagină** e pentru lucru: opt exerciții, de la ★ (încălzire) la ★★★ (campionat). Lucrează pe pătrățele, cu creionul.', '**Răspunsurile** sunt la sfârșitul caietului. Uită-te acolo abia după ce ai încercat singur sau singură.'].map(x => `<li>${mk(x)}</li>`).join('') + '</ul>' })}
<div class="rule"><p><strong>Regulile casei</strong></p><p>1. O lecție pe zi e destul. Matematica nu fuge nicăieri.</p><p>2. Dacă te blochezi, desenează. Dacă tot ești blocat sau blocată, recitește exemplul.</p><p>3. Fă proba. E singura parte în care te corectezi înaintea profesorului.</p><p>4. O greșeală nu e un capăt de drum. E un indicator: „pe aici nu”.</p></div>
<div class="joc"><h4>PENTRU PĂRINȚI</h4><p>Lecțiile urmează conținuturile programei școlare de matematică pentru clasa a V-a. Ordinea de la clasă poate fi alta: alegeți din cuprins lecția la care a ajuns copilul. Jocurile se pot juca în doi, acasă, cu hârtie, creion și un zar.</p></div>
<div class="note grid"><span>Obiectivul meu pentru anul acesta</span></div>`);

let body = coperta + cuprins + ghid;
if (pages.length + 1 !== PRIMA) throw new Error('PRIMA greșită');
for (const c of caps) for (const l of c.l) body += lectie(l);
let toc = '';
if (final) {
  toc = `<h3>La final</h3><ol><li><b></b><span>Nivelul final: test din toată materia</span><i>pag. ${pages.length + 1}</i><u></u></li>`;
  for (let k = 0; k < final.ex.length; k += 8) {
    const part = final.ex.slice(k, k + 8);
    body += page(`${head('★', k ? 'Nivelul final (continuare)' : 'Nivelul final', final.s)}${items(part).replace(/<span class="k">(\d+)\./g, (_, d) => `<span class="k">${+d + k}.`)}`, 'exercitii', 'test final');
  }
}
const blk = (t, ex, jr) => `<div class="blk"><h3>${t}</h3>${ex.map((e, k) => `<p><span class="k">${k + 1}.</span> ${mk(e[2])}${/[.!?]$/.test(e[2]) ? '' : '.'}</p>`).join('')}${jr ? `<p class="jr"><strong>Jocul:</strong> ${mk(jr)}.</p>` : ''}</div>`;
const blocks = caps.flatMap(c => c.l.map(l => blk(`${l.n}. ${l.t}`, l.ex, l.jr)));
if (final) blocks.push(blk('Nivelul final', final.ex));

const doc = b => `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>Matematica lui Iso și Zero · clasa a V-a · isoscel</title><style>${css}</style></head><body>${b}</body></html>`;
const out = path.join(dir, 'fisa.html');
const browser = await launch();
const pg = await browser.newPage();
await pg.setViewport({ width: 794, height: 1123 });
const load = async b => { fs.writeFileSync(out, doc(b)); await pg.goto(pathToFileURL(out).href, { waitUntil: 'networkidle0' }); await pg.evaluate(() => document.fonts.ready); };

// rezolvările: măsurăm fiecare bloc la lățimea coloanei, apoi umplem coloanele pe rând
await load(`<section class="page"><div class="sol"><div>${blocks.join('')}</div><div></div></div></section>`.replace('class="page"', 'class="page" style="height:auto"'));
const hs = await pg.$$eval('.blk', e => e.map(x => x.getBoundingClientRect().height));
const MAXH = 880, cols = [[]]; let h = 0;
blocks.forEach((b, k) => { if (h + hs[k] > MAXH) { cols.push([]); h = 0; } cols.at(-1).push(b); h += hs[k]; });
if (final) toc += `<li><b></b><span>Răspunsuri și rezolvări</span><i>pag. ${pages.length + 1}</i><u></u></li>`;
for (let k = 0; k < cols.length; k += 2) body += page(`${head('✓', 'Răspunsuri', 'Compară după ce ai lucrat. Dacă nu se potrivește, caută întâi pasul la care te-ai despărțit de Iso.')}<div class="sol"><div>${cols[k].join('')}</div><div>${(cols[k + 1] || []).join('')}</div></div>`, '', 'răspunsuri');
if (final) {
  toc += `<li><b></b><span>Diploma</span><i>pag. ${pages.length + 1}</i><u></u></li></ol>`;
  body += page(`<div class="who" style="display:flex;gap:10mm;align-items:flex-end">${iso('w', 46)}${zero('', 40)}</div><h1>Diplomă</h1><p>se acordă, cu toată seriozitatea de care suntem în stare,</p><div class="line"></div><p>pentru că a terminat <strong>Matematica lui Iso și Zero</strong>,<br>a ocolit capcanele (sau le-a cunoscut îndeaproape)<br>și a făcut proba chiar și când nu se uita nimeni.</p><p style="margin-top:12mm">Lecția mea preferată a fost:</p><div class="line" style="height:9mm"></div><p style="margin-top:12mm"><strong>Zero vă transmite:</strong><br>„Fără mine, ai fi luat doar 1 la matematică. Cu mine, ai șanse la 10.”</p><p style="margin-top:auto;font-size:10pt">isoscel · isoscel.com</p>`, 'dip', null);
}
await load(body.replace('@@FINAL@@', toc));
// paginile de teorie prea pline: strângem textul în doi pași, apoi salvăm clasele în fișier
await pg.evaluate(() => { for (const p of document.querySelectorAll('.teorie')) for (const t of ['t1', 't2']) { if (p.scrollHeight <= p.clientHeight + 1 && p.querySelector('.note').getBoundingClientRect().height >= 45) break; p.classList.remove('t1'); p.classList.add(t); } for (const n of document.querySelectorAll('.teorie .note')) if (n.getBoundingClientRect().height < 28) n.remove(); });
fs.writeFileSync(out, '<!DOCTYPE html>' + await pg.evaluate(() => document.documentElement.outerHTML));
const prob = await pg.evaluate(() => {
  const r = [], P = [...document.querySelectorAll('.page')];
  document.querySelectorAll('.fr b,.fr i').forEach(e => { if (/^\s*[·:+−]/.test(e.textContent)) r.push('fracție citită greșit: ' + e.parentElement.textContent); });
  P.forEach((p, k) => {
    if (p.scrollHeight > p.clientHeight + 1) r.push(`pagina ${k + 1}: conținut tăiat cu ${p.scrollHeight - p.clientHeight} px`);
    const n = p.querySelector('.note'); if (n) { const h = n.getBoundingClientRect().height; if (h < 30) r.push(`pagina ${k + 1}: notițe de doar ${Math.round(h)} px`); if (h > 330) r.push(`pagina ${k + 1}: notițe de ${Math.round(h)} px, cam gol`); }
    p.querySelectorAll('.it,.rule,.eg,.trap,.joc,.dlg p,.blk,.sol,.ex').forEach(e => { if (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 2) r.push(`pagina ${k + 1}: iese din casetă: ${e.className || 'replică'} „${e.textContent.trim().slice(0, 50)}”`); });
    p.querySelectorAll('.it .w').forEach(e => { const h = e.getBoundingClientRect().height; if (h < (e.parentElement.querySelector('svg') ? 28 : 45)) r.push(`pagina ${k + 1}: spațiu de lucru de ${Math.round(h)} px: „${e.parentElement.textContent.slice(0, 40)}”`); });
    const f = p.querySelector('.foot'), s = p.querySelector('.sol');
    if (s && f) [...s.children].forEach(c => { if (c.getBoundingClientRect().bottom > f.getBoundingClientRect().top) r.push(`pagina ${k + 1}: coloană prea lungă`); });
  });
  return [P.length, r];
});
await browser.close();
console.log(`Pagini: ${prob[0]}`);
prob[1].forEach(x => console.log('ATENȚIE ' + x));
if (bad || prob[1].some(x => !/notițe/.test(x))) process.exit(2);
