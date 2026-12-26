# Audit matematic: Lecția 8, Ordinea operațiilor și parantezele, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av8-`): `node av8-len.mjs 8 9 10 11 12 13 20 21` (suma coloanei Voce, fără bare și spații de margine; martor: 20 → 885, 21 → 899, ca în auditurile lor), `node av8-calc.mjs` (toate calculele de mai jos și căutarea întrebărilor deschise ale clipurilor în coloanele Voce și Ce se vede), `node av8-act.mjs` (valorile afișate de activități în toate stările), `node av8-cand.mjs` (numerele din `lectie.mjs`, din teoria caietului și de pe ecranul video-ului) și `node av8-nou.mjs` (lungimile după corecturi).
- Sc. 1–2: 2 + 3 · 4 = 2 + 12 = 14; greșeala lui Zero, (2 + 3) · 4 = 20 ✔. Capcana e cea din caiet (cap1, lecția 8) și e corectată explicit în sc. 2 ✔.
- Sc. 3: ordinea (puteri; înmulțiri și împărțiri; adunări și scăderi) e cea din regula caietului ✔.
- Sc. 4: 25 − 5 + 4 = 20 + 4 = 24; greșit 25 − (5 + 4) = 16 ✔.
- Sc. 5: 60 − 2 · 5² = 60 − 2 · 25 = 60 − 50 = 10 ✔; vocea spune explicit „Puterea e doar a lui cinci”, deci „doi ori cinci la pătrat” nu poate fi auzit ca (2 · 5)² ✔.
- Sc. 6: 8 − 3 + 1 = 6; 8 − (3 + 1) = 4 ✔.
- Sc. 7: rotunde, pătrate, acolade, dinspre interior ✔ (ca în caiet).
- Sc. 8: 60 − 3 · (5 + 4) = 60 − 27 = 33 ✔; greșeala tipică (60 − 3) · 9 = 513.

## Video: lungimea vocii
- 902 caractere (114, 96, 107, 142, 136, 134, 106, 67): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Numerele rostite = cele afișate în fiecare scenă ✔. Terminologia caietului: „puterile”, „înmulțirile și împărțirile”, „paranteze rotunde, pătrate, acolade” ✔.
- Regula „de la stânga la dreapta” e spusă pentru operațiile de același nivel, nu pentru toate operațiile ✔.
- Suprapuneri: rezolvatele (5 + 6 · 4; 40 − 15 + 3; 48 : 6 · 2; 3 · 2³ − 5; 60 − [4 · (7 − 2) + 9]), exercițiile (15 + 5 · 3; 50 − 4 · 8; 36 − 16 + 4; 72 − 30 + 8; 36 : 4 · 3; 60 : 5 · 2; 2 + 3² · 2; 40 − 2⁴ : 2; cele două cu paranteze pătrate), activitatea `ordine` (7 + 2 · 5; (7 + 2) · 5; 45 − 2² · 7; 20 : 4 · 3 − 1) și teoria caietului (50 − 4 · 3²; 30 − 12 + 5; 2 · {40 − [3 · (2 + 5) + 9]}): niciun calcul identic cu video-ul ✔. Întrebările deschise ale clipurilor: 0 apariții (nici 12 : 3 · 2, nici 2³, nici 3² · 3) ✔.
- 33 nu apare în video, în `lectie.mjs`, în activitate sau în teoria caietului ✔.

## Video: ambiguități și riscuri în comentarii
- „Aceeași treaptă” (sc. 4) nu e cuvântul caietului, care spune „în ordinea în care apar, de la stânga la dreapta” pentru fiecare grupă. Se înțelege din sc. 3 (cele trei pastile). Vezi observația 1.

## Video: răspunsul la întrebarea de final
60 − 3 · (5 + 4) = 60 − 3 · 9 = 60 − 27 = 33 (paranteza, apoi înmulțirea, la urmă scăderea). Răspuns unic; nu apare pe ecran, în voce sau pe pagină.

