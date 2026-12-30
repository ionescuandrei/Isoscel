// Personalizarea canalului de YouTube: banner, descriere, cuvinte-cheie, țară, limbă, liste de redare și secțiunile paginii.
// Folosire: node recorder/youtube-canal.mjs            face bannerul (youtube/banner.png) și arată ce s-ar schimba, fără să schimbe nimic
//           node recorder/youtube-canal.mjs --aplica   aplică; se poate rula din nou (de exemplu după un clip nou adăugat în LISTE)
// API-ul nu poate schimba: numele, identificatorul (@), poza, link-urile de pe profil, clipul fixat. Acestea se pun din YouTube Studio.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from './browser.mjs';
import { LINIE_SITE } from './site.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), YT = 'https://www.googleapis.com/youtube/v3';
const BANNER = join(ROOT, 'youtube/banner.png'), aplica = process.argv.includes('--aplica');
const DESCRIERE = `Matematică pe înțeles, în mai puțin de un minut, pentru clasele 5–8 și pentru părinții lor.

Ce găsești aici:
• Capcane de aritmetică: ordinea operațiilor, procente, puteri, fracții
• Capcane de geometrie: triunghiuri, patrulatere, unghiuri
• Tipul de EN: itemi ca la Evaluarea Națională, clasa a 8-a, rezolvați pas cu pas

Fiecare clip se încheie cu o întrebare. Scrie răspunsul în comentarii.

${LINIE_SITE}
Instagram: https://www.instagram.com/isoscel.mate/`;
const CUVINTE = ['matematica', 'matematică', 'matematica clasa 5', 'matematica clasa 6', 'matematica clasa 7', 'matematica clasa 8', 'evaluarea nationala', 'evaluarea nationala matematica', 'en 2027', 'geometrie', 'aritmetica', 'triunghi isoscel', 'fise matematica', 'isoscel'];
// Clip nou: se adaugă numărul în lista lui. Titlul identifică lista: dacă există pe canal, se completează.
const LISTE = [
  { titlu: 'Recapitulare EN 2027', clipuri: ['007', '008', '009'], text: 'Tipurile de itemi de la Evaluarea Națională la matematică, clasa a 8-a, rezolvate în sub un minut.' },
  { titlu: 'Capcane de aritmetică', clipuri: ['004', '005', '006', '010', '011', '012', '013', '014', '015', '016', '017', '018', '019', '021', '022', '023', '024', '025', '026', '027', '028', '029', '030', '031', '032', '033'], text: 'Calcule scurte în care răspunsul tentant e greșit: ordinea operațiilor, procente, puteri, fracții. Clasele 5–8.' },
  { titlu: 'Capcane de geometrie', clipuri: ['001', '002', '003', '020'], text: 'Triunghiuri, patrulatere și unghiuri: întrebări simple la prima vedere. Clasele 5–8.' },
];

