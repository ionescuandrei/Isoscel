# QA video: Capcana unghiului de 40°
QA: TRECUT
Fișier: clipuri/001-isoscel-40/export/video-cu-voce.mp4 (54,47 s, 30 fps, cu voce, subtitrări arse; 1080x1920, H.264 + AAC)

Randare: `node recorder/record.mjs clipuri/001-isoscel-40/animatie.html --voce`, gata în 118 s, fără erori JS, fără avertisment de voce schimbată sau de subtitrare nepotrivită. 31 de linii de subtitrare arse, plus `export/subtitrari.srt`. Fișierul parțial anterior `video-cu-voce.mp4` a fost suprascris; decodarea completă cu ffmpeg nu dă erori.
Verificări: planșa `export/qa/plansa.png`, decupaj la rezoluție completă pe banda de subtitrări (2 s) și cadre intermediare la 2 / 6,5 / 10 / 18 / 27 / 35 / 44 / 51 s, comparate cu `subtitrari.srt`. Pronunția trebuie ascultată de utilizator.

## Subtitrări
- Sunt în banda de jos (text de la y ≈ 1320), albe cu contur negru, Lexend bold. Se citesc pe telefon. Liniile lungi trec pe 2 rânduri centrate, fără să iasă din cadru.
- Nu se suprapun cu desenul: cel mai de jos element (caseta galbenă din scenele 6–7, y ≈ 1215) rămâne deasupra lor.
- Sunt sincrone: la fiecare cadru verificat, textul afișat corespunde intervalului din SRT (de ex. 18 s → „Rămân 140,”, 44 s → „depășesc 180.”).

## Scene
| # | Scenă | Stare | Problemă (dacă există) |
|---|---|---|---|
| 1 | Hook (0–5,3 s) | OK | |
| 2 | Răsturnarea (5,3–7,7 s) | OK | |
| 3 | Regula (7,7–14,4 s) | OK | |
| 4 | Cazul 1 (14,4–22,2 s) | OK | 40° / 70° / 70°, calcule corecte |
| 5 | Cazul 2 (22,2–31,7 s) | OK | 40° / 40° / 100°, triunghi obtuz |
| 6 | Două răspunsuri (31,7–38,8 s) | OK | |
| 7 | Capcana 100° (38,8–48,8 s) | OK | |
| 8 | Întrebarea finală (48,8–54,5 s) | OK | |
