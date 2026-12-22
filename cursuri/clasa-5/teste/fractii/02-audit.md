# Audit matematic: Testul de final, Fracții ordinare (test.mjs + test.js + genereaza-test.mjs, runda 3, 22.12.2026)
VERDICT: APROBAT

Matematica e corectă în toate cele 30 de variante, iar corecturile din rundele 1 și 2 sunt aplicate. Amestecul din grilă îndeplinește acum cele trei condiții cerute.

## Istoric
- **Runda 1: RESPINS.** (1) „Un cod inventat nu trece” era fals. (2) Apărea „1 puncte din 10”. (3) Apărea „Ai dat testul de o dată”. (4) „120 lei” și „90 de pagini” erau respinse. (5) Răspunsul corect era rar pe a) (a 1, b 10, c 10, d 9).
- **Runda 2: RESPINS.** Corecturile 1–4 erau bune. Amestecul `(k + i) mod 4` (propus de mine în runda 1) dădea literele a b c d a, deplasate cu o literă la fiecare încercare.
- **Runda 3: APROBAT.** Amestecul folosește tabelul fix propus în runda 2. Restul a rămas neschimbat.

## Calcule verificate
- `node cursuri/clasa-5/genereaza-test.mjs fractii` → „10 itemi × 3 variante, verificate”. Generatorul e determinist: md5 al paginii `test-fractii.html` e același înainte și după regenerare (9702e0a6…), deci pagina corespunde surselor actuale.
- `node scratchpad/aud.mjs` (BigInt și c.m.m.d.c.) dă aceleași rezultate ca în rundele 1 și 2:
  - item 1: 2/3, 3/5, 2/3
  - item 2: 3/4, 2/5, 5/6 (maximul e unic)
  - item 3: 1/2, 1/2, 7/12
  - item 4: 3/2, 2/3, 3/4
  - item 5: 20, 27, 30
  - item 6: 5 3/4, 3 2/5, 4 5/6
  - item 7: 23/6, 19/12, 41/10
  - item 8: 21, 16, 36
  - item 9: 30 și 120, 60 și 180, 18 și 162
  - item 10: 11/15 și 90, 7/12 și 84, 11/14 și 84 ✔
- `test.mjs` nu s-a modificat după runda 2 (ora fișierului e 15:50, înaintea auditului din runda 2). În `test.js` s-au schimbat doar `LIT`, `amestec(x, k, i)`, apelul și cele două comentarii.
- `node scratchpad/eng3.cjs` (eng2.cjs adaptat la `amestec(x, k, i)`): `din10`, `puncte`, regex-ul pentru unități și codul dus-întors (0 erori) dau exact rezultatele din runda 2 ✔.

## Verificarea corecturii din runda 2 (amestecul)
`node scratchpad/cond.cjs` pe tabelul `LIT = ['bdacd', 'cbdab', 'acbda', 'dacbc']`:
- **(a)** Fiecare coloană (item) conține a, b, c, d câte o dată. Rândul ales e `k mod 4`, deci orice 4 încercări consecutive acoperă toate rândurile. Pe 20 de răspunsuri, fiecare literă apare de 5 ori ✔.
- **(b)** Pașii dintre itemii vecini, pe rânduri: 2,1,2,1 / 3,2,1,1 / 2,3,2,1 / 1,2,3,1. Niciun rând nu are pasul constant ✔.
- **(c)** Diferențele dintre rânduri consecutive (inclusiv 4 → 1) sunt 1,2,3,2,2 / 2,1,2,3,3 / 3,2,1,2,2 / 2,3,2,1,1. Nu sunt constante, iar niciun rând nu e o deplasare a altui rând ✔.
- **În browser** (`node scratchpad/poz.mjs`, încercările 1–8 forțate prin localStorage), literele afișate sunt bdacd, cbdab, acbda, dacbc, bdacd, … Rezultatul coincide cu tabelul. Fiecare grilă are 4 variante distincte, iar distractorii apar în ordinea din test.mjs ✔.
- Comentariul de deasupra lui `LIT` („în orice 4 încercări, fiecare item are răspunsul o dată pe fiecare literă, iar litera unui item nu se deduce din a vecinului”) e adevărat ✔. Linia 14 spune acum „aproape sigur nu trece”, la fel ca pagina ✔.
- **Testul complet în browser** (`node scratchpad/tt.mjs`, Chrome headless, 390 px, CSP strict) a rulat fără erori de pagină. Lățimea paginii e de 390 px:
  - 10 din 10 la încercarea 1, cu codul FZ9H-9B (același ca în runda 2);
  - 8 din 10 și 9 din 10 (46/12 acceptat, 4 7/4 respins);
  - 7 din 10 la pragul 8 → „Îți mai trebuia un punct.”;
  - testul predat gol → „0 puncte din 10 … Îți mai trebuiau 8 puncte.”;
  - 10 din 10 cu unități („162 lei”, „84 de pagini”);
  - codul FZ9H-9B e acceptat, iar ZZZZ-11 și FZ9H-90 sunt respinse ✔.

## Condiții și cazuri particulare
Nu s-a schimbat nimic față de runda 1:
- numitorii sunt nenuli;
- la numărul mixt, restul trebuie să fie mai mic decât numitorul;
- la itemul 7 și la 10 a) se acceptă fracțiile egale;
- 1/2 + 1/4 nu apare nicăieri;
- datele merg doar în localStorage, fără niciun apel de rețea.

Numerele se repetă cu perioada 3, iar literele cu perioada 4. Combinația număr–literă se repetă deci abia după 12 încercări.

## Ambiguități și riscuri în comentarii
- „Răspunsurile merg a, b, c, d”: nu mai e adevărat. Răspunsul pregătit: litera corectă e fixată pe încercare, dar nu se deduce dintr-un item vecin și nici din încercarea anterioară.
- Un copil care reia testul de multe ori poate memora literele (după 4 încercări, ele se repetă). Numerele se schimbă însă la fiecare reluare, iar rezolvările de după predare sunt oricum afișate. E o limită acceptabilă pentru un test de exercițiu (observație).
- Restul e neschimbat: enunțurile au o singură lectură.

## Răspunsul la întrebarea de final
Testul nu are întrebare deschisă. Răspunsurile unice sunt cele de la „Calcule verificate”.

## Observații (opționale, nu blochează)
- Rândul 1 din `LIT` are pașii 2,1,2,1. Pasul alternează, dar nu e constant, deci condiția (b) e îndeplinită.
- Rămân valabile observațiile din rundele 1 și 2:
  - numerele se repetă după 3 încercări (de spus părintelui);
  - contorul încercărilor e păstrat doar în acest browser;
  - încercarea 100 dă un cod pe care verificarea îl respinge;
  - 2/3 (1.1 și 1.3) și 1/2 (3.1 și 3.2) se repetă între variante;
  - 1/9 de la 3.1 nu corespunde unei greșeli tipice;
  - „5 6/8” e acceptat la itemul 6, deși lecția 16 cere același numitor;
  - „a) 30” e respins, deși câmpurile pentru a) și b) sunt separate.
