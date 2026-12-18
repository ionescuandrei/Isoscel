// Agent 8: generează voiceover-ul cu ElevenLabs, scenă cu scenă, și calculează timpii scenelor după voce.
// Folosire:
//   node recorder/voce.mjs --voci [cuvânt]                 vocile disponibile în contul tău
//   node recorder/voce.mjs <animatie.html> --text          arată textul trimis și costul, fără apel API
//   node recorder/voce.mjs <animatie.html> --scena 1       generează o singură scenă, ca probă de voce
//   node recorder/voce.mjs <animatie.html>                 generează tot: export/voce/voce.wav + timpi.json
//   ... --simulare                                         ton în loc de voce, fără API (test de flux)
// Apoi: node recorder/record.mjs <animatie.html> --voce
// Corecturi de pronunție: <dosarul clipului>/voce-text.json, de exemplu { "3": "textul scenei 3, fără cifre" }
// Pauze în plus după voce (secunde): <dosarul clipului>/voce-pauze.json, de exemplu { "1": 1.5 } (timp de gândire după hook)
// Viteza pe scenă (0.7–1.2, implicit ELEVENLABS_SPEED sau 1.15): <dosarul clipului>/voce-viteza.json, de exemplu { "1": 1.0 } (hook mai rar)
import ffmpegPath from 'ffmpeg-static';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, openClip } from './browser.mjs';
import { numereInLitere, simboluriRamase } from './numere.mjs';

const RATE = 44100, PAUZA = 0.35, FINAL = 0.8, MAX_TOTAL = 55;
const argv = process.argv.slice(2);
const flag = n => { const i = argv.indexOf('--' + n); if (i < 0) return false; argv.splice(i, 1); return true; };
const opt = n => { const i = argv.indexOf('--' + n); return i < 0 ? null : argv.splice(i, 2)[1]; };

