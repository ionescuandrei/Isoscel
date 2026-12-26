# Audit matematic: Lecția 34, Arii, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av28-`): `node av28-len.mjs 28 … 35` (suma coloanei Voce), `node av28-calc.mjs` (toate calculele de mai jos) și `node av28-supr.mjs <tipare>` (căutare în `lectii/28–35/lectie.mjs`, `pagini/28–35.html`, `pagini/lectie.js`, `fise/caiet-clasa-5/cap4.mjs`, `teste/geometrie/test.mjs`). Clipurile 001, 002, 003, 008: întrebările lor deschise (isoscelul cu 90°, triunghiul 3, 4, 7, rombul, perimetrul isoscelului) nu apar în niciun scenariu ✔.
- Sc. 1–2: 100 · 100 = 10 000; 1 m² = 10 000 cm² ✔. Capcana e cea din caiet și e corectată explicit ✔.
- Sc. 3: aria = câte pătrățele de o unitate; A = L · l în aceeași unitate ✔ (caietul). Arie și perimetru nu se amestecă nicăieri ✔.
- Sc. 4: 8 · 3,5 = 28 cm² ✔ (3 rânduri întregi și unul de jumătăți). Sc. 5: 14 · 14 = 196 m² ✔.
- Sc. 6: 1 dm² = 10 · 10 = 100 cm² ✔. Sc. 7: cm² → dm² → m², două trepte; 50 000 : 10 000 = 5 ✔.
- Sc. 8: 10 000 : (20 · 20) = 25, și (100 : 20)² = 5 · 5 = 25 ✔; plăcile încap exact (100 se împarte la 20) ✔.

## Video: lungimea vocii
- 899 de caractere (114, 118, 121, 107, 96, 122, 103, 118): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Genul: „douăzeci și opt de centimetri pătrați”, „o sută nouăzeci și șase de metri pătrați”, „zece mii de centimetri pătrați”, „cincizeci de mii” ✔.
- Plăcile de 20 cm pe 1 m² nu apar în lecție, caiet (plăci de 50 cm pe o podea de 4 m × 3 m → 48) sau test ✔. Activitatea `patratele` (3–6 × 2–3) dă arii și perimetre între 6 și 18, fără 25 ✔.
- 25 apare în pregătire ca 5² = 5 · 5 = 25 (exercițiu de calcul, nu de arie) și în test ca dimensiune (25 m × 16 m). Alte întrebări; nu blochează.

## Video: ambiguități și riscuri în comentarii
- Sc. 5: „paisprezece metri dau…” presupune „latura de”; ecranul o scrie. Acceptabil.

## Video: răspunsul la întrebarea de final
25 de plăci (5 rânduri a câte 5, sau 10 000 cm² : 400 cm²). Răspuns unic; nu apare în voce sau pe ecran.

## Video: observații (nu blochează)
1. Sc. 8 seamănă ca tip cu exercițiul cu plăci din caiet (alte numere, alt răspuns). Nu blochează.

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 34, Arii (runda 2, 2026-12-26)”, VERDICT: APROBAT. Auditul ei urmează neschimbat:

## Rezumat
Corectura obligatorie din runda 1 e rezolvată: eticheta „3 cm” de la ex. 5 v1 nu mai atinge figura. Au fost preluate și observațiile 1 și 2. Matematica era corectă din runda 1 și a rămas neschimbată. În browser nu am găsit nicio eroare.

## Corectura obligatorie din runda 1
- **Ex. 5 v1, figura:** eticheta este acum la `[200, 135, '3 cm']` ✔.
  - Măsurat cu getBBox, la 390 și la 900 px: textul ocupă x = 183…217,2 și y = 120…139. Latura din dreapta e la x = 180, pe y = 100…160, iar linia are 2,6 px (178,7…181,3).
  - Rămân aproape 2 px liberi între contur și text, iar textul încape în viewBox (lățimea 260).
  - În captură se vede „3 cm” întreg, lângă mijlocul laturii de 3 cm: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2c-l34-390-ex5.png ✔.
  - Celelalte etichete nu s-au mutat: „3 cm” sus la 33…67, „8 cm” jos, „4 cm” la 86…122, lângă latura interioară de la x = 80 ✔.

