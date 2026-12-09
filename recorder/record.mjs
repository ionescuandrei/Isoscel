// Agent 7: înregistrează un Artifact animat 9:16 cadru cu cadru și scoate un MP4 1080x1920.
// Folosire: node record.mjs <animatie.html> [--fps 30] [--out clip.mp4] [--audio voce.m4a]
// Ieșire implicită: <dosarul animației>/export/<nume>.mp4 + export/qa/scena-NN.jpg + export/qa/plansa.png
// Pagina trebuie să expună window.clip = { total, scenes:[{s,e,name}], render(i) }.
import puppeteer from 'puppeteer-core';
import ffmpegPath from 'ffmpeg-static';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve, basename, dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const argv = process.argv.slice(2);
const opt = (name, def) => { const i = argv.indexOf('--' + name); return i >= 0 ? argv.splice(i, 2)[1] : def; };
const fps = Number(opt('fps', 30));
const audio = opt('audio', null);
let out = opt('out', null);
if (!argv[0]) { console.error('Folosire: node record.mjs <animatie.html> [--fps 30|60] [--audio voce.m4a] [--out clip.mp4]'); process.exit(1); }
const input = resolve(argv[0]);
if (!existsSync(input)) { console.error('Nu găsesc fișierul: ' + input); process.exit(1); }
if (audio && !existsSync(audio)) { console.error('Nu găsesc fișierul audio: ' + audio); process.exit(1); }
out = resolve(out || join(dirname(input), 'export', basename(input).replace(/\.html?$/i, '') + '.mp4'));
const qaDir = join(dirname(out), 'qa');
mkdirSync(qaDir, { recursive: true });
for (const f of readdirSync(qaDir)) if (/^scena-\d+\.jpg$|^plansa\.png$/.test(f)) rmSync(join(qaDir, f));

const browsers = [process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].filter(Boolean);
const exe = browsers.find(p => existsSync(p));
if (!exe) { console.error('Nu găsesc Chrome sau Edge. Setează CHROME_PATH.'); process.exit(1); }

const W = 1080, H = 1920;
const browser = await puppeteer.launch({ executablePath: exe, headless: true,
  // --disable-gpu: pe mașini fără GPU real, randarea software e de ~15x mai rapidă la captură.
  args: ['--hide-scrollbars', '--force-device-scale-factor=1', '--font-render-hinting=none', '--disable-gpu'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(pathToFileURL(input).href, { waitUntil: 'networkidle0', timeout: 60000 });
  try {
    await page.waitForFunction(() => window.clip && document.fonts.status === 'loaded', { timeout: 30000 });
  } catch {
    console.error('Pagina nu expune window.clip (sau fonturile nu s-au încărcat).' + (errors.length ? '\nErori JS: ' + errors.join(' | ') : ''));
    process.exit(2);
  }
  const info = await page.evaluate(() => {
    document.body.classList.add('rec');
    document.getElementById('hint')?.remove();
    return { total: window.clip.total, scenes: window.clip.scenes };
  });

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
  let cur = -1;
  for (let k = 0; k < frames; k++) {
    const t = k / fps;
    let i = info.scenes.findIndex(s => t < s.e); if (i < 0) i = info.scenes.length - 1;
    if (i !== cur) { cur = i; await page.evaluate(n => window.clip.render(n), i); }
    const ms = (t - info.scenes[i].s) * 1000;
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
  const cells = qaFiles.map((f, i) => `<figure><img src="data:image/jpeg;base64,${readFileSync(f).toString('base64')}"><figcaption>${i + 1}. ${esc(info.scenes[i].name || '')} (${info.scenes[i].s}–${info.scenes[i].e} s)</figcaption></figure>`).join('');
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
