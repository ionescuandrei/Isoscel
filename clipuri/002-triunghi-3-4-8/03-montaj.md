# Montaj: Triunghiul 3, 4, 8 nu există

## Vocea
Vocea vine gata sincronizată în `export/video-cu-voce.mp4` (ElevenLabs). Ascult-o o dată cap-coadă și verifică:
- „3, 4 și 8” (scena 1) și „3, 4 și 7” (scena 8): trei numere distincte, nu „34”, nici „patruzeci și opt”.
- „7 centimetri din 8” (scena 5): „opt” să nu fie înghițit la final.
- „7 e mai mic decât 8” (scena 6): nu „mai mare”. E fraza-cheie.
- „Regula de 5 secunde”: „cinci”, nu „cincizeci”.
- „DA sau NU”: citite ca vorbe, nu literă cu literă („D-A”, „N-U”).
- „le-ai roti”: legat, „leai”, nu „le... ai”.

Dacă îți înregistrezi singur vocea:
- Pauză scurtă după „Pare simplu, nu?”, apoi ton sec la „Nu se ating **niciodată**”.
- Accent pe „doar **7** din **8**” și pe „mai **mic**”.
- „Triunghiul nu există.”: rar, cu pauză de jumătate de secundă după.
- Regula (scena 7) mai lent, ca o dictare: „mai **mare** decât latura cea mai **mare**”.
- „Acum tu”: pauză, apoi „3, 4 și 7” rar, număr cu număr.

## Repere de montaj
Timpii sunt orientativi (din script); vocea reală îi poate muta cu 1–2 s.

| Scena și momentul | Ce se întâmplă | Acțiune în CapCut |
|---|---|---|
| 1 Hook (~0–6 s) | Cele trei segmente 3, 4, 8 și „?” | Clipul începe direct, fără intro, fără logo |
| 2 Baza (~6–10 s) | Latura de 8 coboară și devine bază | Fără efect; lasă ritmul curat |
| 3 Rotirea (~10–15 s) | Segmentele de 3 și 4 se rotesc, arce gri | Efect sonor discret (whoosh) la începutul rotirii |
| 4 Golul (~15–19 s) | Arcele nu se ating, apare ✗ roșu | Efect sonor (eroare/buzz) exact la ✗ |
| 5 Întinse pe bază (~19–24 s) | Golul de 1 cm pe bază, acoladele 3, 4, 8 | Scena cea mai încărcată: dacă vocea iese mai scurtă, NU tăia aici, ține minimum 1 s după „din 8” |
| 6 Calculul (~24–30 s) | „7 < 8” cu marker galben, „Triunghiul NU există” | Pop scurt la markerul galben |
| 7 Regula (~30–38,5 s) | Caseta „Regula de 5 secunde” | Dacă vocea e mai lungă, Freeze pe ultimul cadru aici (regula statică, nu se observă) |
| 8 Întrebarea (~38,5–45 s) | „Dar 3, 4 și 7?” + „Scrie DA sau NU” | Ține ultimul cadru 1–1,5 s după voce; fără răspuns nicăieri |

Regula generală: vocea mai scurtă → tai coada scenei 7 sau 8; vocea mai lungă → Freeze pe ultimul cadru al scenei 7.

## Sunet
- Voce 100%. Reduce noise doar dacă auzi zgomot (vocea ElevenLabs e de obicei curată).
- Muzică 10–15%, calmă, fără versuri. Scoate muzica (fade out) în ultimele ~2 s, ca să se audă întrebarea.
- Efecte sonore la ~40%: whoosh (scena 3), eroare/buzz la ✗ (scena 4), pop la markerul galben (scena 6). Nimic altceva.

## Subtitrări
- Lipești `03-subtitrari.txt` (28 de linii, o linie = o subtitrare). Alb, bold, contur negru, în banda 67–76% din înălțime.
- Dacă folosești Auto captions, corectează: „3, 4 și 8” (nu „34”), „7”, „8”, „5 secunde” în cifre; „le-ai” cu cratimă.
- Liniile „Regula de 5 secunde” și „Acum tu” sunt fără două puncte, intenționat.
- În scena 5 acolada „8 cm” e jos: verifică să nu fie acoperită de subtitrare.

## Checklist QA înainte de publicare
- [ ] Fără sunet se înțelege: golul de pe bază și „7 < 8” se văd clar
- [ ] Subtitrările nu acoperă acoladele din scena 5 și nici caseta cu regula
- [ ] Numerele din subtitrări = numerele de pe ecran (3, 4, 8, 7; la final 3, 4, 7)
- [ ] Vocea spune „mai mic” la 7 și 8, și „mai mare” în regulă
- [ ] Segmentele nu par să se atingă în scena 4
- [ ] Răspunsul la 3, 4, 7 nu apare nicăieri (nici în descriere, nici în comentariul fixat)
- [ ] Durata ≤ 55 s (estimat ~45 s)
