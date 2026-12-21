// Postare cu imagine pe pagina de Facebook. Implicit doar arată ce s-ar publica.
// Folosire: node recorder/postare-facebook.mjs <imagine.png|jpg> <text.txt>             simulare
//           node recorder/postare-facebook.mjs <imagine.png|jpg> <text.txt> --publica   public imediat, doar la cererea utilizatorului
// Refuză un text care există deja printre ultimele 50 de postări, ca o reluare după eroare să nu publice de două ori.
import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), G = 'https://graph.facebook.com/v27.0/';
const [img, txt] = process.argv.slice(2).filter(a => !a.startsWith('--')), publica = process.argv.includes('--publica');
try { await main(); } catch (e) { console.error('EROARE: ' + e.message); process.exitCode = 1; }

async function main() {
  if (!img || !txt || !existsSync(img) || !existsSync(txt) || !/\.(png|jpe?g)$/i.test(img)) throw new Error('Folosire: node recorder/postare-facebook.mjs <imagine.png|jpg> <text.txt> [--publica]');
  const text = readFileSync(txt, 'utf8').replace(/\r/g, '').trim();
  if (!text) throw new Error('Textul e gol.');
  const t = JSON.parse(readFileSync(join(ROOT, '.meta-token.json'), 'utf8')), norm = s => (s || '').replace(/\s+/g, ' ').trim();
  const veche = (await cere(t, `${t.page_id}/published_posts?fields=message,permalink_url&limit=50`)).data.find(p => norm(p.message) === norm(text));
  if (veche) throw new Error(`Postarea există deja: ${veche.permalink_url}`);
  console.log(`Imagine: ${img}\nText (${text.length} caractere):\n${text}\n`);
  if (!publica) return console.log('SIMULARE: nimic nu s-a publicat. Pentru publicare: --publica');
  const f = new FormData();
  f.set('source', new Blob([readFileSync(img)], { type: /png$/i.test(img) ? 'image/png' : 'image/jpeg' }), basename(img));
  f.set('message', text);
  const r = await cere(t, `${t.page_id}/photos`, { method: 'POST', body: f });
  const v = await cere(t, `${r.post_id}?fields=message,permalink_url`);
  console.log(`PUBLICAT: ${v.permalink_url}${norm(v.message) === norm(text) ? '' : '\nATENȚIE: textul recitit diferă.'}`);
}

async function cere(t, cale, init = {}) {
  const r = await fetch(G + cale, { ...init, headers: { Authorization: 'Bearer ' + t.page_token }, signal: AbortSignal.timeout(60000) }), j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(`Facebook a refuzat cererea (${r.status}): ${j.error?.message || ''}`);
  return j;
}
