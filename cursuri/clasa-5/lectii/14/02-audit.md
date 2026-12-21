# Audit matematic: Lecția 14, Ce este o fracție. Procente (runda 2, 2026-12-21)
VERDICT: APROBAT

Runda 1 a fost respinsă pentru o frază falsă din `lectie.js` (fracția echivalentă). Fraza e corectată. În runda 2 am verificat doar modificările; restul rămâne valabil din runda 1.

## Modificările din runda 2
- `lectie.js`, fracția echivalentă: „Scrie-o fără să înmulțești sau să împarți sus și jos: jos pui totalul, sus partea cerută.” ✔ Adevărat și la bară, și la probleme; nu mai trimite la numerele din enunț.
- `lectie.js`, validare (regulile rulate separat în Node): 2/3,5, 0,4/0,7 și -4/-7 → mesajul despre numere naturale; 4/0 și 0/0 → mesajul despre numitorul 0; 0/7 trece la verificare și e greșit, corect. Aceste mesaje nu se socotesc greșeli ✔
- Ex. 3: „Ai folosit scrierea cu virgulă.” ✔
- Ex. 5: „Merge, dar nu este cel mai mare.” pentru 0, 1, 2 (n + 2 = 2, 3, 4 < 6) și 0, 1, 2, 3 (n + 3 = 3, 4, 5, 6 < 8) ✔ Toate valorile bune, în afară de maxim, sunt acoperite; răspunsurile corecte 3 și 4 nu sunt printre ele.
- Video, scenele 7 și 8: a doua pizza tăiată tot în 8 felii egale, „într-o sută”, „înseamnă 25 la sută” ✔
- Video, scena 9: 12 - 5 = 7, deci 7/12; desenul cu 5 roșii și 7 gri se potrivește ✔
- `pagini/14.html` conține textele noi ✔

## Calcule verificate
Verificate cu un script Node care importă `lectie.mjs` și reproduce regulile din `verifica()`, plus calcul separat mai jos.

| Ex. | Răspuns | Verificare |
|---|---|---|
| 1.1 | 4/7 | 4 colorate + 3 albe = 7 ✔ (desenul: `bar(7, 4)`) |
| 1.2 | 5/9 | 5 colorate + 4 albe = 9 ✔ (desenul: `bar(9, 5)`) |
| 2.1 | supraunitară | 9 > 8 ✔ |
| 2.2 | subunitară | 6 < 11 ✔ |
| 3.1 | 9% | 9/100 = 9% ✔ |
| 3.2 | 7% | 7/100 = 7% ✔ |
| 4.1 | 13/28 | 28 - 15 = 13 ✔ |
| 4.2 | 14/25 | 25 - 11 = 14 ✔ |
| 5.1 | 3 | n + 2 < 6 → n din {0, 1, 2, 3}, maximul 3 ✔ |
| 5.2 | 4 | n + 3 < 8 → n din {0, 1, 2, 3, 4}, maximul 4 ✔ |

`node -e "console.log([...Array(50).keys()].filter(n=>(n+2)/6<1),[...Array(50).keys()].filter(n=>(n+3)/8<1))"` → `[0,1,2,3] [0,1,2,3,4]`

## Diagnosticul greșelilor
| Ex. | Răspuns greșit → cauza | Verdict |
|---|---|---|
| 1 | 4/3, 5/4 → colorate / albe | ✔ |
| 1 | 3/7, 4/9 → partea albă (7 - 4 = 3; 9 - 5 = 4) | ✔ |
| 1 | 7/4, 9/5 → fracția răsturnată | ✔ |
| 2 | „subunitară” / „supraunitară” inversate; „echiunitară” | ✔ definițiile date sunt corecte |
| 3 | 90, 70 → 90, respectiv 70 de sutimi | ✔ |
| 3 | 91, 93 → 100 - 9, 100 - 7 | ✔ |
| 3 | 0,09; 0,07 → scriere zecimală (virgula este acceptată) | ✔ |
| 4 | 15/28, 11/25 → fetele, merele | ✔ |
| 4 | 13/15, 14/11 → parte / cealaltă parte | ✔ |
| 4 | 28/13, 25/14 → fracția răsturnată | ✔ |
| 5 | 4, 5 → se obține 6/6, 8/8 (egalitate admisă) | ✔ |
| 5 | 5, 7 → n < 6, n < 8 (fără + 2, + 3). Mesajul e bun și pentru copilul care se oprește la n + 2 = 5 | ✔ |

Nicio explicație nu scrie răspunsul final. La fracțiile răsturnate, „în ordine inversă” îl lasă foarte aproape, dar copilul face singur pasul.

## Condiții și cazuri particulare
- Pizza, toate valorile n = 2…12 și k = 0…2n: clasificarea și numărul de felii colorate sunt corecte (0 erori).
  - k = 0: 0/n = 0 < 1, subunitară, corect.
  - k = n: echiunitară, o pizza plină, corect.
  - k = 2n: două pizze pline, „mai mult decât o pizza”, corect.
  - Când scade n, k se limitează la 2n. Numitorul nu poate fi 0 sau 1.
- Fracții echivalente: toate cele patru răspunsuri sunt ireductibile. Amplificările (8/14, 26/56 etc.) sunt recunoscute și nu se socotesc greșeli, corect.
- Numitor 0 (4/0, 0/0): primește mesaj propriu și nu se socotește greșeală, corect.
- Unicitate: fiecare exercițiu are un singur răspuns corect ca valoare; exercițiul 5 cere explicit „cel mai mare număr natural”.
- n = 0 este admis ca număr natural, la fel ca în caiet („n este 0, 1, 2 sau 3”).

## Consecvența cu caietul
Definițiile (numitor, numărător, subunitară, echiunitară, supraunitară, procent), capcana și exercițiile preluate coincid cu lecția 1 din `cap2.mjs`.

## Ambiguități și riscuri în comentarii
- „Bucata mare nu e o treime?” → Corect că nu: fiind mai mare decât fiecare dintre celelalte două, este sigur mai mult de o treime.
- „0/8 e fracție subunitară?” → Da, 0 < 8 și numitorul este nenul.
- „26/56 e tot corect” → Da, are aceeași valoare; pagina cere doar scrierea directă, fără penalizare.

## Răspunsul la întrebarea de final
Video, scena 9: 12 - 5 = 7 creioane care nu sunt roșii, deci 7/12. Unic ca valoare (14/24 etc. sunt echivalente).

## Observații (nu blochează)
1. Video, scena 9, „Ce fracție din creioane nu sunt roșii?” → acord forțat („fracție… nu sunt”). Mai corect, ca în caiet: „Ce fracție din creioane reprezintă cele care nu sunt roșii?”. De schimbat înainte de generarea vocii.
