# Lista părinților (Brevo): stare și lansare

## Stare: lansat pe 28.12.2026
- Publicat pe isoscel.com: Worker-ul, paginile /parinti și confidențialitatea nouă (contact salut@isoscel.com, cu Email Routing spre Gmail).
- Proba reală trecută: formular → e-mail de confirmare → /parinti/confirmat → contactul apare în lista 3.
- Lecție: Brevo refuză cu `400 invalid_parameter: An active DOI template does not exist` dacă șablonul nu e **activ**, iar un șablon fără design nu se poate activa.
- Diagnostic: la un răspuns de eroare, Worker-ul scrie doar statusul și codul Brevo (adresa e înlocuită cu `<adresa>`). Se vede numai cu `npx wrangler tail isoscel`; Cloudflare nu îl păstrează.
- Urmează: linkurile spre /parinti (teste, final de lecție, prima pagină, bio), apoi primul e-mail „Capcana săptămânii”, auditat de Agentul 3.

## Ce s-a construit
- `worker/abonare.mjs`: primește formularul la `POST /api/abonare` și cere la Brevo o abonare cu dublă confirmare. Nu păstrează adresa; la erori scrie doar codul Brevo. Respinge cererile din alte site-uri, adresele greșite și formularul fără acord. Câmpul ascuns `site` oprește roboții simpli.
- `worker/pagini.mjs` scrie `site/parinti/`: pagina cu formularul, plus paginile „Verifică-ți e-mailul”, „Gata, ești în listă” și 3 pagini de eroare.
- `site/_headers`: pe `/parinti/*`, `form-action 'self'`, fără JavaScript.
- `site/.assetsignore`: `parinti/` scos la lansare.
- Proba locală: `npx wrangler dev -c wrangler.parinti.jsonc`, cu `SIMULARE=1` în `.dev.vars`. Adresa nu pleacă nicăieri. Pentru proba locală scoți temporar `parinti/` din `.assetsignore`.

## Ce face utilizatorul în Brevo
1. Cont pe brevo.com (planul gratuit).
2. **Contacts → Lists:** lista „Părinți”. Notezi id-ul ei. **Făcut: id 3** (`BREVO_LISTA=3`).
3. **Templates:** șablonul de confirmare (Double opt-in), cu butonul spre `{{ params.DOIurl }}`. Notezi id-ul lui. **Făcut: id 7** (`BREVO_SABLON=7`). Expeditorul e temporar adresa Gmail; după autentificarea domeniului trece pe `salut@isoscel.com`.
4. **Făcut (28.12):** domeniul autentificat automat prin Cloudflare (brevo-code, DKIM brevo1/brevo2, DMARC p=none), expeditorul `salut@isoscel.com` adăugat. Email Routing pornit tot pe 28.12: `salut@isoscel.com` → Gmail. **Senders, Domains:** domeniul `isoscel.com`, cu înregistrările DNS cerute de Brevo (DKIM, SPF, DMARC) puse în Cloudflare. Expeditorul: `salut@isoscel.com`.
   - Ca să primești răspunsurile: Cloudflare Email Routing, de la `salut@isoscel.com` spre adresa ta personală.
5. **SMTP & API → API keys:** o cheie nouă, numită de exemplu „isoscel-worker”. Nu o lipești în chat și nu o scrii în fișiere. O pui direct ca secret: `npx wrangler secret put BREVO_API_KEY`.
   - Cheia e „Restricted”, doar cu **Contacts: All**. Dacă proba reală dă eroare, se adaugă „Transactional email: All” și se refac cheia și secretul.
   - **Expiră după 1 an (decembrie 2027) și după 90 de zile în care nu e folosită.** Cheie nouă înainte de expirare; dacă formularul n-a avut abonări 90 de zile, verifici cheia înainte de orice campanie spre /parinti.
6. Opțional: atributul de contact `SURSA` (text), ca să vedem din ce pagină a venit abonarea. După ce există: `BREVO_ATRIBUT_SURSA=1`.

## Lansarea (după acordul utilizatorului)
1. În `wrangler.jsonc`: `"main": "worker/abonare.mjs"`, `"assets": { "directory": "site", "binding": "ASSETS" }`, iar în `"vars"`: `BREVO_LISTA` și `BREVO_SABLON`.
2. Pagina de confidențialitate se actualizează și se publică **odată cu** formularul (textul de mai jos).
3. Scoți `parinti/` din `site/.assetsignore`, apoi `npx wrangler deploy`.
4. Proba reală cu adresa utilizatorului: primește e-mailul de confirmare, apasă linkul, ajunge la `/parinti/confirmat`, apare în lista „Părinți” din Brevo.
5. Abia apoi linkurile spre `/parinti`: la teste, la finalul lecțiilor, pe prima pagină, în bio.

## Textul nou pentru confidențialitate (ciornă, de aprobat)
Completezi: numele operatorului și o adresă de contact.

**Pe scurt:** site-ul nu are conturi, cookie-uri sau instrumente de urmărire. Singurul formular este abonarea la e-mailul săptămânal pentru părinți, pe pagina „Pentru părinți”.

**E-mailul săptămânal pentru părinți**
- *Ce date:* adresa de e-mail, data abonării și a confirmării și pagina de pe care te-ai abonat. Nu cerem nimic despre copil.
- *De ce:* ca să îți trimitem „Capcana săptămânii”, o dată pe săptămână. Temeiul legal este consimțământul tău (art. 6 alin. (1) lit. a din GDPR), dat prin bifarea căsuței și confirmat prin linkul din primul e-mail.
- *Cine prelucrează datele:* adresele se păstrează la Brevo (Sendinblue SAS, Franța), serviciul care trimite e-mailurile, pe baza unui contract de prelucrare a datelor. Formularul trece prin serverul Cloudflare al site-ului, care nu păstrează adresa și nu o scrie în jurnale.
- *Cât timp:* până te dezabonezi. După dezabonare nu mai primești nimic; poți cere și ștergerea adresei.
- *Statistici:* Brevo poate număra deschiderile și clicurile din e-mailuri. Le folosim doar ca să vedem ce subiecte sunt utile. *(De decis: le lăsăm sau le oprim din setările Brevo.)*
- *Pentru adulți:* formularul este pentru părinți și alți adulți. Copiii sub 16 ani nu se pot abona singuri.
- *Drepturile tale:* acces, rectificare, ștergere, retragerea consimțământului oricând (linkul de dezabonare din fiecare e-mail) și plângere la ANSPDCP (dataprotection.ro).
