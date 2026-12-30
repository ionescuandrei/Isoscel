// Agent 10: publică un clip ca Reel pe Instagram și pe pagina de Facebook, prin Graph API (Meta).
// Folosire (din rădăcina proiectului):
//   node recorder/meta.mjs --autorizare [--pagina "<nume sau id>"]   o singură dată: conectează pagina și contul Instagram legat (se deschide browserul)
//   node recorder/meta.mjs --autorizare --manual   cu aplicația Live (Meta refuză localhost): apoi --cod "<adresa finală din browser, cu ?code=>"
//   node recorder/meta.mjs clipuri/<clip> --simulare [opțiuni]        arată ce s-ar publica, fără API
//   node recorder/meta.mjs clipuri/<clip> [--la "2026-12-16 18:00"] [--doar instagram|facebook] [--acum] [--varianta N]
// Implicit: ambele platforme, programat (fără --la: următoarea zi la 18:00, ora laptopului).
//   Facebook: programarea e făcută de Meta (între 10 minute și 29 de zile în viitor).
//   Instagram: API-ul nu are programare. Scriptul creează o sarcină în Task Scheduler (Windows) care publică la ora aleasă:
//   laptopul trebuie să fie pornit și utilizatorul conectat; dacă e oprit, sarcina rulează la prima pornire.
// Textul: titlul + descrierea variantei recomandate din 04-distributie.md + hashtag-urile (linia „Reels:”, altfel „TikTok:”).
// Coperta Instagram: https://isoscel.com/coperte/NNN.jpg (din recorder/instagram.mjs, apoi npx wrangler deploy). Fără ea, clipul se publică oricum.
// Coperta Facebook: același fișier, din site/coperte/NNN.jpg, pus după încărcare.
//   --coperta: (re)pune coperta pe Reel-ul de Facebook deja încărcat al clipului, publicat sau programat; nu publică nimic.
// Video-ul Instagram: Meta refuză încărcarea directă (ProcessingFailedError), așa că Instagram îl ia de la https://isoscel.com/video/NNN.mp4.
//   --pe-site: copiază fișierul verificat la QA în site/video/NNN.mp4; apoi npx wrangler deploy. Se face înainte de ora programată.
//   --proba: trimite video-ul și coperta la Instagram și așteaptă procesarea, fără să publice nimic.
// Rezultatul: export/meta.json. Aplicația Meta: .meta-client.json {"app_id","app_secret"} (+ "config_id" la Facebook Login for Business); tokenurile: .meta-token.json. Niciunul nu ajunge pe GitHub.
import { randomBytes } from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { liniiSite, LINK_SITE } from './site.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPT = fileURLToPath(import.meta.url);
const TOKEN = join(ROOT, '.meta-token.json'), CLIENT = join(ROOT, '.meta-client.json');
const V = 'v27.0', G = `https://graph.facebook.com/${V}`;
// Cu aplicația Live, Meta refuză localhost (și adresele facebook.com): --manual folosește o pagină HTTPS publică a proiectului
// (politica de confidențialitate), adăugată în Valid OAuth Redirect URIs; utilizatorul copiază adresa finală, cu ?code=.
const MANUAL = process.env.META_REDIRECT_MANUAL || 'https://claude.ai/artifact/N3p8NQ3WsqGpHeoP5PfN2Y', STARE = join(ROOT, '.meta-stare.json');
const PORT = 8642, REDIRECT = `http://localhost:${PORT}/`; // trebuie adăugat exact așa în Facebook Login > Settings > Valid OAuth Redirect URIs
const SCOPE = 'pages_show_list,pages_read_engagement,pages_manage_posts,instagram_basic,instagram_content_publish,business_management,read_insights,instagram_manage_insights,instagram_manage_comments,pages_read_user_content,pages_manage_engagement'; // statistici.mjs + comentarii.mjs
const argv = process.argv.slice(2);
const flag = n => { const i = argv.indexOf('--' + n); if (i < 0) return false; argv.splice(i, 1); return true; };
const opt = n => { const i = argv.indexOf('--' + n); return i < 0 ? null : argv.splice(i, 2)[1]; };
let jurnal = null; // la rularea din Task Scheduler scriem și în export/meta-log.txt
const log = s => { console.log(s); if (jurnal) appendFileSync(jurnal, `[${new Date().toLocaleString('ro-RO')}] ${s}\n`); };


