# Audit matematic: Lecția 11, Metoda falsei ipoteze, video.md (runda 2 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 2: calcule verificate
Comenzi (scratchpad, prefix `av9-`): `node av9-check.mjs` (calculele de mai jos și valorile afișate de activitate în toate stările) și `node av1-len.mjs 7 9 10 11 12` (suma coloanei Voce, aceeași numărătoare ca în runda 1). Căutarea răspunsurilor: `grep` în coloanele Voce și Ce se vede (fără nota „răspunsul (…) nu apare”), în `lectie.mjs` (pregătirea, rezolvatele, exercițiile și diagnosticele lor) și în teoria lecției din `fise/caiet-clasa-5/cap1.mjs`.
- Sc. 8 (nou): 16 vehicule, 58 de roți. Toate motociclete: 16 · 2 = 32; lipsesc 58 − 32 = 26; 26 : 2 = 13 mașini, 3 motociclete; proba 13 · 4 + 3 · 2 = 52 + 6 = 58 ✔. Răspunsul e unic: am încercat toate cele 17 împărțiri, 0–16 mașini ✔.
- Voce = ecran: „șaisprezece vehicule și cincizeci și opt de roți” ↔ „16 vehicule, 58 de roți” ✔.
- Sc. 1–7 sunt neschimbate (aceleași lungimi ca în runda 1: 132, 113, 118, 101, 111, 135, 104) și corecte ✔.

## Video: lungimea vocii
- 913 caractere (132, 113, 118, 101, 111, 135, 104, 99), ca în antet, în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Problema din runda 1 e rezolvată: întrebarea nu mai repetă rezolvatul 2 (12 vehicule, 34 de roți, 5 mașini) ✔.
- 13 nu apare în video (nici „treisprezece”) ✔. În `lectie.mjs` apare doar ca dată la ex. 1 v2 („13 capete și 40 de picioare”, unde răspunsul e 7 iepuri), nu ca răspuns ✔.
- În activitatea `ograda`, 13 apare doar ca număr de animale în stări intermediare: 15/46 cu 2 sau 13 iepuri, 14/44 cu 1 sau 13 iepuri. Soluțiile ogrăzilor sunt 6, 8 și 8 iepuri. Nimic de acolo nu răspunde la „câte mașini” ✔.

## Video: ambiguități și riscuri în comentarii
- Rămâne din runda 1: nu se spune că motocicleta are 2 roți și mașina 4. E convenția obișnuită; ecranul le poate scrie lângă desene.

## Video: răspunsul la întrebarea de final
13 mașini (și 3 motociclete). Răspunsul e unic.

## Corecturi obligatorii
Niciuna.

## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av8-`): `node av8-len.mjs 8 9 10 11 12 13 20 21` (suma coloanei Voce, fără bare și spații de margine; martor: 20 → 885, 21 → 899, ca în auditurile lor), `node av8-calc.mjs` (toate calculele de mai jos și căutarea întrebărilor deschise ale clipurilor în coloanele Voce și Ce se vede), `node av8-act.mjs` (valorile afișate de activități în toate stările), `node av8-cand.mjs` (numerele din `lectie.mjs`, din teoria caietului și de pe ecranul video-ului) și `node av8-nou.mjs` (lungimile după corecturi).
- Sc. 1–3: 12 capete, 38 de picioare: 12 · 2 = 24, 38 − 24 = 14, 14 : 2 = 7 iepuri, 12 − 7 = 5 găini ✔. Greșeala lui Zero („7 găini”) e capcana din caiet, corectată explicit în sc. 3 („Împărțirea numără schimburile”) ✔.
- Sc. 4: 7 · 4 + 5 · 2 = 28 + 10 = 38 ✔.
- Sc. 5: cei patru pași sunt cei din regula caietului ✔.
- Sc. 6–7: 9 bancnote de 5 și 10 lei, 60 de lei: 9 · 5 = 45, 60 − 45 = 15, 15 : 5 = 3 de 10 lei, 6 de 5 lei; 30 + 30 = 60 ✔. Soluție unică ✔.
- Sc. 8 (actual): 9 vehicule, 28 de roți → 9 · 2 = 18, 28 − 18 = 10, 10 : 2 = 5 mașini, 4 motociclete ✔ matematic.

## Video: lungimea vocii
- 905 caractere (132, 113, 118, 101, 111, 135, 104, 91): în 750–920 ✔. După corectură: 913 (sc. 8: 91 → 99) ✔.

