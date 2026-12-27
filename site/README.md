# Site-ul isoscel

Site static, fără JavaScript, cookie-uri sau formulare. Fișele PDF se descarcă direct.

## Fișiere
- `index.html`: pagina principală (fișe, structura EN 2027, pentru părinți).
- `confidentialitate.html`: politica de confidențialitate. Se actualizează **înainte** să apară orice formular sau instrument de analiză.
- `404.html`: pagina pentru adrese greșite (linkurile din ea sunt absolute).
- `robots.txt`, `sitemap.xml`: pentru Google; sitemap-ul îl scrie `cursuri/clasa-5/cuprins.mjs`.
- `img/og/`: imaginile arătate când se trimite linkul unei lecții; le face `node cursuri/clasa-5/og.mjs`. Descrierile lecțiilor stau în `cursuri/clasa-5/descrieri.mjs`.
- `capcane/`: câte o pagină pentru fiecare clip public. Se generează: adaugi clipul în `capcane/clipuri.mjs` (din rădăcină), îl treci prin audit, apoi `node capcane/genereaza.mjs`.
- `stil.css`: identitatea seriei (hârtie de matematică, Lexend, roșu, albastru, galben, gri).
- `fise/`: PDF-urile publicate.
- `curs/`: lecțiile online (pilot, clasa a V-a). Se generează, nu se editează de mână: `node cursuri/clasa-5/genereaza.mjs 14 --site` scrie `curs/clasa-5/14.html`, copiază `lectie.css`, `lectie.js` și video-ul (în `curs/clasa-5/video/`) și refă cuprinsurile: `curs/index.html` (Cursuri) și `curs/clasa-5/index.html` (lista lecțiilor). Adresele vechi `/curs/14` trimit spre cele noi prin `_redirects`. Generatorul refuză lecția fără `VERDICT: APROBAT` și `QA: TRECUT`. Sunt singurele pagini cu JavaScript: CSP-ul separat e în `_headers`, la `/curs/*`.
- `fonts/`: Lexend găzduit local (licența SIL OFL în `fonts/OFL.txt`), ca pagina să nu încarce nimic de la Google.
- `_headers`: antetele de securitate pentru Cloudflare. Politica CSP blochează orice script și orice resursă externă, ca promisiunea „fără urmărire” să rămână adevărată.

## Cum adaugi o fișă
1. Pui PDF-ul în `fise/`, cu un nume fără spații și fără diacritice, de exemplu `fise/en-subiectul-1.pdf`.
2. În `index.html` copiezi șablonul de card din comentariul din secțiunea `#fise` și îl completezi.
3. Ștergi cardul „În pregătire” al fișei respective.
4. Publici din nou (mai jos).

Matematica din fișe trece prin aceeași poartă ca și clipurile: nimic publicat fără verificarea Agentului 3.

## Publicare pe Cloudflare (gratuit)
Configurarea e în `wrangler.jsonc`, în rădăcina proiectului: se publică doar folderul `site/`, fără jurnale de cereri. Contul e deja autentificat (`npx wrangler login`). Din rădăcina proiectului:
```
npx wrangler deploy
```
Adresa: https://isoscel.com (vechea adresă, https://isoscel.soscel.workers.dev, rămâne activă). Domeniul isoscel.com (și www) e legat prin `routes` din `wrangler.jsonc`.

Ce e în `site/.assetsignore` (de exemplu acest README) nu se publică.

## Înainte de prima publicare
- Linkurile spre canale: în `index.html`, în hero, decomentezi butoanele și completezi adresele.

## Mai târziu: lista de email și vânzarea
- **Listă de email:** publicul principal sunt elevii (sub 16 ani), deci formularul se adresează părinților, cu consimțământ explicit. Furnizorul se alege dintre cei care stochează datele în UE. Politica de confidențialitate se actualizează înainte de lansare. Formularul cere și modificarea CSP-ului din `_headers` (`form-action`).
- **Vânzare:** printr-o platformă care e vânzătorul legal și se ocupă de TVA (Payhip, Lemon Squeezy, Gumroad) sau, după ce există PFA/SRL, prin Stripe. Forma de încasare și impozitarea se lămuresc cu un contabil.
