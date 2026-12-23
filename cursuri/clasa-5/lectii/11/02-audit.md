# Audit matematic: Lecția 11, Metoda falsei ipoteze (runda 2, 2026-12-23)
VERDICT: APROBAT

## Istoric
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
