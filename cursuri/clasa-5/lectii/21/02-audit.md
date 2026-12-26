# Audit matematic: Lecția 21, Compararea și aproximarea, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av-`): `node av-len.mjs 14 … 27` (suma coloanei Voce, fără bare și spații de margine; 14–19: 758, 863, 848, 804, 890, 869) și `node av-calc.mjs` (toate calculele de mai jos).
- Sc. 1–2: 0,12 < 0,9 (la zecimi 1 < 9) ✔; capcana e cea din caiet și e corectată explicit ✔.
- Sc. 4: 7,4 = 7,40 > 7,38 (la zecimi 4 > 3) ✔ (`7.40>7.38` → true).
- Sc. 5: 3,46 ≈ 3,5 la zecimi (cifra tăiată 6 ≥ 5) ✔ (`Math.round(34.6)/10` → 3.5).
- Sc. 6: 2,43 ≈ 2,4 (3 < 5) ✔.
- Sc. 7: 7,98 ≈ 8,0 la zecimi: 8 ≥ 5, 9 zecimi + 1 zecime = 1 întreg ✔ (`Math.round(79.8)/10` → 8).
- Sc. 8: 4,57 ≈ 4,6 ✔ (`Math.round(45.7)/10` → 4.6).

## Video: lungimea vocii
- 899 de caractere (126, 89, 110, 137, 157, 84, 133, 63): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Regula de comparare (sc. 3) și cea de rotunjire (sc. 5) sunt formulate ca în caiet; cazul cu 9 (transportul) e tratat separat în sc. 7, deci regula nu e generalizată fals ✔.
- Numerele rostite = cele afișate; liniile de tăiere sunt după cifra păstrată (3,4|6; 2,4|3; 7,9|8) ✔.
- Suprapuneri cu rezolvatele (4,7/4,65; 0,6…0,606; 5,348; 2,97; 1,7–1,8), exercițiile (0,8/0,75; 3,09/3,1; 9,60/9,6; 2,05/2,5; 8,462; 12,735; 4,96; 0,697) și perechile activității `compara` (3,5/3,14; 0,12/0,9 = capcana; 2,08/2,3; 0,407/0,41; 6,40/6,4): niciuna în exemple sau în întrebarea finală ✔. Clipurile: 0 apariții (nici 0,6 vs 0,61) ✔.

## Video: ambiguități și riscuri în comentarii
- „Sub cinci, nu schimbi nimic” (sc. 6) → în context înseamnă „ultima cifră păstrată rămâne la fel”, iar ecranul arată 2,43 ≈ 2,4. Vezi observația 1.

## Video: răspunsul la întrebarea de final
4,57 ≈ 4,6 (prima cifră tăiată, 7, e cel puțin 5, deci 5 zecimi devin 6). Răspuns unic; nu apare pe ecran sau în voce.

