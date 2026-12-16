# QA video: Isoscel, baza 10, perimetrul 36. Cât e AB?
QA: TRECUT
Fișier: clipuri/008-en-isoscel-perimetru/export/video-cu-voce.mp4 (53,59 s, 30 fps, cu voce)

Verificat pe planșa `export/qa/plansa.png`, pe cadrele finale `scena-01…08.jpg` și pe 23 de cadre intermediare extrase din MP4 (0,1 / 0,5 / 0,8 / 1,0 / 1,5 / 2,0 / 2,5 / 6,6 / 7,4 / 8,1 / 12 / 19 / 21,5 / 25 / 26,9 / 30 / 33,2 / 36 / 39 / 40,5 / 40,9 / 44 / 50 / 53,3 / 53,5 s). Video 1080x1920, H.264 + AAC. Recorder-ul nu a raportat erori JS și nici nepotriviri între subtitrări și voce (34 de linii, `export/subtitrari.srt`).

## Scene
| # | Scenă | Stare | Problemă (dacă există) |
|---|---|---|---|
| 1 | Hook (0–8,2 s) | OK | Eticheta „Tip EN · Subiectul II.3” e sus din primul cadru și rămâne tot clipul. Enunțul se citește complet de la ~0,8 s, iar variantele A–D sunt toate pe ecran de la ~1,5 s (apar pe rând, din 0,8 s). La „baza 10” se subliniază „BC = 10 cm”. Între 6,6 și 8,2 s, în pauză, ecranul nu se mișcă: enunț, variante, triunghi, „Pe care o încercuiești?”. Etichetele A, B, C, „10 cm”, „baza” și „?” nu se lipesc de laturi |
| 2 | Scoți baza (8,2–15,4 s) | OK | „P = AB + AC + BC = 36 cm”, apoi „36 − 10 = 26” cu 26 albastru. BC pălește în gri |
| 3 | Împarți la 2 (15,4–22,6 s) | OK | „AB + AC = 26 cm”, „26 : 2 = 13” cu 13 roșu, liniuțe de egalitate pe AB și AC, „13 cm” roșu pe AB și albastru pe AC, desprinse de laturi și de liniuțe. B) 13 cm e încercuit roșu, cu marker galben pe 13. Totul e complet înainte de 22,6 s |
| 4 | Capcana (22,6–27,2 s) | OK | Rămâne „AB = 13 cm” roșu, iar C) 16 cm are contur gri. Triunghiul gri e fără litere, cu „10 cm” pe laturile oblice (nelipite) și „?” pe bază |
| 5 | Drumul greșit (27,2–33,4 s) | OK | „10 + 10 = 20” și „36 − 20 = 16”, gri. „16 cm” e subliniat sub bază, cu „baza (citire greșită)” sub el, fără să se lipească de bază. Scena e completă la 33,2 s |
| 6 | Nu te salvează (33,4–41,1 s) | OK | „10 + 10 = 20 > 16” e gri, mic, dar lizibil. Linia gri pleacă de la C) 16 cm, care e tăiat gri, și ajunge la „16 cm” de pe baza gri (atinge marginea stângă a textului, cum era intenția). „baza BC = 10 cm” are marker galben, B) rămâne încercuit, iar A și D sunt neatinse |
| 7 | Regula (41,1–45,8 s) | OK | Caseta „Isoscel: perimetrul = baza + 2 · latura egală. Întâi vezi care latură e baza.”, cu marker galben pe „care latură e baza” |
| 8 | Itemul de final (45,8–53,6 s) | OK | Regula e sus, mai mică. Enunțul MNP are MN = MP = 8 cm, P = 30 cm, se cere NP, cu variantele A) 10, B) 11, C) 14, D) 22 cm, toate negre și fără nicio marcare. MN și MP sunt albastre cu „8 cm”, NP gri cu „?”, iar etichetele M, N, P și „8 cm” nu se lipesc de laturi. Apar „Scrie litera în comentarii” și trimiterea la modelul oficial, cu marginea de jos la y ≈ 1230 |

Subtitrările stau în banda de jos (y ≈ 1400) pe toate cadrele, contur alb pe negru, fără să se suprapună cu desenul, și sunt sincronizate cu vocea în cadrele verificate („baza 10,” la 1,5 s, „perimetrul 36.” la 2,5 s, „36 minus 10, 26.” la 12 s, „Împarți la 2, 13.” la 21,5 s, „Cât e baza?” la 50 s). În pauza de după hook nu apare nicio subtitrare.

Zona sigură e respectată: conținutul stă între x ≈ 120 și 920 și între y ≈ 230 și 1280.

Numerele de pe ecran corespund cu `01-script.md`: 10, 36, 26, 13, variantele 12 / 13 / 16 / 26, triunghiul greșit 10, 10, 16 cu 20 > 16, apoi 8, 8, 30 și variantele 10 / 11 / 14 / 22.

Observație minoră, fără impact pe verdict: variantele A–D devin complet vizibile abia la ~1,5 s, nu din prima secundă (enunțul e complet la ~0,8 s).