## Textele noi
- **Ex. 3, z 676:** „Ai împărțit perimetrul la 2 și ai luat 26 drept latură. Pătratul are 4 laturi egale: l = 52 : 4 = 13 cm, iar A = 13 · 13 = 169 cm².” 52 : 2 = 26, 26² = 676 ✔. Nu mai apare „ca la dreptunghi” ✔.
- **Ex. 3, z 900:** analog, cu 60 : 2 = 30, 30² = 900, 60 : 4 = 15 și 15² = 225 ✔.
- **Ex. 4, cheia 4000:** „Ai înmulțit cu 1 000. La arii, de la m² la cm² sunt două trepte de câte 100: 4 · 10 000 = 40 000 cm².” m² → dm² → cm² înseamnă două trepte, iar 100 · 100 = 10 000 ✔.
- **Ex. 4, cheia 7000:** „Ai înmulțit cu 1 000. La arii, o treaptă înseamnă de 100 de ori: 7 · 100 = 700 cm².” ✔.
- Nicio cheie nu mai trimite la volume, care vin abia în L35 ✔.
- Generatorul: `node cursuri/clasa-5/genereaza.mjs 34` → „5 exerciții × 2 variante, verificate”, cod 0 ✔.

## Calculele (neschimbate față de runda 1, reverificate)
Ex. 1: 78; 80 cm². Ex. 2: 121; 144 m². Ex. 3: 169; 225 cm². Ex. 4: 40 000; 700 cm². Ex. 5: 36; 32 cm². Cheile z și w sunt aceleași ca în runda 1: 38, 19, 42, 21, 44, 22, 48, 24, 676, 13, 900, 15, 400, 4 000, 70, 7 000, 56, 27, 50, 24 ✔.

## Lecția în browser (Chrome headless, 390 și 900 px)
Scriptul: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2c-audit.mjs (`node r2c-audit.mjs 34`). Rezultatul: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2c-l34.json.
- Toate răspunsurile corecte trec din prima, iar finalul arată „5 din 5 din prima încercare”, la ambele lățimi ✔. Trece și „40 000”, scris cu spațiu ✔.
- Toate cele 20 de chei din `w` își afișează exact explicația, la ambele lățimi (40/40) ✔.
- A doua greșeală deschide rezolvarea, cu toți pașii. Urmează „Încearcă unul la fel”, iar varianta 2 rezolvată corect primește „Ai găsit capcana” (10/10) ✔.
- Unitatea de lângă câmp e cea din `u` la toate cele 10 variante ✔.
- Activitatea `patratele`: toate cele 8 combinații au a · b pătrățele, nimic nu iese din viewBox, iar textul e corect ✔.
- Erori de pagină sau de consolă: 0. Derulare orizontală: niciuna (scrollWidth = 390 / 900) ✔.

## Suprapuneri
Nu s-a schimbat niciun număr. Concluzia din runda 1 rămâne valabilă: nimic nu se scurge din caiet (cap4, lecția 7), din rezolvate sau din activitate ✔.

## Observații rămase (nu blochează)
1. Activitatea: SVG-ul se întinde pe toată lățimea, deci pătrățelul de 1 cm² își schimbă mărimea de la o combinație la alta (observația 3 din runda 1).
2. Etichetele de sus din rezolvatul 5 și din ex. 5 v1 au caseta la y ≈ −1. În capturi se văd întregi (observația 5 din runda 1).

## Răspunsurile exercițiilor
Ex. 1: 78; 80 cm². Ex. 2: 121; 144 m². Ex. 3: 169; 225 cm². Ex. 4: 40 000; 700 cm². Ex. 5: 36; 32 cm². Toate sunt corecte și unice.