## Video: observații (nu blochează)
1. Sc. 4: „treaptă” → „grupă” („Operațiile din aceeași grupă se fac de la stânga la dreapta.”), mai aproape de caiet, care le numește pe rând (−2 caractere, total 900). Se poate lăsa.
2. Sc. 4 dă 24 și 16, exact rezultatele de la ex. 2 v1 (36 − 16 + 4 = 24, răspunsul lui Zero 16), cu alte numere. Nu e același calcul; nu blochează.

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 8, Ordinea operațiilor și parantezele (runda 1, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat.

## Calcule verificate
`node -e "console.log(5+6*4,(5+6)*4,40-15+3,40-18,48/6*2,48/12,3*2**3-5,60-(4*(7-2)+9),15+5*3,(15+5)*3,50-4*8,(50-4)*8,36-16+4,36-20,72-30+8,72-38,36/4*3,36/12,60/5*2,60/10,2+3**2*2,(2+9)*2,(2+3)**2*2,2+6*2,40-2**4/2,(40-16)/2,40-8/2,5*(18-(2+4)*2),5*(18-6)*2,3*(20-(5-1)*4),3*(20-4)*4,7+2*5,(7+2)*5,45-2**2*7,20/4*3-1)"` → `29 44 28 22 16 4 19 31 30 60 18 368 24 16 50 34 27 3 24 6 20 22 50 14 32 12 36 30 120 12 192 17 45 17 14` ✔.
- Caseta: 4^2 = 16; 2^4 = 16; 5 · 6 + 0 = 30 ✔.
- Rezolvatele 1–5: 29 (și contraexemplul 44), 28 (și 22), 16 (și 4), 19, 31 ✔. La rezolvatul 5, trecerea „paranteza pătrată devine rotundă” respectă convenția din caiet ✔.
- Diagnosticele (fiecare valoare se obține exact din greșeala descrisă):
  - ex. 1: 60 = (15 + 5) · 3 ✔; 368 = (50 − 4) · 8 ✔.
  - ex. 2: 16 = 36 − (16 + 4) ✔; 34 = 72 − (30 + 8) ✔.
  - ex. 3: 3 = 36 : (4 · 3) ✔; 6 = 60 : (5 · 2) ✔.
  - ex. 4 v1: 22 = (2 + 9) · 2 ✔; 50 = (2 + 3)^2 · 2 ✔; 14 = 2 + 6 · 2 (3^2 luat ca 3 · 2) ✔.
  - ex. 4 v2: 12 = (40 − 16) : 2 ✔; 36 = 40 − 8 : 2 (2^4 luat ca 2 · 4) ✔.
  - ex. 5: 120 = 5 · [(18 − 6) · 2] ✔; 192 = 3 · [(20 − 4) · 4] ✔.
- Indiciile trimit la rezolvatele potrivite (1→1, 2→2, 3→3, 4→4, 5→5) ✔.
- Pagina: `node genereaza.mjs 8` produce un fișier identic cu `pagini/8.html` (`cmp`, originalul pus la loc) ✔.

## Activitatea `ordine`
- 7 + 2 · 5 = 7 + 10 = 17; (7 + 2) · 5 = 9 · 5 = 45; 45 − 2² · 7 = 45 − 4 · 7 = 45 − 28 = 17; 20 : 4 · 3 − 1 = 5 · 3 − 1 = 15 − 1 = 14 ✔. Explicația fiecărui pas corespunde operației făcute. La schimbarea calculului, pasul revine la 0 ✔.
- Niciunul dintre cele patru calcule nu e un exercițiu interactiv, un rezolvat, un exemplu din teorie (50 − 4 · 3², 30 − 12 + 5, 2 · {40 − [3 · (2 + 5) + 9]}) sau un exercițiu din caiet ✔. Starea implicită (7 + 2 · 5) nu dă niciun răspuns ✔.

## Suprapuneri
- Exercițiile și rezolvatele au alte numere decât caietul (20 − 3 · 5; 48 − 18 + 7; (15 + 9) : 6; 2 · 5² − 3³; 100 − [12 + 4 · (9 − 2)]; capcana 2 + 3 · 4) ✔. Rezolvatul 5 seamănă ca formă cu ex. 5 din caiet, dar are alte numere și alt rezultat (31 față de 60) ✔.
- Caseta: 16 apare doar ca pas intermediar la ex. 4 v2, nu ca răspuns. 30 (5 · 6 + 0) e și răspunsul de la ex. 1 v1 și ex. 5 v1, dar dintr-un calcul fără legătură cu ele. Nu le dă gata ✔.

## Condiții și cazuri particulare
- Toate împărțirile sunt exacte, iar toate scăderile au rezultat natural, inclusiv cele din diagnostice (40 − 16, 20 − 4) ✔.

## Răspunsurile exercițiilor
Ex. 1: 30; 18. Ex. 2: 24; 50. Ex. 3: 27; 24. Ex. 4: 20; 32. Ex. 5: 30; 12. Toate sunt unice ✔.

## Observații (nu blochează)
1. Caseta: „O putere este o înmulțire scurtă” → mai exact: „O putere este o scriere scurtă pentru o înmulțire repetată”.
2. Caseta: „puterile se fac înaintea înmulțirilor și a adunărilor” e corect, dar incomplet. Poate deveni „înaintea celorlalte operații (dacă nu sunt paranteze)”.
3. Întrebarea „Cât face 5 · 6 + 0?” e foarte ușoară pentru o casetă de pregătire. O întrebare despre ordinea operațiilor (de exemplu 2 · 3²) ar pregăti mai bine lecția.
