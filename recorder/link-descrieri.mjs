// Adaugă linia site-ului (site.mjs), sau înlocuiește o adresă veche, în descrierile clipurilor deja încărcate pe YouTube și pe Facebook.
// Folosire: node recorder/link-descrieri.mjs [--simulare]
// Linia se pune înaintea hashtag-urilor. Clipurile care o au deja se sar. Instagram nu se atinge: textul Reel-urilor
// programate se construiește la ora publicării (meta.mjs) și primește linia automat; un Reel publicat nu se modifică.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LINK_SITE, LINIE_SITE, LINKURI_VECHI } from './site.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const simulare = process.argv.includes('--simulare');
const G = 'https://graph.facebook.com/v27.0';
const citeste = f => JSON.parse(readFileSync(f, 'utf8'));

// Linia se pune înaintea ultimului paragraf, dacă acesta are doar hashtag-uri; altfel, la final.
function cuLink(text) {
  if (LINKURI_VECHI.some(u => text.includes(u))) return LINKURI_VECHI.reduce((t, u) => t.split(u).join(LINK_SITE), text);
  const par = text.trimEnd().split(/\n\s*\n/);
  const ultim = par[par.length - 1].trim();
  if (par.length > 1 && /^(#[\p{L}\p{N}_]+\s*)+$/u.test(ultim)) par.splice(par.length - 1, 0, LINIE_SITE);
  else par.push(LINIE_SITE);
  return par.join('\n\n');
}

async function tokenYoutube() {
  const c = citeste(join(ROOT, '.youtube-client.json')), x = c.installed || c.web;
  const { refresh_token } = citeste(join(ROOT, '.youtube-token.json'));
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ client_id: x.client_id, client_secret: x.client_secret, refresh_token, grant_type: 'refresh_token' }) });
  const j = await r.json();
  if (!r.ok || !/youtube\.force-ssl/.test(j.scope || '')) throw new Error('YouTube: autorizarea nu permite modificarea descrierilor (lipsește youtube.force-ssl).');
  return j.access_token;
}

const clipuri = readdirSync(join(ROOT, 'clipuri'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort();
const rez = [];

// YouTube
const yt = clipuri.filter(c => existsSync(join(ROOT, 'clipuri', c, 'export', 'youtube.json')));
if (yt.length) {
  const tok = await tokenYoutube(), H = { Authorization: `Bearer ${tok}` };
  for (const c of yt) {
    const { id } = citeste(join(ROOT, 'clipuri', c, 'export', 'youtube.json'));
    const r = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${id}`, { headers: H });
    const v = (await r.json()).items?.[0];
    if (!v) { rez.push([c, 'YouTube', 'NEGĂSIT']); continue; }
    if (v.snippet.description.includes(LINK_SITE)) { rez.push([c, 'YouTube', 'are deja link-ul']); continue; }
    const descriere = cuLink(v.snippet.description);
    if (simulare) { rez.push([c, 'YouTube', 'de actualizat']); continue; }
    const { title, tags, categoryId, defaultLanguage, defaultAudioLanguage } = v.snippet;
    const u = await fetch('https://www.googleapis.com/youtube/v3/videos?part=snippet', { method: 'PUT', headers: { ...H, 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, snippet: { title, description: descriere, tags, categoryId, defaultLanguage, defaultAudioLanguage } }) });
    rez.push([c, 'YouTube', u.ok ? 'actualizat' : 'EROARE: ' + ((await u.json()).error?.message || u.status)]);
  }
}

// Facebook
const fb = clipuri.filter(c => existsSync(join(ROOT, 'clipuri', c, 'export', 'meta.json')) && citeste(join(ROOT, 'clipuri', c, 'export', 'meta.json')).facebook?.id);
if (fb.length) {
  const { page_token } = citeste(join(ROOT, '.meta-token.json')), t = encodeURIComponent(page_token);
  for (const c of fb) {
    const { id } = citeste(join(ROOT, 'clipuri', c, 'export', 'meta.json')).facebook;
    const v = await (await fetch(`${G}/${id}?fields=description&access_token=${t}`)).json();
    if (v.error) { rez.push([c, 'Facebook', 'EROARE la citire: ' + v.error.message]); continue; }
    const d = v.description || '';
    if (d.includes(LINK_SITE)) { rez.push([c, 'Facebook', 'are deja link-ul']); continue; }
    if (simulare) { rez.push([c, 'Facebook', 'de actualizat']); continue; }
    const u = await (await fetch(`${G}/${id}`, { method: 'POST', body: new URLSearchParams({ description: cuLink(d), access_token: page_token }) })).json();
    if (u.error) { rez.push([c, 'Facebook', 'EROARE: ' + u.error.message]); continue; }
    const ver = await (await fetch(`${G}/${id}?fields=description&access_token=${t}`)).json();
    rez.push([c, 'Facebook', ver.description?.includes(LINK_SITE) ? 'actualizat' : 'trimis, dar descrierea citită înapoi nu conține link-ul']);
  }
}

console.log((simulare ? 'SIMULARE (nimic modificat)\n' : '') + rez.map(r => r.join(' · ')).join('\n'));