async function main() {
  if (flag('autorizare')) return autorizare(opt('pagina'), flag('fara-config'), flag('manual'));
  const codManual = opt('cod');
  if (codManual) return finalizareManuala(codManual);
  const simulare = flag('simulare'), acum = flag('acum'), dinNou = flag('din-nou'), dinProgramare = flag('din-programare'), proba = flag('proba'), peSite = flag('pe-site'), doarCoperta = flag('coperta');
  const la = opt('la'), doar = opt('doar'), varianta = Number(opt('varianta') || 0);
  const dir = argv[0] && resolve(argv[0]);
  if (!dir || !existsSync(join(dir, '04-distributie.md'))) throw new Error('Folosire: node recorder/meta.mjs clipuri/<clip> [--simulare] [--la "AAAA-LL-ZZ HH:MM"] [--doar instagram|facebook] [--acum]');
  if (doar && !['instagram', 'facebook'].includes(doar)) throw new Error('--doar primește instagram sau facebook.');
  if (dinProgramare) jurnal = join(dir, 'export', 'meta-log.txt');
  const platforme = doar ? [doar] : ['facebook', 'instagram'];

  // Porțile: QA trecut, fișierul verificat la QA, nepublicat deja.
  const qaTxt = existsSync(join(dir, '05-qa-video.md')) ? readFileSync(join(dir, '05-qa-video.md'), 'utf8').split(/\r?\n/) : [];
  if (qaTxt[1]?.trim() !== 'QA: TRECUT') throw new Error('Clipul nu are QA: TRECUT în 05-qa-video.md. Nu se publică.');
  const numit = qaTxt.find(l => l.startsWith('Fișier:'))?.match(/export\/([^\s)]+\.mp4)/)?.[1];
  const video = join(dir, 'export', numit || 'video-cu-voce.mp4');
  if (!existsSync(video)) throw new Error(`Lipsește fișierul verificat la QA: ${video}`);
  if (peSite) {
    const f = join(ROOT, 'site/video', nr(dir) + '.mp4');
    mkdirSync(dirname(f), { recursive: true }); copyFileSync(video, f);
    return log(`${video} → ${f}\nUrmează: npx wrangler deploy`);
  }
  const rezF = join(dir, 'export', 'meta.json');
  const rez = existsSync(rezF) ? JSON.parse(readFileSync(rezF, 'utf8')) : {};
  if (doarCoperta) {
    if (!rez.facebook?.id) throw new Error('Clipul nu are un Reel de Facebook în export/meta.json.');
    if (!await copertaFacebook(tokenuri(), rez.facebook.id, dir)) process.exitCode = 1;
    return;
  }
  for (const p of platforme) {
    const st = rez[p]?.stare;
    if (st && !dinNou && !(dinProgramare && p === 'instagram' && st === 'programat')) throw new Error(`Pe ${p} clipul e deja ${st}${rez[p].url ? ': ' + rez[p].url : ''}. Pentru a doua publicare: --din-nou.`);
  }

  const text = textReel(readFileSync(join(dir, '04-distributie.md'), 'utf8'), varianta, dir);
  const t = acum ? null : (la ? oraLocala(la) : maine18());
  if (t) {
    const min = platforme.includes('facebook') ? 11 : 2;
    if (t < new Date(Date.now() + min * 60000)) throw new Error(`Ora de publicare trebuie să fie în viitor (cel puțin ${min} minute).`);
    if (platforme.includes('facebook') && t > new Date(Date.now() + 29 * 86400000)) throw new Error('Facebook programează cel mult 29 de zile înainte.');
  }
  log(`Text (${text.length} caractere):\n${text}`);
  log(`Platforme: ${platforme.join(', ')}; ${t ? 'programat pentru ' + t.toLocaleString('ro-RO') : 'public acum'}`);
  log(`Video: ${video} (${(statSync(video).size / 1e6).toFixed(1)} MB)`);
  const pub = platforme.includes('instagram') ? { video: await videoPeSite(dir, readFileSync(video)), cop: await coperta(dir) } : null;
  if (platforme.includes('facebook')) log(existsSync(fisCoperta(dir)) ? `Coperta Facebook: ${fisCoperta(dir)}` : `Coperta Facebook lipsește (${fisCoperta(dir)}): Facebook va folosi un cadru din clip.`);
  if (simulare) {
    if (t && platforme.includes('instagram')) log('Instagram: s-ar crea o sarcină în Task Scheduler pentru ora aleasă (laptopul trebuie să fie pornit).');
    return log('SIMULARE: nimic nu s-a publicat.');
  }

  const tok = tokenuri();
  const buf = readFileSync(video);
  if (proba) { await instagram(tok, buf, text, pub, true); return log('PROBĂ: Instagram a procesat video-ul. Nimic nu s-a publicat.'); }
  const salveaza = () => writeFileSync(rezF, JSON.stringify(rez, null, 2));

  if (platforme.includes('facebook')) {
    rez.facebook = await facebook(tok, buf, text, t);
    salveaza();
    log(`FACEBOOK: ${rez.facebook.stare}${rez.facebook.programat ? ' pentru ' + new Date(rez.facebook.programat).toLocaleString('ro-RO') : ''}: ${rez.facebook.url}`);
    await copertaFacebook(tok, rez.facebook.id, dir);
  }
  if (platforme.includes('instagram')) {
    if (t) {
      rez.instagram = programeazaInstagram(dir, t, varianta);
      salveaza();
      log(`INSTAGRAM: programat pentru ${t.toLocaleString('ro-RO')} (sarcina „${rez.instagram.sarcina}” din Task Scheduler; laptopul trebuie să fie pornit).`);
    } else {
      rez.instagram = await instagram(tok, buf, text, pub);
      if (dinProgramare) stergeSarcina(numeSarcina(dir));
      salveaza();
      log(`INSTAGRAM: publicat: ${rez.instagram.url}`);
    }
  }
}

