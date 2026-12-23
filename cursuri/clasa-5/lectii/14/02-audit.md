# Audit matematic: Lecția 14, Ce este o fracție. Procente (runda 4, 2026-12-23: corectura rezolvatului 3)
VERDICT: APROBAT

## Istoric
- Runda 1 (2026-12-21): RESPINS. O frază falsă despre fracția echivalentă în `lectie.js`.
- Runda 2 (2026-12-21): APROBAT. Lecția, video-ul (scenele 1–9), activitatea „pizza”, cele 5 exerciții interactive × 2 variante, validarea și pagina (detaliile, în istoricul git al acestui fișier).
- Runda 3 (2026-12-23): RESPINS. Caseta „Ce trebuie să știi deja” și cele 5 rezolvate erau corecte, dar rezolvatul 3 (12 creioane, 5 roșii, 7/12) era chiar întrebarea finală a video-ului.
- Runda 4 (acum): APROBAT. Rezolvatul 3 are acum alte numere și alt obiect. Restul adăugirilor (caseta, rezolvatele 1, 2, 4, 5, trimiterile din indicii) au fost verificate în runda 3 și nu s-au schimbat.

## Calcule verificate
`node -e "const g=(a,b)=>b?g(b,a%b):a;console.log(20-9,g(11,20))"` → `11 1`
- Rezolvatul 3: 20 − 9 = 11 pești albaștri, deci 11/20 ✔; c.m.m.d.c.(11, 20) = 1, deci fracția e deja ireductibilă (nu trebuie spus nimic despre simplificare) ✔.
- Câmpurile `ok`: `node --input-type=module -e "...import('./lectii/14/lectie.mjs')..."` (din `cursuri/clasa-5`) → pregătirea `true`, rezolvatele `true,true,true,true,true` ✔.
- Rezolvatele 1, 2, 4, 5 și caseta: neschimbate față de runda 3 (2/5; 2/9, 4/4, 7/5; 45% și 3%; n = 3; 20 : 5 = 4, 15 : 3 = 5) ✔.

## Condiții și cazuri particulare
- Formularea „Ce fracție din pești reprezintă cei albaștri?” are acordul corect și precizează întregul („din pești”), deci numitorul 20 e neambiguu ✔. Pașii spun explicit că întregul e totalul și că numărătorul e partea întrebată ✔.
- „restul albaștri”: fiecare pește e fie roșu, fie albastru, deci albaștri = 20 − 9 ✔.
- Suprapuneri, verificate prin căutare în `cursuri/clasa-5` și `fise/caiet-clasa-5` (`11/20`, `9/20`, `pești`, `20 de pe`): apar doar în rezolvatul 3 ✔.
  - Exercițiul interactiv 4 (28 de elevi, 15 fete → 13/28; 25 de fructe, 11 mere → 14/25): alte numere, alt răspuns ✔.
  - Întrebarea finală a video-ului (scena 9: 12 creioane, 5 roșii → 7/12): nu mai apare în `lectie.mjs` și nici în `pagini/14.html` (0 apariții pentru „creioane”) ✔.
  - Testul de final (`teste/fractii/test.mjs`): nu are item cu 11/20 sau 9/20 ✔. Caietul (cap2.mjs): niciun exemplu cu 11/20 ✔.
- Pagina `pagini/14.html` (regenerată la 09:42:32, după `lectie.mjs`): conține „Într-un acvariu sunt 20 de pești…”, „Întregul: 20 de pești” și fracția 11/20 ✔.

## Ambiguități și riscuri în comentarii
- „Peștii pot avea și alte culori.” → Enunțul spune „restul albaștri”, deci nu există alte culori ✔.
- „La rezolvatul 5, de ce nu și n + 1 = 0?” → n e natural, deci n + 1 ≥ 1 (observația 3, rămasă din runda 3).

## Răspunsul la întrebarea de final
Neschimbat: 12 − 5 = 7 creioane care nu sunt roșii, deci 7/12. Răspunsul e unic ca valoare și nu mai apare pe pagină.

## Observații (nu blochează, rămase din runda 3)
1. Rezolvatul 2 folosește {4/4}, exact exemplul din teorie; se poate alege {6/6}.
2. Ordinea rezolvatelor (problemă = 3, procent = 4) diferă de ordinea exercițiilor (procent = 3, problemă = 4). Trimiterile sunt corecte (ex. 3 → 4, ex. 4 → 3), dar schimbarea locului ar fi mai simplă.
3. Rezolvatul 5, pasul 2: mai clar „n este natural, deci n + 1 este cel puțin 1: n + 1 poate fi 1, 2, 3 sau 4.”
