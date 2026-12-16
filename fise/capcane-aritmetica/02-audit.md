# Audit matematic: Capcane de aritmetică · Fișa 1 (versiunea: fisa.html, runda 3, 2026-12-16 14:21)
VERDICT: APROBAT

## Calcule verificate
Toate rezultatele refăcute de la zero (textul extras din HTML, neschimbat față de runda 2 în afara casetei din secțiunea 3); verificare numerică:
`node -e "const p=Math.pow; console.log(15-6+4, 15-(6+4), 20-8-5, 20-(8-5), 24/4*3, 24/(4*3), 36/6/2, 36/(6/2), 10+6*2, (10+6)*2, 30-18/3*2+1, 30-18/(3*2)+1, 100-40+10, 100-(40+10), 8-(3+2), (8-3)+2, 200*1.1*0.9, 2/200*100, 50*1.2*0.8, 100*1.1*1.1, 80*0.5*0.5, p(-4,2), -p(4,2), -p(5,2)+p(-5,2), -p(3,2)*2, p(-1,100), -p(1,100), p(-2,3), -p(2,3), -p(6,2), p(-6,2), 2*p(-3,2)-10/5*2)"`

Secțiunea 1
- a) 15 − 6 + 4 = 13 ✔ (capcana 5 ✔); b) 20 − 8 − 5 = 7 ✔ (17 ✔); c) 24 : 4 · 3 = 18 ✔ (2 ✔); d) 36 : 6 : 2 = 3 ✔ (12 ✔); e) 10 + 6 · 2 = 22 ✔ (32 ✔)
- f) 30 − 18 : 3 · 2 + 1 = 30 − 12 + 1 = 19 ✔; capcana 18 : (3 · 2) = 3, 30 − 3 + 1 = 28 ✔
- g) 100 − 40 + 10 = 70, deci Fals ✔; 50 = 100 − (40 + 10) ✔
- h) 8 − (3 + 2) = 3 ✔ (singura variantă; (8 − 3) + 2 = 7)

Secțiunea 2
- a) 200 → 220 → 198 lei; 2 lei = 1% din 200 ✔
- b) 50 → 60 → 48 lei ✔; c) 100 → 110 → 121 lei, +21% ✔; d) 80 → 40 → 20 lei ✔

Secțiunea 3
- a) (−4)² = 16 ✔; b) −4² = −16 ✔; c) −25 + 25 = 0 ✔; d) −3² · 2 = −18 ✔
- e) (−1)¹⁰⁰ = 1, −1¹⁰⁰ = −1 ✔; f) (−2)³ = −8 (baza −2), −2³ = −8 (baza 2) ✔; g) −6² = −36, deci Fals ✔
- ★ 2 · (−3)² − 10 : 5 · 2 = 18 − 4 = 14 ✔

## Condiții și cazuri particulare
- Caseta secțiunii 3, formularea nouă: „Într-un exercițiu fără paranteze, întâi se calculează puterile (ordinul III), apoi înmulțirile și împărțirile, apoi adunările și scăderile. Dacă sunt paranteze, ele se calculează primele.” Corectă și conformă manualelor (ordinul III → II → I; parantezele întâi). Generalizarea falsă din runda 2 a dispărut. E consecventă cu caseta secțiunii 1 (ordinul II, ordinul I, același ordin de la stânga la dreapta).
- Exercițiile cu paranteze nu contrazic regula. În (−4)², (−5)², (−3)² (★), (−1)¹⁰⁰ și (−2)³, paranteza conține doar baza negativă: „calcularea” ei dă chiar baza, apoi urmează puterea. În ★, ordinea din rezolvare (paranteza/puterea, apoi ordinul II de la stânga la dreapta, apoi ordinul I) e exact cea din regulă. La 3 b), d) și g) (fără paranteze), puterea se face înaintea minusului din față, în acord cu „Minusul intră în bază doar dacă e în paranteză”.
- 3 f): explicația e corectă și nu contrazice regula; coincidența vine din exponentul impar.
- Domeniul: împărțiri exacte, scăderi nenegative în secțiunea 1, procente cu rezultate întregi.
- Enunțurile cu procente sunt neambigue („noul preț”, „din prețul redus”).
- Notația: „·”, „:”, minus U+2212, exponenți superscript; fără „×”, „*”, „/”, „^”; spațiile neseparabile țin operatorii pe același rând (previzualizările 3 și 4 verificate).
- Nivelul: secțiunile 1–2 la clasele 5–6, secțiunea 3 la clasa a 6-a; nimic în afara programei.

## Ambiguități și riscuri în comentarii
- 1 c) 24 : 4 · 3 și ★ 10 : 5 · 2 au structura întrebării din clipul 004, dar alte numere; aplică regula deja prezentată în clip. Acceptabil.
- 3 f): un elev ar putea generaliza „la exponent impar minusul nu contează”. Ca valoare e adevărat, dar bazele diferă, iar explicația spune asta. Observație de stil, opțională.
- „Dacă sunt paranteze, ele se calculează primele”: un pedant ar putea întreba de parantezele imbricate (rotunde, drepte, acolade). Fișa nu are paranteze imbricate, deci regula e suficientă la acest nivel.

## Răspunsul la întrebarea de final
Fișa nu are o întrebare de final proprie. Întrebările deschise din clipuri nu sunt dezvăluite:
- 004, 12 : 3 · 2 (= 8): subexpresia nu apare nicăieri în fișă ✔
- 005, −10% apoi +10% de la 100 de lei (= 99): nu apare ✔
- 006, −2⁴ (= −16): nu apare; cel mai apropiat exercițiu e −2³ = −8 ✔
