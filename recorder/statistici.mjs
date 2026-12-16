// Statisticile clipurilor publicate: YouTube (Data API + Analytics API), Instagram și Facebook (Graph API).
// Folosire (din rădăcina proiectului):
//   node recorder/statistici.mjs                       toate clipurile publicate: tabel în consolă, fără să scrie nimic
//   node recorder/statistici.mjs clipuri/<clip> ...    doar clipurile date
//   ... --scrie                                        completează rândurile din analiza/jurnal.md și salvează instantaneul în analiza/statistici.json
//   ... --doar youtube|instagram|facebook
//   node recorder/statistici.mjs --programeaza         sarcină zilnică în Task Scheduler (20:00) care rulează --scrie
// TikTok nu are API fără aplicație aprobată: cifrele de acolo le dă utilizatorul (captură sau mesaj).
// Permisiuni în plus față de publicare: YouTube youtube.readonly + yt-analytics.readonly; Meta read_insights,
// instagram_manage_insights. Se iau cu --autorizare în youtube.mjs și meta.mjs.
// Regula biroului: nu inventăm cifre. Ce nu vine din API rămâne gol în jurnal.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPT = fileURLToPath(import.meta.url);
const JURNAL = join(ROOT, 'analiza', 'jurnal.md'), ISTORIC = join(ROOT, 'analiza', 'statistici.json');
const G = 'https://graph.facebook.com/v27.0';
if (existsSync(join(ROOT, '.env'))) process.loadEnvFile(join(ROOT, '.env'));
const env = process.env;
const argv = process.argv.slice(2);
const flag = n => { const i = argv.indexOf('--' + n); if (i < 0) return false; argv.splice(i, 1); return true; };
const opt = n => { const i = argv.indexOf('--' + n); return i < 0 ? null : argv.splice(i, 2)[1]; };
const PLATFORME = { youtube: 'Shorts', instagram: 'Instagram', facebook: 'Facebook' };

async function main() {
  if (flag('programeaza')) return programeaza();
  const scrie = flag('scrie'), doar = opt('doar');
  if (doar && !PLATFORME[doar]) throw new Error('--doar youtube, --doar instagram sau --doar facebook');
  const dirs = argv.length ? argv.map(a => resolve(a)) : readdirSync(join(ROOT, 'clipuri'), { withFileTypes: true })
    .filter(d => d.isDirectory() && /^\d{3}-/.test(d.name)).map(d => join(ROOT, 'clipuri', d.name));

  const acum = new Date(), rezultate = [], probleme = new Set();
  let yt = null, meta = null;
  for (const dir of dirs) {
    const clip = basename(dir), durata = durataClip(dir);
    const ytF = join(dir, 'export', 'youtube.json'), mF = join(dir, 'export', 'meta.json');
    const pub = [];
    if (existsSync(ytF)) { const j = JSON.parse(readFileSync(ytF, 'utf8')); pub.push({ p: 'youtube', id: j.id, ora: j.programat || j.incarcat, titlu: j.titlu }); }
    if (existsSync(mF)) {
      const j = JSON.parse(readFileSync(mF, 'utf8'));
      // Instagram are id doar după publicarea efectivă (sarcina din Task Scheduler).
      if (j.instagram?.id) pub.push({ p: 'instagram', id: j.instagram.id, ora: j.instagram.publicat || j.instagram.programat });
      if (j.facebook?.id) pub.push({ p: 'facebook', id: j.facebook.id, ora: j.facebook.programat || j.facebook.publicat || j.facebook.incarcat });
    }
    for (const x of pub) {
      if (doar && x.p !== doar) continue;
      if (x.ora && new Date(x.ora) > acum) continue; // încă programat, nu e public
      try {
        let m;
        if (x.p === 'youtube') m = await youtube(yt ??= await tokenYoutube(), x.id, x.ora, durata);
        if (x.p === 'instagram') m = await instagram(meta ??= tokenuriMeta(), x.id, durata);
        if (x.p === 'facebook') m = await facebook(meta ??= tokenuriMeta(), x.id, durata);
        rezultate.push({ clip, platforma: PLATFORME[x.p], ora: x.ora, titlu: x.titlu, ...m });
      } catch (e) {
        if (e.cod === 3) { probleme.add(e.message); continue; }
        probleme.add(`${clip} ${PLATFORME[x.p]}: ${e.message}`);
      }
    }
  }

  if (!rezultate.length) console.log('Niciun clip public cu statistici disponibile (cele programate apar după ora publicării).');
  else afiseaza(rezultate);
  for (const p of probleme) console.log('ATENȚIE: ' + p);
  if (scrie && rezultate.length) { scrieJurnal(rezultate); salveazaIstoric(rezultate, acum); console.log(`\nScris în ${JURNAL} și în ${ISTORIC}.`); }
  if (probleme.size) process.exitCode = [...probleme].some(p => p.startsWith('LIPSĂ')) ? 3 : 1;
}

