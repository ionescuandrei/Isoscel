# Audit matematic: Lecția 17, Adunarea și scăderea fracțiilor (runda 5, 2026-12-23: exemplul din caseta „Ce trebuie să știi deja”, [6, 10] = 30)
VERDICT: APROBAT

## Istoric
- Runda 1: RESPINS. Runda 2 (2026-12-22): APROBAT, cu o corectură (activitatea „Adună pe bandă” simplifică rezultatul). Runda 3 (2026-12-22): APROBAT, după verificarea simplificării pe toate cele 36 de perechi și a scenei 7.
- Runda 4 (2026-12-23): APROBAT. Adăugirile (`pregatire`, `rezolvate`, trimiterile din indicii), cu observația că exemplul din casetă, [6, 9] = 18, era chiar primul pas al ex. 4.1.
- Runda 5 (acum): caseta folosește [6, 10] = 30. Am verificat textul, câmpul `ok`, suprapunerile și pagina regenerată `pagini/17.html`. Restul nu s-a schimbat și rămâne verificat în runda 4.

## Calcule verificate
- `node -e "console.log([1,2,3,4,5].map(k=>6*k),[1,2,3].map(k=>10*k),[10,20].map(n=>n%6),30%6,30%10)"` → `[6, 12, 18, 24, 30] [10, 20, 30] [4, 2] 0 0`. Multiplii nenuli ai lui 6: 6, 12, 18, 24, 30 ✔; ai lui 10: 10, 20, 30 ✔. 10 și 20 nu sunt multipli ai lui 6, 30 este, deci [6, 10] = 30 ✔.
- Noul `ok`: `20 % 4 === 0 && 10 % 4 !== 0 && 30 % 6 === 0 && 30 % 10 === 0 && [10, 20].every(n => n % 6 !== 0) && …` verifică exact afirmațiile din casetă și din întrebări ✔.
- `node --input-type=module -e "import B from './lectii/17/lectie.mjs'; console.log(B.pregatire.ok, B.rezolvate.map(r=>r.ok).join())"` (din `cursuri/clasa-5`) → `true true,true,true,true,true` ✔.
- Întrebările din casetă, neschimbate: 5, 10, 15, 20; [4, 10] = 20; [2, 7] = 14 ✔.

## Condiții și cazuri particulare
- „Cel mai mic multiplu comun nenul” e păstrat, deci 0 e exclus ✔.
- Regula din a treia întrebare (numere cu singurul divizor comun 1 → c.m.m.m.c. este produsul) nu e contrazisă de exemplu: 6 și 10 au divizorul comun 2, iar [6, 10] = 30 ≠ 60. Exemplul arată chiar de ce regula cere numere fără alt divizor comun.
- Suprapuneri, verificate pentru 30 și pentru perechea 6 și 10:
  - exercițiile interactive au numitorii comuni 11, 7, 8, 12, 15, 18, 36 (perechile (3, 5), (3, 4), (6, 9), (9, 12), (5, 3), (4, 3)); nu apare nici perechea (6, 10), nici 30 ✔;
  - activitatea „Adună pe bandă” are numitorii 2, 3, 4, 6, deci nu poate da 10 sau 30 ✔;
  - teoria din caiet (cap2.mjs, lecția 4) folosește 12, 24, 6 și 7; nici 6 cu 10, nici 30 ✔;
  - video-ul (1/2 + 1/2, 1/3 + 1/4, 5/6 − 1/3, întrebarea 4/5 − 1/2) nu folosește 30. Numitorul 10 din răspunsul 3/10 nu se leagă de [6, 10] ✔;
  - rezolvatele ([6, 8] = 24, numitorii 9, 24, 10, 6) nu folosesc 30 ✔.
- În pagina 17: o apariție pentru „[6, 10] =”, nicio apariție pentru vechiul [6, 9]. 1/2 + 1/4 și 1/4 + 1/2 nu apar ✔.

## Ambiguități și riscuri în comentarii
- „Cel mai mic multiplu comun al lui 6 și 10 e 0.” → Caseta spune „nenul”.
- „Caseta scrie multiplii lui 10 (10, 20, 30…) chiar înainte de întrebarea [4, 10].” → Lista nu dă răspunsul: elevul tot trebuie să verifice care multiplu se împarte la 4, iar 20 nu e marcat în casetă ca multiplu comun. E un ajutor acceptabil la o întrebare de pregătire.

## Răspunsul la întrebarea de final
Neschimbat: 4/5 − 1/2 = 8/10 − 5/10 = 3/10, cu [5, 2] = 10. Răspunsul e unic și ireductibil.

## Observații (nu blochează)
- Rezolvatul 1: „Ce parte rămâne din întreg?” e puțin vagă. Mai clar: „Ce parte din întreg nu e colorată?” sau „Cât mai lipsește până la un întreg?”. Rezultatul 2/9 coincide cu primul termen și cu greșeala lui Zero din dialog (1/3 + 1/6 = 2/9).
- Rezolvatul 2 repetă perechea 6 și 8 din problema cu farurile din caiet (lecția 12, ex. 8). Nu e un exercițiu al lecției online.
- Notația 3) / (5 apare doar în rezolvatele 3 și 4. E consecventă ca sens, nu ca formă.
- Rezolvatul 1 are o singură bară, toată roșie. Cu 2 părți albastre și 5 roșii ar fi mai clar, dar `bar()` colorează doar primele k părți, cu o singură culoare.
