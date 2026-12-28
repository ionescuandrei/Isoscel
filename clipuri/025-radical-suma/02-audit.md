# Audit matematic: √(9 + 16) = 7. De ce e greșit? (versiunea scriptului: runda 1, 28.12.2026)
VERDICT: APROBAT

Făcut în sesiunea principală, nu de un subagent separat (ca la 016–021).

## Calcule verificate (și cu node)
- √9 = 3, √16 = 4, 3 + 4 = 7 ✔ (drumul greșit)
- 9 + 16 = 25 ✔; √25 = 5, pentru că 5 ≥ 0 și 5² = 25 ✔
- 7² = 49 ≠ 25 ✔
- Întrebarea de final: √100 = 10; capcana: 6 + 8 = 14

## Condiții și cazuri particulare
- √(a + b) = √a + √b doar când a sau b e 0 (a, b ≥ 0). Clipul nu spune că cele două diferă mereu.
- √25 e doar 5, nu ±5: radicalul unui număr pozitiv e pozitiv.

## Ambiguități și riscuri în comentarii
- „Radical din 25 e și −5.” → Ecuația x² = 25 are două soluții, dar √25 este doar 5.
- „La înmulțire merge.” → Da: √(9 · 16) = 3 · 4 = 12. La adunare, nu.

## Răspunsul la întrebarea de final
10, unic. Capcana: 14.
