# Audit matematic: Lecția 10, Metoda figurativă și mersul invers, video.md (runda 2 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 2: calcule verificate
Comenzi (scratchpad, prefix `av9-`): `node av9-check.mjs` (calculele de mai jos și valorile afișate de activitate în toate stările) și `node av1-len.mjs 7 9 10 11 12` (suma coloanei Voce, aceeași numărătoare ca în runda 1). Căutarea răspunsurilor: `grep` în coloanele Voce și Ce se vede (fără nota „răspunsul (…) nu apare”), în `lectie.mjs` (pregătirea, rezolvatele, exercițiile și diagnosticele lor) și în teoria lecției din `fise/caiet-clasa-5/cap1.mjs`.
- Sc. 8 (nou): „dintr-un număr scad cinci, înmulțesc cu trei și obțin nouăzeci și șase” = (x − 5) · 3 = 96 pe ecran ✔. Mersul invers: 96 : 3 = 32, 32 + 5 = 37; proba (37 − 5) · 3 = 96 ✔. Ordinea greșită (96 + 5, apoi : 3) dă 33,66…, care nu e natural, deci greșeala se vede ✔.
- Sc. 1–7 sunt neschimbate (aceleași lungimi ca în runda 1: 128, 92, 111, 105, 124, 118, 138) și corecte ✔.

## Video: lungimea vocii
- 912 caractere (128, 92, 111, 105, 124, 118, 138, 96), ca în antet, în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Problema din runda 1 e rezolvată: 13 nu mai e răspunsul. Acum apare doar în sc. 7, ca exemplu ✔.
- 37 nu apare în video (nici „treizeci și șapte”), în `lectie.mjs` sau în teoria lecției din caiet ✔. Activitatea `segmente` (5 sume × 5 diferențe = 25 de stări) nu afișează 37 în nicio stare ✔.
- Notă: în `cap1.mjs`, 37 apare la lecția 8 (48 − 18 + 7), nu la lecția 10. Nu are legătură cu întrebarea ✔.

## Video: răspunsul la întrebarea de final
37. Răspunsul e unic.

## Corecturi obligatorii
Niciuna.

## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av8-`): `node av8-len.mjs 8 9 10 11 12 13 20 21` (suma coloanei Voce, fără bare și spații de margine; martor: 20 → 885, 21 → 899, ca în auditurile lor), `node av8-calc.mjs` (toate calculele de mai jos și căutarea întrebărilor deschise ale clipurilor în coloanele Voce și Ce se vede), `node av8-act.mjs` (valorile afișate de activități în toate stările), `node av8-cand.mjs` (numerele din `lectie.mjs`, din teoria caietului și de pe ecranul video-ului) și `node av8-nou.mjs` (lungimile după corecturi).
- Sc. 1–2: x · 2 + 6 = 20; greșeala lui Zero (20 : 2 = 10, 10 − 6 = 4) e reală, iar proba 4 · 2 + 6 = 14 ≠ 20 o arată ✔. E capcana din caiet („din 50 împart întâi la 3 și apoi scad 8”), cu alte numere ✔.
- Sc. 3–4: 20 − 6 = 14, 14 : 2 = 7; proba 7 · 2 + 6 = 20 ✔. „Operațiile inverse, în ordine inversă” și „adunarea se desface prin scădere, înmulțirea prin împărțire” sunt formulările caietului ✔.
- Sc. 5–6: 48 : (1 + 3) = 12, 12 · 3 = 36, 12 + 36 = 48 ✔.
- Sc. 7: 34 − 8 = 26, 26 : 2 = 13 (numerele 13 și 21; 13 + 21 = 34, 21 − 13 = 8) ✔.
- Sc. 8 (actual): (x − 3) · 4 = 40 → 40 : 4 = 10, 10 + 3 = 13 ✔ matematic.

## Video: lungimea vocii
- 905 caractere (128, 92, 111, 105, 124, 118, 138, 89): în 750–920 ✔. După corectură: 912 (sc. 8: 89 → 96) ✔.

