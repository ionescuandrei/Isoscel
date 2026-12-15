# QA video: Cât face 8 − 3 + 2?
QA: TRECUT
Fișier: clipuri/004-ordinea-operatiilor/export/video-cu-voce.mp4 (44,83 s, 30 fps, cu voce; 1080x1920, H.264 + AAC mono)

Randare: `node recorder/record.mjs clipuri/004-ordinea-operatiilor/animatie.html --voce`, 96 s, fără erori JS. 34 de linii de subtitrare arse în video, plus `export/subtitrari.srt`. Nicio nepotrivire subtitrare/voiceover raportată de script.
Verificat pe: `export/qa/plansa.png`, `scena-01.jpg`, `scena-06.jpg` și 45 de cadre extrase la 1 s (t ≈ 0,5; 1,5; … 44,5 s).

## Scene
| # | Scenă | Stare | Problemă (dacă există) |
|---|-------|-------|------------------------|
| 1 | Hook (0–4,34) | OK | „8 − 3 + 2 = ?” de la prima secundă; „?” gri, apoi „3” gri tăiat cu roșu. Linia roșie ajunge la x ≈ 921, practic pe marginea zonei sigure (neglijabil). |
| 2 | Drumul greșit (4,34–9,20) | OK | „3 + 2” încercuit gri, coloana „greșit” în gri: „3 + 2 = 5”, „8 − 5 = 3”. Fără paranteze. |
| 3 | Capcana (9,20–12,88) | OK | X-ul gri e complet desenat la ~12,5 s, înainte de final, deși scena e comprimată. Încercuirea dispare. Niciun text nou. |
| 4 | Drumul corect (12,88–19,44) | OK | Săgeata roșie, „8 − 3 = 5”, „5 + 2 = 7”, „8 − 3 + 2 = 7” cu marker galben pe 7. Coloana gri tăiată rămâne estompată alături. |
| 5 | De ce diferă (19,44–24,25) | OK | Gri „8 − 3 − 2 = 3” cu „− 2” evidențiat, roșu „8 − 3 + 2 = 7” cu „+ 2” evidențiat. Fără paranteze. |
| 6 | Regula (24,25–32,77) | OK | Caseta are textul exact din script, cu marker pe „în ordinea în care sunt scrise”. Săgeata se termină la ~32,5 s, înainte de finalul scenei (comprimată). Caseta e în x 118–920. |
| 7 | Perechile (32,77–38,49) | OK | „+ și − → același ordin” și „· și : → același ordin”, pe rânduri separate, fiecare cu acolada lui, semnele în albastru. Fără ×, ÷, *, /. |
| 8 | Întrebarea finală (38,49–44,84) | OK | „12 : 3 · 2 = ?”, cu „?” gri. Nu apar rezultatul, pași sau săgeți. „Scrie rezultatul în comentarii” e în albastru. Regula rămâne sus, mai mică. |

## Subtitrări (arse + SRT)
- Poziție: banda de jos, y ≈ 1350–1415, sub limita de 1290. Nu ating desenul în nicio scenă și nu se suprapun cu nimic. Liniile cele mai lungi („se efectuează în ordinea”, „de la stânga la dreapta.”) se încadrează în x ≈ 130–850.
- Lizibilitate: Lexend bold, umplere albă cu contur negru. Se citește bine la rezoluție completă și pe cadrele micșorate.
- Sincronizare: am comparat granițele din SRT cu pauzele reale din audio (ffmpeg silencedetect). 25 din 33 de granițe (inclusiv cele 7 dintre scene) cad într-o pauză reală de voce (de exemplu 1,915 față de pauza 1,75–2,07; 11,655 față de 11,52–11,79; 39,335 față de 39,14–39,53). Celelalte 8 (de exemplu 0,638; 9,93; 34,059) sunt în fraze fără pauză și sunt interpolate. Pe cadrele de la 1 s, subtitrarea afișată corespunde de fiecare dată frazei rostite.
- `subtitrari.srt`: 34 de intrări, în ordine, fără suprapuneri. Pauzele dintre scene sunt de 50 ms. Ultima intrare se termină la 44,34 s. Textul e identic cu `03-subtitrari.txt`.
- Conținut: subtitrările urmează voiceover-ul din `01-script.md`. Diferă doar punctuația aleasă de Agentul 5 („Regula” fără „:”, „Acum tu, cât face”), ceea ce nu e o problemă.

## Observații (nu blochează)
1. Subtitrările sunt centrate la x ≈ 490, nu la 540 (centrul cadrului) sau 520 (centrul desenului). Decalajul spre stânga e de ~30–50 px și se vede ușor pe toate liniile. Ține de `recorder/subtitrari.mjs`/`record.mjs`, nu de animație, deci nu e o corectură pentru Agentul 4.
2. Între scenele 7 și 8 (38,44–38,49 s), și după 44,34 s, nu se afișează nicio subtitrare. E intenționat, pentru că acolo vocea tace.
