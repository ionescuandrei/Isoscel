# Audit matematic: Lecția 6, Reguli de calcul cu puteri, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av1-`): `node av1-len.mjs 1 … 7` (suma coloanei Voce, fără bare și spații de margine; aceeași numărătoare dă 885 la L20, ca în auditul ei) și `node av1-calc.mjs` (toate calculele de mai jos).
- Sc. 1–2: 10² + 10³ = 100 + 1 000 = 1 100 ≠ 100 000 = 10⁵ ✔. Capcana e cea din caiet (2³ + 2⁴ = 2⁷, alte numere) și e corectată explicit ✔.
- Sc. 3: 10² · 10³ = (10 · 10) · (10 · 10 · 10) = 10⁵ ✔.
- Sc. 4: 7⁹ : 7⁷ = 7² = 49 ✔; condiția „aceeași bază nenulă” e spusă (caietul: bazele nenule, m ≥ n; aici 9 ≥ 7) ✔.
- Sc. 5: (5²)⁴ = 5⁸ ✔. Sc. 6: 2⁶ · 5⁶ = 10⁶ = 1 000 000 ✔.
- Sc. 7: 25⁶ = (5²)⁶ = 5¹² < 5¹⁴ ✔.
- Sc. 8: 8³ · 8⁹ = 8¹² ✔.

## Video: lungimea vocii
- 902 de caractere (115, 85, 99, 139, 118, 107, 155, 84): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Regulile sunt cele din caiet: aduni exponenții doar la înmulțire cu aceeași bază, scazi la împărțire, înmulțești la putere la putere, grupezi bazele la același exponent ✔. Nicio generalizare falsă: sc. 7 nu enunță o regulă generală de comparare, doar compară 5¹² cu 5¹⁴ ✔.
- Puterile sunt rostite corect: „a doua”, „a treia”, „a cincea”, „a șaptea”, „a noua”, „a opta”, „a șasea”, „a douăsprezecea”, „a paisprezecea” ✔.
- Numerele rostite = cele afișate (sc. 4 rostește rezultatul 49 fără pasul 7², care e pe ecran; acceptabil) ✔.
- Activitatea `factori` (2ᵐ · 2ⁿ, m, n ≤ 5) nu conține baza 8 sau exponentul 12 ✔. Rezolvatele (3² · 3⁵; 2⁹ : 2⁴; (5²)³; 2³ · 5³; 2¹² vs 4⁵) și exercițiile (7⁴ · 7⁶; 5³ · 5⁸; 9¹⁰ : 9³; 4¹⁵ : 4⁶; (3⁴)²; (2³)⁵; 2⁵ · 5⁵; 4² · 25²; 3²⁰ vs 9⁹; 2³⁰ vs 8¹¹) nu conțin calculele din video ✔. Caietul (2³ · 2⁴; 5⁹ : 5⁷; (3²)³; 2⁴ · 5⁴; 7⁵ · 7³; 6¹¹ : 6⁴; (2⁵)⁴; 4³ · 25³) nici el ✔.
- Clipul 015 (3² · 3): nici baza 3, nici o putere cu exponentul 1 nu apar în video ✔ (fișierele clipului nu au fost deschise). Clipul 014 (2³): nu apare ✔.
- Întrebările deschise ale clipurilor (12 : 3 · 2; −2⁴; 2³; 3² · 3; 10% scumpire/ieftinire; 0,5 · 0,2; 0,6 vs 0,61; 8 : 1/4; 1/2 + 1/4): 0 apariții în voce și pe ecran ✔.

## Video: ambiguități și riscuri în comentarii
- Sc. 7: vocea nu spune explicit ce se compară („25⁶ cu 5¹⁴”); concluzia 25⁶ < 5¹⁴ reiese din frază. Ecranul nu scrie 25⁶ < 5¹⁴ ca rezultat final. Acceptabil.
- Sc. 3: „Exponenții se adună doar la înmulțire, cu aceeași bază” → corect; la 2⁶ · 5⁶ (sc. 6) exponenții nu se adună, iar video-ul o arată.

## Video: răspunsul la întrebarea de final
8³ · 8⁹ = 8³⁺⁹ = 8¹². Răspuns unic; nu apare pe ecran, în voce sau pe pagină.

## Video: observații (nu blochează)
1. Sc. 7 folosește 5¹⁴, care apare și în caiet (ex. „Compară 5¹⁴ și 5¹⁷”), în alt calcul. Nu blochează.
2. Sc. 7: dacă se vrea mai clar, ecranul poate termina cu „deci 25⁶ < 5¹⁴”.

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 6, Reguli de calcul cu puteri (runda 1, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat.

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
