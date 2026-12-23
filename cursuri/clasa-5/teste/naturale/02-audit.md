# Audit matematic: Testul de final, Numere naturale (test.mjs + genereaza-test.mjs, runda 2, 23.12.2026)
VERDICT: APROBAT

## Istoric
- **Runda 1: RESPINS.** Toate calculele erau corecte, dar 5 variante repetau sau dădeau gata exerciții din lecțiile 1–13: 1.1 și 1.2 (rotunjirile din lecția 1), 2.3 (3 · 2³, lecția 8), 3.3 ((3²)⁴, lecția 6), 4.2 (divizibil cu 10, lecția 13) și 8.1 (42 : 6, lecția 9). În plus, meta description spunea „fracții ordinare” și pe pagina testului de numere naturale.
- **Runda 2 (acest raport):** toate cele 6 corecturi sunt aplicate cu înlocuitorii propuși. Distractorul 10 de la 2.2 a fost înlocuit cu 54. Descrierea vine acum din câmpul `capitol`. Am verificat doar variantele schimbate și descrierea. Celelalte 24 de variante sunt neschimbate și au fost aprobate în runda 1.

## Calcule verificate
Comanda folosită:

`node -e "const R=(n,p)=>Math.round(n/p)*p; ..."`

Rezultate:
- **1.1:** 63 571 la sute dă 63 600 ✔
  - Distractori: 63 570 (rotunjirea la zeci), 64 000 (la mii), 63 500 (trunchiere). Toți sunt diferiți de răspuns.
  - Explicația „După cifra sutelor (5) urmează 7” e corectă: cifrele sunt 6-3-5-7-1.
- **1.2:** 72 418 la zeci dă 72 420 ✔
  - Distractori: 72 400 (la sute), 72 000 (la mii), 72 410 (trunchiere).
  - Explicația „cifra zecilor (1), urmează 8” e corectă.
- **2.2:** 50 − 20 : 5 = 46 ✔. Distractorul nou 54 = 50 + 4 corespunde unei greșeli identificabile (semnul schimbat). Opțiunile 46, 6, 54, 30 sunt distincte.
- **2.3:** 3 · 4² = 48 ✔. Fiecare distractor are o greșeală identificabilă:
  - (3 · 4)² = 144;
  - 3 · (4 · 2) = 24, deci 4² luat ca 8;
  - 3 + 4² = 19.
- **3.3:** (6²)⁴ = 6⁸ ✔ (`(6**2)**4===6**8` → true). Toți distractorii sunt diferiți de 6⁸:
  - 6⁶ = 46 656 (exponenții adunați);
  - 36⁸ = 6¹⁶ (`36**8===6**8` → false);
  - 12⁴ = 20 736.
- **4.2:** singurul număr divizibil și cu 3, și cu 5 este 345 ✔. Resturile la 3 și la 5, cu suma cifrelor:

  | Număr | Rest la 3 | Rest la 5 | Suma cifrelor |
  |---|---|---|---|
  | 245 | 2 | 0 | 11 |
  | 342 | 0 | 2 | 9 |
  | 345 | 0 | 0 | 12 |
  | 350 | 2 | 0 | 8 |

  Rezolvarea e corectă: întâi se elimină 342 cu ultima cifră, apoi se iau sumele 11, 12 și 8 pentru 245, 345 și 350. Câmpul `ok` verifică toate cele 4 opțiuni.
- **8.1:** 36 : 9 = 4 lei, apoi 4 · 14 = 56 de lei ✔. „56 de lei” e corect gramatical. Unitatea `u: 'lei'` e aceeași ca la 8.2.
- **Regenerare:**
  - `node cursuri/clasa-5/genereaza-test.mjs naturale` și `... fractii` raportează amândouă „10 itemi × 3 variante, verificate”.
  - md5 e identic înainte și după regenerare: test-naturale 827428c5…, test-fractii 9702e0a6…. Deci paginile corespund surselor.
