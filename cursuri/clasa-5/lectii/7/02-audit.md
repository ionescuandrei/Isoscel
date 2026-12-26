# Audit matematic: Lecția 7, Baza 10 și baza 2, video.md (runda 2 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 2: calcule verificate
Comenzi (scratchpad, prefix `av9-`): `node av9-check.mjs` (calculele de mai jos și valorile afișate de activitate în toate stările) și `node av1-len.mjs 7 9 10 11 12` (suma coloanei Voce, aceeași numărătoare ca în runda 1). Căutarea răspunsurilor: `grep` în coloanele Voce și Ce se vede (fără nota „răspunsul (…) nu apare”), în `lectie.mjs` (pregătirea, rezolvatele, exercițiile și diagnosticele lor) și în teoria lecției din `fise/caiet-clasa-5/cap1.mjs`.
- Corectura 1 (sc. 5) e aplicată exact: vocea spune „…doi ori o mie, plus nouă ori o sută, plus zero ori zece, plus cinci.”, iar ecranul rămâne „2 905 = 2 · 10³ + 9 · 10² + 0 · 10¹ + 5 · 10⁰”. Patru termeni în voce, patru pe ecran, cu locul gol al zecilor rostit ✔. 2 · 1000 + 9 · 100 + 0 · 10 + 5 = 2 905 ✔.
- Restul scenelor e neschimbat față de runda 1 (aceleași lungimi: 129, 166, 126, 73, 118, 99, 44) și rămâne corect: 39 = 100111₍₂₎, capcana 111001₍₂₎ = 57, 1000000₍₂₎ = 64 ✔.

## Video: lungimea vocii
- 916 caractere (129, 166, 126, 73, 161, 118, 99, 44), ca în antet, în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Numerele rostite = cele afișate în toate cele 8 scene ✔.
- Fraza nouă nu aduce niciun număr nou (2 905 era deja pe ecran) ✔.
- Răspunsul final, 101001₍₂₎, nu apare în video, în `lectie.mjs` sau în teoria caietului. Activitatea `binar` are 4 becuri, deci arată doar numerele 0–15, nu 41 ✔.

## Video: răspunsul la întrebarea de final
41 = 101001₍₂₎ (32 + 8 + 1). Răspunsul e unic.

## Corecturi obligatorii
Niciuna.

## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av1-`): `node av1-len.mjs 1 … 7` (suma coloanei Voce, fără bare și spații de margine; aceeași numărătoare dă 885 la L20, ca în auditul ei) și `node av1-calc.mjs` (toate calculele de mai jos).
- Sc. 1: 39 : 2 = 19 r 1; 19 : 2 = 9 r 1; 9 : 2 = 4 r 1; 4 : 2 = 2 r 0; 2 : 2 = 1 r 0; 1 : 2 = 0 r 1 → resturile, cum vin: 1, 1, 1, 0, 0, 1 ✔.
- Sc. 2: 111001₍₂₎ = 32 + 16 + 8 + 1 = 57 ✔ (`parseInt('111001',2)` → 57). Capcana e cea din caiet (resturile scrise cum au venit, alt număr) și e corectată explicit, cu proba ✔.
- Sc. 3–4: 39 = 100111₍₂₎; 32 + 4 + 2 + 1 = 39 ✔.
- Sc. 5: 2 905 = 2 · 10³ + 9 · 10² + 0 · 10¹ + 5 · 10⁰ ✔ pe ecran. Vocea: vezi corectura 1.
- Sc. 6: ultima cifră în baza 2 = restul la 2; 39 impar, ultima cifră 1 ✔.
- Sc. 7: 1000000₍₂₎ = 2⁶ = 64 ✔.
- Sc. 8: 41 = 101001₍₂₎ (32 + 8 + 1) ✔.

