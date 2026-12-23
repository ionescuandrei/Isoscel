# Audit matematic: Lecția 1, Citim, comparăm, rotunjim (runda 2, 2026-12-23)
VERDICT: APROBAT

## Istoric
- Runda 1: APROBAT, cu 5 observații (indiciul ex. 2, diagnostice pentru 1408 și 140008, diagnosticul „>” de la ex. 3 v2, diagnosticul „59000” de la ex. 5 v2, formularea „(38 distanță)”).
- Runda 2: s-au aplicat observațiile 1, 2, 4 și 5 (aceasta din urmă doar la rezolvatul 5). Le-am verificat mai jos. Rămâne APROBAT.

## Corecturile din runda 2, verificate
- Indiciul ex. 2: „Fiecare grupă, în afară de prima din stânga, are exact trei cifre, chiar dacă începe cu 0.” Acum e adevărat pentru toate grupele, inclusiv pentru grupa unităților (050, 008) ✔.
- Ex. 2 v2, diagnosticele noi. Le-am refăcut pornind de la greșeala descrisă:
  - `1408` = 1 | 40 | 8: lipsește câte un zerou din ambele grupe. Diagnosticul („miile se scriu 040, iar unitățile 008”) descrie exact greșeala ✔.
  - `140008` = 1 | 40 | 008: unitățile sunt corecte, lipsește zeroul din grupa miilor. Diagnosticul („patruzeci de mii se scriu 040, nu 40”) descrie exact greșeala ✔.
  - `148` și `1400008` sunt neschimbate și corecte (toate zerourile scoase, respectiv 1 | 400 | 008) ✔.
- Rezolvatul 5, verificarea: 4 000 − 3 962 = 38, 3 962 − 3 900 = 62, deci 3 962 e mai aproape de 4 000 ✔.
- Ex. 5 v2, diagnosticul `59000`: „La sute nu tăiem și sutele.” descrie exact greșeala (59 960 trunchiat la mii; rotunjirea la mii ar da 60 000, nu 59 000). Restul frazei e adevărat. Vezi observația 2.

## Calcule verificate
- `node -e "console.log(257+168,257-168,425-168, 4000-3962,3962-3900, Math.round(59960/1000)*1000)"` → `425 89 257 38 62 60000` ✔.
- Toate câmpurile `ok` din lecție (5 rezolvate, 10 variante) sunt `true`. Niciun răspuns corect nu apare printre diagnostice, iar fiecare `z` are diagnostic (scriptul `node -e` cu `import()` al lui `lectie.mjs`) ✔.
- Restul calculelor din runda 1 sunt neschimbate și rămân corecte (3 735; 2 506 040; 45 098 < 45 109; 6 250 / 6 200; 4 000; 7 000; 40 000; 2 300 050; 1 040 008; 4 400; 7 650; 3 000; 60 000) ✔.

## Suprapuneri
Nu s-au schimbat numere. Activitatea, exercițiile, rezolvatele și caietul nu se suprapun, ca în runda 1 ✔. `node genereaza.mjs 1` produce un fișier identic cu `pagini/1.html` (cmp) ✔.

## Ambiguități și riscuri în comentarii
- 256 rotunjit la mii dă 0 (activitatea). E corect și textul îl explică.

## Răspunsurile exercițiilor
Ex. 1: 7 000; 40 000. Ex. 2: 2 300 050; 1 040 008. Ex. 3: <; <. Ex. 4: 4 400; 7 650. Ex. 5: 3 000; 60 000. Toate sunt unice ✔.

## Observații (nu blochează)
1. Ex. 3 v2, diagnosticul „>”: subiectul lui „Are cifre mai mari” tot lipsește. Mai clar: „9 899 are cifre mai mari, dar are doar 4 cifre…”.
2. Ex. 5 v2, diagnosticul `59000`: „Rezultatul are două zerouri la final” nu deosebește nimic, pentru că și 59 000 se termină cu zerouri, iar 60 000 are patru. A doua parte compară tot cu 59 900, nu cu răspunsul dat. Mai util: „59 960 e mult mai aproape de 60 000 decât de 59 000.”
3. Ex. 5 v1, diagnosticul `2000`: „(30 distanță)” și „(70 distanță)” au rămas. Mai firesc, ca la rezolvatul 5: „la distanța 30 de 3 000 și la distanța 70 de 2 900”.
