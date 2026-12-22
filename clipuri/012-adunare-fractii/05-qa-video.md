# QA video: 1/2 + 1/3 = 2/5. De ce e greșit?
QA: TRECUT
Fișier: clipuri/012-adunare-fractii/export/video-cu-voce.mp4 (31 s, 30 fps, cu voce; 1080x1920, H.264 + AAC; subtitrări arse, 22 de linii, plus export/subtitrari.srt)

Randare: `node recorder/record.mjs clipuri/012-adunare-fractii/animatie.html --voce`, fără erori JS. Toate subtitrările s-au potrivit cu voiceover-ul. Am verificat planșa și 32 de cadre extrase separat din MP4 (0; 0,4; 0,8; 1,6–4,5; 6–17,5; 19,5–28,5; 30,9 s).

## Scene
| # | Scenă | Stare | Problemă (dacă există) |
|---|---|---|---|
| 1 | Hook (0–1,15 s) | OK | Cadrul 0: „1/2 + 1/3 = 2/5” mare și complet, fără ecran gol; linia roșie pornește din cadrul 0 și e completă la 0,8 s (la 0,4 s e deja aproape completă). Taie doar „2/5”. |
| 2 | De ce păcălește (1,15–5,22 s) | OK | Săgeata de sus (1+1 → 2) se desenează între ~2,3 și 3,0 s, iar cea de jos (2+3 → 5) între ~3,3 și 4,0 s, peste „sus cu sus” și „jos cu jos”. Cea de sus vine cu ~0,3 s după cuvinte, decalaj acceptabil. Săgețile sunt gri și nu ating cifrele. |
| 3 | Benzile (5,22–8,04 s) | OK | Benzile au aceeași lungime și același capăt stâng: 1/2 albastru, 2/5 gri, cu linia punctată la mijloc. Etichetele 1/2 și 2/5 sunt mici, dar se citesc. |
| 4 | Imposibil (8,04–12,48 s) | OK | Acolada roșie stă exact pe golul 2/5–1/2. Segmentul de 1/3 apare la „o treime” (~11 s), iar albastrul total trece clar de linia punctată (5/6). X-ul roșu apare la „Imposibil”. Nimic nu se suprapune. |
| 5 | Șesimile (12,48–18,22 s) | OK | Banda redevine albă și primește 6 părți egale. 3 părți și apoi 2 se colorează pe rând, cu etichetele 3/6 = 1/2 și 2/6 = 1/3; a 6-a parte rămâne albă. „5/6” nu apare. |
| 6 | Rezultatul (18,22–26,06 s) | OK | Cifrele 1–5 apar pe rând. „5/6” apare pentru prima dată la ~21,5 s, pe rândul 3/6 + 2/6, cu marker galben, apoi și sus în „1/2 + 1/3 = 5/6” (~23 s). Numitorii 6 sunt subliniați cu albastru. Cel mai de jos element e la y ≈ 1240, deasupra benzii de subtitrări. |
| 7 | Întrebarea finală (26,06–31 s) | OK | „1/2 + 1/4 = ?” mare, cu „?” roșu, fără bandă și fără valori; răspunsul nu apare nicăieri. „Scrie în comentarii” apare treptat între 27,8 și 28,2 s, odată cu subtitrarea „Scrie în comentarii.” (27,73 s), și rămâne până la final (y ≈ 1150). |

Verificări generale:
- Numerele de pe ecran corespund cu 01-script.md și 02-audit.md: 1/2 = 3/6, 1/3 = 2/6, 3/6 + 2/6 = 5/6, 2/5 < 1/2, iar întrebarea finală e 1/2 + 1/4.
- Sub y 1290 apar doar subtitrările (y ≈ 1375), albe cu contur, lizibile, fără să acopere desenul. Am verificat pe cadre intermediare că apar odată cu vocea.
- Fracțiile principale sunt foarte mari. Etichetele mici de sub benzi (2/5 gri, 3/6, = 1/2) sunt cele mai mici elemente, dar rămân lizibile pe telefon.
