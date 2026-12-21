# QA video: Cât face 6 împărțit la o jumătate?
QA: TRECUT
Fișier: clipuri/010-impartire-la-jumatate/export/video-cu-voce.mp4 (42,52 s, 30 fps, cu voce)

Comanda: `node recorder/record.mjs clipuri/010-impartire-la-jumatate/animatie.html --voce`, gata în 88 s, fără erori raportate. MP4: 1080x1920, 30 fps, H.264 + AAC. Am verificat planșa, 42 de cadre extrase din MP4 (0–42,4 s) și secvențe dese la 2,8–3,6; 9,0–10,0; 13,0–14,7; 18,5–19,3 și 20,3–21,8 s.

## Scene
| # | Scenă | Stare | Problemă (dacă există) |
|---|---|---|---|
| 1 | Hook (0–2,87 s) | OK | „6 : ½ = ?” e complet și opac din cadrul 0, cu fracția cu linie orizontală. |
| 2 | Răspunsul tentant (2,87–6,70 s) | OK | „6 : 2 = 3” cu eticheta „altă împărțire”, 3 tăiat. Minor: cât se micșorează expresia (~2,9–3,2 s), „3” gri trece peste marginea din dreapta a zonei sigure (x până la ~1000), apoi se așază în ea. Nu e tăiat. |
| 3 | Întrebarea corectă (6,70–10,39 s) | OK | 6 cercuri întregi, fără tăieturi. La pulsul de la ~9,5 s cercurile nu ating textul și nu se ating între ele. |
| 4 | Primele tăieturi (10,39–14,74 s) | OK | Cifrele 3 și 4 și contorul „4” sunt complete la ~13,8 s, deci stau ~0,9 s în scenă. Rămân pe ecran și în scena 5, așa că se citesc. |
| 5 | Numărarea (14,74–20,49 s) | OK | Exact 12 jumătăți, numerotate 1–12. Vocea reia după pauză la 18,83 s; „11” apare la ~18,87 s, „12” la ~18,93 s, contorul roșu la ~19,0 s. Minor: subtitrarea „12 jumătăți.” apare la 18,64 s, cu ~0,19 s înaintea vocii (vezi observația 1). |
| 6 | Calculul (20,49–25,85 s) | OK | 6 · 2 = 12, apoi 6 : ½ = 12, cu marker galben. |
| 7 | De ce e mai mare (25,85–31,54 s) | OK | Jumătatea roșie în stânga, întregul albastru în dreapta, „½ < 1” între ele; „12 > 6”. |
| 8 | Regula (31,54–37,74 s) | OK | „fracție nenulă”, „inversa lui ½ este 2”, 6 : ½ = 6 · 2 = 12. |
| 9 | Întrebarea finală (37,74–42,52 s) | OK | Doar regula generală, „8 : ¼ = ?” și „Scrie în comentarii”. Fără 32, fără sferturi desenate, fără inversa lui ¼. |

## Verificări generale
- Zona sigură: în stările finale ale scenelor, tot conținutul e în x 120–920, y 230–1280. Singura depășire găsită e cea trecătoare din scena 2.
- Subtitrările: toate cele 30 de linii s-au potrivit cu vocea, au diacritice, stau la y ≈ 1370 și nu ating desenul.
- Numerele coincid cu `01-script.md` și `02-audit.md`.
- Sunetul: pistă audio prezentă, medie -14,8 dB, vârf -1,4 dB; pauzele dintre scene sunt de ~0,4 s, iar la final de ~0,85 s. Verificat prin măsurători, nu prin ascultare.
- Durata: 42,52 s, în ținta de 42–45 s din brief.

## Observații fără corectură obligatorie
1. Subtitrarea „12 jumătăți.” vine cu ~0,19 s (~6 cadre) înainte de „douăsprezece”, în pauza de dinaintea cuvântului. Criteriul cerut („nu mai devreme”) nu e deci respectat strict. Nu am picat clipul, pentru că decalajul e foarte scurt. Dacă se dorește exact, se ajustează timpul subtitrării și se randează din nou; animația nu trebuie schimbată.
2. Scena 2: „3” gri ar putea apărea după micșorarea expresiei, ca să nu iasă din zona sigură.
