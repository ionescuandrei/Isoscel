# Audit matematic: Lecția 6, Reguli de calcul cu puteri (runda 1, 2026-12-23)
VERDICT: APROBAT

## Calcule verificate
`node -e "const B=BigInt;console.log(3**2*3**5===3**7,2**9/2**4,(5**2)**3===5**6,2**3*5**3,4**5===2**10&&2**12>4**5,7**4*7**6===7**10,9n**10n/9n**3n===9n**7n,15-6,(3**4)**2===3**8,4**2,(2**3)**5===2**15,3**5,2n**5n*5n**5n,4**2*25**2,3n**20n>9n**9n,9n**9n===3n**18n,2n**30n<8n**11n)"` → toate `true`, plus `32 1000 9 16 243 100000n 10000` ✔ (comparațiile mari sunt făcute cu BigInt).
- Rezolvatele 1–5: 3^7, 2^5 = 32, 5^6, (2 · 5)^3 = 1 000, 4^5 = 2^10 < 2^12 ✔. Ordinea pașilor e corectă: rezolvatul 5 folosește putere la putere (rezolvatul 3) și precizează „baza mai mare decât 1” ✔.
- Ex. 1: 10 și 11. Diagnosticul 24 (4 · 6 = 3 · 8 = 24, adică exponenții înmulțiți) ✔.
- Ex. 2: 7 și 9. Diagnosticele 13 și 21 (exponenții adunați) ✔. Condiția m ≥ n din teorie e respectată ✔.
- Ex. 3: 8 și 15. Diagnosticele: 6 = 4 + 2 și 8 = 3 + 5 (exponenții adunați) ✔. 16 = 4^2 și 243 = 3^5 (exponentul din interior ridicat la puterea celui de afară) ✔.
- Ex. 4: 100 000 și 10 000. Diagnosticele: 10 = 2 · 5 ✔, 100 = 4 · 25 ✔, 200 = 100 · 2 ✔.
- Ex. 5 („alege”): 3^20 > 9^9 = 3^18 și 2^30 < 8^11 = 2^33. Exact o variantă corectă din {<, =, >} ✔.
- Indiciile trimit la rezolvatele 1–5, în ordine, și se potrivesc ✔.
- Caseta: 3^3 = 27, 5^4 = 5 · 5 · 5 · 5, 8^0 = 1. Trimiterea la lecția 5 e corectă ✔.
- Pagina: `node genereaza.mjs 6` produce un fișier identic cu `pagini/6.html` ✔.

## Activitatea `factori` (m, n = 1…5, 25 de combinații)
- Textul „m factor/factori și încă n, în total m + n”: „1 factor” la m = 1, „factori” la m ≥ 2 ✔. „Și încă 1” e corect ✔. Valorile 2^(m+n) merg de la 4 la 1 024 și sunt formatate cu `nr` ✔. Cel mai lung rând (10 pătrățele) ajunge la 389 < 400 ✔.
- Nu dă niciun exercițiu interactiv, pentru că exercițiile au bazele 7, 5, 9, 4, 3 sau sunt cu împărțire, putere la putere ori produs. Din caiet, m = 3 și n = 4 reproduce exemplul din teorie, care e deja rezolvat acolo. Combinațiile cu m + n = 5 arată 2^5 = 32, un pas parțial din jocul „Războiul puterilor” ✔ (acceptabil).

## Suprapuneri cu caietul (cap1.mjs, lecția 6)
- Exercițiile din caiet (7^5 · 7^3, 6^11 : 6^4, (2^5)^4, 3^10 : 3^8 + 2^0, 4^3 · 25^3, 5^14/5^17, 8^9/11^9, 8^4 · 4^5 : 2^7, 4^15/3^20) nu coincid cu niciun rezolvat sau exercițiu interactiv ✔.

## Enunțul „7^4 · 7^6 = 7^{?} Scrie exponentul.”
Pe pagină apare ca „7⁴ · 7⁶ = 7^? Scrie exponentul.”, cu semnul întrebării ca exponent. Câmpul e numeric, deci răspunsul „10” e singurul acceptat. Enunțul e clar: elevul vede ce lipsește și știe ce scrie. Nu blochează (vezi observația 1).

## Condiții și terminologie
- Bazele sunt nenule, iar la împărțire m ≥ n ✔. Comparația după exponent apare doar cu baza > 1 ✔.

## Răspunsurile exercițiilor
Ex. 1: 10; 11. Ex. 2: 7; 9. Ex. 3: 8; 15. Ex. 4: 100 000; 10 000. Ex. 5: >; <. Toate sunt unice ✔.

## Observații (nu blochează)
1. Enunțurile cu „= 7^{?} Scrie exponentul.”: semnul întrebării ca exponent, urmat direct de „Scrie”, se poate citi ca o întrebare neterminată. Mai clar: „Completează exponentul: 7^4 · 7^6 = 7^{?}”, sau „… = 7^{?}. Scrie doar exponentul.”. Un elev ar putea scrie „7^10”, iar câmpul numeric l-ar respinge.
2. Ex. 4 v2 (4^2 · 25^2) folosește aceleași baze, 4 și 25, ca ex. 5 din caiet (4^3 · 25^3). Răspunsul diferă, dar pasul cheie 4 · 25 = 100 e același. De exemplu, 20^2 · 5^2 = 100^2 = 10 000 ar păstra diagnosticele 100 și 200.
3. Ex. 5 v2 (2^30 și 8^11): teoria de pe pagină arată „2^30 = (2^3)^10 = 8^10”, de unde 8^11 > 2^30 iese imediat. De exemplu, 2^35 și 8^11 (= 2^33, deci >) ar evita asta, dar diagnosticele trebuie inversate.
4. Ex. 4 v1, diagnosticul 1000: „(2 · 5)^5 = 10^5, adică un 1 urmat de **5** zerouri.” arată ce e corect, dar nu numește greșeala. Mai bine: „Ai scris doar 3 zerouri. (2 · 5)^5 = 10^5: un 1 urmat de 5 zerouri.” Merită și un diagnostic pentru 50 (10 · 5).