## Video: condiții, terminologie, suprapuneri
- Numerele rostite = cele afișate ✔. Genul: „douăsprezece capete”, „treizeci și opt de picioare”, „două picioare”, „nouă vehicule”, „douăzeci și opt de roți” ✔.
- Suprapuneri cu exercițiile (11/30; 13/40; biciclete și triciclete 10/26, 14/33; bancnote 10/50 și 5/20; bilete; puncte) și teoria caietului (10 capete, 28 de picioare): nicio problemă identică ✔. Activitatea `ograda` (10/32 → 6 iepuri; 15/46 → 8; 14/44 → 8) ✔. Clipurile: 0 apariții ✔.
- **Problema:** întrebarea finală e, ca tip și ca răspuns, rezolvatul 2 de pe pagină („Biciclete și mașini: 12 vehicule și 34 de roți … 10 : 2 = 5 mașini”): două roți contra patru, răspunsul „5 mașini”. În plus, 5 apare în video (sc. 3–4, „cinci găini”; sc. 6–7, bancnotele de cinci lei). Corectura 1.
- Rezolvatul 3 (10 bancnote de 5 și 10 lei, 70 de lei) e același tip ca sc. 6–7, cu alte numere și alt răspuns (4 și 6, față de 3 și 6). Nu blochează.

## Video: ambiguități și riscuri în comentarii
- „Motocicletele au două roți, mașinile patru” nu e spus; e convenția obișnuită (atașul nu intră în discuție la clasa a V-a). Ecranul poate scrie „2 roți” și „4 roți” lângă desene, dacă se dorește.

## Video: răspunsul la întrebarea de final
După corectură: 16 vehicule, 58 de roți. Toate motociclete: 16 · 2 = 32 de roți; lipsesc 58 − 32 = 26; o mașină în locul unei motociclete aduce 2 roți: 26 : 2 = 13 mașini (și 3 motociclete). Proba: 13 · 4 + 3 · 2 = 52 + 6 = 58 ✔. Răspuns unic (`av8-calc.mjs` încearcă toate cele 17 împărțiri). 13 nu apare în video și nu e răspunsul vreunui rezolvat, exercițiu sau al ogrăzilor din activitate; pe pagină apare doar ca dată („13 capete”, ex. 1 v2) ✔. Capcana lui Zero ar da 13 motociclete: proba (13 · 2 + 3 · 4 = 38) o prinde.

## Corecturi obligatorii
1. Sc. 8 → același tip și același răspuns („5 mașini”) ca rezolvatul 2; 5 apare și în video → întrebarea finală cu alte numere:
   - Voce: „Acum tu: motociclete și mașini, nouă vehicule și douăzeci și opt de roți. Câte mașini sunt?” → „Acum tu: motociclete și mașini, șaisprezece vehicule și cincizeci și opt de roți. Câte mașini sunt?” (99 de caractere; vocea: 913).
   - Ce se vede: „9 vehicule, 28 de roți; mașini = ? pe galben; răspunsul (5) nu apare” → „16 vehicule, 58 de roți; mașini = ? pe galben; răspunsul (13) nu apare”.

## Video: observații (nu blochează)
1. Antetul din `video.md` va trebui să spună „runda 2” și „Vocea: 913 caractere”.
2. Întrebarea veche avea și aceleași 9 vehicule ca exercițiul 2 din caiet (biciclete și triciclete, 9 vehicule, 23 de roți); cea nouă nu.

