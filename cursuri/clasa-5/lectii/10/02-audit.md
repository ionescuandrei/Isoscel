# Audit matematic: Lecția 10, Metoda figurativă și mersul invers (runda 2, 2026-12-23)
VERDICT: APROBAT

## Istoric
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
