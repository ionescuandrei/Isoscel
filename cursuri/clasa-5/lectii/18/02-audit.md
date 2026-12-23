# Audit matematic: Lecția 18, Înmulțirea și împărțirea fracțiilor (runda 5, 2026-12-23: exemplul din casetă și rezolvatul 3)
VERDICT: APROBAT

## Istoric
- Runda 1: RESPINS („nu au divizori comuni” la ex. 1; cheile zecimale la ex. 5).
- Runda 2: RESPINS (regresie în L14 ex. 3: 9/100 potrivit cu cheia '0.09').
- Runda 3 (2026-12-22): APROBAT. `lectie.js`, simularea motorului pe L14–L18, lecția, video-ul, exercițiile interactive și pagina (detaliile, în istoricul git al acestui fișier).
- Runda 4 (2026-12-23): RESPINS. Caseta „Ce trebuie să știi deja” folosea 12/18 = 2/3, item al testului de final. Observație: rezolvatul 3 dădea 2/9, rezultatul variantei a doua a ex. 3.
- Runda 5 (acum): APROBAT. Caseta folosește 20/28 «(4» = 5/7; rezolvatul 3 este acum 5/12 · 8/35 = 2/21. Restul adăugirilor (rezolvatele 1, 2, 4, 5, trimiterile din indicii) au fost verificate în runda 4 și nu s-au schimbat.

## Calcule verificate
`node -e "const g=(a,b)=>b?g(b,a%b):a;console.log(20/4,28/4,g(20,28),g(5,7),5*8,12*35,g(40,420),40/20,420/20,g(5,35),g(8,12),5/12*8/35,2/21,g(2,21))"` → `5 7 4 1 40 420 20 2 21 5 4 0.0952380952… 0.0952380952… 1`
- Caseta: 20 : 4 = 5, 28 : 4 = 7, deci {20/28}«(4» = {5/7} ✔; c.m.m.d.c.(20, 28) = 4, deci 5/7 e ireductibilă (simplificarea e completă dintr-un pas) ✔.
- Rezolvatul 3: 5 și 35 se împart la 5 → 1 și 7 ✔; 8 și 12 se împart la 4 → 2 și 3 ✔; (1 · 2)/(3 · 7) = 2/21 ✔, c.m.m.d.c.(2, 21) = 1 ✔. Fără simplificare: 5 · 8 = 40, 12 · 35 = 420, iar 40/420 «(20» = 2/21 ✔. Perechile simplificate (numărătorul 5 cu numitorul 35, numărătorul 8 cu numitorul 12) sunt corect formate: numărător cu numitor, nu numărător cu numărător ✔.
- Câmpurile `ok`: `node --input-type=module -e "...import('./lectii/18/lectie.mjs')..."` → pregătirea `true`, rezolvatele `true,true,true,true,true` ✔.

## Condiții și cazuri particulare
- Pagina `pagini/18.html` (regenerată la 09:42:32, după `lectie.mjs`): conține 20/28 cu `<sup class="ns">(4</sup>` și 5/7, enunțul 5/12 · 8/35, 40/420 și 2/21; 12/18 și 40/180 au 0 apariții ✔.
- Suprapuneri, verificate prin căutare în `cursuri/clasa-5` și `fise/caiet-clasa-5` (`20/28`, `5/7`, `2/21`, `40/420`, `5/12`, `8/35`):
  - Testul de final: niciun item cu 20/28, 5/7 sau 2/21 ✔ (simplificările din test: 12/18, 15/25, 16/24). Comentariul din cod („fără numerele testului de final”) e acum adevărat. 5/12 apare în test doar ca rezultat al problemei cu Matei (1 − 1/4 − 1/3); aici e un factor dat, nu un rezultat, deci nu dă nimic gata ✔.
  - Lecția 15 (simplificare) și teoria din caiet: 20/28 nu apare ✔. 5/7 apare în teorie la comparare ({5/7} > {3/7}) și ca factor în ex. 1 al L18 ({3/4} · {5/7}); niciunul nu are răspunsul 5/7 ✔.
  - Exercițiile interactive ale L18: 2/21 nu e răspunsul niciunui exercițiu (ex. 3: 4/15 și 2/9) ✔; observația 1 din runda 4 e rezolvată.
  - Întrebarea video-ului (3/5 : 3/10 = 2): nu apare ✔.

## Ambiguități și riscuri în comentarii
- „De ce simplifici 5 cu 35, dacă sunt în fracții diferite?” → Pasul 1 explică exact asta: la înmulțire, un numărător și un numitor se pot simplifica și de la fracții diferite ✔.
- „Și 0/9 are inversă?” → Rezolvatul 4 lucrează doar cu 4/9 și 5; teoria spune că 0 nu are inversă (observația 2).

## Răspunsul la întrebarea de final
Neschimbat: 3/5 : 3/10 = 3/5 · 10/3 = 2. Răspunsul e unic și nu apare în casetă sau în rezolvate.

## Observații (nu blochează)
1. 8/35 este și cheia unei greșeli recunoscute la ex. 4 (2/5 · 4/7, „ai înmulțit fără să răstorni”). În rezolvatul 3 e doar un factor, nu un răspuns, deci nu creează confuzie; o semnalez doar pentru evidență.
2. Rezolvatul 4, pasul 1: pentru consecvență cu teoria, se poate adăuga „Numărul 0 nu are inversă.”
3. Rămân observațiile din runda 3 (coincidența 5/4 cu video-ul la ex. 4.1, generalizarea din scena 6, `replace(',', '.')`).
