# Audit matematic: Lecția 33, Lungimi și perimetre, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av28-`): `node av28-len.mjs 28 … 35` (suma coloanei Voce), `node av28-calc.mjs` (toate calculele de mai jos) și `node av28-supr.mjs <tipare>` (căutare în `lectii/28–35/lectie.mjs`, `pagini/28–35.html`, `pagini/lectie.js`, `fise/caiet-clasa-5/cap4.mjs`, `teste/geometrie/test.mjs`). Clipurile 001, 002, 003, 008: întrebările lor deschise (isoscelul cu 90°, triunghiul 3, 4, 7, rombul, perimetrul isoscelului) nu apar în niciun scenariu ✔.
- Sc. 1–2: 5 m = 500 cm; 500 + 20 = 520 cm = 5,2 m ✔. Capcana (unități diferite adunate) e cea din caiet (2 m + 30 cm = 32) și e corectată explicit ✔.
- Sc. 3: scara km … mm, câte 10 pe treaptă, înmulțire spre unitățile mai mici ✔.
- Sc. 4: m → mm, trei trepte; 1,7 · 1 000 = 1 700 ✔. Sc. 5: 2 400 : 1 000 = 2,4 ✔.
- Sc. 6: P = 2 · (11 + 4,5) = 2 · 15,5 = 31 cm ✔. Sc. 7: 4 · 2,5 = 10 cm ✔.
- Sc. 8: 1 m = 100 cm; P = 2 · (100 + 65) = 330 cm ✔.

## Video: lungimea vocii
- 907 caractere (83, 122, 116, 101, 87, 167, 110, 121): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Genul: „douăzeci de centimetri”, „o mie șapte sute de milimetri”, „două mii patru sute de milimetri”, „treizeci și unu de centimetri”, „șaizeci și cinci de centimetri” ✔.
- 330 și „65 cm” nu apar în lecție, pagină, caiet, activitatea `scara` (2,5 m, 47 cm, 1,2 km) sau test ✔ (330 doar ca coordonată SVG în pagina 29). Sc. 6–7 diferă de rezolvatul 4 (14 × 9,5), ex. 4 (12 × 7,5; 16 × 5,5), caiet (pătrat 6,5; 9 × 4; 25 × 18,5) ✔.

## Video: ambiguități și riscuri în comentarii
- Sc. 6 rostește doar „doi ori cincisprezece virgulă cinci”, fără „unsprezece plus patru virgulă cinci”; pasul e pe ecran. Acceptabil.

## Video: răspunsul la întrebarea de final
P = 2 · (100 + 65) = 330 cm. Răspuns unic; nu apare în voce sau pe ecran.

## Video: observații (nu blochează)
1. Sc. 7: „dă zece” fără unitate în voce; ecranul are „10 cm”. Nu blochează.

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 33, Lungimi și perimetre (runda 2, 2026-12-26)”, VERDICT: APROBAT. Auditul ei urmează neschimbat:

## Pe scurt
Ambele corecturi obligatorii din runda 1 sunt rezolvate, iar două observații au fost preluate: desenele la scară și cheile 90 și 88 fără „aria”. Toate cele 21 de combinații ale activității au număr, sens și formulare corecte. În Chrome, la 390 și 900 px, nu există nicio abatere și nicio eroare.

## Corecturile din runda 1
1. **Ex. 1, cheile `'73'` și `'8.5'`:** textul este acum „Ai coborât doar o treaptă (până la dm). De la m la cm sunt două trepte: 7,3 · 100 = 730 cm” (respectiv 0,85 · 100 = 85 cm). Verificare: 7,3 · 10 = 73 și 0,85 · 10 = 8,5 ✔. Sensul („coborât”) se potrivește cu caietul și cu rezolvatul 1 ✔.
2. **Activitatea `scara`:**
   - La împărțire scrie „împarți la …” (de exemplu „deci împarți la 1 000”), iar la înmulțire „înmulțești cu …” ✔.
   - O singură treaptă dă „este o treaptă”, iar mai multe dau „sunt N trepte” ✔.
   - Am verificat toate cele 21 de combinații (2,5 m, 47 cm, 1,2 km × 7 unități) la ambele lățimi. Valorile corespund celor calculate independent (0,0025 km … 1 200 000 mm), la fel sensul, factorul 10ⁿ, numărul de locuri („1 loc” / „N locuri”) și cazul „aceeași unitate”: 42/42 ✔.

## Calcule verificate
Comandă: `node -e "console.log(14*12, 9.5*12, 12*15, 7.5*15, 16*12, 5.5*12, 7.3*10, 0.85*10, 12*7.5, 16*5.5)"` → `168 114 180 112.5 192 66 73 8.5 90 88` ✔.
- **Desenele sunt la scară:**
  - rezolvatul 4 are `rect(168, 114)` pentru 14 × 9,5 m, la 12 px/m ✔;
  - ex. 4 v1 are `rect(180, 112)` pentru 12 × 7,5 cm, la 15 px/cm (112,5 rotunjit) ✔;
  - ex. 4 v2 are `rect(192, 66)`, la 12 px/cm ✔.
  - Etichetele sunt lângă laturi, fără suprapuneri (`r2b-l33-390-rezolvate.png`, `r2b-l33-390-ex4.png`) ✔.
- **Ex. 4, cheile 90 și 88:** „Ai înmulțit lungimea cu lățimea. Perimetrul este lungimea marginii, adică suma laturilor: 2 · (12 + 7,5) = 39 cm” (respectiv 2 · (16 + 5,5) = 43 cm). Valorile sunt corecte: 12 · 7,5 = 90 și 16 · 5,5 = 88. Noțiunea de arie nu mai e presupusă ✔.
- **Răspunsurile** (730, 85, 2,6, 0,54, 425, 180, 39, 43, 8, 12) și celelalte chei sunt neschimbate față de runda 1. Toate au fost reverificate în browser.
- `node cursuri/clasa-5/genereaza.mjs 33` → „5 exerciții × 2 variante, verificate” ✔.

## Suprapuneri
Nu există răspunsuri noi. Verificarea din runda 1 rămâne valabilă: niciun răspuns nu apare ca rezultat în caiet, în rezolvate sau în activitate ✔.

## Lecția în Chrome (390 și 900 px)
- Toate răspunsurile corecte trec din prima, iar finalul arată „5 din 5 din prima încercare” ✔. După z la v1, rezolvarea și „Unul la fel”, răspunsul corect la v2 trece la toate cele 5 exerciții ✔.
- Cheile `w`: 28 × 2 lățimi = 56. Fiecare își afișează explicația, iar a doua greșeală deschide rezolvarea cu 2 pași ✔.
- Erori de pagină sau de consolă: 0. Derulare orizontală: niciuna (390 / 900) ✔.

## Observații (nu blochează)
1. Pregătirea trimite tot doar la „lecția 23”. Împărțirea la 10, 100, 1 000 e în lecția 24, deci ar fi mai exact „lecțiile 23 și 24”.
2. Activitatea, la 47 cm: „virgula se mută cu 2 locuri spre stânga”, deși 47 nu are virgulă. E corect cu virgula subînțeleasă (47 = 47,0).

## Fișiere de lucru (scratchpad)
- Scriptul: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2b-audit.mjs (argumentul 33); rezultatul: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2b-l33-audit.json.
- Capturi: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2b-l33-*.png.
