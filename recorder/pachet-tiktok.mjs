// Pachetul pentru postarea manuală pe TikTok: export/tiktok.txt (textul de lipit + comentariul de fixat), lângă video-ul verificat.
// Folosire: node recorder/pachet-tiktok.mjs clipuri/<clip>
// Afișează numele pentru Drive, calea, mărimea și sha256 ale celor două fișiere; încărcarea o face skill-ul /lanseaza.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';

try {
  const dir = process.argv[2] && resolve(process.argv[2]);
  if (!dir || !existsSync(join(dir, '04-distributie.md'))) throw new Error('Folosire: node recorder/pachet-tiktok.mjs clipuri/<clip>');
  const citeste = f => { if (!existsSync(join(dir, f))) throw new Error(`Lipsește ${f}.`); return readFileSync(join(dir, f), 'utf8').replace(/\r/g, ''); };
  for (const [f, linie] of [['02-audit.md', 'VERDICT: APROBAT'], ['05-qa-video.md', 'QA: TRECUT']])
    if (citeste(f).split('\n')[1]?.trim() !== linie) throw new Error(`Linia 2 din ${f} nu e „${linie}”.`);
  const video = join(dir, 'export/video-cu-voce.mp4');
  if (!existsSync(video)) throw new Error('Lipsește export/video-cu-voce.mp4.');

  const md = citeste('04-distributie.md');
  const sectiune = t => md.split(new RegExp(`^## ${t}.*\\n`, 'm'))[1]?.split(/^## /m)[0].trim();
  const text = sectiune('Text TikTok'), comentariu = sectiune('Comentariu fixat')?.split(/\n\s*\n/)[0].trim();
  if (!text) throw new Error('Lipsește secțiunea „## Text TikTok” din 04-distributie.md (Agentul 6).');
  if (!comentariu) throw new Error('Lipsește secțiunea „## Comentariu fixat” din 04-distributie.md (Agentul 6).');
  if (/\|\s*Descriere:|^Titlu:/m.test(text)) throw new Error('„Text TikTok” conține „Titlu:” sau „| Descriere:”; trebuie curățat înainte de postare.');

  const txt = join(dir, 'export/tiktok.txt'), nume = basename(dir);
  writeFileSync(txt, `TEXTUL DE LIPIT PE TIKTOK\n\n${text}\n\n\nCOMENTARIUL DE FIXAT\n\n${comentariu}\n`);
  for (const [n, f] of [[`${nume}.mp4`, video], [`${nume}-tiktok.txt`, txt]]) {
    const b = readFileSync(f);
    console.log(`${n} | ${b.length} octeți | sha256:${createHash('sha256').update(b).digest('hex')}:${f.replace(/\\/g, '/')}`);
  }
} catch (e) { console.error('EROARE: ' + e.message); process.exitCode = 1; }
