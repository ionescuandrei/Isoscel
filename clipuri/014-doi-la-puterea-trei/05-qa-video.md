# QA video: 2³ = 6. De ce e greșit?
QA: TRECUT
Fișier: clipuri/014-doi-la-puterea-trei/export/video-cu-voce.mp4 (31,17 s, 30 fps, cu voce; 1080x1920, AAC mono)

Runda 2. Randare: `node recorder/record.mjs clipuri/014-doi-la-puterea-trei/animatie.html --voce`, gata în 66 s. Nu au apărut erori JS. Cele 21 de linii de subtitrare se potrivesc toate cu voiceover-ul (`export/subtitrari.srt`). Vocea e aceeași (`export/voce/timpi.json`). Am verificat planșa și cadrele extrase după numărul exact al cadrului: 14,8–16,7 s din 0,1 în 0,1 s, 18,8–20,2 s din 0,1 în 0,1 s și 20,2–22,1 s. Le-am comparat cu anvelopa audio la rezoluție de 50 ms.

## Scene
| # | Scenă | Stare | Problemă (dacă există) |
|---|---|---|---|
| 1 | Hook (0–1,25 s) | OK | Neschimbată față de runda 1: „2³ = 6” e complet din cadrul 0, tăiat cu roșu. |
| 2 | De ce păcălește (1,25–3,83 s) | OK | Neschimbată. |
| 3 | Întrebarea testată (3,83–7,85 s) | OK | Neschimbată: „2³ = ?” apare pe „Tu cât zici”. |
| 4 | Baza și exponentul (7,85–11,51 s) | OK | Neschimbată. Etichetele nu se suprapun cu nimic. |
| 5 | Factorii (11,51–16,68 s) | OK | Vocea spune „doi” la ~15,30 / ~15,75 / ~16,10 s. Factorii „2” încep pe ecran la 15,30 / 15,80 / 16,10 s, fiecare cu cifra lui din numărătoarea 1-2-3 imediat după, iar punctele „·” apar între ei. Ultimul „2” și „3” sunt complet desenate de la ~16,3 s, deci rămân pe ecran ~0,35 s înainte de trecerea la scena 6 (16,68 s). |
| 6 | Calculul (16,68–20,25 s) | OK | Acolada și „4” vin pe „fac patru” (~17,9 s). Pulsul celui de-al treilea factor (~19,2 s), linia, „·” (~19,3 s) și „2” (~19,4 s) cad pe „ori doi” (vocea: 19,35–19,8 s). Cifra 8 nu apare. |
| 7 | Concluzia (20,25–23,09 s) | OK | 8 apare prima dată la 21,67 s, odată cu subtitrarea „face 8, nu 6.” (21,60 s). Concluzia e una singură, „2³ = 8”, cu marker galben, iar „≠ 6” e gri alături. |
| 8 | Contrastul (23,09–26,58 s) | OK | Neschimbată: „6 = 2 · 3 = 2 + 2 + 2” e gri, în zona sigură. |
| 9 | Întrebarea finală (26,58–31,17 s) | OK | Neschimbată: „1⁵ = ?” e lizibil, iar „Scrie în comentarii” e în zona sigură, la limită (x ≈ 126–912). |

General: niciun desen sub y 1290. Subtitrările stau singure în banda de jos (y ≈ 1390), lizibile, cu contur, sincronizate cu vocea. Înainte de scena 7, cifra 8 nu apare nici pe ecran, nici în subtitrări. Numerele de pe ecran corespund cu `01-script.md` și `02-audit.md`: 2³ = 2 · 2 · 2 = 8; 6 = 2 · 3 = 2 + 2 + 2; 1⁵ = ? rămâne fără răspuns.

## Corecturi pentru Agentul 4 (doar dacă e PICAT)
Niciuna.