## Video: condiții, terminologie, suprapuneri
- Numerele rostite = cele afișate ✔. „Triplul”, „suma”, „diferența”, „segmente egale” ✔.
- Suprapuneri cu rezolvatele (36 și „de 3 ori”; 30 și 6; consecutive cu suma 39; · 2, + 7 → 31; − 4, · 5 → 35), exercițiile (45; 56; 46/8; 70/12; · 3 − 6 → 30; : 2 + 5 → 17; banii; vârstele) și teoria caietului (47 și adaosul 5; · 3 + 8 → 50): nicio problemă identică ✔. Clipurile: 0 apariții ✔.
- **Problema:** răspunsul întrebării finale, 13, apare (a) în video: sc. 7, „două segmente de treisprezece”, pe ecran „26 : 2 = 13”; (b) în activitatea `segmente`, chiar în starea inițială (suma 30, diferența 4 → „Numerele sunt 13 și 17”); (c) în rezolvatul 3 (12, 13, 14). Corectura 1.

## Video: ambiguități și riscuri în comentarii
- Sc. 7 nu spune și numărul mare (21); ecranul arată doar 13. Pentru exemplu ajunge; nu blochează.
- `x` apare pe ecran (sc. 1, sc. 8); în lecție enunțurile sunt în cuvinte. E doar o notație pentru „numărul”; acceptabil.

## Video: răspunsul la întrebarea de final
După corectură: (x − 5) · 3 = 96. Ultima operație (· 3) se desface prima: 96 : 3 = 32, apoi 32 + 5 = 37. Proba: (37 − 5) · 3 = 96 ✔. Răspuns unic. Greșeala „în ordinea directă” (96 + 5 = 101, 101 : 3) nu dă un număr natural, deci elevul vede că a greșit. 37 nu apare în video, în `lectie.mjs`, în teoria caietului sau în vreuna din cele 25 de stări ale activității `segmente` (`av8-act.mjs`: valorile afișate sunt 2, toate de la 4 la 36, apoi numai pare, 38–60; deci lipsesc 3 și 37) ✔.

## Corecturi obligatorii
1. Sc. 8 → răspunsul 13 apare în sc. 7, în starea inițială a activității și în rezolvatul 3 → întrebarea finală cu alte numere:
   - Voce: „Acum tu: dintr-un număr scad trei, înmulțesc cu patru și obțin patruzeci. Care e numărul?” → „Acum tu: dintr-un număr scad cinci, înmulțesc cu trei și obțin nouăzeci și șase. Care e numărul?” (96 de caractere; vocea: 912).
   - Ce se vede: „(x − 3) · 4 = 40; x = ? pe galben; răspunsul (13) nu apare” → „(x − 5) · 3 = 96; x = ? pe galben; răspunsul (37) nu apare”.

## Video: observații (nu blochează)
1. Antetul din `video.md` va trebui să spună „runda 2” și „Vocea: 912 caractere”.

