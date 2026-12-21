// Ce e cu adevărat pe canale: clipurile publice și programate de pe YouTube, Facebook și Instagram, plus problemele găsite. Doar citește.
// Folosire: node recorder/stare-canale.mjs [youtube|facebook|instagram]     fără argument: toate trei
// Probleme semnalate: titlu care e doar o dată, „| Descriere:” rămas în text, linia site-ului lipsă, același titlu de două ori,
// clip din export/*.json care nu mai e pe canal, oră de publicare trecută fără publicare.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), G = 'https://graph.facebook.com/v27.0/', YT = 'https://www.googleapis.com/youtube/v3/';
const json = f => existsSync(join(ROOT, f)) ? JSON.parse(readFileSync(join(ROOT, f), 'utf8')) : null;
const clipuri = readdirSync(join(ROOT, 'clipuri')).filter(d => /^\d{3}-/.test(d)).sort();
const ora = t => t ? new Date(t).toLocaleString('ro-RO', { dateStyle: 'short', timeStyle: 'short' }) : '';
const trecut = t => t && new Date(t) < Date.now() - 15 * 60000;
async function cere(url, token, init = {}) {
  const r = await fetch(url, { ...init, headers: token ? { Authorization: 'Bearer ' + token } : {}, signal: AbortSignal.timeout(30000) }), j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(`${r.status} ${j.error?.message || j.error_description || ''}`);
  return j;
}
// Id-urile salvate la publicare: id de pe platformă → numărul clipului.
const harta = f => new Map(clipuri.map(d => [f(d), d.slice(0, 3)]).filter(([i]) => i));
const lipsa = (h, lista) => [...h].filter(([i]) => !lista.some(v => v.id === i)).map(([i, n]) => `${n}: ${i} nu apare pe canal`);

async function youtube() {
  const c = json('.youtube-client.json'), cl = c.installed || c.web || c, h = harta(d => json(`clipuri/${d}/export/youtube.json`)?.id);
  const { access_token: t } = await cere('https://oauth2.googleapis.com/token', null, { method: 'POST', body: new URLSearchParams({ client_id: cl.client_id, client_secret: cl.client_secret, refresh_token: json('.youtube-token.json').refresh_token, grant_type: 'refresh_token' }) });
  const up = (await cere(YT + 'channels?part=contentDetails&mine=true', t)).items[0].contentDetails.relatedPlaylists.uploads;
  const ids = []; let pag = '';
  do { const p = await cere(`${YT}playlistItems?part=contentDetails&maxResults=50&playlistId=${up}&pageToken=${pag}`, t); ids.push(...p.items.map(x => x.contentDetails.videoId)); pag = p.nextPageToken || ''; } while (pag);
  const lista = [];
  for (let i = 0; i < ids.length; i += 50) for (const v of (await cere(`${YT}videos?part=snippet,status&id=${ids.slice(i, i + 50)}`, t)).items)
    lista.push({ id: v.id, clip: h.get(v.id), titlu: v.snippet.title, text: v.snippet.description, url: 'https://youtube.com/shorts/' + v.id, la: v.status.publishAt || v.snippet.publishedAt, stare: v.status.publishAt ? 'programat' : v.status.privacyStatus === 'public' ? 'public' : 'privat' });
  return { lista, probleme: lipsa(h, lista) };
}

async function facebook() {
  const t = json('.meta-token.json'), h = harta(d => json(`clipuri/${d}/export/meta.json`)?.facebook?.id), camp = 'id,description,created_time,published,status';
  const lista = ((await cere(`${G}${t.page_id}/video_reels?fields=${camp}&limit=100`, t.page_token)).data);
  // Reels-urile programate nu apar în listă: se citesc după id.
  for (const i of h.keys()) if (!lista.some(v => v.id === i)) { const v = await cere(`${G}${i}?fields=${camp}`, t.page_token).catch(() => null); if (v) lista.push(v); }
  const r = lista.map(v => { const p = v.status?.publishing_phase || {}, pub = p.publish_status === 'published' || v.published === true, n = [...h].find(([i]) => i === v.id);
    return { id: v.id, clip: n?.[1], titlu: (v.description || '').split('\n')[0], text: v.description || '', url: 'https://www.facebook.com/reel/' + v.id,
      la: p.publish_time || (pub ? v.created_time : n && json(`clipuri/${clipuri.find(d => d.startsWith(n[1]))}/export/meta.json`).facebook.programat), stare: pub ? 'public' : 'programat' }; });
  return { lista: r, probleme: lipsa(h, r) };
}

async function instagram() {
  const t = json('.meta-token.json'), ig = d => json(`clipuri/${d}/export/meta.json`)?.instagram;
  const h = harta(d => ig(d)?.stare === 'publicat' && ig(d).id);
  const lista = (await cere(`${G}${t.ig_id}/media?fields=id,caption,permalink,timestamp&limit=100`, t.page_token)).data
    .map(v => ({ id: v.id, clip: h.get(v.id), titlu: (v.caption || '').split('\n')[0], text: v.caption || '', url: v.permalink, la: v.timestamp, stare: 'public' }));
  const probleme = lipsa(h, lista);
  // Programarea Instagram e o sarcină pe laptop, nu pe canal: aici se vede doar ce așteaptă.
  for (const d of clipuri) if (ig(d)?.stare === 'programat') lista.push({ id: 'programat-' + d, clip: d.slice(0, 3), titlu: '(sarcină în Task Scheduler)', text: 'isoscel.com', la: ig(d).programat, stare: 'programat' });
  const progr = lista.filter(v => v.stare === 'programat'); progr.forEach(v => { v.titlu += ' ' + v.clip; });
  return { lista, probleme };
}

const toate = { youtube, facebook, instagram }, cerut = process.argv[2];
if (cerut && !toate[cerut]) { console.error('Folosire: node recorder/stare-canale.mjs [youtube|facebook|instagram]'); process.exit(1); }
const rez = await Promise.all((cerut ? [cerut] : Object.keys(toate)).map(async n => { try { return [n, await toate[n]()]; } catch (e) { process.exitCode = 1; return [n, null, e.message]; } }));

for (const [n, r, eroare] of rez) {
  console.log(`\n== ${n.toUpperCase()}`);
  if (eroare) { console.log('EROARE: ' + eroare); continue; }
  const prob = [...r.probleme || []], titluri = {};
  for (const v of r.lista) {
    console.log(`${v.clip || '  ? '} | ${v.stare} ${ora(v.la)} | ${v.titlu.slice(0, 70)} | ${v.url || ''}`);
    const e = `${v.clip || v.id} „${v.titlu.slice(0, 40)}”`;
    if (/^\d{1,2} \p{L}+ \d{4}$/u.test(v.titlu.trim()) || !v.titlu.trim()) prob.push(`${e}: fără titlu adevărat`);
    if (/\|\s*Descriere:/.test(v.text)) prob.push(`${e}: a rămas „| Descriere:” în text`);
    if (v.stare !== 'privat' && !v.text.includes('isoscel.com') && !/link în bio/i.test(v.text)) prob.push(`${e}: lipsește trimiterea la fișe`);
    if (v.stare === 'programat' && trecut(v.la)) prob.push(`${e}: ora de publicare a trecut`);
    if (v.stare !== 'privat') (titluri[v.titlu] ??= []).push(v.id);
  }
  for (const [t, i] of Object.entries(titluri)) if (i.length > 1) prob.push(`„${t.slice(0, 50)}” apare de ${i.length} ori: ${i.join(', ')}`);
  console.log(prob.length ? 'PROBLEME:\n- ' + prob.join('\n- ') : 'Fără probleme.');
}
