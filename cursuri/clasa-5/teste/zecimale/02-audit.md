# Audit matematic: Testul de final, Fracții zecimale și date (test.mjs + test.js + genereaza-test.mjs, runda 2, 24.12.2026)
VERDICT: APROBAT

Corecturile obligatorii din runda 1 sunt aplicate și corecte. Am verificat și schimbările făcute la observații. Matematica e corectă în toate cele 30 de variante. Regex-ul nou din test.js acceptă unitățile din mai multe cuvinte și nu lasă să treacă niciun răspuns greșit. Am verificat asta pe toate cele trei teste care folosesc test.js.

## Istoric
- **Runda 1: RESPINS.**
  - (1) Enunțul 9.3 avea două lecturi: 1,48 sau 0,24.
  - (2) „2,55 cărți pe elev” era notat greșit, din cauza regex-ului pentru unitate din test.js.
  - (3) Explicația de la 2.1, „2,099 are cele mai multe cifre”, era înșelătoare.
- **Runda 2: APROBAT.**
  - Corecturile 1–3 sunt aplicate.
  - Din observații s-au schimbat patru lucruri: distractorul 0,(9) de la 5.1 a devenit 0,56; estimarea de la 6.2 e reformulată; 4.3 a devenit 1,5 · 0,6; regex-urile `evita` sunt mai largi.

## Calcule verificate
- `node cursuri/clasa-5/genereaza-test.mjs zecimale | fractii | naturale` → toate trei: „10 itemi × 3 variante, verificate”.
- `node scratchpad/aud.mjs` (BigInt și c.m.m.d.c., cu 4.3 actualizat) → 0 erori. Rezultatele rămân cele din runda 1, cu două schimbări:
  - **4.3:** 1,5 · 0,6 = 9/10 = 0,9. Opțiunile 0,9; 9; 0,09; 2,1 au valorile 9/10, 9, 9/100 și 21/10, deci sunt distincte. Rezolvarea e corectă: 15 · 6 = 90, 2 zecimale, 0,90 = 0,9, iar 2,1 = 1,5 + 0,6 ✔.
  - **5.1:** opțiunile 0,(5); 0,5; 0,56; 0,59 au valorile 5/9, 1/2, 14/25 și 59/100. Sunt distincte și au un singur răspuns corect ✔. 0,56 e plauzibil: e 0,555… rotunjit.
- **2.1:** „2,099 are tot trei zecimale, dar zecimile lui sunt 0, deci e cel mai mic.” Afirmația e adevărată: 2,099 < 2,28 < 2,3 < 2,301 ✔.
- **6.2:** „Estimare: 7,5 + 2,85 e aproape 7,5 + 3 = 10,5.” Corect ✔.
- **9.3:** enunțul are acum „câte” și o singură lectură. 5 + 8 + 7 + 5 = 25 de meciuri; 0 + 8 + 14 + 15 = 37 de goluri; 37/25 = 1,48 ✔.

## Regex-ul nou din test.js (`raspuns`)
- Linia 29 e singura linie diferită de `site/curs/clasa-5/test.js`. Restul fișierului e identic (diff fără linia 29). Comentariul nou, „2,55 cărți pe elev → 2,55”, e adevărat ✔.
- `node scratchpad/eng2.mjs <test>` folosește funcțiile `val`, `raspuns` și `corect` luate din test.js. Le-am rulat pe toate câmpurile de tip `num`: 21 la zecimale, 12 la fracții, 21 la naturale.
  - Pentru fiecare câmp am încercat 23 de scrieri corecte: cu virgulă și cu punct, cu zerouri la coadă și cu spații, „lei”, „de lei”, „xlei”, „Lei”, „lei.”, „(de) elevi”, „(de) meciuri”, „frați”/„fraţi”, „cărți”/„cărţi”, „goluri”, „cărți pe elev”, „frați pe elev”, „goluri pe meci”, „bani”. Toate sunt acceptate ✔.
  - Am încercat și 11 răspunsuri greșite pe câmp. Niciunul nu trece ✔.
  - Regex-ul taie doar litere, spații și puncte de la coadă, deci cifrele nu se schimbă niciodată. Câmpurile `mixt` și `frac` de la fracții nu trec prin regex.

## Regex-urile `evita`
Am verificat cu `node -e`, pe 15 forme echivalente și pe 18 forme apropiate care nu trebuie prinse.
- **Forme prinse** ✔:
  - 0,5 · 0,2, 0,5·0,2, 0,50 · 0,2, 0,5 · 0,20, 0,2 · 0,5, 0,2·0,50, (0,5 · 0,2);
  - 0,61, 0,610, „0,6 sau 0,61”;
  - 8 : {1/4}, 8:{1/4}, 8 : 1/4, 8 : 0,25, 8:0,250.
