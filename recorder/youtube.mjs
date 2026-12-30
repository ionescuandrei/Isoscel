// Agent 9: publică un clip pe YouTube (Shorts) prin YouTube Data API v3.
// Folosire (din rădăcina proiectului):
//   node recorder/youtube.mjs --autorizare                          o singură dată: conectează canalul (se deschide browserul)
//   node recorder/youtube.mjs clipuri/<clip> --simulare             arată ce s-ar publica, fără API
//   node recorder/youtube.mjs clipuri/<clip> [--la "2026-12-16 18:00"] [--privat | --public] [--varianta N]
// Implicit: programat (privat până la ora aleasă; fără --la: următoarea zi la 18:00, ora laptopului).
// Titlul, descrierea și hashtag-urile vin din 04-distributie.md (varianta recomandată). Rezultatul: export/youtube.json.
// Clientul OAuth: .youtube-client.json (JSON-ul descărcat din Google Cloud); tokenul canalului: .youtube-token.json. Niciunul nu ajunge pe GitHub.
import { createHash, randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { liniiSite } from './site.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TOKEN = join(ROOT, '.youtube-token.json');
if (existsSync(join(ROOT, '.env'))) process.loadEnvFile(join(ROOT, '.env'));
const env = process.env;
const argv = process.argv.slice(2);
const flag = n => { const i = argv.indexOf('--' + n); if (i < 0) return false; argv.splice(i, 1); return true; };
const opt = n => { const i = argv.indexOf('--' + n); return i < 0 ? null : argv.splice(i, 2)[1]; };
// Încărcare + statistici (statistici.mjs) + răspunsuri la comentarii (comentarii.mjs).
const SCOPE = ['youtube.upload', 'youtube.readonly', 'yt-analytics.readonly', 'youtube.force-ssl'].map(s => 'https://www.googleapis.com/auth/' + s).join(' ');
// Deciziile canalului (utilizatorul, 2026-12-15): nu e „conceput pentru copii”, fără declarație de conținut sintetic realist.
const PENTRU_COPII = false, CONTINUT_SINTETIC = false, CATEGORIE = '27'; // 27 = Educație

try { await main(); } catch (e) { console.error(e.message); process.exitCode = e.cod || 1; }

async function main() {
  if (flag('autorizare')) return autorizare();
  const simulare = flag('simulare'), privat = flag('privat'), pub = flag('public'), dinNou = flag('din-nou');
  const la = opt('la'), varianta = Number(opt('varianta') || 0);
  const dir = argv[0] && resolve(argv[0]);
  if (!dir || !existsSync(join(dir, '04-distributie.md'))) throw new Error('Folosire: node recorder/youtube.mjs clipuri/<clip> [--simulare] [--la "AAAA-LL-ZZ HH:MM"] [--privat | --public]');

  // Porțile: QA trecut, video cu voce, nepublicat deja.
  const qaTxt = existsSync(join(dir, '05-qa-video.md')) ? readFileSync(join(dir, '05-qa-video.md'), 'utf8').split(/\r?\n/) : [];
  if (qaTxt[1]?.trim() !== 'QA: TRECUT') throw new Error('Clipul nu are QA: TRECUT în 05-qa-video.md. Nu se publică.');
  // Se publică exact fișierul verificat de Agentul 7 (linia „Fișier:” din 05-qa-video.md).
  const numit = qaTxt.find(l => l.startsWith('Fișier:'))?.match(/export\/([^\s)]+\.mp4)/)?.[1];
  const video = join(dir, 'export', numit || 'video-cu-voce.mp4');
  if (!existsSync(video)) throw new Error(`Lipsește fișierul verificat la QA: ${video}`);
  const rez = join(dir, 'export', 'youtube.json');
  if (existsSync(rez) && !dinNou) throw new Error(`Clipul e deja încărcat: ${JSON.parse(readFileSync(rez, 'utf8')).url}. Pentru o a doua încărcare: --din-nou.`);

  const meta = metadate(readFileSync(join(dir, '04-distributie.md'), 'utf8'), varianta, dir);
  let status;
  if (pub) status = { privacyStatus: 'public' };
  else if (privat) status = { privacyStatus: 'private' };
  else {
    const t = la ? oraLocala(la) : maine18();
    if (t <= new Date(Date.now() + 15 * 60000)) throw new Error('Ora de publicare trebuie să fie în viitor (cel puțin 15 minute).');
    status = { privacyStatus: 'private', publishAt: t.toISOString() };
  }
  Object.assign(status, { selfDeclaredMadeForKids: PENTRU_COPII, containsSyntheticMedia: CONTINUT_SINTETIC, embeddable: true });
  const corp = { snippet: { title: meta.titlu, description: meta.descriere, tags: meta.taguri, categoryId: CATEGORIE, defaultLanguage: 'ro', defaultAudioLanguage: 'ro' }, status };

  console.log(`Titlu: ${meta.titlu}\nDescriere:\n${meta.descriere}\nTaguri: ${meta.taguri.join(', ')}`);
  console.log(`Vizibilitate: ${status.publishAt ? 'programat pentru ' + new Date(status.publishAt).toLocaleString('ro-RO') : status.privacyStatus}`);
  console.log(`Video: ${video} (${(statSync(video).size / 1e6).toFixed(1)} MB)`);
  if (simulare) return console.log('SIMULARE: nimic nu s-a încărcat.');

  const acces = await tokenAcces();
  const buf = readFileSync(video);
  const init = await fetch('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', {
    method: 'POST', body: JSON.stringify(corp),
    headers: { Authorization: 'Bearer ' + acces, 'Content-Type': 'application/json; charset=UTF-8', 'X-Upload-Content-Length': String(buf.length), 'X-Upload-Content-Type': 'video/mp4' } });
  if (!init.ok) throw new Error(`YouTube a refuzat încărcarea (${init.status}): ${await eroare(init)}`);
  const sesiune = init.headers.get('location');

  let r, de = 0;
  for (let incercare = 0; incercare < 3; incercare++) {
    try {
      r = await fetch(sesiune, { method: 'PUT', body: buf.subarray(de), headers: { 'Content-Type': 'video/mp4', ...(de ? { 'Content-Range': `bytes ${de}-${buf.length - 1}/${buf.length}` } : {}) } });
      if (r.ok || r.status < 500) break;
    } catch { /* rețea: verificăm mai jos cât a ajuns */ }
    // Reluare: întrebăm câți octeți au ajuns și trimitem restul.
    await new Promise(z => setTimeout(z, 2000 * (incercare + 1)));
    const st = await fetch(sesiune, { method: 'PUT', headers: { 'Content-Range': `bytes */${buf.length}` } });
    if (st.ok) { r = st; break; }
    de = st.status === 308 && st.headers.get('range') ? Number(st.headers.get('range').split('-')[1]) + 1 : 0;
  }
  if (!r?.ok) throw new Error(`Încărcarea a eșuat (${r?.status}): ${r ? await eroare(r) : 'fără răspuns'}`);
  const v = await r.json();
  const out = { id: v.id, url: `https://youtube.com/shorts/${v.id}`, studio: `https://studio.youtube.com/video/${v.id}/edit`,
    titlu: meta.titlu, vizibilitate: v.status?.privacyStatus, programat: v.status?.publishAt || null, incarcat: new Date().toISOString() };
  writeFileSync(rez, JSON.stringify(out, null, 2));
  console.log(`\nÎNCĂRCAT: ${out.url}\nYouTube Studio: ${out.studio}\nVizibilitate: ${out.vizibilitate}${out.programat ? ', public de la ' + new Date(out.programat).toLocaleString('ro-RO') : ''}`);
}

