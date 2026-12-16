# QA video: 45 − 3² · 4 : 6. Pe care o încercuiești?
QA: TRECUT
Fișier: clipuri/007-en-ordinea-operatiilor/export/video-cu-voce.mp4 (54,7 s, 30 fps, cu voce; 1080x1920, h264 + aac; subtitrări arse, plus export/subtitrari.srt)

Randare: `node recorder/record.mjs clipuri/007-en-ordinea-operatiilor/animatie.html --voce`. A doua versiune, randată după ce utilizatorul a spus că începutul e prea rapid. A mers din prima rulare, în 115 s (1642 de cadre), fără erori JS și fără avertismente de potrivire între subtitrări și voce (31 de linii).

**Modificare față de versiunea anterioară (53,2 s):** scena 1 (hook) durează acum 0–6,96 s în loc de 0–5,5 s. Vocea hook-ului se termină la ~5,1 s și e urmată de o pauză de gândire de ~1,5 s după „Pe care o încercuiești?” (din voce-pauze.json). Scenele 2–9 sunt decalate cu +1,46 s și au aceleași durate ca înainte (diferențe sub 0,05 s). Totalul e acum 54,7 s.

Verificat pe planșă și pe 12 cadre scoase din MP4. Scena 1: 1 · 3 · 5 · 5,35 · 5,8 · 6,5 · 6,9 s. Restul: 14,5 · 24,5 · 40,9 · 44,9 · 54,3 s.

Pauza din scena 1:
- Variantele A) 6, B) 24, C) 39, D) 41 sunt pe ecran din prima secundă (D se termină de scris la ~1 s). Stau neschimbate, negre și lizibile, pe toată pauza, până la 6,9 s.
- Textul de pe ecran „Pe care o încercuiești?” apare la ~5,3 s, odată cu ultima subtitrare, și rămâne până la finalul scenei.
- Subtitrarea „Pe care o încercuiești?” (3,93–5,41 s) dispare curat când se termină vocea și nu rămâne blocată. În pauză (5,41–6,96 s) banda de subtitrări e goală, ca în celelalte goluri dintre scene. Întrebarea rămâne vizibilă pe desen, deci ecranul nu pare gol. Următoarea subtitrare, „Primul pas, puterea.”, pornește exact la 6,96 s, odată cu scena 2.

## Scene
| # | Scenă | Stare | Problemă (dacă există) |
|---|---|---|---|
| 1 | Hook (0–7 s, cu 1,5 s de pauză) | OK | Expresia și variantele A–D sunt negre, cu „?” gri. La 1 s e subliniat „45” sub subtitrarea „45 minus 3 la pătrat”, iar la 5 s e subliniat „: 6”. În pauza 5,4–7 s variantele și întrebarea de pe ecran rămân fixe, iar banda de subtitrări e goală. |
| 2 | Puterea (7–10,5 s) | OK | „3²” e albastru, „3² = 9” are 9 albastru. Variantele au trecut pe un singur rând, mai mici. |
| 3 | Ordinul II (10,5–18,9 s) | OK | Cadrul albastru stă pe „3² · 4 : 6”, cu săgeata deasupra. Calculele 9 · 4 = 36 și 36 : 6 = 6 apar pe rând (la 14,5 s, „9 · 4 =” se scrie în timp ce subtitrarea e „9 ori 4, 36.”). |
| 4 | Scăderea (18,9–25,7 s) | OK | La 24,5 s cercul roșu pe C) 39 și markerul galben pe 39 sunt complete, odată cu „Deci e C.”. „?” e înlocuit cu 39 roșu. |
| 5 | Capcana (25,7–29,4 s) | OK | Calculul corect s-a micșorat în stânga. B) 24 are contur gri, iar săgeata gri lungă trece peste expresie. |
| 6 | Drumul greșit (29,4–39,7 s) | OK | Rândurile gri din dreapta sunt 45 − 9 = 36, 36 · 4 = 144, 144 : 6 = 24, cu 24 subliniat. Nu se suprapun cu coloana din stânga. |
| 7 | De ce pare corectă (39,7–41,9 s) | OK | Linia gri de la 24 la „B) 24” și tăierea lui B sunt complete la 40,9 s, cu ~1 s înainte de finalul scenei, sub subtitrarea „e printre variante.”. C) 39 rămâne încercuit, iar A și D sunt neatinse. |
| 8 | Regula (41,9–47,4 s) | OK | Punctele apar pe rând odată cu vocea (la 44,9 s: punctele 1–2, cu subtitrarea „și împărțiri,”). Markerul galben e pe „de la stânga la dreapta” de la punctul 2. Expresia rezolvată rămâne dedesubt. |
| 9 | Itemul de final (47,4–54,7 s) | OK | Itemul e „40 − 2³ · 3 : 4 = ?”, cu A) 4, B) 6, C) 24, D) 34 toate negre: niciun cerc, nicio tăiere, niciun marker, niciun pas de calcul. Regula stă sus, mai mică. „Scrie litera în comentarii” e albastru, iar textul mic de dedesubt e gri-mediu, lizibil. |

Verificări comune:
- Eticheta „Tip EN · Subiectul I.1” e prezentă în toate cele 9 scene, la y ≈ 240–313, pe fundal negru, lizibilă.
- Zona sigură: tot conținutul stă în x ≈ 128–910 și y ≈ 240–1250. Singura excepție e chenarul casetei din scena 9, la x ≈ 118–922, adică ~2 px peste limită, doar linia de contur. E neglijabil și nu taie text.
- Subtitrările stau în banda y ≈ 1340–1410, sub linia 1290. Nu acoperă desenul (variantele se termină la y ≈ 1220) și sunt sincronizate cu vocea pe toate cadrele intermediare verificate. Fiecare subtitrare de început de scenă pornește exact la începutul scenei din timpi.json. Pe finalul scenei 9 subtitrarea lipsește după 54,23 s, pentru că vocea s-a terminat (~0,5 s de final mut), ceea ce e corect.
- Numerele de pe ecran corespund cu 01-script.md și 02-audit.md: 9, 36, 6, 39; capcana 36, 144, 24; itemul de final 4, 6, 24, 34.

## Corecturi pentru Agentul 4 (doar dacă e PICAT)
Niciuna.