const id = n => { const d = readdirSync(join(ROOT, 'clipuri')).find(x => x.startsWith(n + '-')), f = d && join(ROOT, 'clipuri', d, 'export/youtube.json'); return f && existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')).id : null; };
try { await main(); } catch (e) { console.error('EROARE: ' + e.message); process.exitCode = 1; }

async function main() {
  await banner();
  const c = JSON.parse(readFileSync(join(ROOT, '.youtube-client.json'), 'utf8')), cl = c.installed || c.web || c;
  const t = await cere('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ client_id: cl.client_id, client_secret: cl.client_secret, refresh_token: JSON.parse(readFileSync(join(ROOT, '.youtube-token.json'), 'utf8')).refresh_token, grant_type: 'refresh_token' }) });
  const H = { Authorization: 'Bearer ' + t.access_token };
  const yt = (cale, corp, method = corp ? 'POST' : 'GET') => cere(`${YT}/${cale}`, { method, headers: { ...H, ...(corp ? { 'Content-Type': 'application/json' } : {}) }, body: corp && JSON.stringify(corp) });

  const canal = (await yt('channels?part=brandingSettings&mine=true')).items[0], b = canal.brandingSettings.channel;
  console.log(`\nDESCRIERE (${DESCRIERE.length}/1000)\n--- acum\n${b.description || '(goală)'}\n--- nou\n${DESCRIERE}\n\nȚara: ${b.country || '-'} → RO | Limba: ${b.defaultLanguage || '-'} → ro\nCuvinte-cheie: ${b.keywords || '-'} → ${CUVINTE.join(', ')}`);
  if (aplica) {
    // Copie a setărilor vechi, o singură dată, ca să se poată reveni.
    const veche = join(ROOT, 'youtube/setari-vechi.json');
    if (!existsSync(veche)) {
      writeFileSync(veche, JSON.stringify(canal.brandingSettings, null, 2));
      const u = canal.brandingSettings.image?.bannerExternalUrl;
      if (u) { const r = await fetch(u + '=w2560'); if (!r.ok) throw new Error('Nu pot salva bannerul vechi; nu schimb nimic.'); writeFileSync(join(ROOT, 'youtube/banner-vechi.png'), Buffer.from(await r.arrayBuffer())); }
    }
    const { url } = await cere('https://www.googleapis.com/upload/youtube/v3/channelBanners/insert?uploadType=media', { method: 'POST', headers: { ...H, 'Content-Type': 'image/png' }, body: readFileSync(BANNER) });
    await yt('channels?part=brandingSettings', { id: canal.id, brandingSettings: { channel: { ...b, description: DESCRIERE, country: 'RO', defaultLanguage: 'ro', keywords: CUVINTE.map(k => /\s/.test(k) ? `"${k}"` : k).join(' ') }, image: { bannerExternalUrl: url } } }, 'PUT');
    console.log('APLICAT: banner, descriere, țară, limbă, cuvinte-cheie.');
  }

  const existente = (await yt('playlists?part=snippet&mine=true&maxResults=50')).items;
  const sectiuni = (await yt('channelSections?part=snippet,contentDetails&mine=true')).items;
  for (const l of LISTE) {
    let p = existente.find(x => x.snippet.title === l.titlu);
    console.log(`\nLISTA „${l.titlu}”: ${p ? 'există' : 'nouă'}`);
    if (!p && aplica) p = await yt('playlists?part=snippet,status', { snippet: { title: l.titlu, description: l.text, defaultLanguage: 'ro' }, status: { privacyStatus: 'public' } });
    const are = p && existente.includes(p) ? (await yt(`playlistItems?part=contentDetails&maxResults=50&playlistId=${p.id}`)).items.map(x => x.contentDetails.videoId) : [];
    for (const n of l.clipuri) {
      const v = id(n);
      if (!v) { console.log(`  ${n}: sărit, nu e încărcat pe YouTube`); continue; }
      if (are.includes(v)) { console.log(`  ${n}: e deja în listă`); continue; }
      if (aplica) await yt('playlistItems?part=snippet', { snippet: { playlistId: p.id, resourceId: { kind: 'youtube#video', videoId: v } } });
      console.log(`  ${n}: ${aplica ? 'adăugat' : 's-ar adăuga'}`);
    }
    if (p && sectiuni.some(s => s.contentDetails?.playlists?.includes(p.id))) continue;
    if (aplica) await yt('channelSections?part=snippet,contentDetails', { snippet: { type: 'singlePlaylist' }, contentDetails: { playlists: [p.id] } });
    console.log(`  secțiune pe pagina canalului: ${aplica ? 'adăugată' : 's-ar adăuga'}`);
  }
  if (!aplica) console.log('\nSIMULARE: nimic nu s-a schimbat pe canal. Pentru aplicare: --aplica');
}

async function cere(url, init) {
  const r = await fetch(url, init), j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`YouTube a refuzat cererea (${r.status}): ${j.error?.message || j.error_description || ''}`);
  return j;
}

// 2560x1440. Pe telefon se vede doar centrul (1546x423: x 507–2053, y 508–932), pe desktop fâșia întreagă de aceeași înălțime, pe TV tot.
async function banner() {
  mkdirSync(dirname(BANNER), { recursive: true });
  const font = [600, 800].flatMap(g => [['latin-ext', 'U+0100-02BA,U+1E00-1EFF'], ['latin', 'U+0000-00FF,U+2000-206F,U+2212']].map(([n, r]) =>
    `@font-face{font-family:Lexend;font-weight:${g};src:url(data:font/woff2;base64,${readFileSync(join(ROOT, `site/fonts/lexend-${n}-${g}-normal.woff2`)).toString('base64')});unicode-range:${r}}`)).join('');
  const T = (y, s, c, t, g = 800) => `<text x="1280" y="${y}" text-anchor="middle" font-size="${s}" font-weight="${g}" fill="${c}">${t}</text>`;
  const html = `<!DOCTYPE html><meta charset="utf-8"><style>${font}body{margin:0}svg{display:block}text{font-family:Lexend}</style><svg width="2560" height="1440" viewBox="0 0 2560 1440">
<defs><pattern id="g" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="#1f232b" stroke-width="2"/></pattern><pattern id="G" width="300" height="300" patternUnits="userSpaceOnUse"><path d="M300 0H0V300" fill="none" stroke="#2b313c" stroke-width="3"/></pattern></defs>
<rect width="2560" height="1440" fill="#15171c"/><rect width="2560" height="1440" fill="url(#g)"/><rect width="2560" height="1440" fill="url(#G)"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M270 560L140 880H400Z" stroke="#ffd92e" stroke-width="20"/><path d="M181 711L229 729M359 711L311 729" stroke="#f4f5f7" stroke-width="10"/><path d="M270 600V862" stroke="#f4f5f7" stroke-width="7" stroke-dasharray="22 20"/>
<g stroke="#b4bac6" stroke-width="8"><path d="M2170 660H2370V860H2170ZM2170 660L2250 580H2450V780L2370 860M2370 660L2450 580"/><path d="M2250 580V780H2450M2250 780L2170 860" stroke-dasharray="16 16" stroke-width="6"/></g></g>
${T(630, 116, '#f4f5f7', 'Matematică pe înțeles,')}
<rect x="730" y="690" width="1100" height="132" rx="16" fill="#ffd92e" transform="rotate(-1 1280 756)"/><g transform="rotate(-1 1280 756)">${T(794, 104, '#15171c', 'în 50 de secunde')}</g>
${T(898, 44, '#f4f5f7', 'Clasele 5–8 · Evaluarea Națională · Fișe gratuite: isoscel.com', 600)}</svg>`;
  const tmp = join(ROOT, 'youtube/.tmp.html'); writeFileSync(tmp, html);
  const br = await launch();
  try { const p = await br.newPage(); await p.setViewport({ width: 2560, height: 1440, deviceScaleFactor: 1 }); await p.goto(pathToFileURL(tmp).href); await p.evaluate(() => document.fonts.ready.then(() => 0)); await p.screenshot({ path: BANNER });
    await p.screenshot({ path: BANNER.replace('.png', '-telefon.png'), clip: { x: 507, y: 508, width: 1546, height: 423 } }); }
  finally { await br.close(); rmSync(tmp); }
  console.log('Banner: ' + BANNER);
}