## Istoric
- Video, runda 1 (2026-12-26): RESPINS, cu o corectură (sc. 8, altă întrebare de mers invers, pentru că 13 apare în sc. 7, în activitate și în rezolvatul 3).
- Lecția, fără video: „Audit matematic: Lecția 10, Metoda figurativă și mersul invers (runda 2, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
- Runda 1: RESPINS. (1) Ex. 2 v1 (40 și 8) se rezolva direct în activitatea `segmente`. (2) Ex. 5 v1 (tata 40, fiul 12) avea aceeași diferență (28), același raport și aceeași vârstă a fiului (14) ca exercițiul 4 din caiet.
- Runda 2: ambele corecturi sunt aplicate și verificate. Au fost aplicate și observațiile 2 (indiciul ex. 4) și 3 (desenul rezolvatului 3), plus indiciul ex. 5.

## Corecturile verificate
1. Ex. 2 v1: „Suma a două numere este 46, iar diferența lor este 8.” → r: 19 ✔. 46 nu e în `SS = [20, 30, 40, 50, 60]`, deci activitatea nu mai dă exercițiul ✔. Diagnosticele: 23 = 46 : 2 („ca și cum numerele ar fi egale”) ✔; 27 = numărul mai mare ✔; 38 = 46 − 8, neîmpărțit la 2 ✔. Pașii și proba (19 + 27 = 46, 27 − 19 = 8) ✔.
2. Ex. 5 v1: „Tata are 42 de ani, iar fiul 10.” → peste 6 ani, soluție unică (singurul n cu 42 + n = 3 · (10 + n)) ✔. Diagnosticele: 16 = vârsta fiului atunci ✔; 32 = diferența de vârstă ✔. Proba: 48 = 3 · 16 ✔. Față de caiet (38 și 10, diferența 28, fiul 14, peste 4 ani), diferența, vârsta de atunci și răspunsul sunt toate altele ✔.
3. Indiciul ex. 4: „Vezi exercițiile rezolvate 4 și 5.” ✔. Indiciul ex. 5: „Vezi exercițiile rezolvate 1 și 2.” (segmentele de la rezolvatul 1 și diferența de la rezolvatul 2) ✔.
4. Rezolvatul 3 nu mai are desenul `seg`. Problema cu bucățile roșii egale dispare ✔.

## Calcule verificate
`node -e "console.log((46-8)/2,(46+8)/2,46/2,46-8); for(let n=0;n<40;n++){if(42+n===3*(10+n))console.log('tata n',n,10+n)}; console.log([20,30,40,50,60].includes(46))"` → `19 27 23 38`, `tata n 6 16`, `false` ✔.
- Restul exercițiilor, rezolvatelor și casetei e neschimbat față de runda 1, unde a fost verificat: ex. 1 (15; 14), ex. 3 (12; 24), ex. 4 (42; 32), ex. 5 v2 (5), rezolvatele 1–5, caseta ✔.
- Pagina: `node genereaza.mjs 10` produce un fișier identic cu `pagini/10.html` (verificat cu `cmp`, originalul pus la loc). Pagina conține textele noi („46, iar diferența lor este 8”, „Tata are 42”, cele două indicii) ✔.

## Suprapuneri (exerciții, caiet, activitate, casetă, rezolvate)
- Activitatea `segmente` (S ∈ {20,…,60}, D ∈ {2,…,10}) nu acoperă ex. 2 (46/8, 70/12). Perechea 30/6 repetă rezolvatul 2, care e deja rezolvat. Asta e acceptabil ✔.
- Caietul (cap1.mjs, lecția 10: 60 și 4 ori; 50 și 14; x : 4 − 3 = 6; 38 și 10; 72 la trei frați; Ioana 30 de lei; exemplul 3x + 8 = 50) nu coincide cu niciun exercițiu interactiv sau rezolvat ✔.
- Caseta (x + 9 = 20, 6 · x = 42) nu dă niciun răspuns ✔.

## Condiții și cazuri particulare
- Toate răspunsurile sunt numere naturale. Numerele din ex. 2 sunt distincte, iar vârstele sunt pozitive și plauzibile (tata 48, fiul 16) ✔.

## Ambiguități și riscuri în comentarii
- Rezolvatul 3, fără desen, spune în continuare „rămân 3 segmente egale”. Se înțelege din metoda lecției, deci nu e o eroare.
- Ex. 1 v1, diagnosticul „9” (45 : 5) e corect, dar puțin probabil (rămâne din runda 1).

## Răspunsurile exercițiilor
Ex. 1: 15; 14. Ex. 2: 19; 29. Ex. 3: 12; 24. Ex. 4: 42 lei; 32 lei. Ex. 5: 6 ani; 5 ani. Toate sunt unice ✔.

## Observații (nu blochează)
1. Caseta trimite la „lecția 2”, care acoperă doar adunarea și scăderea (rămâne din runda 1).
2. Activitatea: „Numerele sunt 13 și 17 (13 + 4)” s-ar citi mai ușor ca „…și 17 = 13 + 4” (rămâne din runda 1).