// Varianta recomandată din 04-distributie.md („Recomandare: varianta N”), sau cea cerută cu --varianta.
function metadate(md, cerut, dir) {
  const variante = [...md.matchAll(/^(\d)\.\s*Titlu:\s*(.+?)\s*\|\s*Descriere:\s*(.+)$/gm)].map(m => ({ n: +m[1], titlu: m[2].trim(), descriere: m[3].trim() }));
  const n = cerut || Number(md.match(/Recomandare:\s*varianta\s*(\d)/i)?.[1] || 1);
  const v = variante.find(x => x.n === n);
  if (!v) throw new Error(`Nu găsesc varianta ${n} de titlu în 04-distributie.md.`);
  const hash = (md.match(/^Shorts:\s*(.+)$/m)?.[1] || '#shorts').match(/#[\p{L}\p{N}_]+/gu) || ['#shorts'];
  const curat = s => s.replace(/[<>]/g, ''); // YouTube nu acceptă < și > în titlu și descriere
  const titlu = curat(v.titlu);
  if (titlu.length > 100) throw new Error(`Titlul are ${titlu.length} de caractere (maximum 100).`);
  return { titlu, descriere: curat(v.descriere) + '\n\n' + liniiSite(dir) + '\n\n' + hash.join(' '), taguri: hash.map(h => h.slice(1)).filter(t => t !== 'shorts') };
}

function oraLocala(s) {
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{1,2}):(\d{2})$/);
  if (!m) throw new Error('Ora se scrie așa: --la "2026-12-16 18:00" (ora laptopului).');
  return new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
}
function maine18() { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 18, 0); }

