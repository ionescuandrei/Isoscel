# QA video: 0,45 > 0,5. De ce e greșit?
QA: TRECUT
Fișier: clipuri/013-comparare-zecimale/export/video-cu-voce.mp4 (27,47 s, 30 fps, cu voce; 1080x1920, H.264 + AAC)

Randare: `node recorder/record.mjs clipuri/013-comparare-zecimale/animatie.html --voce`, fără erori JS. Subtitrările au fost generate fără avertismente: 20 de linii, care se potrivesc cu voiceover-ul. Se generează și `export/subtitrari.srt`.
Verificat pe planșă (`export/qa/plansa.png`), pe cadrele finale de scenă și pe 16 cadre intermediare extrase din MP4 (0; 0,5; 2; 4,8; 7; 8,5; 10,2; 10,8; 11,3; 12,1; 13,5; 15,2; 17; 19,5; 21,8; 24,5 s), plus decupaje la rezoluție completă ale grilelor din scenele 5 și 6.

## Scene
| # | Scenă | Stare | Problemă (dacă există) |
|---|---|---|---|
| 1 | Hook (0–1,16 s) | OK | „0,45 > 0,5” e complet din cadrul 0, iar linia roșie e completă la 0,5 s. Expresia ocupă x ≈ 127–905, deci intră în zona sigură. |
| 2 | De ce păcălește (1,16–5,72 s) | OK | „45” se încercuiește la 2 s, „5” la 4,8 s, iar „45 > 5” apare gri. „0,45” e gri, „0,5” e roșu. Nu se suprapune nimic. |
| 3 | Zeroul (5,72–9,7 s) | OK | Zeroul albastru apare după cifra 5, iar „50” e subliniat cu albastru pe „la dreapta zecimalelor”. Zeroul devine negru și „0,5 = 0,50” apare pe „Valoarea nu se schimbă”. |
| 4 | Grila stângă (9,7–12,18 s) | OK | Grila se trasează la 10,2 s. Colorarea pornește la ~10,7 s, odată cu „50 de sutimi” (subtitrarea începe la 10,69 s): la 11,3 s e colorată o coloană, iar la 12,1 s sunt complete 5 coloane, exact 50 de pătrățele, înainte de finalul scenei. Eticheta 50/100 e roșie, cu linie de fracție. |
| 5 | Grila dreaptă (12,18–15,7 s) | OK | Grila are 4 coloane întregi gri și primele 5 pătrățele din coloana a 5-a, adică exact 45. Cele 5 pătrățele goale au contur roșu punctat, iar cele 5 corespunzătoare din grila stângă sunt evidențiate. Eticheta e 45/100. |
| 6 | Concluzia (15,7–22,69 s) | OK | „0,5 > 0,45” are marker galben. „0,50 > 0,45” are zeroul albastru și sublinieri pe „50” și „45”. Grilele micșorate (y ≈ 830–1250) se citesc: cifrele fracțiilor au ~40 px, iar „0,5 = 0,50” și „0,45” deasupra au ~35 px. Numărătoarea 50/45 se păstrează. Fracțiile se termină la y ≈ 1250, deasupra subtitrării. |
| 7 | Întrebarea finală (22,69–27,48 s) | OK | „Care e mai mare: 0,6 sau 0,61?”, cu „?” roșu, apoi „Scrie în comentarii”. „Scrie în comentarii” are x ≈ 121–916, aproape de margini, dar în zona sigură. Nu se dă niciun răspuns. |

Subtitrări: sunt în banda de jos (y ≈ 1350–1400), albe cu contur și lizibile. Nu acoperă desenul în nicio scenă. Pe cadrele intermediare apar odată cu fraza rostită, de exemplu „50 de sutimi” la 10,8 s, „la dreapta până au” la 19,5 s și „Apoi compari.” la 24,5 s.
Numerele de pe ecran (0,45; 0,5; 0,50; 50/100; 45/100; 0,6; 0,61) corespund cu `01-script.md` (runda 2) și cu `02-audit.md` (APROBAT).

Observații minore, fără să blocheze clipul:
- Etichetele gri din scena 6 („0,45”, „45/100”) sunt cel mai mic text din clip. Se citesc pe telefon, dar dacă se reface animația, se pot mări cu ~15%.
- Clipul are 27,5 s, sub intervalul de 35–55 s din format. Ca la 011–012, e un clip de test cu buget scurt, asumat în script.