## Video: observații (nu blochează)
1. Sc. 6: mai precis „Sub cinci, ultima cifră păstrată rămâne la fel” (+20 de caractere, total 919).
2. Sc. 2: se poate spune și că întregii sunt egali (0 = 0) înainte de zecimi, ca în regula din sc. 3.

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 21, Compararea și aproximarea (runda 2, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
- Runda 1: RESPINS, cu o corectură: ex. 2 v1 („Compară: 6,40 … 6,4.”) era chiar perechea din activitatea `compara`, care afișa răspunsul.
- Runda 2: corectura e aplicată exact: `q` „Compară: 9,60 … 9,6.”, `r` „=”, `z` „>”; `w['>']` (9,60 = {960/100} = {96/10} = 9,6) și `w['<']` (6 zecimi și nicio sutime) sunt corecte; pașii `s` și `ok: eq(9.60, 9.6)` (`node -e "console.log(9.60===9.6)"` → `true`) ✔. 9,60 / 9,6 nu apare în activitate, în caiet sau în alt loc din lecție ✔. Observația 2 e preluată: în `compara`, semnele trec ca `&lt;` / `&gt;`; am rulat din nou cele 5 perechi (`act.cjs`): textele și semnele sunt neschimbate și corecte ✔. `chk.mjs` → `21 OK`; `genereaza.mjs 21` iese cu codul 0 ✔.

## Calcule verificate
- Caseta `pregatire` (rotunjirea naturalelor): `node -e "console.log(Math.round(5371/100)*100, Math.round(264.8)*10, Math.round(71.49)*100, Math.round(39.61)*100)"` → `5400 2650 7100 4000` ✔. Cifrele tăiate numite (7, 8, 4, 6) sunt corecte, la fel „39 de sute devin 40 de sute” ✔. Regula („de la 5 în sus”) coincide cu caietul, cap. 1 ✔. Trimiterea „lecția 1” e la „Citim, comparăm, rotunjim” ✔.
- Rezolvatele: 4,7 > 4,65 (la zecimi, 7 > 6) ✔; 0,06 < 0,6 < 0,606 < 0,66 (60 < 600 < 606 < 660 miimi) ✔; `node -e "console.log(Math.round(5348/100)/10, Math.round(5348/10)/100, Math.round(29.7)/10)"` → `5.3 5.35 3` ✔ (2,97 ≈ 3,0); 1,71; 1,75; 1,79; 1,701; 1,7999 sunt între 1,7 și 1,8 ✔.
- Exercițiile: 0,8 > 0,75; 3,09 < 3,1; 6,40 = 6,4; 2,05 < 2,5 ✔. Minimul din {0,5; 0,45; 0,405; 0,54} = 0,405, maximul din {2,3; 2,29; 2,301; 2,03} = 2,301 ✔ (pașii 405 < 450 < 500 < 540 și 2 030 < 2 290 < 2 300 < 2 301 sunt corecți). `node -e "console.log(Math.round(8.462*10)/10, Math.round(12735/10)/100, Math.round(49.6)/10, Math.round(69.7)/100)"` → `8.5 12.74 5 0.7` ✔.
- Verificare automată (`chk.mjs` din scratchpad): toate `ok` adevărate; `z` e cheie în `w`; la `alege`, `r` și toate cheile din `w` sunt printre variantele `o`; la `num`, cheile sunt canonice (5,0 tastat devine `5`, 0,70 devine `0.7`, deci se potrivesc cu `r`) → `21 OK` ✔.
- Pagina: `node cursuri/clasa-5/genereaza.mjs 21` iese cu codul 0, fișier identic cu `pagini/21.html` ✔.

## Diagnosticele
- Ex. 1 v1: `<` („75 pare mai mare decât 8”), `=` ✔. v2: `>` („09 pare mai mare decât 1”, 3,09 vs 3,10, la zecimi 0 < 1), `=` ✔.
- Ex. 2 v1: `>`, `<` (6,40 și 6,4 au 4 zecimi și nicio sutime) ✔. v2: `=` (zeroul dintre virgulă și 5), `>` ✔.
- Ex. 3 v1: `0,5` (cele mai puține cifre), `0,45` (0,450 > 0,405, la sutimi 5 > 0), `0,54` (cel mai mare) ✔. v2: `2,29` (2,290 < 2,300), `2,3` (2,300 < 2,301 la miimi), `2,03` (cel mai mic) ✔.
- Ex. 4 v1: `8.4` (în jos greșit, 6 ≥ 5), `8.46` (rotunjire la sutimi), `8` (la unități) ✔. v2: `12.73`, `12.7` (la zecimi: 12,735 ≈ 12,7), `13` ✔.
- Ex. 5 v1: `4.1` (elevul scrie „4,10”, cu 10 pe locul zecimilor), `4.9` ✔. v2: `0.61` (scrie „0,610”), `0.69` ✔. Scrierile 5,0 și 0,70 urmează convenția manualului (zeroul arată ordinul rotunjirii), iar textul precizează că, ca valoare, e 5, respectiv 0,7 ✔.

## Activitatea `compara` (toate cele 5 perechi)
Rulată în node (`act.cjs` din scratchpad):
- 3,5 / 3,14 → „3,50 și 3,14 … prima diferență e la zecimi: 5 > 1. Deci 3,5 > 3,14.” ✔
- 0,12 / 0,9 → „0,12 și 0,90 … la zecimi: 1 < 9. Deci 0,12 < 0,9.” ✔
- 2,08 / 2,3 → „2,08 și 2,30 … la zecimi: 0 < 3. Deci 2,08 < 2,3.” ✔
- 0,407 / 0,41 → „0,407 și 0,410 … la sutimi: 0 < 1. Deci 0,407 < 0,41.” ✔ (zecimile 4 = 4)
- 6,40 / 6,4 → „6,40 și 6,40. Toate cifrele sunt la fel. Deci 6,40 = 6,4.” ✔
Zerourile completate sunt gri, iar cifra primei diferențe e roșie ✔. Semnul „<” e pus în `innerHTML` neescapat („1 < 9”); urmat de spațiu, browserul îl tratează ca text, deci se afișează corect (observație: `&lt;` ar fi mai sigur).

## Suprapuneri
- **Activitatea dă răspunsul unui exercițiu:** perechea 6,40 / 6,4 din activitate este exact ex. 2 v1 („Compară: 6,40 … 6,4.”), cu răspunsul „6,40 = 6,4” scris pe ecran. Celelalte perechi ale activității (din caiet) nu apar în exerciții ✔. Vezi corectura 1.
- Cu caietul (5,7/5,68; 0,3/0,30; 14,63; 2,4–2,5; 1,2…1,202; 9,87…10,02; 0,9962; 6,x4; 4,3; 7,2684; 1,2–1,3): niciun număr din exercițiile online nu se repetă ✔. Rezolvatele folosesc alte numere decât exercițiile ✔.

## Răspunsurile exercițiilor
Ex. 1: >; <. Ex. 2: = (9,60 = 9,6); <. Ex. 3: 0,405; 2,301. Ex. 4: 8,5; 12,74. Ex. 5: 5,0 (= 5); 0,70 (= 0,7). Toate sunt unice ✔.

## Corecturi obligatorii (runda 1, aplicate în runda 2)
1. `lectie.mjs`, ex. 2 v1: perechea 6,40 / 6,4 este și în activitate, care afișează „Deci 6,40 = 6,4”. Schimbă numerele exercițiului (nu ale activității, care sunt fixate în `lectie.js`), de exemplu în 9,60 și 9,6 (nu apar nici în caiet, nici în lecție):
   - `q`: „Compară: 9,60 … 9,6.”
   - `w['>']`: „Zeroul de la coadă nu schimbă valoarea: 9,60 = {960/100} = {96/10} = 9,6.”
   - `w['<']`: „Zeroul de la coadă nu schimbă valoarea: 9,60 și 9,6 au amândouă 6 zecimi și nicio sutime.”
   - `s`: „9,60 și 9,60” / „Completăm 9,6 cu un zero la coadă.”; „Toate cifrele sunt la fel”; „9,60 = 9,6” / „Sunt același număr, scris în două feluri.”
   - `ok`: `eq(9.60, 9.6)`.

## Observații (nu blochează)
1. Ex. 3 v1 folosește 0,5 și 0,45, numerele clipului 013 („Ce e mai mare: 0,5 sau 0,45?”). Nu încalcă regula, iar întrebarea e alta (cel mai mic din patru); poate fi chiar o legătură bună cu clipul.
2. În `compara`, „<” și „>” neescapate în `innerHTML`: se afișează corect acum, dar `&lt;`/`&gt;` ar fi mai robuste.