## Istoric
- Video, runda 1 (2026-12-26): RESPINS, cu o corectură (sc. 8, alt număr de vehicule și roți, pentru că „5 mașini” e rezolvatul 2).
- Lecția, fără video: „Audit matematic: Lecția 11, Metoda falsei ipoteze (runda 2, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
- Runda 1: RESPINS. (1) În activitatea `ograda` lipsea „de” („34 picioare”). (2) Ex. 5 v2 (20 de întrebări, +5/−3, 68 de puncte → 4 greșite, 16 corecte) avea același rezultat ca ex. 7 din caiet. (3) Caseta spunea „o înmulțire, o scădere și o împărțire, în această ordine”, ceea ce e fals literal.
- Runda 2: toate trei sunt aplicate și verificate. A fost aplicată și observația 2 (ograda implicită nu mai repetă rezolvatul 2).

## Corecturile verificate
1. `pagini/lectie.js`, `ograda`: butoanele arată „${c} capete, ${p} de picioare”, iar textul „= ${L} de picioare.” ✔. Ogrăzile noi au P = 32, 46 și 44, iar L e între 20 și 60, deci „de” e corect în orice stare. „Mai lipsesc ${P − L} picioare” are cel mult 16, iar „cu ${L − P} picioare prea multe” are cel mult 14. Ambele sunt sub 20, deci fără „de” e corect ✔.
2. Ex. 5 v2: 60 de puncte → 100 − 60 = 40, 40 : 8 = 5 greșite, 15 corecte. Soluția e unică pe 0–20 ✔. Diagnosticele: 15 = corectele ✔; 40 = lipsa neîmpărțită ✔; 8 = 40 : 5 („Ai împărțit la 5”) ✔. Proba: 75 − 15 = 60 ✔. Față de caiet (72 de puncte, 4 greșite, 16 corecte), răspunsul e altul ✔.
3. Caseta: „La metoda falsei ipoteze facem întâi o înmulțire, apoi scăderi și o împărțire.” E adevărat pentru rezolvatele 1–4: prima operație e înmulțirea, apoi urmează scăderi și o împărțire ✔. Rezolvatul 5 folosește și o adunare (3 + 1). Fraza nu spune „doar”, deci nu e falsă.

## Calcule verificate
`node -e "console.log((100-60)/8,40/5,15*5-5*3); for(let g=0;g<=20;g++){if(5*(20-g)-3*g===60)console.log('greșite',g)}; for(const [C,P] of [[10,32],[15,46],[14,44]]){const k=(P-2*C)/2;console.log(C,P,'iepuri',k,'gaini',C-k,'L',2*C,4*C,'lipsa max',P-2*C,'surplus max',4*C-P)}"` →
`5 8 60`, `greșite 5`; 10/32: 6 iepuri, 4 găini, L 20–40, lipsa ≤ 12, surplusul ≤ 8; 15/46: 8 iepuri, 7 găini, L 30–60, lipsa ≤ 16, surplusul ≤ 14; 14/44: 8 iepuri, 6 găini, L 28–56, lipsa ≤ 16, surplusul ≤ 12 ✔.
- Fiecare ogradă are soluție întreagă unică între 0 și C ✔. Desenul: cel mult 15 animale, 8 pe rând, deci 2 rânduri ✔. Ramura „Exact P!” afișează (P − 2C) : 2 = k doar când L = P ✔.
- Restul (ex. 1–4, ex. 5 v1, rezolvatele 1–5, întrebările casetei) e neschimbat față de runda 1, unde a fost verificat ✔.
- Pagina: `node genereaza.mjs 11` produce un fișier identic cu `pagini/11.html` (verificat cu `cmp`, originalul pus la loc) și conține textele noi ✔.

## Suprapuneri (exerciții, caiet, activitate, casetă, rezolvate)
- Ogrăzile 10/32, 15/46 și 14/44 nu coincid cu ex. 1 (11/30, 13/40), cu rezolvatele (7/20, 12/34 la vehicule, 9/26) sau cu exercițiile din caiet (8/22) ✔.
- Ograda 10/32 are 10 capete, ca exemplul din teorie (10/28; poziția k = 4 arată 28, adică exemplul deja rezolvat). Capcana din caiet spune „4 găini și 6 iepuri ar avea 32 de picioare”, iar activitatea găsește la 10/32 tocmai 6 iepuri și 4 găini. E aceeași afirmație, deci e consecventă, și nu dă niciun exercițiu ✔.
- Ex. 5 v2 (+5/−3, 60) față de caiet (+5/−2, 72) și rezolvatul 5 (12 întrebări, +3/−1, 28) diferă ca date și ca răspuns ✔.
- Caseta (7 · 2, 6 · 4, 5 · 3, (30 − 18) : 3) nu dă niciun răspuns ✔.

## Ambiguități și riscuri în comentarii
- Ex. 5 v2: diagnosticul „15” (corectele) e și numărul de răspunsuri corecte din v1. Nu e o problemă, sunt variante separate.
- „Vlad a răspuns la toate”: ipoteza că nu există întrebări fără răspuns e spusă explicit ✔.

## Răspunsurile exercițiilor
Ex. 1: 4; 7 iepuri. Ex. 2: 6; 5 triciclete. Ex. 3: 4; 5 bancnote. Ex. 4: 6; 8 bilete de adult. Ex. 5: 3; 5 greșite. Toate sunt unice ✔.

## Observații (nu blochează)
1. Caseta trimite la „lecția 3”, care acoperă doar înmulțirea (rămâne din runda 1).
