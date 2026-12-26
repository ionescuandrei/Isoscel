# Audit matematic: Lecția 22, Adunarea și scăderea zecimalelor, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av-`): `node av-len.mjs 14 … 27` (suma coloanei Voce, fără bare și spații de margine; 14–19: 758, 863, 848, 804, 890, 869) și `node av-calc.mjs` (toate calculele de mai jos).
- Sc. 1–4: capcana 2,5 + 1,25 = 1,50 (aliniere la ultimele cifre) e cea din caiet; corect 2,50 + 1,25 = 3,75 ✔. Argumentul „suma nu poate fi mai mică decât 2,5” e valid (numere pozitive) ✔.
- Sc. 5: 4,60 + 12,35 = 16,95 ✔.
- Sc. 6: 7,00 − 2,48 = 4,52 ✔.
- Sc. 7: (1,7 + 0,3) + (3,45 + 0,55) = 2 + 4 = 6 ✔ (comutativitate și asociativitate).
- Sc. 8: 8 − 3,75 = 4,25 ✔.

## Video: lungimea vocii
- 867 de caractere (127, 96, 124, 52, 114, 126, 169, 59): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Numerele rostite = cele afișate; „doisprezece virgulă treizeci și cinci”, „patru virgulă cincizeci și doi” ✔.
- Suprapuneri cu rezolvatele (5,8 + 13,47; 10 − 3,64; 1,35 + 2,9 + 0,65 + 3,1; x + 2,75 = 6,1; 50 − 23,40 − 5,85) și exercițiile (3,6 + 1,48; 12,5 + 0,75; 9 − 4,27; 20 − 7,4; 2,6 + 5,85 + 1,4 + 0,15; 0,45 + 3,7 + 1,55 + 2,3; x + 3,8 = 9,35; x − 4,6 = 2,75; 10 − 4,35 − 2,80; 20 − 3,75 − 1,60): nicio pereche identică ✔. Activitatea `coloana` (12,7 + 3,45; 2,5 + 1,25; 8 − 2,36; 9,4 − 5,75): doar capcana, ca în caiet ✔. Clipurile: 0 apariții ✔.

## Video: ambiguități și riscuri în comentarii
- Sc. 7: vocea spune doar perechile (2 și 4); totalul 6 apare numai pe ecran. Acceptabil.

## Video: răspunsul la întrebarea de final
8 − 3,75 = 8,00 − 3,75 = 4,25 (proba 4,25 + 3,75 = 8). Răspuns unic; nu apare pe ecran sau în voce.

