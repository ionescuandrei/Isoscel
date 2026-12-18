# QA video: 6 caiete costă 42 de lei. Cât costă 2?
QA: TRECUT
Fișier: clipuri/009-en-proportionalitate/export/video-cu-voce.mp4 (45,45 s, 30 fps, cu voce)

Randare nouă după regenerarea vocii (hook mai lent: viteza 1,0 în scena 1, 1,05 în scena 2). Comanda: `node recorder/record.mjs clipuri/009-en-proportionalitate/animatie.html --voce`, gata în 95 s, fără erori JS și fără avertismente despre subtitrări sau voce. 29 de linii de subtitrare arse în video, plus `export/subtitrari.srt`. MP4: 1080x1920, 30 fps, H.264 + AAC, 45,45 s. Am verificat planșa și 15 cadre intermediare extrase din MP4 (0; 0,6; 1,5; 3,2; 4,6; 5,8; 6,5; 8,6; 27,0; 27,7; 28,3; 29,0; 38,0; 42,0; 45,3 s).

## Scene
| # | Scenă | Stare | Problemă (dacă există) |
|---|---|---|---|
| 1 | Hook (0–5,9 s; vocea 4,05 s) | OK | Eticheta, enunțul și variantele A–D se văd din cadrul 0, toate negre. Caietele apar de la 0,2 s, iar acolada „42 lei” e completă la ~3,2 s. Sublinierile urmează vocea nouă: „6 caiete” la 0,6 s (subtitrarea „6 caiete costă”, 0–1,27 s), „42” la 1,5 s („42 de lei.”, 1,27–2,88 s), „2” la 3,2 s („Cât costă 2?”, 2,88–4,35 s). Animația desenată pe 5,7 s e întinsă proporțional la 5,9 s, deci nu apare niciun salt. Între 4,35 și 5,9 s ecranul nu e gol: figura e completă (enunț, variante, 6 caiete, „42 lei”), dar fără subtitrare și fără mișcare. Pauza de ~1,5 s arată ca o pauză de gândire firească, nu ca o înghețare ciudată. |
| 2 | Răspunsul tentant (5,9–9,94 s) | OK | Conturul gri pe C) 84 lei apare odată cu „84 pare la îndemână.” (5,9–8,23 s, verificat la 6,5 s), apoi urmează „Și e printre variante.” (8,23–9,89 s, verificat la 8,6 s). |
| 3 | Bunul-simț (9,94–16,34 s) | OK | 2 caiete roșii, 4 pălite, „preț < 42 lei”, C și D tăiate. |
| 4 | Un caiet (16,34–21,48 s) | OK | 42 : 6 = 7, 1 caiet = 7 lei, A rămâne neatinsă. |
| 5 | Două caiete (21,48–26,07 s) | OK | 7 · 2 = 14, acolada „14 lei”, B încercuit cu roșu, marker galben pe 14. |
| 6 | Capcana (26,07–29,09 s, scurtată la 3,02 s) | OK | La 27,0 s rândul „înmulțire în loc de împărțire” nu a apărut încă; la 27,7 s scena e complet desenată, cu ~1,4 s înainte de final. Rămâne identică la 28,3 și 29,0 s. |
| 7 | Drumul greșit (29,09–34,09 s) | OK | 42 · 2 = 84 gri, subliniat. Linia gri spre C nu atinge textul. Rândul „mai puține caiete → mai mulți lei?” stă în zona sigură. |
| 8 | Regula (34,09–37,81 s) | OK | Caseta „Proporționalitate directă: mai puține bucăți → preț mai mic. Întâi prețul unei bucăți, apoi înmulțești.”, cu marker galben pe „prețul unei bucăți”. |
| 9 | Itemul de final (37,81–45,45 s) | OK | Nicio variantă nu e marcată, încercuită, tăiată sau colorată. B) 14 lei e neagră, fără cerc și fără marker (verificat la 42,0 s, când se afișează, și la 45,3 s). Nu rămâne nimic din scenele 5–7. Variantele A–D sunt complete înainte de „Cât costă 3?” (verificat la 45,3 s), la fel ca în QA-ul anterior. |

## Verificări generale
- Zona sigură: tot conținutul e în x 120–920, y 230–1280. Cel mai jos rând e „din Subiectul I, din modelul oficial”, la y ≈ 1272.
- Nimic tăiat sau suprapus pe planșă și pe cadrele intermediare.
- Subtitrările sunt în banda de jos (y ≈ 1370), au contur, se citesc ușor și nu acoperă desenul. În scenele 1 și 2 sunt sincronizate cu vocea nouă, mai lentă (timpii din SRT se potrivesc cu `export/voce/timpi.json`, iar marcajele din animație apar odată cu cuvintele).
- Notația: „·” și „:”, „lei” la fiecare variantă. Numerele coincid cu `01-script.md` și `02-audit.md` (42 : 6 = 7; 7 · 2 = 14; 42 · 2 = 84; itemul oglindă 5 pixuri / 35 lei, cu A) 7, B) 14, C) 105, D) 21).
- Durata: 45,45 s, sub 55 s.
- Observații minore, fără corectură obligatorie: (1) pauza fără voce de ~1,5 s de la finalul hook-ului (4,35–5,9 s) poate costa puțină retenție; dacă se dorește, Agentul 8 o poate scurta. (2) Textul gri de 42 px din scena 9 („Exersează și pe itemul 2…”) e mic pe telefon, dar se citește.