// Durata clipului (secunde), pentru „% vizionat” pe Instagram și Facebook.
function durataClip(dir) {
  const t = join(dir, 'export', 'voce', 'timpi.json');
  if (existsSync(t)) return JSON.parse(readFileSync(t, 'utf8')).total;
  const qa = join(dir, '05-qa-video.md');
  const m = existsSync(qa) && readFileSync(qa, 'utf8').match(/^Fișier:.*?\((\d+(?:[.,]\d+)?) s/m);
  return m ? Number(m[1].replace(',', '.')) : null;
}

const procent = (x, total) => (x == null || !total) ? null : Math.round(1000 * x / total) / 10;

// ---------- YouTube ----------
function clientYoutube() {
  const f = join(ROOT, '.youtube-client.json');
  if (existsSync(f)) { const c = JSON.parse(readFileSync(f, 'utf8')); const x = c.installed || c.web || {}; if (x.client_id && x.client_secret) return { client_id: x.client_id, client_secret: x.client_secret }; }
  if (env.YOUTUBE_CLIENT_ID && env.YOUTUBE_CLIENT_SECRET) return { client_id: env.YOUTUBE_CLIENT_ID, client_secret: env.YOUTUBE_CLIENT_SECRET };
  throw Object.assign(new Error('LIPSĂ CONFIGURARE YouTube: lipsește .youtube-client.json.'), { cod: 3 });
}
async function tokenYoutube() {
  const f = join(ROOT, '.youtube-token.json');
  if (!existsSync(f)) throw Object.assign(new Error('LIPSĂ AUTORIZARE YouTube: rulează node recorder/youtube.mjs --autorizare.'), { cod: 3 });
  const { refresh_token } = JSON.parse(readFileSync(f, 'utf8'));
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ ...clientYoutube(), refresh_token, grant_type: 'refresh_token' }) });
  const j = await r.json();
  if (!r.ok) throw Object.assign(new Error(`LIPSĂ AUTORIZARE YouTube (${j.error_description || j.error}): rulează node recorder/youtube.mjs --autorizare.`), { cod: 3 });
  if (!/yt-analytics\.readonly/.test(j.scope || '') || !/youtube\.readonly/.test(j.scope || ''))
    throw Object.assign(new Error('LIPSĂ PERMISIUNE YouTube: autorizarea veche are doar încărcare. Rulează o dată node recorder/youtube.mjs --autorizare.'), { cod: 3 });
  return j.access_token;
}
async function google(url, token) {
  const r = await fetch(url, { headers: { Authorization: 'Bearer ' + token } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Google a refuzat cererea (${r.status}): ${j.error?.message || 'fără detalii'}`);
  return j;
}
const zi = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
async function youtube(token, id, ora, durata) {
  const v = await google(`https://youtube.googleapis.com/youtube/v3/videos?part=statistics&id=${id}`, token);
  const s = v.items?.[0]?.statistics;
  if (!s) throw new Error('videoclipul nu mai e accesibil');
  // Analytics: datele au întârziere de 1–2 zile; până atunci rândurile lipsesc și coloanele rămân goale.
  let a = {}, eroareA = null;
  try {
    a = await google('https://youtubeanalytics.googleapis.com/v2/reports?' + new URLSearchParams({
      ids: 'channel==MINE', startDate: zi(ora || Date.now()), endDate: zi(Date.now()), filters: `video==${id}`,
      metrics: 'views,averageViewDuration,averageViewPercentage,shares,videosAddedToPlaylists,subscribersGained' }), token);
  } catch (e) { eroareA = e.message.slice(0, 160); }
  const rand = a.rows?.[0], col = n => { const i = (a.columnHeaders || []).findIndex(c => c.name === n); return rand && i >= 0 ? rand[i] : null; };
  const avg = col('averageViewDuration');
  return {
    vizualizari: num(s.viewCount), comentarii: num(s.commentCount), aprecieri: num(s.likeCount),
    pctVizionat: col('averageViewPercentage') == null ? null : Math.round(10 * col('averageViewPercentage')) / 10,
    timpMediu: avg, distribuiri: col('shares'),
    // YouTube nu are „salvări”; cel mai apropiat semnal: adăugări în playlisturi (inclusiv „Vizionează mai târziu”).
    salvari: col('videosAddedToPlaylists'), abonati: col('subscribersGained'),
    nota: eroareA ? `Analytics: ${eroareA}` : rand ? null : 'Analytics încă fără date (întârziere 1–2 zile)',
  };
}

// ---------- Meta ----------
function tokenuriMeta() {
  const f = join(ROOT, '.meta-token.json');
  if (!existsSync(f)) throw Object.assign(new Error('LIPSĂ AUTORIZARE Meta: rulează node recorder/meta.mjs --autorizare --fara-config.'), { cod: 3 });
  return JSON.parse(readFileSync(f, 'utf8'));
}
async function graph(url) {
  const r = await fetch(url);
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) {
    const e = j.error || {};
    const err = new Error(`Meta a refuzat cererea (${r.status}${e.code ? ', cod ' + e.code : ''}): ${e.message || 'fără detalii'}`);
    if ([10, 200, 283].includes(e.code) || e.code === 190)
      Object.assign(err, { cod: 3, message: `LIPSĂ PERMISIUNE Meta (${e.message}). Adaugă read_insights și instagram_manage_insights în aplicația Meta, apoi rulează node recorder/meta.mjs --autorizare --fara-config.` });
    throw err;
  }
  return j;
}
const valori = j => Object.fromEntries((j.data || []).map(d => [d.name, d.values?.[0]?.value ?? d.total_value?.value ?? null]));
const num = x => (x == null || x === '' || typeof x === 'object') ? null : Number(x);

async function instagram(tok, id, durata) {
  const metrici = 'views,comments,saved,shares,likes,reach,ig_reels_avg_watch_time,reels_skip_rate';
  const q = token => graph(`${G}/${id}/insights?` + new URLSearchParams({ metric: metrici, access_token: token }));
  let j;
  try { j = await q(tok.page_token); } catch (e) { if (!tok.user_token) throw e; j = await q(tok.user_token); }
  const v = valori(j);
  // reels_skip_rate: procentul de vizionări care au sărit peste primele 3 s; rămași la 3 s = 100 − skip.
  const skip = num(v.reels_skip_rate);
  const avgS = v.ig_reels_avg_watch_time == null ? null : num(v.ig_reels_avg_watch_time) / 1000; // milisecunde
  return {
    vizualizari: num(v.views), comentarii: num(v.comments), salvari: num(v.saved), distribuiri: num(v.shares), aprecieri: num(v.likes),
    ramasi3s: skip == null ? null : Math.round(10 * (100 - skip)) / 10,
    timpMediu: avgS, pctVizionat: procent(avgS, durata),
    nota: Object.keys(v).length ? null : 'Instagram încă fără date (întârziere până la 48 h)',
  };
}

async function facebook(tok, id, durata) {
  const j = await graph(`${G}/${id}/video_insights?` + new URLSearchParams({
    metric: 'blue_reels_play_count,post_video_avg_time_watched,post_video_social_actions,post_video_likes_by_reaction_type', access_token: tok.page_token }));
  const v = valori(j);
  const c = await graph(`${G}/${id}/comments?` + new URLSearchParams({ summary: 'true', limit: '0', filter: 'stream', access_token: tok.page_token }));
  const comentarii = num(c.summary?.total_count);
  // post_video_social_actions = comentarii + distribuiri (după documentația Meta); distribuirile = diferența.
  const sociale = num(v.post_video_social_actions);
  const distribuiri = sociale != null && comentarii != null && sociale >= comentarii ? sociale - comentarii : null;
  const avgS = v.post_video_avg_time_watched == null ? null : num(v.post_video_avg_time_watched) / 1000; // milisecunde
  const reactii = v.post_video_likes_by_reaction_type;
  return {
    vizualizari: num(v.blue_reels_play_count), comentarii, distribuiri,
    aprecieri: reactii && typeof reactii === 'object' ? Object.values(reactii).reduce((a, b) => a + Number(b || 0), 0) : num(reactii),
    timpMediu: avgS, pctVizionat: procent(avgS, durata),
    nota: Object.keys(v).length ? null : 'Facebook încă fără date',
  };
}

// ---------- Ieșire ----------
const f = (x, suf = '') => x == null ? '–' : (Number.isInteger(x) ? String(x) : x.toFixed(1)) + suf;
function afiseaza(rez) {
  console.log('Clip                          Platformă   Vizualiz.  La 3 s  % vizion.  Timp mediu  Coment.  Salvări  Distrib.  Aprecieri');
  for (const r of rez) {
    console.log([r.clip.padEnd(29), r.platforma.padEnd(10), f(r.vizualizari).padStart(9), f(r.ramasi3s, '%').padStart(7), f(r.pctVizionat, '%').padStart(9),
      f(r.timpMediu, ' s').padStart(10), f(r.comentarii).padStart(8), f(r.salvari).padStart(8), f(r.distribuiri).padStart(9), f(r.aprecieri).padStart(10)].join('  ')
      + (r.nota ? `   (${r.nota})` : ''));
  }
  if (rez.some(r => r.platforma === 'Shorts')) console.log('Notă: la Shorts, „Salvări” = adăugări în playlisturi; „La 3 s” și „Complete” nu există în API.');
}

// Coloanele jurnalului: Clip | Platformă | Publicat | Titlu folosit | Vizualizări | Rămași la 3 s | % vizionat | Complete | Comentarii | Salvări | Distribuiri | Stare
function scrieJurnal(rez) {
  const linii = readFileSync(JURNAL, 'utf8').split('\n');
  for (const r of rez) {
    const i = linii.findIndex(l => l.startsWith(`| ${r.clip} | ${r.platforma} |`));
    if (i < 0) { console.log(`ATENȚIE: ${r.clip} ${r.platforma} nu are rând în jurnal; nu l-am adăugat.`); continue; }
    const c = linii[i].split('|').slice(1, -1).map(s => s.trim());
    const pune = (k, val) => { if (val != null) c[k] = val; };
    if (!c[2] && r.ora) c[2] = oraJurnal(r.ora);
    if (!c[3] && r.titlu) c[3] = r.titlu.replace(/\|/g, '/');
    pune(4, r.vizualizari == null ? null : String(r.vizualizari));
    pune(5, r.ramasi3s == null ? null : f(r.ramasi3s, '%'));
    pune(6, r.pctVizionat == null ? null : f(r.pctVizionat, '%'));
    pune(8, r.comentarii == null ? null : String(r.comentarii));
    pune(9, r.salvari == null ? null : String(r.salvari));
    pune(10, r.distribuiri == null ? null : String(r.distribuiri));
    if (c[11] === 'programat') c[11] = 'publicat';
    linii[i] = '| ' + c.join(' | ') + ' |';
  }
  writeFileSync(JURNAL, linii.join('\n'));
}
function oraJurnal(s) { const d = new Date(s); return `${zi(d)} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; }

// Istoricul păstrează fiecare citire, cu vârsta clipului în ore, ca să se poată compara 48 h cu 7 zile.
function salveazaIstoric(rez, acum) {
  const ist = existsSync(ISTORIC) ? JSON.parse(readFileSync(ISTORIC, 'utf8')) : [];
  for (const r of rez) ist.push({ citit: acum.toISOString(), oreDeLaPublicare: r.ora ? Math.round((acum - new Date(r.ora)) / 36e5) : null, ...r });
  writeFileSync(ISTORIC, JSON.stringify(ist, null, 2));
}

// Task Scheduler: în fiecare zi la 20:00 (sau la prima pornire după), cu --scrie.
function programeaza() {
  const ps = s => `'${String(s).replace(/'/g, "''")}'`;
  const cmd = [
    `$a = New-ScheduledTaskAction -Execute ${ps(process.execPath)} -Argument ${ps(`"${SCRIPT}" --scrie`)} -WorkingDirectory ${ps(ROOT)}`,
    `$t = New-ScheduledTaskTrigger -Daily -At 20:00`,
    `$s = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Minutes 15)`,
    `Register-ScheduledTask -TaskName 'Isoscel Statistici' -Action $a -Trigger $t -Settings $s -Description 'Statisticile clipurilor in analiza/jurnal.md' -Force | Out-Null`,
  ].join('; ');
  const r = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', cmd], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('Nu am putut crea sarcina: ' + (r.stderr || r.stdout).trim());
  console.log('PROGRAMAT: sarcina „Isoscel Statistici” rulează zilnic la 20:00 (sau la prima pornire a laptopului după).');
}

// Pornim după ce toate constantele și funcțiile de mai sus sunt definite.
try { await main(); } catch (e) { console.error(e.message); process.exitCode = e.cod || 1; }
