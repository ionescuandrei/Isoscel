# Audit matematic: Lecția 7, Baza 10 și baza 2 (runda 2, 2026-12-23)
VERDICT: APROBAT

## Istoric
- Runda 1: RESPINS. Diagnosticul '11001' de la ex. 4 v1 spunea „11001<sub>(2)</sub> ar fi 25”, adică ex. 6 din caiet („Scrie 25 în baza 2.”).
- Runda 2: corectura e aplicată. Au fost preluate și observațiile 2 (diagnosticul 80260), 3 (numele ex. 3) și 6 (indiciul ex. 5).

## Calcule verificate
- Ex. 4 v1, diagnosticul '11001': „Ai scris resturile în ordinea în care au venit. Se citesc de la ultimul la primul. Fă proba: numărul tău nu dă 19.” `node -e "console.log(parseInt('11001',2), parseInt('10011',2))"` → `25 19`. Afirmația e adevărată (25 ≠ 19), iar 25 nu mai apare ✔.
- Ex. 1 v2, diagnosticul '80260': „Ultimul termen, 6, înseamnă 6 unități, nu 6 zeci: 80 206.” 80 260 = 80 000 + 200 + 60, deci descrie exact greșeala ✔.
- Ex. 3, numele „Mai multe locuri aprinse”: se potrivește la ambele variante (111111<sub>(2)</sub> are 6 locuri aprinse, 101010<sub>(2)</sub> are 3) ✔.
- Ex. 5, indiciul: „Mai multe cifre de 1 nu înseamnă un număr mai mare.” e adevărat și corect gramatical (10111 are 4 cifre de 1, dar 23 < 24; 11111 are 5, dar 31 < 32) ✔.
- Celelalte calcule (caseta, rezolvatele 1–5, ex. 1–5 și diagnosticele lor) sunt neschimbate și au fost verificate în runda 1 ✔.
- Pagina: `node genereaza.mjs 7` iese cu codul 0 și produce un fișier identic cu `pagini/7.html` (`cmp`, originalul pus la loc) ✔.

## Suprapuneri
- Diagnosticele noi nu dau niciun răspuns din caiet (cap1.mjs, lecția 7: 7 052; 5 048; 5; 27; 1001; 11001; 15/16; 36) ✔.
- Provocarea din caiet („Numără până la 31 pe o singură mână”) are răspunsul 31, iar ex. 5 v2 arată 11111<sub>(2)</sub> = 31. Titlul provocării spune deja 31, deci nu se dă nimic gata ✔.
- Activitatea `binar` (0–15) rămâne ca în runda 1 ✔.

## Condiții și cazuri particulare
- Zerourile din față sunt acceptate la ex. 4, deci un răspuns corect nu e penalizat ✔.

## Răspunsurile exercițiilor
Ex. 1: 3 057; 80 206. Ex. 2: 18; 49. Ex. 3: 63; 42. Ex. 4: 10011; 11010. Ex. 5: 11000<sub>(2)</sub>; 100000<sub>(2)</sub>. Toate sunt unice ✔.

## Observații (nu blochează, rămase din runda 1)
1. Caseta „puterile lui 2 și împărțirea cu rest” trimite la lecția 5. Împărțirea cu rest e în lecția 4.
2. Activitatea: la un singur bec sau la niciunul, textul repetă numărul („1000<sub>(2)</sub> = 8 = 8”). E corect, doar redundant.
3. Ex. 4: ar ajuta o notă în enunț, „scrie doar cifrele, fără (2)”.
4. Caseta: „Puterile lui 2 se dublează mereu” → mai exact: „Fiecare putere a lui 2 este dublul celei de dinainte.”
