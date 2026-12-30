// Agent 7: înregistrează un Artifact animat 9:16 cadru cu cadru și scoate un MP4 1080x1920.
// Folosire: node record.mjs <animatie.html> [--fps 30] [--out clip.mp4] [--audio voce.m4a] [--voce | --voce-simulare]
// --voce: folosește vocea și timpii făcuți de voce.mjs (export/voce/) și scrie export/video-cu-voce.mp4
//   Cu voce, subtitrările din 03-subtitrari.txt se ard în video (banda de jos) și se scrie export/subtitrari.srt.
//   --fara-subtitrari le lasă deoparte.
//   Tot cu voce, sub subtitrări apare eticheta cu adresa din site.mjs, de la secunda 4 până la final; --fara-adresa o lasă deoparte.
// Ieșire implicită: <dosarul animației>/export/<nume>.mp4 + export/qa/scena-NN.jpg + export/qa/plansa.png
// Pagina trebuie să expună window.clip = { total, scenes:[{s,e,name}], render(i) }.
import ffmpegPath from 'ffmpeg-static';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve, basename, dirname, join } from 'node:path';
import { launch, openClip } from './browser.mjs';
import { planSubtitrari, scrieSrt } from './subtitrari.mjs';
import { etichetaClip } from './site.mjs';

const argv = process.argv.slice(2);
const opt = (name, def) => { const i = argv.indexOf('--' + name); return i >= 0 ? argv.splice(i, 2)[1] : def; };
const fps = Number(opt('fps', 30));
const flag = n => { const i = argv.indexOf('--' + n); if (i < 0) return false; argv.splice(i, 1); return true; };
const faraSubtitrari = flag('fara-subtitrari'), faraAdresa = flag('fara-adresa');
const voceDir = flag('voce') ? 'voce' : flag('voce-simulare') ? 'voce-simulare' : null;
let audio = opt('audio', null);
let out = opt('out', null);
if (!argv[0]) { console.error('Folosire: node record.mjs <animatie.html> [--fps 30|60] [--voce] [--audio voce.m4a] [--out clip.mp4]'); process.exit(1); }
const input = resolve(argv[0]);
if (!existsSync(input)) { console.error('Nu găsesc fișierul: ' + input); process.exit(1); }
let timpi = null;
if (voceDir) {
  const d = join(dirname(input), 'export', voceDir);
  audio = join(d, 'voce.wav');
  if (!existsSync(join(d, 'timpi.json'))) { console.error('Nu există voce generată. Rulează întâi: node recorder/voce.mjs ' + argv[0]); process.exit(1); }
  timpi = JSON.parse(readFileSync(join(d, 'timpi.json'), 'utf8'));
  out ||= join(dirname(input), 'export', voceDir === 'voce' ? 'video-cu-voce.mp4' : 'video-simulare.mp4');
}
if (audio && !existsSync(audio)) { console.error('Nu găsesc fișierul audio: ' + audio); process.exit(1); }
out = resolve(out || join(dirname(input), 'export', basename(input).replace(/\.html?$/i, '') + '.mp4'));
const qaDir = join(dirname(out), 'qa');
mkdirSync(qaDir, { recursive: true });
for (const f of readdirSync(qaDir)) if (/^scena-\d+\.jpg$|^plansa\.png$/.test(f)) rmSync(join(qaDir, f));

