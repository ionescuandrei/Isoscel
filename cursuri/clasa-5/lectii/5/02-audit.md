# Audit matematic: Lecția 5, Puterile, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av1-`): `node av1-len.mjs 1 … 7` (suma coloanei Voce, fără bare și spații de margine; aceeași numărătoare dă 885 la L20, ca în auditul ei) și `node av1-calc.mjs` (toate calculele de mai jos).
- Sc. 1–2: 9² = 9 · 9 = 81; varianta lui Zero 9 · 2 = 18 ✔. Capcana e cea din caiet (2³ = 2 · 3, alte numere) și e corectată explicit ✔.
- Sc. 3: aⁿ = a · a · … · a, n factori, cu exponentul cel puțin 2, ca în caiet (n ≥ 2) ✔.
- Sc. 4: 5⁴ = 625 ✔. Sc. 5: 9² = 81 de puncte în 9 rânduri a câte 9 ✔.
- Sc. 6: a¹ = a; a⁰ = 1 cu a ≠ 0 („orice număr nenul”, iar ecranul arată a ≠ 0); 23⁰ = 1 ✔.
- Sc. 7: 10⁹ = 1 000 000 000, nouă zerouri, un miliard ✔.
- Sc. 8: 3⁵ = 243 ✔.

## Video: lungimea vocii
- 852 de caractere (74, 116, 126, 97, 116, 157, 123, 43): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Termenii din caiet: bază, exponent, putere, pătrat ✔. Puterile sunt rostite corect: „nouă la puterea a doua”, „cinci la puterea a patra”, „zece la puterea a noua”, „douăzeci și trei la puterea zero”, „trei la puterea a cincea”; „puterea întâi” ✔.
- Numerele rostite = cele afișate ✔. Genul: „optzeci și unu de puncte”, „nouă rânduri a câte nouă”, „un unu urmat de nouă zerouri” ✔.
- Activitatea `patrat` (n = 1…5, doar pătrate) nu conține 3⁵ ✔. Rezolvatele (7³; 7¹, 7⁰, 0⁵; 10⁵; 49/50; 5² − 2⁴) și exercițiile (4³; 6³; 9⁰ + 9¹; 6¹ + 6⁰; 10⁴; 10⁷; 196; 225; 4² + 2⁴; 3² + 2³) nu conțin calculele din video ✔. Caietul (2⁵; 2³; 3⁴ = 81; 5⁰ + 5¹ + 5²; 2⁶ − 6²; 10³; 10⁶) nici el ✔.
- Clipul 014 (întrebarea 2³): video-ul nu folosește 2³ nicăieri; capcana are aceeași idee (bază ori exponent), dar cu 9² ✔. Clipul 015 (3² · 3 = 3³): 3⁵ nu e identic ✔ (fișierele clipului 015 nu au fost deschise).
- Întrebările deschise ale clipurilor (12 : 3 · 2; −2⁴; 2³; 3² · 3; 10% scumpire/ieftinire; 0,5 · 0,2; 0,6 vs 0,61; 8 : 1/4; 1/2 + 1/4): 0 apariții în voce și pe ecran ✔.

## Video: ambiguități și riscuri în comentarii
- Sc. 6: „orice număr la puterea întâi e chiar numărul” include și 0¹ = 0. Adevărat.
- 9² = 81 apare în sc. 2 și în sc. 5; caietul are 3⁴ = 81 la exerciții. Alt calcul, același rezultat. Acceptabil.

## Video: răspunsul la întrebarea de final
3⁵ = 3 · 3 · 3 · 3 · 3 = 243. Răspuns unic; nu apare pe ecran, în voce sau pe pagina lecției 5.

