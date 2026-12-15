# QA video: −3² și (−3)²: dau același rezultat?
QA: TRECUT
Fișier: clipuri/006-minus-trei-patrat/export/video-cu-voce.mp4 (44,53 s, 30 fps, cu voce; 1080x1920, audio AAC 44,1 kHz; subtitrări arse, 35 de linii, plus export/subtitrari.srt)

Randare: `node recorder/record.mjs clipuri/006-minus-trei-patrat/animatie.html --voce`, fără erori JS și fără avertismente de nepotrivire între subtitrări și voce. Verificat pe planșă, pe cele 9 cadre finale și pe cadre intermediare (2,5 s, 35,5 s, 37 s, 38,3 s, 38,8 s, 39,4 s, 41,5 s, 42,3 s, 42,8 s, 43,4 s).

## Scene
| # | Scenă | Stare | Problemă (dacă există) |
|---|---|---|---|
| 1 | Hook (0–7,17 s) | OK | −3² și (−3)² mari, „?” gri; caseta de evidențiere trece pe expresia de jos la „paranteză”. Subtitrarea e sincronă (la 2,5 s: „Și paranteză, minus 3,”). |
| 2 | Diferența (7,17–10,88 s) | OK | Parantezele și exponenții devin albaștri. |
| 3 | Baza cu paranteze (10,88–14,55 s) | OK | Ovalul albastru cuprinde „(−3)” cu tot cu paranteze, exponentul 2 e în afara lui; „baza: −3” e lizibil. Marginea stângă a ovalului e la x ≈ 120, exact la limita zonei sigure. |
| 4 | Calculul cu paranteze (14,55–19,2 s) | OK | „= (−3) · (−3)”, „= 9” roșu, „− · − = +” (y ≈ 1195, în zona sigură). Observație minoră: „− · − = +” stă departe de „9”, în dreapta. |
| 5 | Baza fără paranteze (19,2–23,38 s) | OK | Ovalul cuprinde doar cifra 3, minusul e gri, în afara lui; „baza: 3”; rămâne „(−3)² = 9”. |
| 6 | Calculul fără paranteze (23,38–28,84 s) | OK | „= −(3 · 3)” cu sublinierea albastră sub „3 · 3”, „= −9” roșu. |
| 7 | Comparația (28,84–33,92 s) | OK | „−3² = −9”, „≠”, „(−3)² = 9”, etichetele „negativ” și „pozitiv” gri-mediu, citibile. |
| 8 | Regula (33,92–39,99 s) | OK | Caseta se scrie odată cu vocea și e completă de la ≈ 38,8 s, cu marker galben pe „doar dacă e în paranteză”. Rămâne mare pe ecran ≈ 1,2 s, apoi continuă micșorată sus în scena 9, deci regula e vizibilă întreagă ≈ 5,7 s. Deasupra: „−3² = −9” și „(−3)² = 9” (x 150–898). |
| 9 | Întrebarea finală (39,99–44,53 s) | OK | „−2⁴ =” mare, „?” gri apare la ≈ 42,5 s, „Scrie în comentarii” la ≈ 42,8 s. Nu apare niciun rezultat și nicio încercuire. Caseta regulii stă sus (y 233–500, x 118–922, la limita zonei sigure). Vocea se termină la ≈ 43,7 s, așa că rămân ≈ 0,8 s de cadru liniștit. |

Verificări generale:
- Exponenții (2, 4) sunt clari și separați de bază; minusurile sunt groase și nu se confundă cu cratima, nici la dimensiunea mică din scenele 8 și 9.
- Subtitrările stau la y ≈ 1340–1410, sub zona desenului. Nu se suprapun cu nimic în niciuna dintre scene și sunt sincrone cu vocea pe toate cadrele verificate.
- Numerele de pe ecran (9, −9, −2⁴ fără răspuns) corespund cu 01-script.md și cu 02-audit.md (VERDICT: APROBAT).

## Observații nebocante (pentru o versiune viitoare, opțional)
1. Scena 9: „?” și CTA-ul stau pe ecran doar ≈ 2 s înainte de final. Dacă se vrea mai mult timp de gândire, se pot adăuga ≈ 1 s de cadru final sau se pot face să apară mai devreme (de la ≈ 41 s).
2. Subtitrările sunt albe cu contur negru pe hârtie deschisă. Se citesc, dar contrastul e mai slab decât la textul negru plin.