// Textul Reel-ului: titlu, descriere și hashtag-uri, fără cele care țin de TikTok.
function textReel(md, cerut, dir) {
  const variante = [...md.matchAll(/^(\d)\.\s*Titlu:\s*(.+?)\s*\|\s*Descriere:\s*(.+)$/gm)].map(m => ({ n: +m[1], titlu: m[2].trim(), descriere: m[3].trim() }));
  const n = cerut || Number(md.match(/Recomandare:\s*varianta\s*(\d)/i)?.[1] || 1);
  const v = variante.find(x => x.n === n);
  if (!v) throw new Error(`Nu găsesc varianta ${n} de titlu în 04-distributie.md.`);
  const linie = md.match(/^Reels:\s*(.+)$/m)?.[1] || md.match(/^TikTok:\s*(.+)$/m)?.[1] || '';
  const hash = (linie.match(/#[\p{L}\p{N}_]+/gu) || []).filter(h => !/tiktok|fyp|foryou/i.test(h)).slice(0, 30);
  const text = `${v.titlu}\n\n${v.descriere}\n\n${liniiSite(dir)}${hash.length ? '\n\n' + hash.join(' ') : ''}`;
  if (text.length > 2200) throw new Error(`Textul are ${text.length} de caractere (Instagram acceptă maximum 2200).`);
  return text;
}

function oraLocala(s) {
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{1,2}):(\d{2})$/);
  if (!m) throw new Error('Ora se scrie așa: --la "2026-12-16 18:00" (ora laptopului).');
  return new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
}
function maine18() { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 18, 0); }

async function api(url, init = {}) {
  const r = await fetch(url, init);
  const txt = await r.text();
  let j; try { j = JSON.parse(txt); } catch { j = { raw: txt.slice(0, 400) }; }
  if (!r.ok || j.error) {
    const e = j.error || {};
    const err = new Error(`Meta a refuzat cererea (${r.status}${e.code ? ', cod ' + e.code : ''}): ${e.error_user_msg || e.message || j.raw || txt.slice(0, 400)}`);
    err.meta = e;
    if (e.code === 190) err.cod = 3; // token expirat sau retras
    throw err;
  }
  return j;
}
const post = (url, campuri) => api(url, { method: 'POST', body: new URLSearchParams(campuri) });
const incarca = (url, token, buf) => api(url, { method: 'POST', body: buf,
  headers: { Authorization: 'OAuth ' + token, offset: '0', file_size: String(buf.length), 'Content-Type': 'application/octet-stream' } });
