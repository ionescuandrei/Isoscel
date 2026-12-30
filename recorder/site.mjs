// Adresa site-ului cu fișele gratuite. youtube.mjs și meta.mjs adaugă linia de mai jos în fiecare descriere;
// link-descrieri.mjs o adaugă în descrierile deja încărcate și înlocuiește adresele vechi. Când se schimbă adresa, se schimbă doar aici.
export const LINK_SITE = 'https://isoscel.com';
export const LINIE_SITE = `Fișe gratuite cu exerciții și rezolvări: ${LINK_SITE}`;
// Adrese folosite înainte; link-descrieri.mjs le înlocuiește cu LINK_SITE. Rămân active, ca link-urile vechi să meargă.
export const LINKURI_VECHI = ['https://isoscel.soscel.workers.dev'];
// Eticheta de pe clipuri, pusă de record.mjs sub subtitrări, de la 019 înainte. /test se îndreaptă din site/_redirects.
export const ETICHETA_CLIP = ['Test gratuit:', 'isoscel.com/test'];
// Clipurile cu pagină de verificare (site/verifica/<nr>.html, din verifica/intrebari.mjs) primesc adresa ei scurtă: isoscel.com/<nr>.
import { existsSync } from 'node:fs';
import { basename } from 'node:path';
const nrVerifica = dir => { const n = Number(basename(dir).slice(0, 3)); return n && existsSync(new URL(`../site/verifica/${n}.html`, import.meta.url)) ? n : null; };
export const etichetaClip = dir => { const n = nrVerifica(dir); return n ? ['Verifică:', `isoscel.com/${n}`] : ETICHETA_CLIP; };
// Linia (sau liniile) cu adrese din descrierile YouTube, Instagram și Facebook
export const liniiSite = dir => { const n = nrVerifica(dir); return (n ? `Verifică răspunsul de la final: ${LINK_SITE}/${n}\n` : '') + LINIE_SITE; };