const envFile = join(dirname(fileURLToPath(import.meta.url)), '..', '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);
const env = process.env;
const API = env.ELEVENLABS_BASE_URL || 'https://api.elevenlabs.io';
const MODEL = env.ELEVENLABS_MODEL || 'eleven_multilingual_v2';
const VITEZA = Number(env.ELEVENLABS_SPEED || 1.15);

try { await main(); } catch (e) { console.error(e.message); process.exitCode = e.cod || 1; }

async function main() {
  if (flag('voci')) return voci(argv[0]);
  const doarText = flag('text'), simulare = flag('simulare'), scena = Number(opt('scena') || 0);
  if (!argv[0] || !existsSync(argv[0])) throw new Error('Folosire: node recorder/voce.mjs <animatie.html> [--text | --scena N | --simulare] sau --voci');
  const input = resolve(argv[0]), dir = dirname(input), outDir = join(dir, 'export', simulare ? 'voce-simulare' : 'voce');

  const browser = await launch();
  let scene;
  try { scene = await (await openClip(browser, input)).evaluate(() => window.clip.scenes); } finally { await browser.close(); }

  const fix = existsSync(join(dir, 'voce-text.json')) ? JSON.parse(readFileSync(join(dir, 'voce-text.json'), 'utf8')) : {};
  const pauze = existsSync(join(dir, 'voce-pauze.json')) ? JSON.parse(readFileSync(join(dir, 'voce-pauze.json'), 'utf8')) : {};
  const viteze = existsSync(join(dir, 'voce-viteza.json')) ? JSON.parse(readFileSync(join(dir, 'voce-viteza.json'), 'utf8')) : {};
  const viteza = i => {
    const v = Number(viteze[i + 1] ?? VITEZA);
    // Intervalul acceptat de ElevenLabs pentru speed.
    if (!(v >= 0.7 && v <= 1.2)) throw new Error(`voce-viteza.json, scena ${i + 1}: ${viteze[i + 1]} (trebuie între 0.7 și 1.2)`);
    return v;
  };
  const texte = scene.map((s, i) => fix[i + 1] || numereInLitere(s.vo));
  const probleme = texte.flatMap((t, i) => simboluriRamase(t).length ? [`  scena ${i + 1}: ${simboluriRamase(t).join(' ')}`] : []);
  if (scena && !texte[scena - 1]) throw new Error(`Clipul are doar ${texte.length} scene.`);
  texte.forEach((t, i) => { if (!scena || scena === i + 1) console.log(`${i + 1}. ${t}`); });
  console.log(`Caractere în tot clipul: ${texte.join('').length}`);
  if (probleme.length) throw new Error('Simboluri pe care vocea le-ar citi greșit (scrie scena în litere în voce-text.json):\n' + probleme.join('\n'));
  if (doarText) return;

  if (!simulare) cheie(true);
  mkdirSync(outDir, { recursive: true });
  const piese = [];
  let noi = 0;
  for (let i = 0; i < texte.length; i++) {
    if (scena && scena !== i + 1) continue;
    const corp = { text: texte[i], model_id: MODEL, voice_settings: { stability: 0.5, similarity_boost: 0.75, speed: viteza(i) },
      previous_text: texte[i - 1], next_text: texte[i + 1] };
    if (MODEL !== 'eleven_multilingual_v2') corp.language_code = 'ro';
    // Cache după conținut: o scenă neschimbată nu se plătește a doua oară.
    const hash = createHash('sha256').update(JSON.stringify([env.ELEVENLABS_VOICE_ID, corp])).digest('hex').slice(0, 12);
    const f = join(outDir, `scena-${String(i + 1).padStart(2, '0')}-${hash}.${simulare ? 'wav' : 'mp3'}`);
    if (!existsSync(f)) {
      if (simulare) ffmpeg(['-f', 'lavfi', '-i', `sine=frequency=220:duration=${(texte[i].length / 15).toFixed(2)}`, '-ar', String(RATE), f]);
      else { writeFileSync(f, await genereaza(corp)); noi += texte[i].length; }
    }
    if (scena) { console.log(`Ascultă proba: ${f}\nCaractere generate acum: ${noi}`); return; }
    piese.push(taieLinistea(ffmpeg(['-i', f, '-f', 's16le', '-ac', '1', '-ar', String(RATE), '-']), i + 1));
  }

  // Durata scenei = vocea + o pauză scurtă, dar cel puțin 60% din durata desenată, ca animația să rămână lizibilă.
  let t = 0;
  const timpi = piese.map((p, i) => {
    const voce = p.length / 2 / RATE, o = scene[i];
    const d = Math.max(voce + (i === piese.length - 1 ? FINAL : PAUZA) + Number(pauze[i + 1] || 0), (o.e - o.s) * 0.6);
    const r = { s: Number(t.toFixed(3)), e: Number((t + d).toFixed(3)), voce: Number(voce.toFixed(2)) };
    t += d;
    return r;
  });
  const total = timpi.at(-1).e, pista = Buffer.alloc(Math.ceil(total * RATE) * 2);
  piese.forEach((p, i) => p.copy(pista, Math.round(timpi[i].s * RATE) * 2));
  // -14 LUFS: nivelul uzual pentru platformele video.
  ffmpeg(['-f', 's16le', '-ac', '1', '-ar', String(RATE), '-i', '-', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', String(RATE), join(outDir, 'voce.wav')], pista);
  writeFileSync(join(outDir, 'timpi.json'), JSON.stringify({ total, vo: scene.map(s => s.vo), scene: timpi }, null, 2));

  console.log('\nScenă  desenată  cu voce');
  timpi.forEach((x, i) => console.log(`${String(i + 1).padStart(4)}   ${(scene[i].e - scene[i].s).toFixed(1).padStart(5)} s  ${(x.e - x.s).toFixed(1).padStart(5)} s`));
  console.log(`Total: ${total.toFixed(1)} s. Caractere generate acum: ${noi}${simulare ? ' (simulare)' : ''}\nVoce: ${join(outDir, 'voce.wav')}`);
  if (total > MAX_TOTAL) console.log(`ATENȚIE: peste ${MAX_TOTAL} s. Scurtează scriptul.`);
}

function cheie(siVocea) {
  const lipsa = ['ELEVENLABS_API_KEY', ...(siVocea ? ['ELEVENLABS_VOICE_ID'] : [])].filter(k => !env[k]);
  if (lipsa.length) throw Object.assign(new Error(`LIPSĂ CONFIGURARE: ${lipsa.join(', ')}. Copiază .env.example ca .env și completează.`), { cod: 3 });
  return { 'xi-api-key': env.ELEVENLABS_API_KEY };
}

async function cere(cale, o = {}) {
  const r = await fetch(API + cale, { ...o, headers: { ...cheie(false), ...o.headers }, signal: AbortSignal.timeout(120000) });
  if (r.ok) return r;
  const txt = await r.text();
  let d = txt; try { d = JSON.parse(txt).detail?.message || txt; } catch { /* răspuns care nu e JSON */ }
  throw new Error(`ElevenLabs a răspuns ${r.status}: ${String(d).slice(0, 400)}`);
}

async function genereaza(corp) {
  const r = await cere(`/v1/text-to-speech/${encodeURIComponent(env.ELEVENLABS_VOICE_ID)}?output_format=mp3_44100_128`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corp) });
  return Buffer.from(await r.arrayBuffer());
}

async function voci(cauta) {
  const q = new URLSearchParams({ page_size: '100', ...(cauta ? { search: cauta } : {}) });
  const { voices, has_more } = await (await cere('/v2/voices?' + q)).json();
  for (const v of voices) console.log(`${v.voice_id}  ${v.name}  [${v.category}] ${Object.values(v.labels || {}).join(', ')}`);
  console.log(`${voices.length} voci${has_more ? ' (mai sunt; caută cu --voci <cuvânt>)' : ''}. Pune voice_id-ul ales în .env, la ELEVENLABS_VOICE_ID.`);
}

function ffmpeg(args, input) {
  const r = spawnSync(ffmpegPath, ['-y', '-loglevel', 'error', ...args], { input, maxBuffer: 1 << 28 });
  if (r.error || r.status !== 0) throw new Error('ffmpeg: ' + (r.error?.message || r.stderr));
  return r.stdout;
}

// Scoate liniștea de la capete (sub ~-42 dB), lăsând 40 ms margine. Un zgomot scurt (sub 80 ms), despărțit de voce
// prin peste 250 ms de liniște, nu e voce: îl tăiem și pe el (ElevenLabs lasă uneori un clic la sfârșitul fișierului).
function taieLinistea(b, nr) {
  const n = b.length >> 1, prag = 260, m = Math.round(0.04 * RATE), w = Math.round(0.01 * RATE);
  const sunet = [];
  for (let i = 0; i < n; i += w) { let v = 0; for (let j = i; j < Math.min(n, i + w); j++) v = Math.max(v, Math.abs(b.readInt16LE(j * 2))); sunet.push(v >= prag); }
  // Bucățile de sunet, în cadre de 10 ms.
  const buc = [];
  sunet.forEach((v, k) => { if (!v) return; const u = buc.at(-1); if (u && k === u[1] + 1) u[1] = k; else buc.push([k, k]); });
  if (!buc.length) throw new Error(`Scena ${nr}: fișierul audio e gol sau mut.`);
  const scurt = x => x[1] - x[0] + 1 < 8;
  while (buc.length > 1 && scurt(buc[0]) && buc[1][0] - buc[0][1] > 25) buc.shift();
  while (buc.length > 1 && scurt(buc.at(-1)) && buc.at(-1)[0] - buc.at(-2)[1] > 25) buc.pop();
  const a = buc[0][0] * w, z = Math.min(n, (buc.at(-1)[1] + 1) * w);
  return b.subarray(Math.max(0, a - m) * 2, Math.min(n, z + m) * 2);
}
