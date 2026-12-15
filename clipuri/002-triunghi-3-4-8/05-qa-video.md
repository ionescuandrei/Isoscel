# QA video: Triunghiul 3, 4, 8 nu există
QA: TRECUT
Fișier: clipuri/002-triunghi-3-4-8/export/video-cu-voce.mp4 (41,93 s, 30 fps, cu voce, subtitrări arse; 1080x1920, H.264 + AAC)

Randarea anterioară (fără subtitrări, 42,32 s, gata în 88 s) a avut verificările de mai jos, pe planșa `export/qa/plansa.png`, cadrele individuale `scena-04.jpg` și `scena-05.jpg`, plus cadre intermediare extrase din MP4 cu ffmpeg pentru scenele 3/4 (10,5 / 11,5 / 12,5 / 13,9 / 14,6 / 15,2 / 15,8 / 17,7 s), 5 (18,2–21,9 s), 7 (28,6–34,4 s) și 8 (35,0–42,2 s).

## Re-randare cu subtitrări arse (2026-12-15)
Randare: `node recorder/record.mjs clipuri/002-triunghi-3-4-8/animatie.html --voce`, gata în 92 s, fără erori JS și fără avertismente de voce sau de subtitrări. 28 de linii arse, plus `export/subtitrari.srt`. Decodarea completă cu ffmpeg nu dă erori. Planșa nouă și cadrele la 1 / 7,5 / 11 / 15 / 18,5 / 24,5 / 30 / 33 / 35,5 / 40,8 s au fost comparate cu SRT-ul.
- Poziție: în banda de jos (text de la y ≈ 1310). Liniile lungi ("Desenează un triunghi cu laturile", "decât latura cea mai mare.") trec pe 2 rânduri centrate, în cadru.
- Suprapuneri: niciuna. Cele mai joase elemente din desen ("Triunghiul NU există" în scena 6, caseta regulii în scena 7, CTA-ul în scena 8, y ≤ ~1220) stau deasupra subtitrărilor.
- Sincronizare: textul din fiecare cadru corespunde intervalului din SRT (de ex. 7,5 s → "ca bază.", 30 s → "adună cele două laturi mai mici.").
- Desenul scenelor 1–8 arată la fel ca în randarea anterioară. Timpii din tabel sunt cei vechi: noua randare are 41,93 s, cu limitele scenelor deplasate cu cel mult ~0,4 s (planșa nouă: 6 = 22,0–27,6 s, 7 = 27,6–34,2 s, 8 = 34,2–41,9 s). Verificările de conținut rămân valabile.

## Scene
| # | Scenă | Stare | Problemă (dacă există) |
|---|-------|-------|------------------------|
| 1 | Hook (0–5,6 s) | OK | Textul și segmentele 3/4/8 cm sunt la scară și în zona sigură. Titlul are lățimea x ≈ 123–919, la limită, dar în interior. |
| 2 | Baza (5,6–9,3 s) | OK | Baza AB de 8 cm, A și B marcate, „cea mai lungă” în roșu. |
| 3 | Rotirea (9,3–14,1 s) | OK | Rotirea se termină la ~13,0 s, înainte de finalul scenei. Arcele punctate cresc sincron cu segmentele. În niciun cadru capetele nu sunt apropiate: la 40° rămân la ~240 px. |
| 4 | Golul (14,1–17,9 s) | OK | Rotirea 40°→20° se termină la ~15,6 s. La final capetele libere sunt la ~130 px distanță, iar arcele ajung pe bază la x 430 și x 520, cu un gol vizibil între ele. ✗ roșu e între arce și nu atinge nimic. Etichetele „3 cm” și „4 cm” nu ating arcele. |
| 5 | Întinse pe bază (17,9–22,0 s, comprimată ~23%) | OK | Ultimul element („8 cm”) e complet la ~21,2 s, înainte de 22,0 s. Acoladele 3 cm și 4 cm sunt separate și nu acoperă golul; golul de 1 cm e gri; „3 + 4 = 7 cm” e text simplu deasupra. Totul stă peste y 1215. Corespunde cu scriptul și cu auditul (1 cm = 8 − 7). |
| 6 | Calculul (22,0–28,0 s) | OK | „3 + 4 = 7”, „7 < 8” cu marker galben, ✗, „Triunghiul NU există”. Lățimea e în zona sigură. |
| 7 | Regula (28,0–34,6 s, comprimată ~22%) | OK | „cea mai mare” e complet la ~33,3 s, cu ~1,3 s de ținere până la finalul scenei. Nu apare nicio suprapunere în caseta cu regula. |
| 8 | Întrebarea finală (34,6–42,3 s, întinsă ~27%) | OK | Totul e afișat la ~39 s, apoi ~3 s de ținere pe CTA. Segmentele 3/4/7 cm sunt separate, fără construcție și fără „3 + 4 = 7” (răspunsul nu se dă). CTA-ul stă la y ≈ 1220, deasupra benzii de subtitrări. |

## Observații minore (nu blochează)
- Scena 5: eticheta gri „1 cm” (size 42) e cel mai mic text din clip. Pe telefon se citește, iar culoarea gri e intenționată (lungime nerostită).
- Scena 8: regula din pastila de sus (size 42) e mică, dar e doar un reamintitor. Regula apare mare în scena 7.
