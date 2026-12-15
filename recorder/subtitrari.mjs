// Subtitrări arse în video: liniile din 03-subtitrari.txt, potrivite pe scenele vocii și pe pauzele reale din voce.wav.
// Folosit de record.mjs (--voce). Scrie și export/subtitrari.srt, pentru încărcare pe platforme.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { numereInLitere } from './numere.mjs';

const cuvinte = t => t.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, ' ').split(/\s+/).filter(Boolean);

// Întoarce [{ s, e, text }] sau null dacă clipul nu are 03-subtitrari.txt.
export function planSubtitrari(dir, timpi, wav) {
  const f = join(dir, '03-subtitrari.txt');
  if (!existsSync(f)) return null;
  const linii = readFileSync(f, 'utf8').split(/\r?\n/).map(l => l.trim()).filter(Boolean);

  // Liniile se împart pe scene după cuvinte: textul trebuie să fie identic cu voiceover-ul (fără punctuație și majuscule).
  const pe = timpi.vo.map(() => []);
  let sc = 0, rest = cuvinte(timpi.vo[0]);
  for (const l of linii) {
    const c = cuvinte(l);
    while (sc < timpi.vo.length && !rest.length) rest = cuvinte(timpi.vo[++sc] || '');
    if (sc >= timpi.vo.length || c.join(' ') !== rest.slice(0, c.length).join(' '))
      throw new Error(`Subtitrarea „${l}” nu se potrivește cu voiceover-ul scenei ${sc + 1}: „${timpi.vo[sc] ?? ''}”. Corectează 03-subtitrari.txt (Agentul 5).`);
    pe[sc].push(l);
    rest = rest.slice(c.length);
  }
  if (rest.length || pe.slice(sc + 1).some(x => !x.length) || pe.some(x => !x.length)) throw new Error('03-subtitrari.txt nu acoperă tot voiceover-ul.');

  const pauze = pauzeDinVoce(wav);
  const out = [];
  timpi.scene.forEach((t, i) => {
    // Granițele dintre linii: proporțional cu textul rostit, apoi mutate pe cea mai apropiată pauză reală (±0,5 s).
    const g = pe[i].map(l => numereInLitere(l).length + 4), tot = g.reduce((a, b) => a + b, 0);
    const start = t.s, fin = t.s + t.voce;
    let acc = 0;
    const lim = [start];
    for (let k = 0; k < g.length - 1; k++) {
      acc += g[k];
      const est = start + t.voce * acc / tot;
      const p = pauze.filter(x => x > lim.at(-1) + 0.3 && x < fin - 0.3).sort((a, b) => Math.abs(a - est) - Math.abs(b - est))[0];
      lim.push(p !== undefined && Math.abs(p - est) < 0.5 ? p : est);
    }
    lim.push(Math.min(t.e, fin + 0.3));
    pe[i].forEach((l, k) => out.push({ s: +lim[k].toFixed(3), e: +lim[k + 1].toFixed(3), text: l }));
  });
  return out;
}

export function scrieSrt(f, subs) {
  const tc = x => { const ms = Math.round(x * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
  writeFileSync(f, subs.map((x, i) => `${i + 1}\n${tc(x.s)} --> ${tc(x.e)}\n${x.text}\n`).join('\n'));
}

// Mijloacele pauzelor (≥ 150 ms sub ~-35 dB) din voce.wav, în secunde.
function pauzeDinVoce(wav) {
  const b = readFileSync(wav);
  const rate = b.readUInt32LE(24), d = b.indexOf('data', 12);
  const n = b.readUInt32LE(d + 4) >> 1, o = d + 8, w = Math.round(rate / 100), prag = 580;
  const res = [];
  let run = 0;
  for (let i = 0, k = 0; i + w <= n; i += w, k++) {
    let v = 0;
    for (let j = i; j < i + w; j++) v = Math.max(v, Math.abs(b.readInt16LE(o + j * 2)));
    if (v < prag) run++;
    else { if (run >= 15) res.push((k - run / 2) / 100); run = 0; }
  }
  return res;
}
