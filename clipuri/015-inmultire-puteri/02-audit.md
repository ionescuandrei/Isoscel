# Audit matematic: 2² · 2³ = 2⁶. De ce e greșit? (versiunea scriptului: runda 1, 26.12.2026)
VERDICT: APROBAT

Notă: auditul a fost făcut în aceeași sesiune cu scriptul, nu de subagentul `auditor-matematic` (nu era încărcat). Calculele sunt refăcute cu node.

## Calcule verificate
- 2² · 2³ = 4 · 8 = 32 = 2⁵ = 2 · 2 · 2 · 2 · 2 ✔; 2⁶ = 64, deci egalitatea din hook e falsă ✔ (`node`: 32 32 64)
- 2 · 3 = 6 (scena 2) e o egalitate adevărată; greșită e folosirea ei la exponenți ✔
- 2 factori + 3 factori = 5 factori ✔; 2²⁺³ = 2⁵ ✔
- 3² · 3 = 27 = 3³ ✔

## Condiții și cazuri particulare
- Regula e enunțată cu ambele condiții: „înmulțești” și „aceeași bază” ✔
- Gruparea factorilor într-un singur șir folosește asociativitatea înmulțirii ✔
- „Pare logic” spune că greșeala e tentantă, nu că e corectă ✔
- 2² · 2² ar da 2⁴ și prin adunare, și prin înmulțirea exponenților; exemplul 2 și 3 evită coincidența ✔
- Programa clasei a V-a: regulile de calcul cu puteri ✔

## Ambiguități și riscuri în comentarii
- „E 32, nu 2⁵.” → Sunt același număr.
- „Și 2² + 2³?” → Regula e doar pentru înmulțire; 4 + 8 = 12.
- „Exponenții se înmulțesc!” → Da, la puterea unei puteri: (2²)³ = 2⁶.

## Răspunsul la întrebarea de final
3² · 3 = 3³ = 27 (3 = 3¹). Capcana: 3² = 9. Se acceptă și „27”, și „3³”.
Răspunsul (2⁵, 32, „cinci factori”) nu apare înainte de numărătoarea din scena 6.
