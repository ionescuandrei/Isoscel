# Audit matematic: Lecția 35, Volume și capacitate, video.md (runda 2 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 2: corecturile
Comenzi (scratchpad, prefix `av28-`): `node av28-len.mjs 35` (lungimea fiecărei scene din coloana Voce, comparată cu runda 1), `node av28-calc.mjs`, `node av28-supr.mjs`.
- Sc. 8, Voce: „Acum tu: o cutie de suc are zece centimetri pe șapte pe patru. Câți mililitri încap în ea?” = textul cerut ✔ (90 de caractere).
- Sc. 8, Ce se vede: 10 cm × 7 cm × 4 cm; răspunsul (280 ml) nu apare ✔. 10 · 7 · 4 = 280 cm³ = 280 ml ✔.
- 280 nu apare în `lectii/35/lectie.mjs`, `pagini/35.html`, activitatea `straturi` (cel mult 36), caiet sau `teste/geometrie/test.mjs` (`node av28-supr.mjs "\b280\b"`: doar coordonate SVG în L32) ✔. Factorii 10, 7, 4 nu formează niciun item al testului (80 × 30 × 40, 50 × 40 × 45, 1 m × 40 × 50) ✔.
- Restul scenelor: lungimile 112, 117, 118, 121, 115, 101, 117 sunt identice cu runda 1, deci textul lor e cel deja verificat (10 · 10 · 10 = 1 000; 5 · 2 · 8 = 80; 1 dm³ = 1 l; 1 cm³ = 1 ml; 1 m³ = 1 000 l) ✔.

## Video: lungimea vocii
- 891 de caractere (112, 117, 118, 121, 115, 101, 117, 90): în 750–920 ✔.

## Video: ambiguități și riscuri în comentarii
- „Câți mililitri încap” presupune cutia plină și pereții neglijați; e convenția exercițiilor. Acceptabil.

## Video: răspunsul la întrebarea de final
10 · 7 · 4 = 280 cm³ = 280 ml. Răspuns unic; nu apare în voce sau pe ecran.

## Video, runda 1 (pe scurt)
RESPINS, cu o corectură: sc. 8 (10 · 5 · 4 = 200 ml) repeta calculul itemului „Acvariul” v3 din test (10 · 4 · 5 = 200 l). Corectura e aplicată exact în runda 2 (mai sus).

## Istoric
- Video, runda 1 (2026-12-26): RESPINS, cu 1 corectură (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 35, Volume și capacitate (runda 2, 2026-12-26)”, VERDICT: APROBAT. Auditul ei urmează neschimbat:

## Rezumat
Toate cele trei corecturi obligatorii din runda 1 sunt rezolvate. Au fost preluate și observațiile 1 și 2. Calculele au rămas aceleași și sunt corecte. Textul activității e acum corect în toate cele 18 combinații. În browser nu am găsit nicio eroare.

## Corecturile obligatorii din runda 1
1. **Termenul „cuboid”.** Rezolvatul 1 și ex. 1 se numesc acum „Volumul paralelipipedului dreptunghic”, la fel ca teoria din caiet („Paralelipiped dreptunghic: V = L · l · h”) ✔. `grep -i cuboid` nu mai găsește nimic în lecție, în `lectie.js` sau în cap4 ✔.
2. **Ex. 2, indiciul:** „La cub, V = l · l · l: muchia apare de trei ori ca factor. Nu muchia · 3. Vezi exercițiul rezolvat 2.” Formularea e corectă ✔.
3. **Activitatea `straturi`** (`pagini/lectie.js`): la h = 1 apare „Este un singur strat: … cuburi”, iar „de” apare doar de la 20 în sus. Verificat în browser pe toate cele 18 combinații, la 390 și la 900 px:
   - h = 1, la 2×2, 2×3, 3×2, 3×3, 4×2 și 4×3: „Este un singur strat: 4 · 1 = 4 cuburi.” și analog cu 6, 6, 9, 8, 12 ✔;
   - „24 de cuburi” (4×2×3, 4×3×2), „27 de cuburi” (3×3×3), „36 de cuburi” (4×3×3) ✔;
   - 8, 12, 16 și 18 cuburi rămân fără „de”, corect ✔;
   - prima propoziție dă cel mult 12 cuburi, deci nu are nevoie de „de” ✔;
   - V = a · b · c cm³ e corect în toate cazurile, iar numărul de cuburi desenate este a · b · c ✔;
   - nimic nu iese din viewBox, iar SVG-ul încape în cutie ✔.

## Textele noi
- **Rezolvatul 2, pasul 2:** „Nu 6 · 3 = 18 și nici 6 · 6 = 36: 36 e aria unei fețe.” Referința e acum clară ✔.
- **Ex. 3, indiciul:** „1 l = 1 dm³ = 1 000 cm³. Calculează volumul în cm³, apoi împarte la 1 000. Vezi exercițiile rezolvate 1 și 3.” Trimiterea e corectă: rezolvatul 1 dă volumul, rezolvatul 3 dă litrul ✔.
- Generatorul: `node cursuri/clasa-5/genereaza.mjs 35` → „5 exerciții × 2 variante, verificate”, cod 0 ✔.

## Calculele (neschimbate față de runda 1, reverificate)
- Rezolvatele: 72 cm³; 216 dm³; 2,5 l = 2 500 ml; 9 m³ = 9 000 l; h = 6 cm ✔.
- Exercițiile: 140, 108; 343, 729; 7,5, 20; 3 000, 700; 5, 7 ✔.
- Cheile: 16, 35, 17, 54, 21, 49, 27, 81, 7 500, 75, 20 000, 200, 300, 30, 70, 7, 35, 45, 56, 70 ✔.

## Lecția în browser (Chrome headless, 390 și 900 px)
Scriptul: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2c-audit.mjs (`node r2c-audit.mjs 35`). Rezultatul: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2c-l35.json.
- Toate răspunsurile corecte trec din prima: „7,5” cu virgulă, „7.5” cu punct și „3 000” cu spațiu. Finalul arată „5 din 5 din prima încercare” ✔.
- Toate cele 20 de chei din `w` își afișează exact explicația, la ambele lățimi (40/40) ✔.
- Rezolvarea după a doua greșeală, apoi „Unul la fel”, apoi „Ai găsit capcana” (10/10) ✔.
- Unitățile din `u` (cm³, l, cm) apar corect ✔.
- Erori de pagină sau de consolă: 0. scrollWidth = 390 / 900 ✔.

## Suprapuneri
Nu s-a schimbat niciun număr. Concluzia din runda 1 rămâne valabilă: nimic nu se scurge din caiet (cap4, lecția 8), din rezolvate sau din activitate ✔.

## Observații rămase (nu blochează)
1. Activitatea desenează straturile unul lângă altul, dar textul spune „unul peste altul”. Etichetele „stratul k” lămuresc ideea (observația 3 din runda 1).

## Răspunsurile exercițiilor
Ex. 1: 140; 108 cm³. Ex. 2: 343; 729 cm³. Ex. 3: 7,5; 20 l. Ex. 4: 3 000; 700 l. Ex. 5: 5; 7 cm. Toate sunt corecte și unice.
