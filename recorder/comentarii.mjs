// Comentarii semi-automat: YouTube, Instagram, Facebook. Nimic nu se postează fără aprobarea utilizatorului.
// Folosire (din rădăcina proiectului):
//   node recorder/comentarii.mjs --citeste [clipuri/<clip> ...]   comentariile noi, fără răspunsul nostru → analiza/comentarii-noi.json
//   (Claude completează „raspuns” pentru fiecare comentariu, din 04-distributie.md › Răspunsuri pregătite)
//   node recorder/comentarii.mjs --lista                          tabelul numerotat: comentariu → răspuns propus → aprobat?
//   node recorder/comentarii.mjs --aproba 1,2,5 | --aproba toate  marchează ce a aprobat utilizatorul (doar cele cu răspuns)
//   node recorder/comentarii.mjs --sari 3,4                       nu se răspunde (rămân notate, nu mai apar la --citeste)
//   node recorder/comentarii.mjs --posteaza [--simulare] [--max 30]   postează doar cele aprobate, cu pauză între ele
// TikTok nu are API pentru răspunsuri: acolo răspunsurile se scriu de mână în aplicație.
// Permisiuni: YouTube youtube.force-ssl; Meta instagram_manage_comments, pages_read_user_content, pages_manage_engagement.
// Fișierele cu comentarii conțin nume de utilizatori (adesea minori): nu ajung pe GitHub (.gitignore).
import { existsSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const NOI = join(ROOT, 'analiza', 'comentarii-noi.json'), ISTORIC = join(ROOT, 'analiza', 'comentarii-istoric.json');
const G = 'https://graph.facebook.com/v27.0', YT = 'https://www.googleapis.com/youtube/v3';
if (existsSync(join(ROOT, '.env'))) process.loadEnvFile(join(ROOT, '.env'));
const env = process.env;
const argv = process.argv.slice(2);
const flag = n => { const i = argv.indexOf('--' + n); if (i < 0) return false; argv.splice(i, 1); return true; };
const opt = n => { const i = argv.indexOf('--' + n); return i < 0 ? null : argv.splice(i, 2)[1]; };
const pauza = ms => new Promise(z => setTimeout(z, ms));
const citesteJson = (f, gol) => existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : gol;
const scrieJson = (f, x) => writeFileSync(f, JSON.stringify(x, null, 2));
const MAX_RASPUNS = 1000;

async function main() {
  if (flag('citeste')) return citeste();
  if (flag('lista')) return lista();
  const aproba = opt('aproba'), sari = opt('sari');
  if (aproba) return marcheaza(aproba, 'aprobat');
  if (sari) return marcheaza(sari, 'sarit');
  if (flag('posteaza')) return posteaza(flag('simulare'), Number(opt('max') || 30));
  throw new Error('Folosire: --citeste | --lista | --aproba 1,2 | --sari 3 | --posteaza [--simulare] [--max 30]');
}

// ---------- Citire ----------
async function citeste() {
  const dirs = argv.length ? argv.map(a => resolve(a)) : readdirSync(join(ROOT, 'clipuri'), { withFileTypes: true })
    .filter(d => d.isDirectory() && /^\d{3}-/.test(d.name)).map(d => join(ROOT, 'clipuri', d.name));
  const ist = citesteJson(ISTORIC, {}), vechi = citesteJson(NOI, []);
  const stiute = new Set([...Object.keys(ist), ...vechi.map(c => c.id)]);
  const noi = [], probleme = [], acum = new Date();
  let yt = null, meta = null;
  for (const dir of dirs) {
    const clip = basename(dir);
    const ytJ = citesteJson(join(dir, 'export', 'youtube.json'), null), mJ = citesteJson(join(dir, 'export', 'meta.json'), null);
    const surse = [];
    if (ytJ?.id && new Date(ytJ.programat || ytJ.incarcat) <= acum) surse.push(['youtube', ytJ.id]);
    if (mJ?.instagram?.id) surse.push(['instagram', mJ.instagram.id]);
    if (mJ?.facebook?.id && new Date(mJ.facebook.programat || mJ.facebook.incarcat) <= acum) surse.push(['facebook', mJ.facebook.id]);
    for (const [p, id] of surse) {
      try {
        const lista = p === 'youtube' ? await youtubeCiteste(yt ??= await youtubeAuth(), id)
          : p === 'instagram' ? await instagramCiteste(meta ??= tokenuriMeta(), id) : await facebookCiteste(meta ??= tokenuriMeta(), id);
        for (const c of lista) if (!stiute.has(c.id)) { noi.push({ clip, platforma: p, ...c, raspuns: '', stare: 'nou' }); stiute.add(c.id); }
      } catch (e) { probleme.push(`${clip} ${p}: ${e.message}`); }
    }
  }
  const toate = [...vechi, ...noi].map((c, i) => ({ nr: i + 1, ...c, nr: i + 1 }));
  scrieJson(NOI, toate);
  console.log(`Comentarii noi: ${noi.length}. În așteptare în total: ${toate.filter(c => c.stare !== 'postat').length}. Fișier: ${NOI}`);
  for (const p of probleme) console.log('ATENȚIE: ' + p);
  if (probleme.some(p => p.includes('LIPSĂ'))) process.exitCode = 3;
}

// YouTube: firele de comentarii ale videoclipului; sărim ce e al nostru și firele unde am răspuns deja.
async function youtubeAuth() {
  const f = join(ROOT, '.youtube-client.json'), t = join(ROOT, '.youtube-token.json');
  if (!existsSync(t)) throw lipsa('LIPSĂ AUTORIZARE YouTube: rulează node recorder/youtube.mjs --autorizare.');
  let cl = {};
  if (existsSync(f)) { const c = JSON.parse(readFileSync(f, 'utf8')); const x = c.installed || c.web || {}; cl = { client_id: x.client_id, client_secret: x.client_secret }; }
  else cl = { client_id: env.YOUTUBE_CLIENT_ID, client_secret: env.YOUTUBE_CLIENT_SECRET };
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ ...cl, refresh_token: JSON.parse(readFileSync(t, 'utf8')).refresh_token, grant_type: 'refresh_token' }) });
  const j = await r.json();
  if (!r.ok) throw lipsa(`LIPSĂ AUTORIZARE YouTube (${j.error_description || j.error}).`);
  if (!/youtube\.force-ssl/.test(j.scope || '')) throw lipsa('LIPSĂ PERMISIUNE YouTube pentru comentarii: rulează o dată node recorder/youtube.mjs --autorizare.');
  const token = j.access_token;
  const canal = (await google(`${YT}/channels?part=id&mine=true`, token)).items?.[0]?.id;
  return { token, canal };
}
async function google(url, token, init = {}) {
  const r = await fetch(url, { ...init, headers: { Authorization: 'Bearer ' + token, ...(init.body ? { 'Content-Type': 'application/json' } : {}) } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Google a refuzat cererea (${r.status}): ${j.error?.message || 'fără detalii'}`);
  return j;
}
async function youtubeCiteste({ token, canal }, id) {
  const out = []; let pagina = '';
  do {
    const j = await google(`${YT}/commentThreads?` + new URLSearchParams({ part: 'snippet,replies', videoId: id, maxResults: '100', order: 'time', textFormat: 'plainText', ...(pagina ? { pageToken: pagina } : {}) }), token);
    for (const t of j.items || []) {
      const c = t.snippet.topLevelComment, s = c.snippet;
      if (s.authorChannelId?.value === canal) continue;
      if ((t.replies?.comments || []).some(r => r.snippet.authorChannelId?.value === canal)) continue;
      out.push({ id: c.id, autor: s.authorDisplayName, text: s.textOriginal || s.textDisplay, aprecieri: s.likeCount, data: s.publishedAt, raspunsuriAltii: t.snippet.totalReplyCount });
    }
    pagina = j.nextPageToken;
  } while (pagina && out.length < 500);
  return out;
}

// Meta
function tokenuriMeta() {
  const f = join(ROOT, '.meta-token.json');
  if (!existsSync(f)) throw lipsa('LIPSĂ AUTORIZARE Meta: rulează node recorder/meta.mjs --autorizare --manual.');
  return JSON.parse(readFileSync(f, 'utf8'));
}
async function graph(url, init) {
  const r = await fetch(url, init);
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) {
    const e = j.error || {};
    if ([10, 200, 190].includes(e.code)) throw lipsa(`LIPSĂ PERMISIUNE Meta (${e.message}). Adaugă instagram_manage_comments, pages_read_user_content și pages_manage_engagement în aplicația Meta, apoi node recorder/meta.mjs --autorizare --manual.`);
    throw new Error(`Meta a refuzat cererea (${r.status}${e.code ? ', cod ' + e.code : ''}): ${e.message || 'fără detalii'}`);
  }
  return j;
}
async function toatePaginile(url) {
  const out = []; let u = url;
  while (u && out.length < 500) { const j = await graph(u); out.push(...(j.data || [])); u = j.paging?.next; }
  return out;
}
async function instagramCiteste(tok, id) {
  const lista = await toatePaginile(`${G}/${id}/comments?` + new URLSearchParams({ fields: 'id,text,username,timestamp,like_count,replies{username}', limit: '50', access_token: tok.page_token }));
  return lista.filter(c => c.username !== tok.ig_username && !(c.replies?.data || []).some(r => r.username === tok.ig_username))
    .map(c => ({ id: c.id, autor: c.username, text: c.text, aprecieri: c.like_count, data: c.timestamp }));
}
async function facebookCiteste(tok, id) {
  const lista = await toatePaginile(`${G}/${id}/comments?` + new URLSearchParams({ fields: 'id,message,from,created_time,like_count,comments.limit(25){from}', filter: 'toplevel', limit: '50', access_token: tok.page_token }));
  return lista.filter(c => c.from?.id !== tok.page_id && !(c.comments?.data || []).some(r => r.from?.id === tok.page_id))
    .map(c => ({ id: c.id, autor: c.from?.name || '(anonim)', text: c.message, aprecieri: c.like_count, data: c.created_time }));
}

// ---------- Revizuire ----------
function lista() {
  const t = citesteJson(NOI, []);
  if (!t.length) return console.log('Nu e niciun comentariu în așteptare. Rulează întâi --citeste.');
  for (const c of t) {
    if (c.stare === 'postat') continue;
    console.log(`#${c.nr} [${c.stare}] ${c.clip} · ${c.platforma} · ${c.autor} (${c.aprecieri ?? 0}♥)\n   „${c.text.replace(/\s+/g, ' ').slice(0, 300)}”\n   → ${c.raspuns || '(fără răspuns propus)'}\n`);
  }
}
function marcheaza(lista, stare) {
  const t = citesteJson(NOI, []);
  const nr = lista === 'toate' ? t.filter(c => c.stare === 'nou').map(c => c.nr) : lista.split(',').map(s => Number(s.trim()));
  let n = 0;
  for (const c of t) if (nr.includes(c.nr) && c.stare !== 'postat') {
    if (stare === 'aprobat' && !c.raspuns?.trim()) { console.log(`#${c.nr}: nu are răspuns propus, nu îl aprob.`); continue; }
    c.stare = stare; n++;
  }
  scrieJson(NOI, t);
  if (stare === 'sarit') { const ist = citesteJson(ISTORIC, {}); for (const c of t) if (c.stare === 'sarit') ist[c.id] = { stare: 'sarit', clip: c.clip, platforma: c.platforma, la: new Date().toISOString() }; scrieJson(ISTORIC, ist); }
  console.log(`${stare === 'aprobat' ? 'Aprobate' : 'Sărite'}: ${n}.`);
}

// ---------- Postare ----------
async function posteaza(simulare, max) {
  const t = citesteJson(NOI, []), ist = citesteJson(ISTORIC, {});
  const de = t.filter(c => c.stare === 'aprobat' && c.raspuns?.trim()).slice(0, max);
  if (!de.length) return console.log('Nimic aprobat de postat.');
  let yt = null, meta = null, ok = 0;
  for (const c of de) {
    const text = c.raspuns.trim();
    if (text.length > MAX_RASPUNS) { console.log(`#${c.nr}: răspuns prea lung (${text.length}), sărit.`); continue; }
    if (simulare) { console.log(`[simulare] #${c.nr} ${c.platforma} → ${text}`); continue; }
    try {
      let rid;
      if (c.platforma === 'youtube') { yt ??= await youtubeAuth(); rid = (await google(`${YT}/comments?part=snippet`, yt.token, { method: 'POST', body: JSON.stringify({ snippet: { parentId: c.id, textOriginal: text } }) })).id; }
      if (c.platforma === 'instagram') { meta ??= tokenuriMeta(); rid = (await graph(`${G}/${c.id}/replies`, { method: 'POST', body: new URLSearchParams({ message: text, access_token: meta.page_token }) })).id; }
      if (c.platforma === 'facebook') { meta ??= tokenuriMeta(); rid = (await graph(`${G}/${c.id}/comments`, { method: 'POST', body: new URLSearchParams({ message: text, access_token: meta.page_token }) })).id; }
      c.stare = 'postat'; c.raspunsId = rid; c.postat = new Date().toISOString();
      ist[c.id] = { stare: 'postat', clip: c.clip, platforma: c.platforma, raspunsId: rid, la: c.postat };
      ok++; console.log(`#${c.nr} ${c.platforma}: postat.`);
      scrieJson(NOI, t); scrieJson(ISTORIC, ist);
      await pauza(8000 + Math.random() * 7000); // ritm de om, nu de robot
    } catch (e) {
      console.log(`#${c.nr} ${c.platforma}: EROARE ${e.message}`);
      if (e.cod === 3) break;
    }
  }
  if (!simulare) {
    // Comentariile rezolvate ies din lista de lucru; rămân doar în istoric.
    scrieJson(NOI, t.filter(c => c.stare !== 'postat' && c.stare !== 'sarit').map((c, i) => ({ ...c, nr: i + 1 })));
    console.log(`Postate: ${ok} din ${de.length}. Rămase în listă: ${t.filter(c => c.stare !== 'postat' && c.stare !== 'sarit').length}.`);
  }
}

function lipsa(m) { return Object.assign(new Error(m), { cod: 3 }); }

// Pornim după ce toate constantele și funcțiile de mai sus sunt definite.
try { await main(); } catch (e) { console.error(e.message); process.exitCode = e.cod || 1; }