- **Fără alarmă** ✔: 0,5 · 0,25; 0,25 · 0,2; 0,5 · 0,3; 1,5 · 0,6; 0,612; 10,61; 0,6; 0,16; 0,061; 18 : {1/4}; 28 : 1/4; 8 : 0,3; 8 : 0,255; 8 : 2; 5,08.
- **Două alarme false:** 10,5 · 0,2 (prima expresie nu are `(?<![\d,])` în față) și 8 : 1/40 (`1\/4` nu are `(?!\d)` după). Amândouă pot doar opri generarea, nu pot lăsa să treacă un spoiler. Niciuna nu apare în teste (observație).
- Testul actual nu conține niciuna dintre întrebările deschise ale clipurilor 010–013 ✔. 0,1 nu mai apare ca rezultat la itemul 4.

## Testul complet în browser
`node scratchpad/tt2.mjs zecimale` rulează în Chrome headless, cu --disable-gpu, la 390 px, pe pagina regenerată. Pagina nu a dat nicio eroare și nu apare nicăieri „undefined” sau „NaN”.
- **Încercarea 1, totul corect:** literele bdacd, „10 puncte din 10”, diplomă, „Ai câștigat: o ieșire la film”, codul G2I5-5Z.
- **Încercarea 2, punctaj parțial** (3 greșit, 6 greșit, 8 gol, câte o parte bună la 9 și la 10): avertismentul pentru itemul necompletat a apărut. Rezultatul: „6 puncte din 10 … Îți mai trebuiau 2 puncte.”, cu „Parțial 0,5 p” la 9 și 10. Este punctajul așteptat.
- **Încercarea 3, testul predat gol:** „Ai 10 itemi necompletați…”, apoi „0 puncte din 10 … Îți mai trebuiau 8 puncte.”
- **Încercarea 4, cu unități:** „7.63”, „9,0”, „20 elevi”, „0,95 frați pe elev”, „16 lei”, „29,25 de lei” → „10 puncte din 10” ✔.
- **Încercarea 5:** „20 elevi”, „2,55 cărți pe elev”, „18,9 Lei.”, „25,75lei” → „10 puncte din 10” ✔. În runda 1, același răspuns dădea 9,5.
- **Coduri:** G2I5-5Z e acceptat („10 puncte din 10, la încercarea 1, pe 24 decembrie 2026”). ZZZZ-11 și G2I5-50 sunt respinse ✔.
- **Testul de fracții** (`node scratchpad/tt2.mjs fractii scurt`):
  - încercarea 1, totul corect: „10 puncte din 10”, codul G2I5-5Z;
  - încercarea 2, cu „120 lei”, „90 de pagini” și numerele mixte și fracțiile completate în câmpurile lor: „10 puncte din 10”;
  - codurile se verifică la fel. Pagina nu a dat erori ✔.

## Condiții și cazuri particulare
Nu s-a schimbat nimic față de runda 1:
- împărțitorii sunt nenuli;
- toate resturile de la itemul 10 sunt pozitive;
- nicio rotunjire nu are 5 ca primă cifră tăiată;
- itemii acoperă lecțiile 20–27 și nu ies din ele.

## Ambiguități și riscuri în comentarii
- 9.3 are acum o singură lectură. 9.1 („10 elevi au 1 frate”) și 9.2 („câte o carte”) se citesc tot pe elev.
- 4.2 (1,5 · 0,3) și 4.3 (1,5 · 0,6) au același prim factor. Nu e o eroare, doar o variație mai mică între variante (observație).
- 2.1 și 2.2 au tiparul din 013 (0,7 < 0,701), dar e materie de lecție, nu răspunsul clipului.

## Răspunsul la întrebarea de final
Testul nu are întrebare deschisă. Răspunsurile unice sunt cele de la „Calcule verificate”, plus cele din runda 1, care sunt neschimbate:
- itemul 1: 0,07; 0,009; 0,043
- itemul 2: 2,301; 0,701; 5,8
- itemul 3: 3,48; 8,2; 0,59
- itemul 4: 0,24; 0,45; 0,9
- itemul 5: 0,(5); 4/9; 7/12
- itemul 6: 7,63; 10,35; 13,52
- itemul 7: 9; 80; 1,2
- itemul 8: 4,6; 4; 2,5
- itemul 9: 20 și 0,95; 20 și 2,55; 25 și 1,48
- itemul 10: 16 și 29,25; 18,9 și 25,75; 8,55 și 22,45

## Observații (opționale, nu blochează)
- **`evita`:** alarmele false la 10,5 · 0,2 și 8 : 1/40 dispar dacă se adaugă `(?<![\d,])` la începutul primei expresii și `(?!\d)` după `1\/4`.
- **test.js s-a schimbat**, iar fișierul e comun. La publicarea cu `--site`, generatorul copiază noul test.js și pentru testele de fracții și de numere naturale, care sunt deja publicate. Le-am verificat mai sus: comportamentul lor rămâne corect.
- **Poarta pentru site** (`/^VERDICT: APROBAT/m`) caută linia în tot fișierul, nu doar pe linia 2. Problema exista dinainte.
- 20 apare ca răspuns la 9.1 a) și la 9.2 a).
- Rămân valabile observațiile de la fracții:
  - numerele se repetă după 3 încercări;
  - literele se repetă după 4 încercări;
  - contorul încercărilor e păstrat doar în acest browser.