const pauza = ms => new Promise(z => setTimeout(z, ms));

// Facebook: Reel pe pagină (start → încărcare → finish), programat de Meta.
async function facebook(tok, buf, text, t) {
  const start = await post(`${G}/${tok.page_id}/video_reels`, { upload_phase: 'start', access_token: tok.page_token });
  const id = start.video_id;
  await incarca(`https://rupload.facebook.com/video-upload/${V}/${id}`, tok.page_token, buf);
  const fin = { upload_phase: 'finish', video_id: id, description: text, access_token: tok.page_token,
    video_state: t ? 'SCHEDULED' : 'PUBLISHED', ...(t ? { scheduled_publish_time: String(Math.floor(t / 1000)) } : {}) };
  await post(`${G}/${tok.page_id}/video_reels`, fin);
  return { id, url: `https://www.facebook.com/reel/${id}`, pagina: tok.page_name, stare: t ? 'programat' : 'publicat',
    programat: t ? t.toISOString() : null, incarcat: new Date().toISOString() };
}

// Coperta e opțională: clipul e deja publicat sau programat, deci o eroare aici se anunță, dar nu oprește nimic.
const fisCoperta = dir => join(ROOT, 'site/coperte', nr(dir) + '.jpg');
async function copertaFacebook(tok, id, dir) {
  if (!existsSync(fisCoperta(dir))) return false;
  let motiv;
  for (let i = 0; i < 4; i++) { // imediat după încărcare, Facebook poate să mai proceseze video-ul
    if (i) await pauza(15000);
    try {
      const f = new FormData();
      f.set('access_token', tok.page_token); f.set('is_preferred', 'true');
      f.set('source', new Blob([readFileSync(fisCoperta(dir))], { type: 'image/jpeg' }), nr(dir) + '.jpg');
      const r = await api(`${G}/${id}/thumbnails`, { method: 'POST', body: f, signal: AbortSignal.timeout(60000) });
      if (r.success) { log(`Coperta Facebook: pusă pe ${id}.`); return true; }
      motiv = JSON.stringify(r);
    } catch (e) { motiv = e.message; if (e.cod === 3) break; }
  }
  log(`ATENȚIE: coperta Facebook nu s-a pus (${motiv}). Reel-ul e în regulă; reîncearcă doar coperta: node recorder/meta.mjs clipuri/${basename(dir)} --coperta`);
  return false;
}

// Instagram: container REELS cu video_url (de rezervă: încărcare resumable), așteptăm procesarea, apoi media_publish.
// Dacă Instagram refuză coperta, reluăm o dată fără ea: clipul programat nu trebuie să se piardă din cauza unei imagini.
async function instagram(tok, buf, text, { video, cop }, proba) {
  let r;
  try { r = await pregateste(tok, buf, text, video, cop); }
  catch (e) {
    if (!cop || e.cod === 3 || e.inCurs) throw e;
    log(`Cu copertă nu a mers (${e.message}). Reiau fără copertă.`);
    r = await pregateste(tok, buf, text, video, null);
  }
  if (proba) return;
  const m = await post(`${G}/${tok.ig_id}/media_publish`, { creation_id: r.id, access_token: r.token });
  const info = await api(`${G}/${m.id}?fields=permalink&access_token=${encodeURIComponent(r.token)}`).catch(() => ({}));
  return { id: m.id, url: info.permalink || `https://www.instagram.com/${tok.ig_username || ''}`, cont: tok.ig_username, stare: 'publicat', publicat: new Date().toISOString() };
}

const nr = dir => basename(dir).slice(0, 3);
// Adresa video-ului, doar dacă site-ul servește exact fișierul verificat la QA (comparat octet cu octet).
async function videoPeSite(dir, buf) {
  const url = `${LINK_SITE}/video/${nr(dir)}.mp4`;
  const ok = await fetch(url, { signal: AbortSignal.timeout(60000) }).then(async r => r.ok && buf.equals(Buffer.from(await r.arrayBuffer())), () => false);
  log(ok ? `Video Instagram: ${url}` : `ATENȚIE: ${url} lipsește sau e altă versiune. Rulează cu --pe-site, apoi npx wrangler deploy; altfel publicarea pe Instagram probabil eșuează.`);
  return ok ? url : null;
}

