# Audit matematic: Lecția 31, Grade și minute, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av28-`): `node av28-len.mjs 28 … 35` (suma coloanei Voce), `node av28-calc.mjs` (toate calculele de mai jos) și `node av28-supr.mjs <tipare>` (căutare în `lectii/28–35/lectie.mjs`, `pagini/28–35.html`, `pagini/lectie.js`, `fise/caiet-clasa-5/cap4.mjs`, `teste/geometrie/test.mjs`). Clipurile 001, 002, 003, 008: întrebările lor deschise (isoscelul cu 90°, triunghiul 3, 4, 7, rombul, perimetrul isoscelului) nu apar în niciun scenariu ✔.
- Sc. 1–2: 30°40′ + 35′ = 30°75′; 75′ = 60′ + 15′ = 1°15′; 30°75′ = 31°15′ ✔. Greșeala lui Zero (31°, minutele rămase pierdute) e chiar capcana caietului (19°80′ = 20°) și cheia `63°` de la ex. 3 ✔; corectată explicit ✔.
- Sc. 3: 1° = 60′ ✔. Sc. 4: 60′ : 2 = 30′, 2,5° = 2°30′, nu 2°50′ ✔.
- Sc. 5–6: 10′ < 40′ → 80°10′ = 79°70′; 79°70′ − 25°40′ = 54°30′ ✔ (în minute: 4 810 − 1 540 = 3 270 = 54 · 60 + 30).
- Sc. 8: 19°45′ + 26°40′ = 45°85′ = 46°25′ ✔.

## Video: lungimea vocii
- 906 caractere (124, 120, 114, 114, 145, 113, 54, 122): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Genul: „treizeci și unu de grade”, „un grad și cincisprezece minute”, „două grade și jumătate”, „două grade și treizeci de minute”, „nouăsprezece grade” ✔.
- 46°25′ nu apare nicăieri (lecție, pagină, caiet, test) ✔. 85′ apare doar ca variantă greșită la itemul 2 din test (3°25′ = 205′), altă întrebare ✔. Activitatea `minute` (70′, 95′, 125′, 150′, 185′) nu are 85′ ✔. Sc. 5 diferă de rezolvatul 4 (60° − 23°40′), de ex. 4 (90° − 34°25′, 70°15′ − 28°40′) și de caiet (50°10′ − 18°40′) ✔.

## Video: ambiguități și riscuri în comentarii
- Sc. 4 seamănă cu ideea rezolvatului 5 (12°30′, nu 12°50′), cu alte numere. Acceptabil.

## Video: răspunsul la întrebarea de final
45°85′ = 46°25′. Răspuns unic; nu apare în voce sau pe ecran.

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 31, Grade și minute (runda 2, 2026-12-26)”, VERDICT: APROBAT. Auditul ei urmează neschimbat:

- Runda 1: RESPINS. Răspunsul de la ex. 5 v1, 25°30′, apărea în regula din caiet, iar la toate cele 8 exerciții 'alege' răspunsul corect era primul buton.
- Runda 2: ambele corecturi sunt rezolvate.

## Corectura 1: ex. 5 v1 = 47° : 2
Comandă: `node -e "const gm=(g,m)=>g*60+m;console.log(gm(47,0)/2===gm(23,30), gm(23,30)*2, Math.floor(47/2), 47%2)"` → `true 2820 23 1` ✔.
- r 23°30′ ✔. Pașii din `s`:
  - 47 : 2 = 23, rest 1 ✔;
  - 1° = 60′; 60′ : 2 = 30′ ✔;
  - proba 23°30′ · 2 = 46°60′ = 47° ✔.
- Opțiunile greșite, fiecare cu explicația ei:
  - z 23°50′: 23,5 scris ca 23°50′; explicația numește greșeala ✔;
  - 23°1′: restul scris ca minute; face pereche cu 10°3′ de la v2 ✔;
  - 24°: rotunjire ✔.
- Suprapuneri: 23°30′, 23°50′, 23°1′, 47° și 24° nu apar în caiet (cap4.mjs, lecția 4, rândurile 65–86), nici în rezolvate, în pregătire, în activitate sau în restul paginii. Pe pagină apar doar în datele exercițiului ✔. 25°30′ rămâne doar în regula din caiet și nu mai e răspunsul nimănui ✔.

## Corectura 2: ordinea opțiunilor
Butoanele afișate în browser (la fel la 390 și 900 px), cu răspunsul corect între paranteze drepte:
- ex. 2 v1: 1°90′ | 19°0′ | **[3°10′]** | 2°70′ (al 3-lea)
- ex. 2 v2: 3°75′ | **[4°15′]** | 25°5′ | 2°55′ (al 2-lea)
- ex. 3 v1: 62°78′ | 63° | 62°18′ | **[63°18′]** (al 4-lea)
- ex. 3 v2: 64° | **[64°17′]** | 63°17′ | 63°77′ (al 2-lea)
- ex. 4 v1: 56°25′ | 55°75′ | **[55°35′]** | 56°35′ (al 3-lea)
- ex. 4 v2: 42°35′ | 41°75′ | 42°25′ | **[41°35′]** (al 4-lea)
- ex. 5 v1: 23°50′ | **[23°30′]** | 24° | 23°1′ (al 2-lea)
- ex. 5 v2: 10°75′ | 10°3′ | 11° | **[10°45′]** (al 4-lea)

Răspunsul corect nu mai e niciodată primul. Pozițiile variază (3, 2, 4, 2, 3, 4, 2, 4), deci nu se mai poate ghici o regulă ✔. Fiecare set are aceleași opțiuni ca înainte, cu `r` și toate cheile din `w` incluse ✔.

## Browser (Chrome headless, la 390 și 900 px)
- Toate răspunsurile corecte trec din prima, iar finalul arată „Ai terminat lecția: 5 din 5 din prima încercare” ✔.
- Fiecare cheie din `w` își arată explicația: 28 de chei × 2 lățimi = 56, 0 abateri ✔.
- La a doua greșeală apare rezolvarea, cu 2 sau 3 pași, apoi „Unul la fel”, iar răspunsul corect al lui v2 trece ✔.
- Erori de pagină: 0. Derulare orizontală: niciuna ✔.
- `node cursuri/clasa-5/genereaza.mjs 31` → „5 exerciții × 2 variante, verificate”, cod 0 ✔.

## Observații (nu blochează, rămase din runda 1)
1. Ex. 2 v1: „19°0′” s-ar scrie, ca în manuale, „19°”.
2. Ex. 2: explicația „Ai împărțit la 10” ar fi mai clară ca „ai făcut grupe de 10, nu de 60: 255 = 25 · 10 + 5”.
3. La ex. 2 v1 și ex. 3 v2, z e primul buton. Nu e o problemă.

## Fișiere de lucru (scratchpad)
- C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2-l31-audit.mjs, r2-l31-audit.json, r2-l31-restpagina.txt.
- Capturi: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2-l31-ex5v1.png, r2-l31-390-ex1.png … r2-l31-900-ex5.png, r2-l31-390-rezolvate.png, r2-l31-900-rezolvate.png.