## Video: observații (nu blochează)
1. Pagina lecției 6 are, la ex. 3 v2, diagnosticul cheii `243`: „Ai calculat 3^5.” Se vede doar dacă elevul tastează 243 acolo și e în lecția următoare. Nu blochează.

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 5, Puterile (runda 2, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
- Runda 1: RESPINS, cu 5 corecturi. (1) Caseta făcea 3 · 3 · 3 · 3 = 81, adică ex. 2 din caiet. (2) Ex. 1 v2 (5^3 = 125) dădea ex. 5 din caiet. (3) Ex. 3 v2 (10^6) era scris textual în teorie. (4) Ex. 4 (81, 36) se reducea la lista de pătrate perfecte din teorie. (5) Activitatea afișa „1 rânduri a câte 1 puncte”.
- Runda 2: toate cele 5 corecturi sunt aplicate. Au fost preluate și observațiile 1 (rezolvatul 1 nu mai trece prin 81) și 2 (cuvântul „cub” a dispărut).

## Calcule verificate
`node -e "console.log(3*3*3, 7**3, 7*7, 49*7, 6**3, 6*3, 6+3, 6*6, 36*6, 10**7, 7*10)"` → `27 343 49 343 216 18 9 36 216 10000000 70` ✔
`node -e "console.log([180,196,200,210,220,225,240,250].filter(n=>Number.isInteger(Math.sqrt(n))), 13*13, 14*14, 15*15, 16*16)"` → `[196, 225] 169 196 225 256` ✔
- Caseta: 3 · 3 = 9, apoi 9 · 3 = 27 ✔. Întrebările: 2 · 2 · 2 = 8, 6 · 6 = 36, 10 · 10 · 10 = 1 000 ✔.
- Rezolvatul 1: 7^3 = 7 · 7 · 7, cu 7 · 7 = 49 și 49 · 7 = 343 ✔. Nu mai trece prin 81 ✔.
- Ex. 1 v2: 6^3 = 216, cu pasul 36 · 6 = 216 ✔. Diagnosticele: 18 = 6 · 3 (baza înmulțită cu exponentul), 9 = 6 + 3, 36 = 6 · 6 (doar doi factori). Fiecare descrie exact greșeala ✔.
- Ex. 3 v2: 10^7 = 10 000 000 („un 1 urmat de 7 zerouri: zece milioane”) ✔. Diagnosticele: 70 = 10 · 7 ✔, iar 1 000 000 are 6 zerouri ✔. Teoria arată doar 10^3 și 10^6, deci nu dă răspunsul ✔.
- Ex. 4: la fiecare variantă e corectă exact o opțiune (196 = 14^2, 225 = 15^2) ✔. Diagnosticele sunt corecte: 169 < 180 < 196; 196 < 200, 210, 220 < 225; 225 < 240, 250 < 256 ✔. Cheile din `w` acoperă toate opțiunile greșite, iar `z` (200, 250) e printre ele ✔. Lista din teorie se oprește la 100, deci nu le conține ✔.
- Celelalte calcule (rezolvatele 2–5, ex. 1 v1, ex. 2, ex. 3 v1, ex. 5) sunt neschimbate și au fost verificate în runda 1 ✔.
- Pagina: `node genereaza.mjs 5` iese cu codul 0 și produce un fișier identic cu `pagini/5.html` (`cmp`, originalul pus la loc). Cuvântul „cub” nu mai apare (`grep`) ✔.

## Activitatea `patrat` (n = 1…5)
- La n = 1: „1 rând a câte 1 punct: 1^2 = 1 · 1 = 1” ✔. La n ≥ 2: „n rânduri a câte n puncte” ✔. Valorile 1, 4, 9, 16, 25 sunt corecte ✔.

## Suprapuneri cu caietul (cap1.mjs, lecția 5: 7^4; 3^4 = 81; 31; 28; 5^3; 64 și 121; 144 < 150 < 169; 2^8 = 256; 2^6 = 64 de straturi)
- 27, 343, 216, 10^7, 196 și 225 nu sunt răspunsuri din caiet ✔.
- Caseta (3^3 = 27) e un pas parțial spre 3^4 = 81. Nu dă răspunsul ✔.

## Condiții și terminologie
- a^0 = 1 doar pentru a ≠ 0 („orice număr nenul”), iar 0^0 e declarat fără sens ✔. „Pătrat perfect” = pătratul unui număr natural ✔.

## Răspunsurile exercițiilor
Ex. 1: 64; 216. Ex. 2: 10; 7. Ex. 3: 10 000; 10 000 000. Ex. 4: 196; 225. Ex. 5: 32; 17. Toate sunt unice ✔.

## Observații (nu blochează)
1. Ex. 4 v1, diagnosticul la 180: „13 · 13 = 169 …” dă jumătate din ex. 7 din caiet (144 < 150 < 169). Apare doar la răspunsul greșit 180. Dacă vreți să fie curat: „14 · 14 = 196 trece de 180, iar 13 · 13 e mai mic decât 180: 180 e între ele, deci nu este pătrat perfect.”
2. Caseta, întrebarea „Cât face 6 · 6?” (36) e un pas din ex. 4 din caiet (2^6 − 6^2). E un pas parțial.
3. Ex. 5 v1, diagnosticul la 16: 16 poate veni și din calculul unei singure puteri (4^2 sau 2^4), nu doar din 4 · 2 + 2 · 4. Mesajul arată oricum calculul corect.
4. Punctele activității sunt galbene. Albastrul ar fi mai consecvent cu figura din caiet (rămasă din runda 1).