- **Pagina generată**, citită cu `node -e` din JSON-ul `#date`:
  - opțiunile apar ca `6<sup>8</sup>`, `36<sup>8</sup>`, `12<sup>4</sup>`, `63&nbsp;600`;
  - enunțurile noi sunt prezente: 63 571, 72 418, „9 kg de mere costă 36”, 3 · 4², (6²)⁴;
  - din enunțurile vechi nu a rămas nimic (47 382, 58 649, „6 kg”, 370, 3 · 2³, (3²)⁴: 0 apariții).

## Descrierea paginii
- genereaza-test.mjs, linia 23: `ca la o evaluare: ${T.capitol}.`
- test-naturale.html: „… ca la o evaluare: numere naturale. Cu rezolvări …” ✔
- test-fractii.html: „… ca la o evaluare: fracții ordinare. …” ✔. Textul e identic cu cel de dinainte, iar fișierul nu s-a schimbat.
- În teste/fractii/test.mjs, diff-ul are o singură linie: câmpul `capitol`. Nu e nicio altă modificare ✔

## Verificarea suprapunerilor (lecțiile 1–13, pagini/lectie.js, fise/caiet-clasa-5)
Am căutat cu `grep -rE` următoarele: 63 571, 63 600, 72 418, 72 420, 4^2, 6^2, 6^8, 36^8, 12^4, 345, 342, „36 : 9”, „9 kg”, „14 kg”, 56, 54.
- **63 571, 72 418, 6⁸, 36⁸, 12⁴, 345, „36 : 9”, „9 kg”, „14 kg”:** nu apar nicăieri.
- **4²:** apare în lecția 5 („4^2 + 2^4”) și în lecția 6 („4^2 · 25^2” și indiciul „Ai calculat 4^2”). Întrebările de acolo sunt altele: adunarea a două puteri și produsul puterilor cu același exponent. Itemul 2.3 testează ordinea operațiilor (puterea înaintea înmulțirii), iar 3 · 4² nu e dat gata nicăieri. Acceptabil.
- **6² (caietul: 2⁶ − 6²):** alt exercițiu. Acceptabil.
- **342 (lecția 7, ca număr compus din ordine) și 56 (lecția 10, metoda figurativă; lecția 12, multiplu al lui 8):** apar în contexte fără legătură cu itemii. Nu sunt suprapuneri.
- **54 (lecțiile 4, 10, 12):** apare doar ca produs sau distractor în alte probleme. Nu e o suprapunere.

## Condiții și cazuri particulare
- Rotunjirile nu au transport peste 9, cu excepția lui 1.3 (26 951), care e neschimbat. 1.1 și 1.2 au acum dificultate egală între ele.
- La 4.2 sunt două criterii. Distractorii acoperă toate combinațiile: doar cu 5 (245, 350) și doar cu 3 (342). Răspunsul e unic.
- 8.1 rămâne proporționalitate directă, la fel ca 8.2.

## Ambiguități și riscuri în comentarii
- **„La 3.3, 36⁴ e tot corect.”** E adevărat: 36⁴ = 6⁸. Dar 36⁴ nu e printre opțiuni. Distractorul 36⁸ e fals (36⁸ = 6¹⁶). Răspunsul unic este 6⁸.
- **„La 2.3, 24 vine din 4² = 8.”** Formularea din rezolvare e prescurtată: „24 vine din 4^2 = 8”. Sensul e „cine ia 4² drept 4 · 2 = 8 obține 3 · 8 = 24”. E clar în context, deci nu blochează.

## Răspunsul la întrebarea de final
Testul nu are o întrebare deschisă. Răspunsurile corecte, unice, pentru variantele schimbate:
- 1.1: 63 600
- 1.2: 72 420
- 2.2: 46
- 2.3: 48
- 3.3: 6⁸
- 4.2: 345
- 8.1: 56 de lei

Răspunsurile celorlalte variante sunt cele din runda 1.

## Observații (opționale, nu blochează)
- Pentru 2.3, rezolvarea ar fi mai explicită așa: „24 ar fi 3 · 4 · 2 (4² luat ca 4 · 2)”.
- Observațiile din runda 1 rămân valabile:
  - dificultatea inegală la 1.3, 4.3 și 8.3;
  - explicația de la 4.3 („8 · 8 = 64 trece de 61” ar fi mai direct);
  - repetarea numerelor după 3 încercări.
