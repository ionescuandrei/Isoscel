// Comentariul canalului sub clipurile publice de pe YouTube: textul din „## Comentariu fixat” (04-distributie.md) + trimiterea la site.
// Folosire:
//   node recorder/comentariu-site.mjs --simulare    arată ce s-ar posta, fără să posteze
//   node recorder/comentariu-site.mjs               postează; se poate rula din nou: sare clipurile private și cele unde canalul a comentat deja
// API-ul YouTube nu permite fixarea comentariului: se fixează manual, din aplicația YouTube.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LINK_SITE } from './site.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), YT = 'https://www.googleapis.com/youtube/v3';
const LINIE = `Fișe gratuite cu exerciții și rezolvări: ${LINK_SITE.replace(/^https?:\/\//, '')}`;
const simulare = process.argv.includes('--simulare');
const citeste = f => JSON.parse(readFileSync(join(ROOT, f), 'utf8'));

try { await main(); } catch (e) { console.error('EROARE: ' + e.message); process.exitCode = 1; }

async function main() {
  const c = citeste('.youtube-client.json'), cl = c.installed || c.web || c;
  const t = await cere('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ client_id: cl.client_id, client_secret: cl.client_secret,
    refresh_token: citeste('.youtube-token.json').refresh_token, grant_type: 'refresh_token' }) });
  const yt = (cale, corp) => cere(`${YT}/${cale}`, { method: corp ? 'POST' : 'GET', body: corp && JSON.stringify(corp),
    headers: { Authorization: 'Bearer ' + t.access_token, ...(corp ? { 'Content-Type': 'application/json' } : {}) } });
  const canal = (await yt('channels?part=id&mine=true')).items[0].id;

  for (const d of readdirSync(join(ROOT, 'clipuri')).sort()) {
    if (!existsSync(join(ROOT, 'clipuri', d, 'export/youtube.json'))) continue;
    const j = citeste(`clipuri/${d}/export/youtube.json`), id = j.id || j.videoId || j.url.split('/').pop();
    const stare = (await yt('videos?part=status&id=' + id)).items?.[0]?.status.privacyStatus;
    if (stare !== 'public') { console.log(`${d}: sărit (${stare || 'negăsit'})`); continue; }
    if (await areComentariu(yt, canal, id)) { console.log(`${d}: are deja comentariul canalului`); continue; }
    const text = comentariu(d);
    if (!text) { console.log(`${d}: sărit, fără „## Comentariu fixat” în 04-distributie.md`); continue; }
    if (simulare) { console.log(`\n${d}: s-ar posta\n${text}\n`); continue; }
    await yt('commentThreads?part=snippet', { snippet: { videoId: id, topLevelComment: { snippet: { textOriginal: text } } } });
    console.log(`${d}: postat, https://youtube.com/shorts/${id}`);
  }
}

async function areComentariu(yt, canal, id) {
  let pagina = '';
  do {
    const r = await yt(`commentThreads?part=snippet&maxResults=100&videoId=${id}${pagina && '&pageToken=' + pagina}`);
    if (r.items.some(i => i.snippet.topLevelComment.snippet.authorChannelId?.value === canal)) return true;
    pagina = r.nextPageToken;
  } while (pagina);
  return false;
}

// Primul paragraf al secțiunii; notele dintre paranteze de sub el sunt pentru noi, nu pentru public.
function comentariu(d) {
  const f = join(ROOT, 'clipuri', d, '04-distributie.md');
  if (!existsSync(f)) return null;
  const s = readFileSync(f, 'utf8').replace(/\r/g, '').split(/^## Comentariu fixat.*\n/m)[1]?.split(/^## /m)[0].trim();
  const p = s?.split(/\n\s*\n/)[0].trim();
  return p && !p.startsWith('(') ? `${p}\n\n${LINIE}` : null;
}

async function cere(url, init) {
  const r = await fetch(url, { ...init, signal: AbortSignal.timeout(20000) }), j = await r.json();
  if (!r.ok) throw new Error(j.error?.message || j.error_description || `HTTP ${r.status}`);
  return j;
}