// Adresa copertei, doar dacă site-ul chiar o servește ca JPEG.
async function coperta(dir) {
  const url = `${LINK_SITE}/coperte/${nr(dir)}.jpg`;
  const ok = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(15000) }).then(r => r.ok && /image\/jpeg/.test(r.headers.get('content-type')), () => false);
  log(ok ? `Coperta Instagram: ${url}` : `Coperta Instagram lipsește (${url}): Instagram va folosi un cadru din clip.`);
  return ok ? url : null;
}

async function pregateste(tok, buf, text, video, cop) {
  const camp = { media_type: 'REELS', ...(video ? { video_url: video } : { upload_type: 'resumable' }), caption: text, share_to_feed: 'true', ...(cop ? { cover_url: cop } : {}) };
  let token = tok.page_token, c;
  try { c = await post(`${G}/${tok.ig_id}/media`, { ...camp, access_token: token }); }
  catch (e) { // documentația Meta indică uneori tokenul de utilizator pentru acest pas
    if (!tok.user_token || ![190, 10, 200].includes(e.meta?.code)) throw e;
    token = tok.user_token; c = await post(`${G}/${tok.ig_id}/media`, { ...camp, access_token: token });
  }
  if (!video) await incarca(`https://rupload.facebook.com/ig-api-upload/${V}/${c.id}`, token, buf);
  let st;
  for (let i = 0; i < 40; i++) { // până la ~10 minute
    await pauza(15000);
    st = (await api(`${G}/${c.id}?fields=status_code,status&access_token=${encodeURIComponent(token)}`)).status_code;
    if (st === 'FINISHED') break;
    if (st === 'ERROR' || st === 'EXPIRED') throw new Error(`Instagram nu a putut procesa video-ul (${st}).`);
  }
  if (st !== 'FINISHED') throw Object.assign(new Error('Instagram procesează încă video-ul după 10 minute. Reîncearcă mai târziu cu --doar instagram --acum.'), { inCurs: true });
  return { id: c.id, token };
}

// Task Scheduler: o sarcină unică la ora aleasă, care rulează acest script cu --doar instagram --acum.
const numeSarcina = dir => `Isoscel Instagram ${basename(dir)}`;
const ps = s => `'${String(s).replace(/'/g, "''")}'`;
function programeazaInstagram(dir, t, varianta) {
  const nume = numeSarcina(dir);
  const args = [`"${SCRIPT}"`, `"${dir}"`, '--doar', 'instagram', '--acum', '--din-programare', ...(varianta ? ['--varianta', String(varianta)] : [])].join(' ');
  const cmd = [
    `$a = New-ScheduledTaskAction -Execute ${ps(process.execPath)} -Argument ${ps(args)} -WorkingDirectory ${ps(ROOT)}`,
    `$t = New-ScheduledTaskTrigger -Once -At ([datetime]::new(${t.getFullYear()},${t.getMonth() + 1},${t.getDate()},${t.getHours()},${t.getMinutes()},0))`,
    `$s = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Minutes 30)`,
    `Register-ScheduledTask -TaskName ${ps(nume)} -Action $a -Trigger $t -Settings $s -Description 'Publica Reel-ul pe Instagram (Agentul 10)' -Force | Out-Null`,
  ].join('; ');
  const r = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', cmd], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('Nu am putut crea sarcina în Task Scheduler: ' + (r.stderr || r.stdout).trim());
  return { stare: 'programat', programat: t.toISOString(), sarcina: nume, nota: 'publicare din Task Scheduler; laptopul trebuie să fie pornit' };
}
function stergeSarcina(nume) {
  spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', `Unregister-ScheduledTask -TaskName ${ps(nume)} -Confirm:$false`], { encoding: 'utf8' });
}

