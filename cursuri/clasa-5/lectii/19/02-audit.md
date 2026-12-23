# Audit matematic: Lecția 19, Fracții și procente dintr-un număr (runda 3, 2026-12-23: caseta „Ce trebuie să știi deja”, 5 exerciții rezolvate, trimiterile din indicii)
VERDICT: APROBAT

## Istoric
- Runda 1: RESPINS (3 corecturi: 3 000/100 și 2 100/100 randate ca numere mixte; indiciul ex. 2 trecea prin zecimale).
- Runda 2 (2026-12-22): APROBAT. Lecția, video-ul, activitatea „parte”, exercițiile interactive și pagina. Nu le-am reauditat; rămân aprobate (detaliile, în istoricul git al acestui fișier).
- Runda 3 (acum): adăugirile din `lectii/19/lectie.mjs` (`pregatire`, `rezolvate`, trimiterile din indicii) și `pagini/19.html` (regenerată la 09:35:55, după `lectie.mjs`; 5 casete `rezolvat`, „în lecția 18 din”, `<sup class="ns">(50</sup>`, etichetele „fiecare parte: 8” și „trei părți: 18”). **APROBAT.**

## Calcule verificate
`node -e "console.log(6*2/3,10/5*3,7/100*100,50/50,100/50,24/3*2,48/3,36/4,25*36,30*40/100,40-12,2/3*6/7,4/7,18/3*4,24/4*3)"` → `4 6 7 1 2 16 16 9 900 12 28 0.5714… 0.5714… 24 18`
- Caseta: 6 · 2/3 = 12/3 = 4 și 6 : 3 · 2 = 4 ✔; 10 · 3/5 = 6 (10 : 5 = 2, 2 · 3 = 6) ✔; 7/100 · 100 = 7 ✔; 50% = 50/100 «(50» = 1/2 ✔.
- Rezolvatul 1: 2/3 din 24: 24 : 3 = 8, 2 · 8 = 16; proba 2/3 · 24 = 48/3 = 16 ✔. Desenul `bar(3, 2, RED, 270, 'fiecare parte: 8')`: 3 părți, 2 colorate (cele luate), fiecare valorează 8 ✔.
- Rezolvatul 2: 25% = 25/100 = 1/4; 36 : 4 = 9; proba 25 · 36 = 900, 900 : 100 = 9 ✔.
- Rezolvatul 3: 30% din 40 = 30 · 40 : 100 = 1 200 : 100 = 12; 40 − 12 = 28 de lei ✔. Prețul nou e pozitiv; drumul trece doar prin numere naturale, ca în indiciul ex. 2.
- Rezolvatul 4: 2/3 · 6/7: 3 cu 6 → 1 și 2; (2 · 2)/(1 · 7) = 4/7 ✔.
- Rezolvatul 5: 3/4 din număr = 18: 18 : 3 = 6 (un sfert), 6 · 4 = 24; proba 24 : 4 · 3 = 18 ✔. Desenul `bar(4, 3, RED, 270, 'trei părți: 18')`: 4 părți, 3 colorate, care împreună fac 18 ✔.
- Câmpurile `ok`: toate `true` ✔.

## Condiții și cazuri particulare
- Trimiterea din casetă: „lecția 18 din caietul PDF” = cap2, lecția a 5-a, „Înmulțirea și împărțirea fracțiilor” ✔.
- Toate împărțirile sunt exacte (24 : 3, 36 : 4, 1 200 : 100, 18 : 3), deci regula „împarți întâi” din casetă se aplică fără zecimale ✔.
- Trimiterile din indicii: ex. 1 → 1 ✔; ex. 2 (procent) → 2 și 3 ✔ (scurtătura și metoda „înmulțești cu p, împarți la 100”); ex. 3 (reducerea) → 3 ✔; ex. 4 → 4 ✔; ex. 5 (drumul invers) → 5 ✔.
- Suprapuneri cu exercițiile interactive (3/5 din 40, 2/7 din 63, 20% din 150, 30% din 70, 80 lei cu 25%, 120 lei cu 10%, 3/4 din 8/9, 2/5 din 15/16, 3/5 → 27, 2/7 → 12), cu exemplele din teorie (3/4 din 20, 15% din 80, 2/3 din 9/10, 2/5 → 14), cu exercițiile din caiet și cu testul de final (3/8 din 56, 2/9 din 72, 4/7 din 63, 150 lei cu 20%, 240 lei cu 25%, 180 lei cu 10%, 25% din 80, 30% din 90, 15% din 200): niciun rezolvat și nicio întrebare din casetă nu le repetă ✔.
- Întrebarea video-ului, 30% din 50: nu apare. Rezolvatul 3 folosește tot 30%, dar din 40, iar rezultatul 15 nu apare ✔.
- 1/2 + 1/4 și 1/4 + 1/2: 0 apariții în `lectie.mjs` și `19.html` ✔.

## Ambiguități și riscuri în comentarii
- „Eticheta «fiecare parte: 8» spune deja rezultatul pasului 1.” → E desenul soluției, ca în teorie („fiecare parte valorează 5”). Acceptabil.
- „«trei părți: 18» sub toată bara pare că bara întreagă e 18.” → Bara are 4 părți, iar eticheta numește 3; pasul 1 spune „Trei sferturi fac 18”. Mai explicit ar fi „trei părți colorate: 18” (observația 1).
- „La rezolvatul 3, de ce nu 40 − 30?” → Pasul 3 spune explicit „nu scădem 30 de lei”, iar capcana din teorie explică de ce.

## Răspunsul la întrebarea de final
Neschimbat: 30% din 50 = 30 · 50 : 100 = 1 500 : 100 = 15 (sau 10% din 50 = 5, apoi 3 · 5 = 15). Răspunsul e unic.

## Observații (nu blochează)
1. Rezolvatul 5, eticheta desenului: „trei părți colorate: 18” sau „trei sferturi: 18” ar fi mai greu de citit greșit.
2. Caseta are titlul „un număr ori o fracție”, dar întrebarea 3 (50% = 1/2) e despre procent și simplificare (lecțiile 14 și 15). E utilă pentru scurtături; titlul ar putea fi mai larg sau întrebarea înlocuită cu un produs.
3. Rezolvatul 2, pasul 1: se poate arăta simplificarea, {25/100}«(25» = {1/4}, ca în casetă.
4. Din afara adăugirilor (exerciții aprobate în runda 2): ex. 2.1 (20% din 150 = 30) coincide cu itemul de test „Un hanorac costă 150 de lei. Prețul lui scade cu 20%. a) Cu câți lei scade prețul?” (30), iar ex. 3.1 (25% din 80) cu itemul „25% din 80 este:” (20). De discutat la test sau la lecție, nu ține de runda aceasta.
