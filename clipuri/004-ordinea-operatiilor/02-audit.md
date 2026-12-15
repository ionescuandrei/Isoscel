# Audit matematic: Cât face 8 − 3 + 2? (versiunea scriptului: runda 2)
VERDICT: APROBAT

## Calcule verificate
- Drumul corect: 8 − 3 = 5, 5 + 2 = 7, deci 8 − 3 + 2 = 7 ✔
- Drumul greșit: 3 + 2 = 5, 8 − 5 = 3 ✔
- Scena 5: 8 − 3 − 2 = 3 ✔, egal cu drumul greșit, pentru că a scădea 5 = 3 + 2 înseamnă a scădea 3 și apoi 2. Diferența 7 − 3 = 4 = 2 · 2 ✔
- Întrebarea de final: 12 : 3 = 4, 4 · 2 = 8 ✔; drumul greșit 12 : (3 · 2) = 2
- Comanda: `node -e "console.log(8-3+2, 8-(3+2), 8-3-2, 12/3*2, 12/(3*2))"` → 7 3 3 8 2
- Bugetul: 661 + 7 = 668 de caractere ✔ (sub ~720), ~47,7 s de voce ✔ (lungimile frazelor numărate cu node)

## Corecturile din runda 1, verificate
1. Scena 3: „…față de scădere, nici invers.” Prioritatea e negată acum în ambele sensuri. Nicio frază nu sugerează o ierarhie între adunare și scădere sau între înmulțire și împărțire ✔
2. Scena 6, voce și casetă: ipoteza „într-un exercițiu fără paranteze” este prezentă. Regula e adevărată și conformă cu manualele de clasa a 5-a („operațiile de același ordin se efectuează în ordinea în care sunt scrise”) ✔
3. Scena 7: „Înmulțirea și împărțirea, la fel, între ele.” Nu mai poate fi înțeleasă ca „toate patru de același ordin”. Pe ecran, perechile stau pe rânduri separate, fără legătură comună ✔

## Scurtările din scenele 4–5
- Scena 4, fără „Răspunsul este 7.”: rezultatul 7 rămâne în voce („fac 7”) și pe ecran („8 − 3 + 2 = 7”, cu marker galben). Nu se pierde nicio informație ✔
- Scena 5, „Pe drumul greșit, 2 e scăzut, nu adunat.”: rămâne adevărată. Pe drumul greșit, 2 face parte din 5, care se scade din 8, deci 2 e scăzut. Ecranul arată egalitatea adevărată 8 − 3 − 2 = 3 lângă 8 − 3 + 2 = 7, cu „− 2” și „+ 2” evidențiate, iar explicația e completă și neambiguă ✔ A dispărut „din 8”, dar ecranul îl suplinește.

## Condiții și cazuri particulare
- Numere naturale peste tot. Nicio scădere nu iese negativă, iar împărțirea 12 : 3 este exactă ✔
- Notația este conformă („−”, „+”, „·”, „:”), fără paranteze și fără înmulțire implicită. În scena 7 se folosește „→” în loc de „:” ✔
- Ordinul III (puterea) nu e pomenit. E acceptabil, pentru că clipul nu afirmă că ar exista doar două ordine.

## Ambiguități și riscuri în comentarii
- „Mulți spun 3”: nu dă nicio cifră, deci nu inventează o statistică. Opțional, „Mulți ar spune 3” (stil, nu blochează).
- Scena 8, în voce: „12 împărțit la 3 ori 2” poate fi auzit ca „12 împărțit la (3 ori 2)”. Expresia scrisă lămurește. Răspuns pregătit: „Fără paranteze, de la stânga la dreapta: 12 : 3 = 4, 4 · 2 = 8.”
- Comentarii de tip „PEMDAS: înmulțirea înaintea împărțirii”: în manualele românești, înmulțirea și împărțirea sunt de același ordin și se efectuează în ordinea scrierii. Clipul e corect.
- Observații tehnice, nu matematice: scena 6 are fix 10,0 s; timpii din tabel diferă de car./14 cu până la ~0,4 s (pauzele dintre scene), iar Agentul 8 îi recalibrează oricum după voce. Pentru scena 7 am numărat 14 cuvinte, nu 13 (neglijabil).

## Răspunsul la întrebarea de final
12 : 3 · 2 = 8. Împărțirea și înmulțirea sunt de același ordin și se efectuează în ordinea scrierii: 12 : 3 = 4, apoi 4 · 2 = 8. Răspunsul greșit tipic este 2. Răspunsul e unic în convenția școlară.