function client() {
  if (!existsSync(CLIENT)) throw Object.assign(new Error('LIPSĂ CONFIGURARE: creează .meta-client.json în rădăcină cu {"app_id": "...", "app_secret": "..."} (din developers.facebook.com > aplicația ta > App settings > Basic).'), { cod: 3 });
  const c = JSON.parse(readFileSync(CLIENT, 'utf8'));
  if (!c.app_id || !c.app_secret) throw Object.assign(new Error('LIPSĂ CONFIGURARE: .meta-client.json trebuie să aibă app_id și app_secret.'), { cod: 3 });
  return c;
}
function tokenuri() {
  if (!existsSync(TOKEN)) throw Object.assign(new Error('LIPSĂ AUTORIZARE: rulează o dată node recorder/meta.mjs --autorizare.'), { cod: 3 });
  return JSON.parse(readFileSync(TOKEN, 'utf8'));
}

// Facebook Login (flux manual): redirect pe http://localhost:8642/, cod → token scurt → token de 60 de zile → token de pagină (fără expirare).
async function autorizare(paginaCeruta, faraConfig, manual) {
  const { app_id, app_secret, config_id } = client();
  const stare = randomBytes(16).toString('hex');
  if (manual) {
    const url = `https://www.facebook.com/${V}/dialog/oauth?` + new URLSearchParams({ client_id: app_id, redirect_uri: MANUAL, state: stare, response_type: 'code', scope: SCOPE, auth_type: 'rerequest' });
    writeFileSync(STARE, JSON.stringify({ stare, pagina: paginaCeruta || null, creat: Date.now() }));
    spawn('cmd', ['/c', 'start', '""', url.replace(/&/g, '^&')], { detached: true, stdio: 'ignore' }).unref();
    console.log('Se deschide browserul. Dacă nu, deschide manual:\n' + url + '\n\nDupă login ajungi pe pagina cu politica de confidențialitate, cu ?code=... în adresă. Copiază adresa din bara browserului și rulează:\n  node recorder/meta.mjs --cod "<adresa copiată>"\nCodul expiră în câteva minute.');
    return;
  }
  const srv = createServer();
  await new Promise((ok, bad) => { srv.once('error', bad); srv.listen(PORT, 'localhost', ok); });
  const url = `https://www.facebook.com/${V}/dialog/oauth?` + new URLSearchParams({ client_id: app_id, redirect_uri: REDIRECT, state: stare, response_type: 'code',
    // Facebook Login for Business: permisiunile vin din configurarea creată în panou (config_id); altfel, din scope.
    ...(config_id && !faraConfig ? { config_id: String(config_id) } : { scope: SCOPE, auth_type: 'rerequest' }) });
  const cod = new Promise((ok, bad) => srv.on('request', (q, s) => {
    const p = new URL(q.url, REDIRECT).searchParams;
    if (!p.get('code') && !p.get('error')) { s.end(); return; }
    const bun = p.get('code') && p.get('state') === stare;
    s.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    s.end(bun ? '<h2>Gata. Poți închide fereastra.</h2>' : '<h2>Autorizarea nu a reușit.</h2>');
    bun ? ok(p.get('code')) : bad(new Error('Autorizare refuzată: ' + (p.get('error_description') || p.get('error') || 'stare greșită')));
  }));
  console.log('Se deschide browserul. Dacă nu, deschide manual:\n' + url);
  spawn('cmd', ['/c', 'start', '""', url.replace(/&/g, '^&')], { detached: true, stdio: 'ignore' }).unref();
  const timp = setTimeout(() => { srv.close(); console.error('Timpul a expirat (5 minute).'); process.exit(1); }, 300000);
  let code;
  try { code = await cod; } finally { clearTimeout(timp); srv.close(); }
  return tokenuriDinCod(code, REDIRECT, paginaCeruta);
}

