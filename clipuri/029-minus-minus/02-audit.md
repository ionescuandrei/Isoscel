# Audit matematic: 3 − (−2) = 1. De ce e greșit? (versiunea scriptului: runda 1, 30.12.2026)
VERDICT: APROBAT

Făcut în sesiunea principală, nu de un subagent separat (ca la 016–025).

## Calcule verificate (și cu node)
- 3 − 2 = 1 ✔ (drumul greșit)
- a − b e deplasarea de la b la a: de la −2 la 3 sunt 5 pași spre dreapta, deci 3 − (−2) = 5 ✔
- a − b = a + (−b): 3 − (−2) = 3 + 2 = 5 ✔
- Întrebarea de final: 4 + 3 = 7; capcana: 1

## Condiții și cazuri particulare
- Numărul de pași dă direct diferența aici pentru că 3 > −2. Dacă b > a, diferența e negativă.

## Ambiguități și riscuri în comentarii
- „Minus cu minus dă plus.” → Aici da, pentru că scazi un număr negativ. Dar −3 − 2 = −5, nu +5.

## Răspunsul la întrebarea de final
7, unic. Capcana: 1.