## Video: observații (nu blochează)
1. Sc. 7: vocea poate încheia cu „…fac patru. În total, șase.” (+18 caractere, total 885).

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 22, Adunarea și scăderea zecimalelor (runda 2, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
- Runda 1: APROBAT, cu 4 observații.
- Runda 2: observațiile 1 și 4 sunt preluate. Ex. 4 v1 devine „x + 3,8 = 9,35”, `r` 5,55: `node -e "const r=x=>Math.round(x*100)/100; console.log(r(9.35-3.8), r(5.55+3.8), r(9.35+3.8))"` → `5.55 9.35 13.15` ✔. Cheia `13.15` = 9,35 + 3,8 (a adunat în loc să scadă) ✔; cheia `6.55` = împrumut uitat (3 zecimi − 8 zecimi, unitățile rămân 9 − 3 = 6) ✔; textele și proba sunt corecte, iar `ok` verifică și valoarea greșelii ✔. 5,55 nu mai coincide cu răspunsul din caiet (5,45) ✔. Caseta: „1 zece = 10 unități” ✔. `chk.mjs` → `22 OK`; `genereaza.mjs 22` iese cu codul 0 ✔. Verdictul rămâne APROBAT.

## Calcule verificate
- Caseta `pregatire`: 52 − 18 = 34 și 34 + 18 = 52; 70 − 26 = 44; x − 15 = 40 → x = 55; 3 + 7 = 10, 6 + 4 = 10 ✔. `ok` verifică exact aceste egalități ✔. Relația „descăzutul = scăzătorul + diferența” e cea din caiet, cap. 1, lecția 2, iar trimiterea „lecția 2” e corectă ✔.
- Rezolvatele și exercițiile, cu rotunjire la sutimi ca să elimin erorile de virgulă mobilă: `node -e "const r=x=>Math.round(x*100)/100; console.log(r(3.6+1.48), r(12.5+0.75), r(9-4.27), r(20-7.4), r(2.6+5.85+1.4+0.15), r(0.45+3.7+1.55+2.3), r(9.25-3.8), r(2.75+4.6), r(10-4.35-2.8), r(20-3.75-1.6), r(5.8+13.47), r(10-3.64), r(1.35+2.9+0.65+3.1), r(6.1-2.75), r(50-23.4-5.85), r(9.25+3.8), r(4.6-2.75), r(10-4.35), r(20-3.75))"` → `5.08 13.25 4.73 12.6 10 8 5.45 7.35 2.85 14.65 19.27 6.36 8 3.35 20.75 13.05 1.85 5.65 16.25` ✔. Pașii intermediari: 580 + 1 347 = 1 927; 1 000 − 364 = 636; 900 − 427 = 473; 200 − 74 = 126 ✔. Probele scrise sunt toate corecte ✔.
- Verificare automată (`chk.mjs` din scratchpad): toate `ok` adevărate, `z` e cheie în `w`, cheile `num` sunt canonice → `22 OK` ✔.
- Pagina: `node cursuri/clasa-5/genereaza.mjs 22` iese cu codul 0, fișier identic cu `pagini/22.html` ✔.

## Diagnosticele (cheie = rezultatul greșelii descrise)
- Ex. 1 v1 (3,6 + 1,48 = 5,08): `1.84` = ultimele cifre aliniate (36 + 148 = 184, cu virgula lui 1,48) ✔; `4.08` = fără transport la unități ✔; `4.108` = „10” scris pe locul zecimilor ✔. v2 (12,5 + 0,75 = 13,25): `2` = 125 + 75 = 200, adică 2,00 ✔; `12.25` = fără transport ✔.
- Ex. 2 v1 (9 − 4,27 = 4,73): `5.27` = 9 − 4 și zecimalele copiate ✔; `5.73` = fără împrumut (5 întregi, 0,73) ✔. v2 (20 − 7,4 = 12,6): `13.4`, `13.6` ✔.
- Ex. 3 v1 (= 10) și v2 (= 8): cheile `9` și `7` corespund unui întreg pierdut la o pereche (85 + 15 sutimi, respectiv 7 + 3 zecimi); textul arată perechile corect ✔.
- Ex. 4 v1 (runda 2: x + 3,8 = 9,35, x = 5,55): `13.15` = 9,35 + 3,8 ✔; `6.55` = fără împrumut la zecimi ✔. v2 (x = 7,35): `1.85` = 4,6 − 2,75 ✔; `6.35` = fără transport (7 + 6 = 13 zecimi) ✔.
- Ex. 5 v1 (rest 2,85 lei): `7.15` = totalul, `5.65` = 10 − 4,35 ✔. v2 (rest 14,65 lei): `5.35` = totalul, `16.25` = 20 − 3,75 ✔. Câmpurile `ok` verifică și valorile greșelilor ✔.
- Gramatica: „27 de sutimi”, „85 de sutimi + 15 sutimi = 100 de sutimi”, „20 de lei”, „75 de bani”, „12 zecimi”, „13 zecimi” ✔.

## Activitatea `coloana` (4 calcule × 3 pași)
Rulată în node (`act.cjs` din scratchpad); am verificat și textul, și cifrele din desen:
- 12,7 + 3,45: zerouri până la 2 zecimale; 1 270 + 345 = 1 615 → 16,15 ✔ (desen: 12,70 / 3,45 / 16,15).
- 2,5 + 1,25: 250 + 125 = 375 → 3,75 ✔.
- 8 − 2,36: pasul 1 spune „Numărul natural 8 are virgula ascunsă la coadă”; pasul 2 completează 8,00 (virgula și zerourile în albastru); 800 − 236 = 564 → 5,64 ✔.
- 9,4 − 5,75: 940 − 575 = 365 → 3,65 ✔.
Textele sunt corecte gramatical („ca amândouă să aibă 2 zecimale”), iar butonul „Pasul următor” dispare după pasul 3 ✔.

## Suprapuneri
- Cu caietul (12,7 + 3,45; 8 − 2,36; 2,5 + 1,25; 2,35 + 4,8 + 0,65 + 1,2; 19,95 + 30,10; exercițiile 6,4 + 3,25, 9,8 − 4,35, 15 − 6,72, 3,75 + 8,4 + 1,25 + 0,6, x − 2,08 = 5,9, caietul de 6,75 lei și pixul de 4,50 lei, 12,4 și 3,6, șirul 0,7; 1,05…): exercițiile online folosesc alte numere ✔. Perechile caietului din activitate sunt cele cerute ✔.
- Exercițiile nu repetă rezolvatele (5,8 + 13,47; 10 − 3,64; 1,35 + 2,9 + 0,65 + 3,1; x + 2,75 = 6,1; 23,40 + 5,85 din 50) ✔.

## Răspunsurile exercițiilor
Ex. 1: 5,08; 13,25. Ex. 2: 4,73; 12,6. Ex. 3: 10; 8. Ex. 4: 5,55; 7,35. Ex. 5: 2,85 lei; 14,65 lei. Toate sunt unice ✔.

## Observații (nu blochează)
1. (Preluată în runda 2.) Ex. 4 v1 avea rezultatul 5,45, la fel ca exercițiul din caiet „9,8 − 4,35 = 5,45”. Numerele din enunț diferă, deci nu e o copie; dacă se vrea evitat, x + 3,8 = 9,35 dă x = 5,55 (atunci `6.45` devine `6.55`, cu același tip de împrumut: 3 zecimi − 8 zecimi).
2. Indiciul de la ex. 3 („0,3 cu 0,7; 0,25 cu 0,75”) reia exemplele din teoria caietului. E un indiciu, nu un exercițiu, deci e în regulă.
3. Pasul 2 de la ex. 3 v2 scrie „0,45 + 0,55 = 1” pentru perechea 0,45 + 1,55: e corect (partea zecimală a lui 1,55 este 0,55), dar „0,45 + 1,55 = 2, pentru că 45 + 55 = 100 de sutimi” ar fi mai direct pentru elev.
4. (Preluată în runda 2.) Caseta: „o zece înseamnă 10 unități” e corect, dar sună neobișnuit; „1 zece = 10 unități” e formularea din manuale.
