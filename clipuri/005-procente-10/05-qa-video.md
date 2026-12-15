# QA video: Scumpit cu 10%, apoi ieftinit cu 10%: costă la fel?
QA: TRECUT
Fișier: clipuri/005-procente-10/export/video-cu-voce.mp4 (48,8 s, 30 fps, cu voce; 1080x1920, H.264 + AAC)

Verificat pe planșa `export/qa/plansa.png`, pe o planșă cu câte un cadru la fiecare secundă (0–48 s) și pe cadre la rezoluție completă (22,5; 25; 27; 28,7; 40,5; 41,3; 44; 46; 48,7 s).

## Scene
| # | Scenă | Stare | Problemă (dacă există) |
|---|---|---|---|
| 1 | Hook (0–8,8 s) | OK | „100 lei” albastru pe linia punctată, „+10%”, „−10%”, „= ?” gri și „100?” gri apar odată cu vocea. Subtitrările sunt sincronizate. |
| 2 | Scumpirea (8,8–14,4 s) | OK | „10% din 100 = 100 : 10 = 10”, săgeata „+10”, eticheta urcă și devine „110 lei” negru. Linia „100” rămâne pe loc. |
| 3 | Capcana (14,4–21,3 s) | OK | „10% din 110” cu 110 încercuit și „10% din 100” gri tăiat. Calculul din scena 2 dispare. |
| 4 | Ieftinirea (21,3–28,8 s) | OK | Apar „= 110 : 10 = 11” și „110 − 11 = 99”, apoi săgeata „−11” și eticheta „99 lei” roșie sub linia 100. Rândul „110 − 11 = 99” se termină la y ≈ 1270, în zona sigură. Subtitrarea începe la y ≈ 1340, deci rămân ~70 px liberi și nu se suprapun. |
| 5 | Rezultatul (28,8–33,2 s) | OK | Acolada „1 leu”, „100 − 99 = 1 leu” roșu, iar „100?” e tăiat cu roșu. |
| 6 | De ce (33,2–37,9 s) | OK | „+10” albastru în sus și „−11” roșu, mai lung, în jos. Nu apar alte numere. |
| 7 | Regula (37,9–41,4 s, comprimată) | OK | Markerul galben pe „din prețul / de acum” e complet de la ~40 s, înainte de finalul scenei (41,37 s). Am verificat și cadrul de la 41,3 s. |
| 8 | Întrebarea finală (41,4–48,8 s) | OK | Regula e sus, micșorată, cu markerul păstrat. Apoi „100 lei” albastru, „−10%”, „+10%”, „= ?” gri. Nu apare niciun calcul, nicio săgeată și niciun rezultat. Ultima subtitrare se termină la 48,31 s, iar cadrul final rămâne curat. |

Numerele de pe ecran (100, 10, 110, 11, 99, 1 leu) corespund cu `01-script.md` și `02-audit.md`. Subtitrările (29 de linii) apar odată cu vocea, sunt lizibile (alb cu contur negru, mari) și stau toate în banda de jos (y ≈ 1340–1410), fără să acopere desenul.

Observații minore, care nu blochează livrarea (pentru Agentul 5, opțional): linia 18 „cu 1 leu sub cel inițial” nu are punct final. „Mulți spun, tot 100,” și „Regula, fiecare procent” au virgulă în loc de două puncte, față de voiceover.
