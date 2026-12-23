# Audit matematic: Lecția 16, Întregi din fracții. Comparare (runda 5, 2026-12-23: corecturile la caseta „Ce trebuie să știi deja” și la exercițiile rezolvate)
VERDICT: APROBAT

## Istoric
- Runda 1: RESPINS (5 probleme: „nenuli” în scena 3, acordurile din scenele 4–5, mesajele '6' și '8' de la ex. 5, k = 0 în activitatea „axa”).
- Runda 2 (2026-12-22): APROBAT. Lecția, animația, subtitrările, exercițiile interactive și pagina.
- Runda 3 (2026-12-22): APROBAT. Scena 7 și ex. 2 (introducerea întregilor, cu transformarea întregului întâi).
- Runda 4 (2026-12-23): RESPINS. Adăugirile (`pregatire`, `rezolvate`, trimiterile din indicii) aveau 2 formulări false: rezolvatul 2 fără „nenul” și rezolvatul 3 cu „liniuța = o treime”.
- Runda 5 (acum): am verificat cele două corecturi în `lectie.mjs` și în pagina regenerată `pagini/16.html`. Restul adăugirilor nu s-a schimbat și rămâne verificat în runda 4.

## Calcule verificate
- Neschimbate din runda 4: caseta (17 = 5 · 3 + 2, 23 = 4 · 5 + 3, 30 = 7 · 4 + 2), rezolvatele 1–5 (5/9 < 7/9, 2/3 > 2/5, 1 < 5/3 < 2 cu 2 − 5/3 = 1/3 < 2/3, 19 = 4 · 4 + 3, 3 2/7 = 23/7) ✔.
- Câmpurile `ok`: `node --input-type=module -e "import A from './lectii/16/lectie.mjs'; console.log(A.pregatire.ok, A.rezolvate.map(r=>r.ok).join())"` (din `cursuri/clasa-5`) → `true true,true,true,true,true` ✔.

## Condiții și cazuri particulare
- Corectura 1, rezolvatul 2, pasul 3: „Cu același numărător nenul, e mai mare fracția cu numitorul mai **mic**.” ✔ Exclude cazul 0/3 = 0/5 și e acum la fel cu teoria (cap2.mjs) și cu scena 3 din video. În pagină: 1 apariție.
- Corectura 2, rezolvatul 3, pasul 1: „Împărțim fiecare unitate a axei în 3 părți egale: distanța dintre două liniuțe vecine este o treime.” ✔ Deosebește punctul de segment. Axa are gradațiile la pasul 1/3 (`axis(0, 2, 1/3, …)`), deci afirmația e adevărată pe desen. În pagină: 1 apariție; vechea formulare („fiecare liniuță mică”) nu mai apare.
- Suprapunerile, trimiterile din indicii și lipsa lui 11/3 și a lui 1/2 + 1/4 au rămas cum le-am verificat în runda 4 ✔.

## Ambiguități și riscuri în comentarii
- „Și 0/3 cu 0/5?” → Regula spune „numărător nenul”. Rezolvat.
- „Liniuța din dreptul lui 2/3 nu e o treime.” → Textul vorbește acum despre distanța dintre liniuțe. Rezolvat.

## Răspunsul la întrebarea de final
Neschimbat: 11/3 = 3 2/3, pentru că 11 = 3 · 3 + 2. Răspunsul e unic.

## Observații (nu blochează)
- Ex. 5 trimite la rezolvatul 1 (comparare cu același numitor), dar pasul cheie „1 = 7/7” apare în rezolvatul 5. Varianta: „Vezi exercițiile rezolvate 1 și 5.”
- Rezolvatul 4, pasul 2: corectitudinea vine din ambele condiții (4 · 4 + 3 = 19 și 3 < 4), iar textul o pune doar pe a doua înainte de „deci”. Mai exact: „Și restul 3 e mai mic decât 4, deci împărțirea e corectă.”
- Caseta folosește 17 : 5, exemplul din teorie (17/5 = 3 2/5). Este o pregătire, nu un exercițiu.
- Rămân observațiile din runda 2 (scena 2, parantezele de la ex. 5 etc.).
