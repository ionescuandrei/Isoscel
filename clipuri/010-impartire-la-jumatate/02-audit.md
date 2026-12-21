# Audit matematic: Cât face 6 împărțit la o jumătate? (versiunea scriptului: runda 2, 2026-12-21)
VERDICT: APROBAT

## Corecturile din runda 1
- Scena 2, eticheta de lângă „6 : 2 = 3”: acum „altă împărțire” ✔. E corect: operația e aceeași, diferă împărțitorul (2, nu 1/2). Nota despre capcană e corectată la fel ✔.
- Scena 4, voce: „Cu al doilea, avem 4.” ✔. E clar că 4 este totalul. Tăierea celui de-al doilea cerc, cifrele 3 și 4 și contorul se potrivesc cu vocea.
- Scena 7, ecran: jumătatea în stânga, întregul în dreapta, „½ < 1” între ele ✔. Inegalitatea se citește în ordinea desenului.
- Scena 9, ecran: în casetă rămâne doar regula generală, fără „inversa lui ½ este 2” și fără „6 · 2 = 12” ✔.

## Calcule verificate
Script Node rulat din nou pe versiunea nouă: fracții exacte pentru calcule, plus numărarea caracterelor.

- 6 : 1/2 = 6 · 2/1 = 12 ✔ (probă: 12 · 1/2 = 6)
- 6 : 2 = 3 ✔ (probă: 3 · 2 = 6)
- Numărătoarea: 6 cercuri, câte 2 jumătăți → 2, 4, 6, 8, 10, 12 ✔. Cifrele de pe jumătăți: 1–2, 3–4, 5–10, 11–12, adică exact 12.
- 6 · 2 = 12 („6 ori 2”) ✔
- Inversa lui 1/2 este 2, pentru că 1/2 · 2 = 1 ✔
- Regula a : p/q = a · q/p: 0 abateri pentru a de la 0 la 29 și p, q de la 1 la 29 ✔. Justificare generală: (a · q/p) · p/q = a.
- 1/2 < 1 și 12 > 6 ✔
- Caractere rostite, pe scene: 37 + 46 + 60 + 61 + 69 + 70 + 86 + 91 + 64 = 584. Cu 8 spații între scene: **592** ✔. Cuvinte: 102 ✔. Textul din buget coincide cu cel din tabel, cu numerele în litere.
- Timpii: 592 : 14 ≈ 42,3 s ✔. Scenele se leagă fără goluri, de la 0 la 42,3 s, cu 13,5–14,0 caractere pe secundă.

## Condiții și cazuri particulare
- „Fracție nenulă” este condiția corectă și suficientă: exclude împărțirea la 0 și cazul fără inversă. Apare și în voce, și pe ecran.
- De ce e mai mare decât 6: explicația e corectă. Jumătatea e mai mică decât întregul, deci încap mai multe jumătăți decât întregi. Pentru a > 0, a : p/q > a exact când p/q < 1 (0 abateri pe aceleași valori).
- Scriptul nu generalizează fals: „De ce mai mult decât 6?” se referă doar la acest caz.
- Interpretarea „câte încap” e potrivită aici, pentru că rezultatul e număr natural.

## Răspunsuri la întrebările punctuale
1. **Terminologia și clasa a 5-a.** Termenii („întreg”, „jumătate”, „sfert”, „fracție”, „inversa”) și abordarea prin desen sunt potrivite. Din cunoștințele mele, împărțirea fracțiilor ordinare se studiază în clasa a 5-a, dar **nu am confirmat pe textul programei sau pe un manual**. Clipul nu menționează clasa, deci verdictul nu depinde de asta. Încadrarea trebuie confirmată înainte ca distribuția să scrie „clasa a 5-a”.
2. **„La o jumătate”.** Consecvent și neambiguu în voce (scenele 1 și 6), iar la final „la un sfert”. „În două” apare o singură dată în textul clipului, legat de 6 : 2 = 3.
3. **Regula din scena 9.** Nu dă prea mult: spune metoda, iar spectatorul trebuie să găsească singur inversa lui 1/4 și să înmulțească.
4. **Răspunsul 32.** Nu apare în voce și nici în „Ce se vede”. Apare doar în materialul intern: brief, linia 24, și script, linia 40.

## Ambiguități și riscuri în comentarii
- „Jumătate din 6 e 3!” → Da, dar aceea e 6 : 2 sau 6 · 1/2. Aici numărăm câte jumătăți încap în 6.
- „Împărțirea micșorează mereu” → Doar când împarți un număr pozitiv la un număr mai mare decât 1.
- „Deci orice fracție mărește rezultatul?” → Nu, doar cele subunitare. De exemplu, 6 : 3/2 = 4.

### Observații pentru etapele următoare (nu blochează)
- Brief-ul, linia 23, spune încă „rezultat al altei operații”. Formularea nu trebuie preluată în animație, subtitrări, montaj sau distribuție; corect e „altă împărțire”.
- Răspunsul 32 nu trebuie să apară în subtitrări, titluri, descrieri sau comentariul fixat.

## Răspunsul la întrebarea de final
8 : 1/4 = 8 · 4 = 32. Fiecare întreg are 4 sferturi, deci în 8 întregi încap 32. Răspunsul e unic (probă: 32 · 1/4 = 8). Capcana: 8 : 4 = 2.