async function finalizareManuala(intrare) {
  if (!existsSync(STARE)) throw new Error('Pornește întâi: node recorder/meta.mjs --autorizare --manual');
  const s = JSON.parse(readFileSync(STARE, 'utf8'));
  let code = intrare.trim(), st = null;
  if (/^https?:/.test(code)) { const u = new URL(code); const q = new URLSearchParams(u.search + '&' + u.hash.slice(1)); code = q.get('code'); st = q.get('state');
    if (!code) throw new Error('Adresa nu conține codul: ' + (q.get('error_description') || q.get('error') || 'lipsește ?code='));
    if (st && st !== s.stare) throw new Error('Adresa e de la altă încercare de autorizare. Pornește din nou cu --autorizare --manual.'); }
  try { await tokenuriDinCod(code.replace(/#_=_$/, ''), MANUAL, s.pagina); } finally { try { writeFileSync(STARE, '{}'); } catch {} }
}

async function tokenuriDinCod(code, redirect, paginaCeruta) {
  const { app_id, app_secret } = client();
  const scurt = await api(`${G}/oauth/access_token?` + new URLSearchParams({ client_id: app_id, client_secret: app_secret, redirect_uri: redirect, code }));
  const lung = await api(`${G}/oauth/access_token?` + new URLSearchParams({ grant_type: 'fb_exchange_token', client_id: app_id, client_secret: app_secret, fb_exchange_token: scurt.access_token }));
  const ut = encodeURIComponent(lung.access_token), CAMPURI = 'id,name,access_token,instagram_business_account{id,username}';
  let pag = (await api(`${G}/me/accounts?fields=${CAMPURI}&limit=100&access_token=${ut}`)).data || [];
  if (!pag.length) { // pagini administrate printr-un portofoliu de business (Business Manager)
    const biz = (await api(`${G}/me/businesses?fields=id,name&limit=50&access_token=${ut}`).catch(() => ({}))).data || [];
    for (const b of biz) for (const muchie of ['owned_pages', 'client_pages']) {
      const d = (await api(`${G}/${b.id}/${muchie}?fields=${CAMPURI}&limit=100&access_token=${ut}`).catch(() => ({}))).data || [];
      for (const p of d) if (p.access_token && !pag.some(x => x.id === p.id)) pag.push(p);
    }
  }
  if (!pag.length) {
    const perm = ((await api(`${G}/me/permissions?access_token=${ut}`).catch(() => ({}))).data || []).map(p => `${p.permission}:${p.status}`).join(', ');
    const eu = await api(`${G}/me?fields=name&access_token=${ut}`).catch(() => ({}));
    const dbg = (await api(`${G}/debug_token?input_token=${ut}&access_token=${encodeURIComponent(app_id + '|' + app_secret)}`).catch(() => ({}))).data || {};
    const tinte = (dbg.granular_scopes || []).map(g => `${g.scope}: ${g.target_ids ? g.target_ids.length + ' ținte' : 'toate'}`).join(', ');
    throw new Error(`Contul „${eu.name || '?'}” nu administrează nicio pagină de Facebook vizibilă aplicației. Permisiuni primite: ${perm || 'necunoscute'}. Ținte: ${tinte || 'necunoscute'}.`);
  }
  let alese = paginaCeruta ? pag.filter(p => p.id === paginaCeruta || p.name.toLowerCase() === paginaCeruta.toLowerCase()) : pag.filter(p => p.instagram_business_account);
  if (!alese.length) alese = paginaCeruta ? [] : pag;
  if (alese.length !== 1) throw new Error('Alege pagina cu --pagina "<nume>". Pagini găsite: ' + pag.map(p => `${p.name}${p.instagram_business_account ? ' (Instagram @' + p.instagram_business_account.username + ')' : ' (fără Instagram)'}`).join('; '));
  const p = alese[0];
  writeFileSync(TOKEN, JSON.stringify({ page_id: p.id, page_name: p.name, page_token: p.access_token,
    ig_id: p.instagram_business_account?.id || null, ig_username: p.instagram_business_account?.username || null,
    user_token: lung.access_token, user_expira: lung.expires_in ? new Date(Date.now() + lung.expires_in * 1000).toISOString() : null,
    creat: new Date().toISOString() }, null, 2));
  console.log(`AUTORIZAT. Pagina: ${p.name}; Instagram: ${p.instagram_business_account ? '@' + p.instagram_business_account.username : 'NELEGAT (Instagram nu va funcționa)'}. Tokenurile sunt în .meta-token.json (nu ajung pe GitHub).`);
}

// Pornim după ce toate constantele și funcțiile de mai sus sunt definite.
try { await main(); } catch (e) { log('EROARE: ' + e.message); process.exitCode = e.cod || 1; }