## Video: lungimea vocii
- 896 de caractere (129, 166, 126, 73, 141, 118, 99, 44): în 750–920 ✔. După corectură: 916 (sc. 5: 141 → 161), tot în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Termenii și regula din caiet („împărțim mereu la 2, până când câtul este 0; resturile de la ultimul la primul”) ✔. Cifrele rostite: „unu, unu, unu, zero, zero, unu” ✔; „un unu urmat de șase zerouri” ✔; „doi la puterea a șasea” ✔.
- Sc. 5, **numerele rostite ≠ cele afișate**: ecranul are patru termeni, cu „0 · 10¹”, vocea spune trei („doi ori o mie, plus nouă ori o sută, plus cinci”). Nu e o eroare de calcul (suma e aceeași), dar aici zeroul e chiar subiectul: rezolvatul 1 („Și 0 sute se scriu: 0 · 10^2. Zeroul ține locul sutelor.”), ex. 1 (greșeala `z` 357 în loc de 3 057, „Lipsește locul sutelor”) și exemplul din caiet (4 306 = … + 0 · 10¹ + …). Vocea care sare locul gol face exact greșeala pe care lecția o corectează, iar subtitrările (făcute din voce) n-ar mai corespunde ecranului. Nu e acceptabil → corectura 1.
- Activitatea `binar` (4 becuri, 0–15) nu ajunge la 39, 41 sau 64 ✔. Rezolvatele (6 083; 1110₍₂₎; 100101₍₂₎ = 37; 11; 20) și exercițiile (3 057; 80 206; 10010₍₂₎; 110001₍₂₎; 111111₍₂₎; 101010₍₂₎; 19; 26; 24 vs 23; 31 vs 32) nu conțin numerele din video ✔. Caietul (4 306; 10110₍₂₎; 13; 7 052; 5 048; 101₍₂₎; 11011₍₂₎; 9; 25; 1111₍₂₎ vs 10000₍₂₎) nici el ✔. Pregătirea are 2⁶ = 64 (ca sc. 7), dar ca putere a lui 2, nu ca scriere în baza 2; acceptabil.
- Întrebările deschise ale clipurilor (12 : 3 · 2; −2⁴; 2³; 3² · 3; 10% scumpire/ieftinire; 0,5 · 0,2; 0,6 vs 0,61; 8 : 1/4; 1/2 + 1/4): 0 apariții în voce și pe ecran ✔.

## Video: ambiguități și riscuri în comentarii
- Sc. 2: „Numărul lui Zero face cincizeci și șapte” (colocvial: „valorează”) → ecranul arată 32 + 16 + 8 + 1 = 57.

## Video: răspunsul la întrebarea de final
41 : 2 = 20 r 1; 20 : 2 = 10 r 0; 10 : 2 = 5 r 0; 5 : 2 = 2 r 1; 2 : 2 = 1 r 0; 1 : 2 = 0 r 1 → 101001₍₂₎ (proba 32 + 8 + 1 = 41). Răspuns unic; nu apare pe ecran, în voce sau pe pagină.

## Corecturi obligatorii (doar dacă e RESPINS)
1. Sc. 5, coloana Voce: „E ca în baza zece, unde locurile sunt puteri ale lui zece: două mii nouă sute cinci înseamnă doi ori o mie, plus nouă ori o sută, plus cinci.” → vocea sare termenul 0 · 10¹ de pe ecran, adică locul gol pe care lecția învață să-l scrii → „E ca în baza zece, unde locurile sunt puteri ale lui zece: două mii nouă sute cinci înseamnă doi ori o mie, plus nouă ori o sută, plus zero ori zece, plus cinci.” (161 de caractere; vocea: 916). Coloana Ce se vede rămâne „2 905 = 2 · 10³ + 9 · 10² + 0 · 10¹ + 5 · 10⁰” (acum = vocea).

## Istoric
- Video, runda 1 (2026-12-26): RESPINS, cu 1 corectură (sc. 5, termenul 0 · 10¹ sărit de voce).
- Lecția, fără video: „Audit matematic: Lecția 7, Baza 10 și baza 2 (runda 2, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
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
