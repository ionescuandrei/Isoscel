# Audit matematic: 5⁰ = 0. De ce e greșit? (versiunea scriptului: runda 1, 27.12.2026)
VERDICT: APROBAT

Făcut în sesiunea principală, nu de un subagent separat (ca la 016–018).

## Calcule verificate
- 5³ = 125 ✔; 5² = 25 ✔; 5¹ = 5 ✔; 125 : 5 = 25 ✔; 25 : 5 = 5 ✔; 5 : 5 = 1 ✔.
- Drumul greșit: 5 · 0 = 0 ✔ (calculul e corect, dar nu el dă puterea).
- Întrebarea de final: 2⁰ + 3⁰ = 1 + 1 = 2; capcana: 0.
- `node -e "console.log(5**3,5**2,5**1,5**0,125/5,25/5,5/5,5*0,2**0+3**0)"` → 125 25 5 1 25 5 1 0 2

## Condiții și cazuri particulare
- a⁰ = 1 e o convenție, valabilă pentru a ≠ 0. Condiția „diferit de 0” e în voce și pe ecran. 0⁰ nu e pomenit.
- Șirul 125, 25, 5 arată de ce convenția e potrivită: când exponentul scade cu 1, împarți la 5. Clipul nu îl numește demonstrație.
- 1 ca rezultat apare prima dată în scena 6. Exponentul 1 (5¹) apare în scena 4 și nu e răspunsul.

## Ambiguități și riscuri în comentarii
- „E doar o convenție.” → Da, aleasă ca să meargă regula: la fiecare pas în jos împarți la bază.
- „Și 0 la puterea 0?” → La școală nu se definește; de aceea spunem „diferit de 0”.
- „5 de zero ori înseamnă 0.” → 5 · 0 înseamnă 0. La putere numeri factorii, nu termenii.

## Răspunsul la întrebarea de final
2⁰ + 3⁰ = 2, unic. Capcane: 0; 1 (dacă aduni întâi bazele, 5⁰).
