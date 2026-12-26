# Audit matematic: Lecția 32, Figuri congruente și axa de simetrie (runda 2, 2026-12-26)
VERDICT: APROBAT

## Pe scurt
Ambele corecturi obligatorii din runda 1 sunt rezolvate. Noile variante (ex. 4 v2, ex. 5 v2) sunt corecte matematic, cu toate cheile explicate. În Chrome, la 390 și 900 px, nu există nicio abatere și nicio eroare.

## Corecturile din runda 1
1. **Ex. 2, v1 și v2:** figurile nu mai au axele roșii. Ovalul este `ellipse` simplu, iar cifra 8 e formată din două `circle`. În DOM, cardul ex. 2 are 0 elemente `stroke-dasharray` la ambele lățimi, iar capturile `r2b-l32-390-ex2.png` și `r2b-l32-390-ex2v2z.png` confirmă asta ✔. Singura linie punctată dintre exerciții rămâne la ex. 3: axa e dată în enunț, iar elevul trebuie să afle distanța ✔.
2. **Activitatea `oglinda`:** textul este acum „cel mai apropiat de axă a rămas la fel de aproape, iar cel mai depărtat a rămas la fel de departe”. Fraza e adevărată la toate cele trei figuri. Distanța minimă până la axă e 2 la „litera L” și 0 la „scara” și „steagul”, iar reflexia c → 11 − c păstrează distanța fiecărui pătrățel ✔.

## Calcule verificate
Comandă: `node -e "console.log(44/4, 44/4===12, 6*20, 9*20, 3*20)"` → `11 false 120 180 60` ✔.
- **Rezolvatul 5, la scară:** 20 px/cm. Dreptunghiul are 180 × 60 (9 × 3 cm), pătratul 120 × 120 (6 cm) ✔. Eticheta „6 cm” e sub pătrat, fără tăieturi (`r2b-l32-390-rezolvate.png`) ✔.
- **Ex. 4 v2** (P = 44 cm față de latura 12 cm): latura primului este 44 : 4 = 11 cm ≠ 12 cm, deci r „Nu” ✔.
  - z „Nu se poate ști”: explicația („se poate afla: 11 cm față de 12 cm”) e corectă ✔.
  - Cheia „Da”: „latura 11 cm, nu 12 cm” e corectă ✔.
  - Toate cele 3 opțiuni sunt acoperite (r + 2 chei). Pașii sunt corecți: 44 : 4 = 11; 11 ≠ 12 → Nu ✔. `ok` e adevărat ✔.
- **Ex. 5 v2** (7, 7, 7 cm): triunghi echilateral, cu 3 axe, câte una prin fiecare vârf și mijlocul laturii opuse ✔.
  - z „1”: „l-ai tratat ca pe un isoscel oarecare” ✔.
  - Cheia „0” e corectă ✔.
  - Cheia „2”: „Nu există triunghi cu exact două axe” e adevărat. Două axe fac toate laturile egale, deci apare și a treia ✔.
  - Indicația exercițiului („Doar cel echilateral are trei”) se aplică ambelor variante ✔.
- Restul lecției e neschimbat față de runda 1 și a fost reverificat în browser (mai jos).
- `node cursuri/clasa-5/genereaza.mjs 32` → „5 exerciții × 2 variante, verificate” ✔.

## Suprapuneri noi
- „Nu” (ex. 4 v2) și „3” (ex. 5 v2) nu apar ca răspuns la aceeași întrebare în caiet, în rezolvate sau în activitate. Activitatea nu are numere ✔.
- Rezolvatul 5 ajunge tot la „nu sunt congruente”, dar pentru alt caz (dreptunghi față de pătrat, perimetre egale), deci nu dă răspunsul la ex. 4 v2. Pentru un răspuns Da/Nu, suprapunerea e inerentă.
- Regula din caiet („cel echilateral are **trei**”) e chiar teoria pe care o aplică ex. 5 v2, ca la ex. 5 v1 cu „o axă”. Elevul trebuie să recunoască singur triunghiul echilateral. Nu blochează.

## Lecția în Chrome (390 și 900 px)
- Activitatea: 3 figuri × îndoit/desfăcut. Fiecare pătrățel roșu e oglinda celui albastru, pe același rând, iar butonul își schimbă corect textul ✔.
- Toate răspunsurile corecte trec din prima, iar finalul arată „5 din 5 din prima încercare” ✔. După z la v1, rezolvarea și „Unul la fel”, răspunsul corect la v2 primește „Ai găsit capcana” la toate cele 5 exerciții ✔. Așa sunt verificate și noile r „Nu” și „3”.
- Cheile `w`: 26 × 2 lățimi = 52. Fiecare cheie, dată ca primă greșeală, își afișează explicația, iar a doua greșeală deschide rezolvarea cu numărul corect de pași ✔.
- Butoanele de la `alege` corespund opțiunilor ✔.
- Erori de pagină sau de consolă: 0. Derulare orizontală: niciuna (scrollWidth 390 / 900) ✔.

## Observații (nu blochează)
1. „N și Z au doar simetrie la rotire” (pașii de la ex. 1) a rămas. E colocvial, dar nu e fals.

## Fișiere de lucru (scratchpad)
- Scriptul: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2b-audit.mjs (argumentul 32); rezultatul: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2b-l32-audit.json.
- Capturi: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2b-l32-*.png.