const browser = await launch();
try {
  const errors = [];
  const page = await openClip(browser, input, errors);
  const info = await page.evaluate(() => {
    document.body.classList.add('rec');
    document.getElementById('hint')?.remove();
    return { total: window.clip.total, scenes: window.clip.scenes };
  });

  // Cu voce: scenele primesc durata vocii, iar animația din scenă se întinde sau se comprimă proporțional.
  for (const s of info.scenes) s.ritm = 1;
  if (timpi) {
    if (JSON.stringify(timpi.vo) !== JSON.stringify(info.scenes.map(s => s.vo))) throw new Error('Voiceover-ul s-a schimbat după generarea vocii. Rulează din nou voce.mjs.');
    info.scenes.forEach((s, i) => { const n = timpi.scene[i]; s.ritm = (s.e - s.s) / (n.e - n.s); s.s = n.s; s.e = n.e; });
    info.total = timpi.total;
  }
  const subs = timpi && !faraSubtitrari ? planSubtitrari(dirname(input), timpi, audio) : null;
  if (subs) {
    scrieSrt(join(dirname(out), 'subtitrari.srt'), subs);
    await page.evaluate(() => {
      const ns = 'http://www.w3.org/2000/svg', g = document.createElementNS(ns, 'g');
      g.id = 'subs';
      g.setAttribute('style', 'font:800 64px Lexend,system-ui,sans-serif;paint-order:stroke;stroke:#15171c;stroke-width:9px;stroke-linejoin:round;letter-spacing:.02em;fill:#fff');
      document.getElementById('stage').append(g);
      // Banda de subtitrări: centrată pe desen (x 520), lățime ≤ 780 (130–910, departe de butoanele din dreapta), y 1290–1460; o linie lungă se micșorează sau trece pe două rânduri.
      window.__sub = t => {
        g.textContent = '';
        if (!t) return;
        const linie = (s, y, size) => { const e = document.createElementNS(ns, 'text'); e.setAttribute('x', 520); e.setAttribute('y', y); e.setAttribute('text-anchor', 'middle'); e.setAttribute('font-size', size); e.textContent = s; g.append(e); return e; };
        const max = 780, e = linie(t, 1395, 64), w = e.getComputedTextLength();
        if (w <= max) return;
        if (w * 54 / 64 <= max) { e.setAttribute('font-size', 54); return; }
        g.textContent = '';
        const c = t.split(' '), h = Math.ceil(c.length / 2);
        [c.slice(0, h).join(' '), c.slice(h).join(' ')].forEach((s, k) => { const x = linie(s, 1348 + k * 70, 56), lx = x.getComputedTextLength(); if (lx > max) x.setAttribute('font-size', Math.floor(56 * max / lx)); });
      };
    });
    console.log(`Subtitrări: ${subs.length} linii, arse în video; și ${join(dirname(out), 'subtitrari.srt')}`);
  }

  const eticheta = !!timpi && !faraAdresa;
  if (eticheta) await page.evaluate(([text, adresa]) => {
    // Eticheta cu adresa: centrată pe x 520, y 1464–1540, între subtitrări (coboară până la ~1446) și descrierea pusă de platformă.
    const ns = 'http://www.w3.org/2000/svg', el = (n, a) => { const e = document.createElementNS(ns, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
    const g = el('g', { id: 'adresa', opacity: 0 }), r = el('rect', { y: 1464, height: 76, rx: 38, fill: '#15171c' }), t = el('text', { x: 520, y: 1517, 'text-anchor': 'middle', 'font-size': 42, fill: '#fff' }), b = el('tspan', { fill: '#ffd92e' });
    t.append(text + ' ', b); b.textContent = adresa; g.append(r, t); document.getElementById('stage').append(g);
    const w = t.getComputedTextLength() + 64; r.setAttribute('x', 520 - w / 2); r.setAttribute('width', w);
    if (w > 800) throw new Error('Eticheta cu adresa e prea lată: ' + Math.round(w) + ' px');
    window.__adresa = o => g.setAttribute('opacity', o);
  }, etichetaClip(dirname(input)));

  const frames = Math.round(info.total * fps);
  // Cadru QA: cu 0,3 s înainte de finalul fiecărei scene (animațiile sunt complete).
  const qaAt = new Map(info.scenes.map((s, i) => [Math.max(Math.round(s.s * fps), Math.round((s.e - 0.3) * fps)), i]));
  const ffArgs = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-'];
  if (audio) ffArgs.push('-i', resolve(audio));
  ffArgs.push('-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(fps));
  if (audio) ffArgs.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
  ffArgs.push('-movflags', '+faststart', out);
  const ff = spawn(ffmpegPath, ffArgs, { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((ok, bad) => ff.on('close', c => c === 0 ? ok() : bad(new Error('ffmpeg a ieșit cu codul ' + c))));

  console.log(`Înregistrez ${info.scenes.length} scene, ${info.total} s, ${frames} cadre la ${fps} fps...`);
  const cdp = await page.createCDPSession();
  const t0 = Date.now();
  const qaFiles = [];
  let cur = -1, curSub = null, curAdresa = 0;
  for (let k = 0; k < frames; k++) {
    const t = k / fps;
    let i = info.scenes.findIndex(s => t < s.e); if (i < 0) i = info.scenes.length - 1;
    if (i !== cur) { cur = i; await page.evaluate(n => window.clip.render(n), i); }
    const ms = (t - info.scenes[i].s) * info.scenes[i].ritm * 1000;
    if (subs) { const sub = subs.find(x => t >= x.s && t < x.e)?.text || ''; if (sub !== curSub) { curSub = sub; await page.evaluate(x => window.__sub(x), sub); } }
    if (eticheta) { const o = Math.min(1, Math.max(0, (t - 4) / 0.4)); if (o !== curAdresa) { curAdresa = o; await page.evaluate(x => window.__adresa(x), o); } }
    await page.evaluate(m => { for (const a of document.getAnimations()) { a.pause(); a.currentTime = m; } }, ms);
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 95 });
    const buf = Buffer.from(data, 'base64');
    if (qaAt.has(k)) { const f = join(qaDir, `scena-${String(qaAt.get(k) + 1).padStart(2, '0')}.jpg`); writeFileSync(f, buf); qaFiles.push(f); }
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (k % fps === 0) process.stdout.write(`\r  ${Math.round(t)} / ${info.total} s`);
  }
  ff.stdin.end();
  await done;

  // Planșa QA: toate cadrele de final de scenă într-o singură imagine, cu numele scenei.
  const cells = qaFiles.map((f, i) => `<figure><img src="data:image/jpeg;base64,${readFileSync(f).toString('base64')}"><figcaption>${i + 1}. ${esc(info.scenes[i].name || '')} (${+info.scenes[i].s.toFixed(1)}–${+info.scenes[i].e.toFixed(1)} s)</figcaption></figure>`).join('');
  const sheet = await browser.newPage();
  await sheet.setViewport({ width: 5 * 380 + 20, height: 800, deviceScaleFactor: 1 });
  await sheet.setContent(`<style>body{margin:0;padding:10px;background:#16171b;display:grid;grid-template-columns:repeat(5,370px);gap:10px;font:600 15px system-ui;color:#eee}figure{margin:0}img{width:370px;display:block;border-radius:6px}figcaption{padding:6px 2px}</style>${cells}`);
  await sheet.screenshot({ path: join(qaDir, 'plansa.png'), fullPage: true });

  console.log(`\nGata în ${Math.round((Date.now() - t0) / 1000)} s:\n  video: ${out}\n  planșă QA: ${join(qaDir, 'plansa.png')}`);
  if (errors.length) console.log('Atenție, erori JS în pagină: ' + errors.join(' | '));
} finally {
  await browser.close();
}

function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