// Clientul OAuth: JSON-ul descărcat din Google Cloud, salvat ca .youtube-client.json, sau YOUTUBE_CLIENT_ID/SECRET în .env.
function client() {
  const f = join(ROOT, '.youtube-client.json');
  if (existsSync(f)) { const c = JSON.parse(readFileSync(f, 'utf8')); const x = c.installed || c.web || {}; if (x.client_id && x.client_secret) return { client_id: x.client_id, client_secret: x.client_secret }; }
  const lipsa = ['YOUTUBE_CLIENT_ID', 'YOUTUBE_CLIENT_SECRET'].filter(k => !env[k]);
  if (lipsa.length) throw Object.assign(new Error('LIPSĂ CONFIGURARE: pune JSON-ul clientului OAuth (Desktop app) ca .youtube-client.json în rădăcina proiectului.'), { cod: 3 });
  return { client_id: env.YOUTUBE_CLIENT_ID, client_secret: env.YOUTUBE_CLIENT_SECRET };
}

async function eroare(r) { const t = await r.text(); try { return JSON.parse(t).error?.message || t; } catch { return t.slice(0, 400); } }

async function tokenAcces() {
  if (!existsSync(TOKEN)) throw Object.assign(new Error('LIPSĂ AUTORIZARE: rulează o dată node recorder/youtube.mjs --autorizare.'), { cod: 3 });
  const { refresh_token } = JSON.parse(readFileSync(TOKEN, 'utf8'));
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ ...client(), refresh_token, grant_type: 'refresh_token' }) });
  if (!r.ok) throw Object.assign(new Error(`Autorizarea a expirat sau a fost retrasă (${await eroare(r)}). Rulează din nou --autorizare.`), { cod: 3 });
  return (await r.json()).access_token;
}

// OAuth pentru aplicații desktop: redirect pe 127.0.0.1 (port aleator) și PKCE.
async function autorizare() {
  const { client_id, client_secret } = client();
  const verifier = randomBytes(48).toString('base64url'), challenge = createHash('sha256').update(verifier).digest('base64url');
  const stare = randomBytes(16).toString('hex');
  const srv = createServer();
  await new Promise(z => srv.listen(0, '127.0.0.1', z));
  const redirect = `http://127.0.0.1:${srv.address().port}`;
  const url = 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id, redirect_uri: redirect, response_type: 'code', scope: SCOPE,
    access_type: 'offline', prompt: 'consent', code_challenge: challenge, code_challenge_method: 'S256', state: stare });
  const cod = new Promise((ok, bad) => srv.on('request', (q, s) => {
    const p = new URL(q.url, redirect).searchParams;
    if (!p.get('code') && !p.get('error')) { s.end(); return; }
    s.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    s.end(p.get('code') && p.get('state') === stare ? '<h2>Gata. Poți închide fereastra.</h2>' : '<h2>Autorizarea nu a reușit.</h2>');
    p.get('code') && p.get('state') === stare ? ok(p.get('code')) : bad(new Error('Autorizare refuzată: ' + (p.get('error') || 'stare greșită')));
  }));
  console.log('Se deschide browserul. Dacă nu, deschide manual:\n' + url);
  spawn('cmd', ['/c', 'start', '""', url.replace(/&/g, '^&')], { detached: true, stdio: 'ignore' }).unref();
  const timp = setTimeout(() => { srv.close(); console.error('Timpul a expirat (5 minute).'); process.exit(1); }, 300000);
  const code = await cod;
  clearTimeout(timp); srv.close();
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST',
    body: new URLSearchParams({ client_id, client_secret, code, code_verifier: verifier, redirect_uri: redirect, grant_type: 'authorization_code' }) });
  if (!r.ok) throw new Error('Schimbul codului a eșuat: ' + await eroare(r));
  const t = await r.json();
  if (!t.refresh_token) throw new Error('Google nu a trimis refresh_token. Retrage accesul aplicației din contul Google și reîncearcă.');
  writeFileSync(TOKEN, JSON.stringify({ refresh_token: t.refresh_token, creat: new Date().toISOString() }, null, 2));
  console.log('AUTORIZAT. Tokenul canalului e salvat în .youtube-token.json (nu ajunge pe GitHub).');
}
