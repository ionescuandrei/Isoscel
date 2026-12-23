# Audit matematic: Lecția 4, Împărțirea exactă și cu rest (runda 2, 2026-12-23)
VERDICT: APROBAT

## Istoric
- Runda 1: RESPINS. Ex. 2 („Zeroul din cât”) trimitea la rezolvatul 2 (852 : 6 = 142), care nu avea niciun 0 în cât. Tehnica nu era arătată nicăieri înainte.
- Runda 2: rezolvatul 2 este acum 749 : 7 = 107, cu zeroul din cât explicat. Corectura e aplicată. Au fost preluate și observațiile 1 (caseta fără „multiplu”) și 2 (activitatea are acum și împărțiri exacte).

## Calcule verificate
- Rezolvatul 2: `node -e "console.log(749/7, 7*107, Math.floor(74/7), 49/7)"` → `107 749 10 7` ✔. Pașii sunt corecți: 7 : 7 = 1, rest 0. Apoi se coboară 4, iar 7 nu încape în 4, deci 0 la cât. Apoi se coboară 9: 49 : 7 = 7, rest 0. Proba: 7 · 107 = 749 ✔. Indiciul de la ex. 2 („… Vezi exercițiul rezolvat 2.”) se potrivește acum cu modelul ✔.
- Rezolvatul 3 (1 000 : 7 = 142, rest 6) rămâne singurul cu câtul 142, deci coincidența dispare ✔.
- Caseta: „Care este cel mai mare număr din tabla lui 7 mai mic decât 30?” → 28 = 7 · 4, iar 7 · 5 = 35 > 30 ✔. Cuvântul „multiplu” nu mai apare pe pagină (`grep`) ✔.
- Celelalte calcule (rezolvatele 1, 3, 4, 5 și ex. 1–5 cu diagnosticele) sunt neschimbate față de runda 1, unde au fost verificate ✔.
- Pagina: `node genereaza.mjs 4` (cu verificările `ok`) iese cu codul 0 și produce un fișier identic cu `pagini/4.html` (`cmp`, originalul pus la loc) ✔.

## Activitatea `grupe` (deîmpărțiții 17, 22, 24, 31; împărțitorii 3, 4, 5, 6)
`node -e "for(const d of [17,22,24,31])console.log(d,[3,4,5,6].map(i=>Math.floor(d/i)+'r'+d%i).join(' '))"` →
`17: 5r2 4r1 3r2 2r5` · `22: 7r1 5r2 4r2 3r4` · `24: 8r0 6r0 4r4 4r0` · `31: 10r1 7r3 6r1 5r1` ✔.
- Împărțirile exacte apar acum: 24 : 3, 24 : 4, 24 : 6. Ramura „restul 0 (nicio bilă rămasă)” e accesibilă și corectă, iar „Restul 0 e mai mic decât i” e adevărat ✔.
- Gramatica: r = 1 → „bila roșie”, r ≥ 2 → „bilele roșii”, r = 0 → „nicio bilă rămasă” ✔.
- Desenul: lățimea maximă e 20 + 5 · 30 + 9 = 179 < 200. Înălțimea crește cu viewBox-ul (cel mult 11 rânduri, la 31 : 3) ✔.
- Suprapuneri: niciuna dintre cele 16 combinații nu e un exercițiu, un rezolvat sau un exercițiu din caiet (47 : 6, 58 : 9, 624 : 6, 816 : 8, 92 : 8, 150 : 12, 29 : 6, 749 : 7, 1 000 : 7, 75 : 6, 14 : 4, 23 : 5, 59 : 7, 157 : 12, 936 : 8). La împărțitorul 5, resturile arătate sunt 2, 2, 4, 1. Restul 3 (răspunsul de la ex. 4 v1) nu apare. La împărțitorul 4 nu apare niciun cât egal cu restul (ex. 8 din caiet) ✔.

## Suprapuneri (rezolvate, casete, exerciții, caiet)
- 749 și 107 nu apar în caiet (cap1.mjs, lecția 4) și nici în exerciții ✔. Restul verificării din runda 1 rămâne valabil ✔.

## Condiții și cazuri particulare
- Toți împărțitorii sunt nenuli, iar R < Î peste tot ✔. Câtul și restul sunt unice ✔.

## Răspunsurile exercițiilor
Ex. 1: 5; 4. Ex. 2: 104; 102. Ex. 3: 95; 105. Ex. 4: 3; 7. Ex. 5: 12 bărci; 13 cofraje. Toate sunt unice ✔.

## Observații (nu blochează)
1. Caseta („6 · 7 = 42, … 42 : 6 = 7”) dă primul pas din ex. 1 v1 (47 : 6). E doar un pas parțial (rămasă din runda 1).
2. Rezolvatul 5 și ex. 5 v2 au același răspuns (13). Problemele sunt diferite, deci e acceptabil.
