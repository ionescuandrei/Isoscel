# Audit matematic: Lecția 2, Adunarea și scăderea, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av1-`): `node av1-len.mjs 1 … 7` (suma coloanei Voce, fără bare și spații de margine; aceeași numărătoare dă 885 la L20, ca în auditul ei) și `node av1-calc.mjs` (toate calculele de mai jos).
- Sc. 1–3: x − 35 = 60 → x = 60 + 35 = 95; proba 95 − 35 = 60 ✔. Varianta lui Zero (25) nu trece proba: 25 < 35 ✔. Capcana e reală (este greșeala `z` de la ex. 4, „Ai scăzut”) și e corectată explicit ✔.
- Sc. 4: x + 40 = 110 → x = 70 ✔. Sc. 5: 90 − x = 25 → x = 65 ✔.
- Sc. 6: (46 + 54) + (29 + 71) = 100 + 100 = 200 ✔.
- Sc. 7: 1 + 2 + … + 100 = 50 · 101 = 5 050 ✔ (suma calculată și direct în node).
- Sc. 8: x − 57 = 26 → x = 83 ✔.

## Video: lungimea vocii
- 909 de caractere (129, 90, 99, 124, 124, 158, 106, 79): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Termenii din caiet: termen, sumă, descăzut, scăzător, diferență ✔. Regulile sunt cele din caiet („descăzutul e diferența plus scăzătorul”, „scazi din sumă celălalt termen”, „scazi diferența din descăzut”) ✔.
- Sc. 2: „din douăzeci și cinci nu poți scădea treizeci și cinci” e adevărat la numerele naturale, singurele din capitol; caietul spune același lucru ✔.
- Numerele rostite = cele afișate ✔. Genul: „cincizeci de perechi”, „o sută unu”, „cinci mii cincizeci” ✔.
- Activitatea `gauss` (n = 4, 5, 6, 8, 10), rezolvatele (x + 156 = 400; x − 45 = 120; 1 + … + 20; 125 + 39 + 75 + 61) și exercițiile (x − 168 = 257; x − 279 = 321; 800 − x; 1 000 − x; x + 247; x + 385) nu conțin ecuațiile sau sumele din video ✔. Caietul (x ∓ 28, 75; 37 + 85 + 63 + 15; x − 134 = 266; 1 + … + 10; 1 + … + 40) nici el ✔.
- Întrebările deschise ale clipurilor (12 : 3 · 2; −2⁴; 2³; 3² · 3; 10% scumpire/ieftinire; 0,5 · 0,2; 0,6 vs 0,61; 8 : 1/4; 1/2 + 1/4): 0 apariții în voce și pe ecran ✔.

## Video: ambiguități și riscuri în comentarii
- Sc. 7: suma lui Gauss se aplică de la 1 la 100 (număr par de termeni, deci 50 de perechi). Corect pentru exemplul dat.

## Video: răspunsul la întrebarea de final
x − 57 = 26 → x = 26 + 57 = 83 (proba 83 − 57 = 26). Răspuns unic; nu apare pe ecran, în voce sau pe pagină.

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 2, Adunarea și scăderea (runda 2, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
- Runda 1: RESPINS. Ex. 4 v1 (x − 156 = 244, răspuns 400) era dat gata de proba rezolvatului 4 a) („244 + 156 = 400”).
- Runda 2: ex. 4 v1 a devenit „Află x: x − 168 = 257.”, cu r 425 și z 89. Corectura e verificată mai jos. APROBAT.

## Corectura din runda 2, verificată
- `node -e "console.log(257+168,257-168,425-168)"` → `425 89 257` ✔.
- Pașii: x = 257 + 168 = 425; proba 425 − 168 = 257 ✔. Câmpul `ok` e `true` ✔.
- Diagnosticul `89`: 257 − 168 = 89, adică elevul a scăzut în loc să adune. „Ai scăzut. Descăzutul se află prin adunare: diferența plus scăzătorul, 257 + 168.” descrie exact greșeala ✔.
- Indiciul („Descăzutul se află adunând diferența cu scăzătorul. Vezi exercițiul rezolvat 4.”) trimite acum la metodă, nu la răspuns: rezolvatul 4 are 400 − 156 = 244 și 120 + 45 = 165, fără 168, 257 sau 425 ✔.

## Suprapuneri
- Am căutat 168, 257 și 425 în lecțiile 1–13 și în caiet (`fise/caiet-clasa-5/cap1.mjs`). 168 apare doar în contexte fără legătură (lecția 9: 7 cărți costă 168 de lei; caiet: problema cu curierul, unde 168 e un dat), iar 257 și 425 nu apar. Caietul (x − 134 = 266 → 400) nu e atins ✔.
- Răspunsul 425 nu coincide cu alte răspunsuri din lecție (435 la ex. 5 v1 e alt număr, din alt calcul) ✔.
- Restul suprapunerilor sunt ca în runda 1, fără probleme ✔. `node genereaza.mjs 2` produce un fișier identic cu `pagini/2.html` (cmp) ✔.

## Calcule verificate
- Toate câmpurile `ok` (5 rezolvate, 10 variante, caseta) sunt `true`. Niciun răspuns corect nu apare printre diagnostice ✔.
- Restul calculelor și al diagnosticelor din runda 1 nu s-au schimbat și rămân corecte (5 244; 2 725; 300; 244; 165; 210; 9 223; 8 252; 4 632; 3 545; 353; 517; 600; 435; 544; diagnosticele 8113, 7142, 5368, 4455, 447, 683, 847, 1287, 1165, 1456, 42) ✔.
- Activitatea `gauss` (n = 4, 5, 6, 8, 10) e neschimbată și corectă ✔.

## Ambiguități și riscuri în comentarii
- Ex. 4 v1: o greșeală frecventă la 257 + 168 este uitarea transportului (rezultatul 315). Nu are diagnostic, dar asta nu e o eroare.

## Răspunsurile exercițiilor
Ex. 1: 9 223; 8 252. Ex. 2: 4 632; 3 545. Ex. 3: 353; 517. Ex. 4: 425; 600. Ex. 5: 435; 544. Toate sunt unice ✔.

## Observații (nu blochează)
1. Caseta: „Câte zeci are numărul 340?” poate fi citit ca „ce cifră e pe locul zecilor” (4). Mai sigur: „Câte zeci sunt, în total, în 340?” (neschimbat din runda 1).
2. „10 unități fac… o zece”: corect; manualele scriu mai des „1 zece”. E o chestiune de stil.
3. Opțional, la ex. 4 v1, un diagnostic `315`: „Ai uitat transportul: 7 + 8 = 15, scrii 5 și duci 1.”
