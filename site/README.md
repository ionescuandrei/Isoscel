# Site-ul isoscel

Site static, fără JavaScript, cookie-uri sau formulare. Fișele PDF se descarcă direct.

## Fișiere
- `index.html`: pagina principală (fișe, structura EN 2027, pentru părinți).
- `confidentialitate.html`: politica de confidențialitate. Se actualizează **înainte** să apară orice formular sau instrument de analiză.
- `stil.css`: identitatea seriei (hârtie de matematică, Lexend, roșu, albastru, galben, gri).
- `fise/`: PDF-urile publicate.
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
Adresa: https://isoscel.soscel.workers.dev. Un domeniu propriu, de exemplu un `.ro`, se cumpără separat și se leagă din panoul Cloudflare (Workers & Pages → isoscel → Domains & Routes).

Ce e în `site/.assetsignore` (de exemplu acest README) nu se publică.

## Înainte de prima publicare
- Linkurile spre canale: în `index.html`, în hero, decomentezi butoanele și completezi adresele.
- După ce există domeniul: adaugi în `<head>` un `og:image` cu adresa completă a logoului, pentru previzualizarea pe rețele.

## Mai târziu: lista de email și vânzarea
- **Listă de email:** publicul principal sunt elevii (sub 16 ani), deci formularul se adresează părinților, cu consimțământ explicit. Furnizorul se alege dintre cei care stochează datele în UE. Politica de confidențialitate se actualizează înainte de lansare. Formularul cere și modificarea CSP-ului din `_headers` (`form-action`).
- **Vânzare:** printr-o platformă care e vânzătorul legal și se ocupă de TVA (Payhip, Lemon Squeezy, Gumroad) sau, după ce există PFA/SRL, prin Stripe. Forma de încasare și impozitarea se lămuresc cu un contabil.
