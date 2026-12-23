# Audit matematic: Lecția 23, Înmulțirea zecimalelor (runda 1, 2026-12-23)
VERDICT: APROBAT

## Calcule verificate
- Toate câmpurile `ok` și cheile: `node -e "for (const n of [23,24]) import('./lectii/'+n+'/lectie.mjs').then(...)"` (din `cursuri/clasa-5`) → pregătire `true`, rezolvatele `true ×5`, exercițiile `true ×10`; fiecare `z` este cheie în `w` ✔. Răspunsurile `r`: 7.5/380, 4.8/2.7, 0.54/0.04, 3/4.9, 9/14 ✔.
- Valorile, recalculate: `node -e "const f=x=>+x.toFixed(10); console.log(f(2.3*.6), f(.04*.3), f(.58*100), 6.2*1000, f(3.4*1.5), f(.15*80), f(.75*10), f(3.8*100), f(1.6*3), f(.45*6), f(.9*.6), f(.05*.8), f(2.5*1.2), f(1.4*3.5), f(.2*45), f(.35*40))"` → `1.38 0.012 58 6200 5.1 12 7.5 380 4.8 2.7 0.54 0.04 3 4.9 9 14` ✔.
- Caseta `pregatire` (lecția 18, „Înmulțirea și împărțirea fracțiilor”): {3/10} · {7/100} = {21/1000}; {4/10} · {2/10} = {8/100}; 10 · 1 000 = 10 000; 25 · 4 = 100 ✔. Niciun răspuns din casetă nu dă un exercițiu. `ok` conține și `10 * 10 === 100`, care nu apare în text (inofensiv).
- Rezolvatele: 23 · 6 = 138, 1 + 1 = 2 zecimale, 1,38 ✔; 4 · 3 = 12, 3 zecimale, 0,012 ✔; 0,58 · 100 = 58, 6,2 · 1 000 = 6 200 (două zerouri completate) ✔; 34 · 15 = 510, 5,10 lei = 5 lei și 10 bani ✔; 15 · 80 = 1 200, 12,00 = 12, proba 8 + 4 = 12 ✔.
- Diagnosticele (fiecare cheie = rezultatul greșelii descrise): `node -e "console.log(2*1+.5*.2, 1*3+.4*.5, 45-20, 40-35, 16*3, 45*6)"` → `2.1 3.2 25 5 48 270` ✔.
  - Ex. 1: 0,75 → „zero la coadă”, 0,750 = 0,75 ✔; 75 → două locuri ✔; 3,8 → 3,800 ✔; 38 → un loc ✔.
  - Ex. 2: 48 → fără virgulă ✔; 3,18 → 1 · 3 = 3 lipit de 6 · 3 = 18 ✔; 270 → fără virgulă ✔; 27 → o singură zecimală (27,0) ✔ (vezi obs. 2).
  - Ex. 3: 5,4 → o zecimală ✔; 0,054 → trei zecimale puse după 54 ✔; 0,4 → 40 cu două zecimale, 0,40 ✔; 0,004 → zeroul din 40 pierdut, 4 cu trei zecimale ✔.
  - Ex. 4: 2,1 = 2 · 1 + 0,5 · 0,2 ✔; 3,2 = 1 · 3 + 0,4 · 0,5 ✔; 30 și 49 → o singură zecimală ✔. Estimările (între 2,5 și 5; între 3,5 și 7) sunt corecte ✔.
  - Ex. 5: 900 = 20 · 45, 1 400 = 35 · 40 (de 100 de ori prea mult) ✔; 25 = 45 − 20, 5 = 40 − 35 ✔. Verificările prin 10% (4,5 · 2 = 9; 12 + 2 = 14) ✔.
- Indiciile trimit la rezolvatele potrivite (3, 1, 2, 4, 5) ✔.
- Pagina: `node cursuri/clasa-5/genereaza.mjs 23` → „5 exerciții × 2 variante, verificate”, cod 0; fișierul generat e identic cu `pagini/23.html` existent (`cmp`) ✔. Fracția {p/100} din indiciul ex. 5 se randează corect ✔.

## Activitatea `virgula`
Am rulat în node funcția `arata` pentru toate cele 9 combinații (rezultatul comparat după valoare cu produsul factorilor):
- 27 · 14 = 378 (textul „Niciun factor nu are zecimale, deci nici rezultatul”); 27 · 1,4 = 37,8; 2,7 · 14 = 37,8; 27 · 0,14 = 3,78; 2,7 · 1,4 = 3,78; 0,27 · 14 = 3,78; 2,7 · 0,14 = 0,378; 0,27 · 1,4 = 0,378; 0,27 · 0,14 = 0,0378 ✔ (toate 9 corecte).
- Casetele galbene sunt exact ultimele n cifre (n = suma zecimalelor): 1 → „8”; 2 → „78”; 3 → „378”; 4 → „0378” ✔. Zerourile completate sunt gri: unul la n = 3 (cel dinaintea virgulei), două la n = 4 ✔. Virgula e desenată în spațiul dintre casete, înaintea casetei corecte ✔. Cel mult 5 casete: ultima se termină la x = 380 din 400 ✔.
- Gramatică: „o cifră” / „2 cifre” / „3 cifre” / „4 cifre” ✔.

## Suprapuneri
- Caiet (cap. 3, idx 3): 4,36 · 100; 2,3 · 4; 0,7 · 0,8; 3,15 · 2,4; 7,80 · 2,5; 46 · 23; 3,7 · 6,2 + 3,7 · 3,8; (1,5)² − 0,5 · 0,9; exemplele 1,2 · 0,34, 0,03 · 0,2, 3,47 · 10/100/1 000, 8 · 0,5, 35% din 60; capcana 2,5 · 1,5. Niciun exercițiu sau rezolvat online nu repetă un calcul de acolo ✔. Asemănări doar de factor: 2,3 (rezolvatul 1 vs caiet 2,3 · 4), 2,5 (ex. 4 v1 vs capcana), 35% (ex. 5 v2 vs 35% din 60). Nu sunt repetări.
- Rezolvatele și exercițiile nu au răspunsuri comune ✔. Exercițiile nu contrazic regula caietului ✔.

## Răspunsurile exercițiilor
Ex. 1: 7,5; 380. Ex. 2: 4,8; 2,7. Ex. 3: 0,54; 0,04. Ex. 4: 3; 4,9. Ex. 5: 9; 14.

## Observații (nu blochează)
1. Rezolvatul 3, pasul 3: „Înmulțirea cu 10, 100, 1 000 mărește numărul.” e adevărat doar pentru numere nenule (caietul are grijă să spună „nenul”). Varianta pedantă: „mărește orice număr diferit de 0”.
2. Ex. 2 v2, diagnosticul pentru 27 nu numește greșeala. Mai clar: „Ai pus o singură zecimală: 27,0 = 27. 45 · 6 = 270, iar 0,45 are **două** zecimale: 2,70 = 2,7.”
3. Ex. 1 v2, pasul „3,8 → 38, → 380”: virgula după 38 („38,”) poate deruta. Mai curat: „3,8 → 38 → 380”.
4. Activitatea: la n = 3 se completează un singur zero, dar textul spune „completând cu zerouri în față”. Un singular („cu un zero”) la n = 3 ar fi exact. Combinația implicită (2,7 · 0,14 = 0,378) este chiar „Încearcă acum” din jocul caietului, cu răspunsul dat. E ales intenționat, dar răspunsul jocului apare pe ecran.
