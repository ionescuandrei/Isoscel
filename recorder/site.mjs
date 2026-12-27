// Adresa site-ului cu fișele gratuite. youtube.mjs și meta.mjs adaugă linia de mai jos în fiecare descriere;
// link-descrieri.mjs o adaugă în descrierile deja încărcate și înlocuiește adresele vechi. Când se schimbă adresa, se schimbă doar aici.
export const LINK_SITE = 'https://isoscel.com';
export const LINIE_SITE = `Fișe gratuite cu exerciții și rezolvări: ${LINK_SITE}`;
// Adrese folosite înainte; link-descrieri.mjs le înlocuiește cu LINK_SITE. Rămân active, ca link-urile vechi să meargă.
export const LINKURI_VECHI = ['https://isoscel.soscel.workers.dev'];
// Eticheta de pe clipuri, pusă de record.mjs sub subtitrări, de la 019 înainte. /test se îndreaptă din site/_redirects.
export const ETICHETA_CLIP = ['Test gratuit:', 'isoscel.com/test'];
