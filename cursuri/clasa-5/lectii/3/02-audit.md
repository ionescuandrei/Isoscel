# Audit matematic: Lecția 3, Înmulțirea și factorul comun, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av1-`): `node av1-len.mjs 1 … 7` (suma coloanei Voce, fără bare și spații de margine; aceeași numărătoare dă 885 la L20, ca în auditul ei) și `node av1-calc.mjs` (toate calculele de mai jos).
- Sc. 1–2: 4 · (30 + 2) = 4 · 30 + 4 · 2 = 120 + 8 = 128; varianta lui Zero 4 · 30 + 2 = 122 ✔. Capcana e cea din caiet (5 · (10 + 2) = 52, alte numere) și e corectată explicit ✔.
- Sc. 3: dreptunghiul cu 4 rânduri și 30 + 2 coloane: 4 · 30 + 4 · 2 ✔.
- Sc. 4: 13 · 45 + 13 · 55 = 13 · 100 = 1 300 ✔.
- Sc. 5: 6 · 99 = 6 · (100 − 1) = 600 − 6 = 594 ✔.
- Sc. 6: 2 · 43 · 50 = 100 · 43 = 4 300 ✔.
- Sc. 7: a · 1 = a, a · 0 = 0 ✔.
- Sc. 8: 7 · (40 + 5) = 315 ✔.

## Video: lungimea vocii
- 901 de caractere (124, 116, 116, 168, 107, 128, 81, 61): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Termenii din caiet: factor, produs, factor comun, distributivitatea („aceeași regulă, citită invers”) ✔. La scădere (sc. 5), 100 ≥ 1, deci condiția b ≥ c din caiet e respectată ✔.
- Numerele rostite = cele afișate ✔. Genul: „o bucată de treizeci de coloane și una de două” ✔.
- Activitatea `dreptunghi` (a 2–5, b 2–5, c 1–3) nu ajunge la 30 + 2 sau 40 + 5 ✔. Rezolvatele (128 · 23; 5 · 37 · 2; 6 · 104; 14 · 63 + 14 · 37; 45 · 112 − 45 · 12) și exercițiile (9 · (20 + 3); 6 · (30 + 4); 16, 29, 18, 42 ca factor comun; 12 · 15 · 4; 6 · 25 · 8) nu conțin calculele din video ✔. Caietul (5 · (10 + 2); 17 · 36 + 17 · 64; 25 · 13 · 4; 8 · 99; 7 · 102; 4 · 57 · 25) nici el ✔.
- Întrebările deschise ale clipurilor (12 : 3 · 2; −2⁴; 2³; 3² · 3; 10% scumpire/ieftinire; 0,5 · 0,2; 0,6 vs 0,61; 8 : 1/4; 1/2 + 1/4): 0 apariții în voce și pe ecran ✔.

## Video: ambiguități și riscuri în comentarii
- Sc. 5 (6 · 99) are aceeași idee ca exemplul din caiet 8 · 99, cu alt factor. Acceptabil.

## Video: răspunsul la întrebarea de final
7 · (40 + 5) = 280 + 35 = 315. Răspuns unic; nu apare pe ecran, în voce sau pe pagină.

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 3, Înmulțirea și factorul comun (runda 2, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
- Runda 1: RESPINS. Caseta de pregătire justifica 3 · 6 = 6 · 3 prin comutativitatea adunării („de aceea”), ceea ce e fals: 6 + 6 + 6 și 3 + 3 + 3 + 3 + 3 + 3 nu au aceiași termeni.
- Runda 2: caseta, p[1], spune acum „Nici ordinea factorilor nu contează: 3 · 6 = 6 · 3, pentru că 3 rânduri de câte 6 pătrățele sunt tot atâtea cât 6 rânduri de câte 3.” APROBAT.

## Corectura din runda 2, verificată
- Justificarea e corectă: un dreptunghi de 3 rânduri × 6 coloane, rotit, are 6 rânduri × 3 coloane. Numărul de pătrățele e același (18) ✔. E chiar modelul activității `dreptunghi` (a rânduri, b + c coloane), deci e coerentă cu restul lecției ✔.
- Fraza nu mai leagă faptul de comutativitatea adunării. Nu rămâne nimic de contestat ✔.
- Prima frază („3 · 6 = 6 + 6 + 6 = 18”) folosește convenția „de 3 ori 6”. Fraza nouă („3 rânduri de câte 6”) folosește aceeași convenție ✔.
- Caseta apare corect pe pagina regenerată, iar formularea veche („de aceea nici”) nu mai apare nicăieri în `pagini/3.html` ✔.

## Calcule verificate
- Caseta: `ok` = 5 + 5 + 5 + 5 === 20 && 9 · 7 === 63 && 10 · 46 === 460 → `true` ✔.
- Toate câmpurile `ok` (5 rezolvate, 10 variante) sunt `true`. Niciun răspuns corect nu apare printre diagnostice (verificat cu `node -e` și `import()` al lui `lectie.mjs`) ✔.
- Restul calculelor din runda 1 nu s-au schimbat și rămân corecte (2 944; 370; 624; 1 400; 4 500; 207; 204; 1; 47; 1 600; 2 900; 1 800; 4 200; 720; 1 200; diagnosticele 183, 184, 0, 297, 56, 100, 180, 150, 31, 39) ✔. Activitatea (48 de combinații) e neschimbată și corectă ✔.

## Suprapuneri
Nu s-au schimbat numere. Situația e ca în runda 1, fără probleme ✔. `node genereaza.mjs 3` produce un fișier identic cu `pagini/3.html` (cmp) ✔.

## Răspunsurile exercițiilor
Ex. 1: 207; 204. Ex. 2: 1; 47. Ex. 3: 1 600; 2 900. Ex. 4: 1 800; 4 200. Ex. 5: 720 de scaune; 1 200 de cărți. Toate sunt unice ✔.

## Observații (nu blochează, rămase din runda 1)
1. Caseta trimite la „lecția 2” din caiet (`lectie: 2`), dar acolo nu e înmulțirea ca adunare repetată, nici tabla înmulțirii. Mai potrivit: „cunoștințe din clasa a IV-a” sau trimiterea la teoria lecției 3.
2. Ex. 2 presupune ordinea operațiilor (înmulțirea înaintea adunării), care nu e spusă în lecție. Ar ajuta în indiciu: „Calculează întâi produsele, apoi adună.”
