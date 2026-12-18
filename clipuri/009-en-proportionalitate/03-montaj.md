# Montaj: 6 caiete costă 42 de lei. Cât costă 2?

## Vocea
Vocea și subtitrările sunt deja în `export/video-cu-voce.mp4`. Ascult-o o dată cap-coadă și verifică:
- „2 caiete” = „**două** caiete” (scenele 5 și 7), „Cât costă 2?” = „Cât costă **două**?” (scena 1), nu „doi”.
- „7 ori 2” = „șapte ori doi” (scena 5), „42 ori 2” = „patruzeci și doi ori doi” (scena 7).
- „Cât costă 3?” = „Cât costă **trei**?” (scena 9).
- „42” = „patruzeci și doi” întreg (scenele 1, 3, 4, 7); „84” = „optzeci și patru” (scena 2); „14” = „paisprezece” (scena 5), nu „patruzeci”; „35” = „treizeci și cinci” (scena 9).
- Literele: „C și D” = „ce și de” (scena 3), „Deci B.” = „be” (scena 5), „Iar C” = „ce” (scena 6).
- „îndemână” (scena 2) și „înmulțește” (scena 6) întregi, fără silabe sărite.
- **Pauza de 1,5 s după „Cât costă două?”** (scena 1, din `voce-pauze.json` { "1": 1.5 }): trebuie să existe, cu ecranul nemișcat. E timpul de ales varianta; nu o tăia.

Dacă îți înregistrezi singur vocea:
- Scena 1: datele rar, „**6** caiete”, „**42** de lei”; „Cât costă **două**?” ca întrebare, apoi taci 1,5 s.
- Scena 2: ton ușor ispititor la „84 pare la îndemână”.
- Scena 3: „**Stai.**” scurt, pauză mică după; accent pe „mai **puțin** de 42”.
- Scenele 4–5: pas cu pas; mică pauză înainte de „7 lei” și „14 lei”; „Deci **B**.” sigur.
- Scenele 6–7: ton neutru; „mai scumpe decât 6?” ca întrebare retorică, mirată.
- Scena 8: rar, ca o dictare.
- Scena 9: ton de provocare; nu sugera nicio literă.

## Repere de montaj
Timpii sunt orientativi (din script); vocea îi poate muta cu 1–2 s. Clipul se poate posta direct; ce urmează e opțional.

| Scena și momentul | Ce se întâmplă | Acțiune în CapCut |
|---|---|---|
| 1 Hook (~0–5,7 s) | Eticheta „Tip EN · Subiectul I.2”, enunțul, variantele A–D, 6 caiete albastre cu „42 lei” | Începe direct, fără intro. **Pauza de 1,5 s de după întrebare rămâne întreagă**: NU tăia, NU accelera |
| 2 Răspunsul tentant (~5,7–9,9 s) | Contur gri pe „C) 84 lei” | Fără efect |
| 3 Bunul-simț (~9,9–16,0 s) | 2 caiete roșii, 4 pălesc, „preț < 42 lei”, C și D tăiate | Swipe discret la tăierea lui C și D |
| 4 Un caiet (~16,0–20,5 s) | „42 : 6 = 7”, „1 caiet = 7 lei” | Pop discret la „7” |
| 5 Două caiete (~20,5–24,6 s) | „7 · 2 = 14”, cerc roșu pe „B) 14 lei” | Ding la cerc (momentul-cheie) |
| 6 Capcana (~24,6–28,6 s) | Contur gri pe C, „înmulțire în loc de împărțire” | Whoosh scurt la apariția textului gri |
| 7 Drumul greșit (~28,6–33,0 s) | „42 · 2 = 84” gri, „mai puține caiete → mai mulți lei?” | Fără efect. Dacă vocea e mai lungă, Freeze aici pe săgeată |
| 8 Regula (~33,0–36,9 s) | Caseta „Proporționalitate directă…”, marker galben pe „prețul unei bucăți” | Pop la marker. Bun pentru captură de ecran: nu tăia |
| 9 Itemul de final (~36,9–43,8 s) | Itemul cu pixurile, variante A–D nemarcate | Ține ultimul cadru 1–1,5 s după voce. Fără răspuns nicăieri |

Vocea mai scurtă → tai din coada scenei 9 (minimum 1 s după „comentarii”), niciodată din pauza scenei 1. Vocea mai lungă → Freeze pe ultimul cadru al scenei 7 sau 8. Nu trece de 55 s.

## Sunet
- Voce 100%. Reduce noise doar dacă auzi zgomot.
- Muzică 10–15%, calmă, fără versuri; continuă și în pauza de 1,5 s din scena 1; fade out în ultimele ~2 s.
- Efecte sonore la ~40%: swipe (scena 3), pop (scenele 4, 8), ding (scena 5), whoosh (scena 6). Nimic în pauza din scena 1.

## Subtitrări
- Sunt deja arse în video (29 de linii). NU adăuga Auto captions în CapCut și nici subtitrările automate ale platformei: ar apărea de două ori.
- În subtitrări nu apar simboluri: „împărțit la”, „ori”, în cuvinte. Calculele scrise (cu :, ·, <, →) se văd doar în animație.
- Intenționat fără două puncte: „Întâi, un caiet,” / „Apoi 2 caiete,” / „De salvat,” / „Acum tu,”.
- Verifică la vizionare numerele: „6 caiete costă” / „42 de lei.” / „Cât costă 2?” (scena 1), „84 pare la îndemână.” (scena 2), „de 42 de lei.” și „C și D nu pot fi.” (scena 3), „42 împărțit la 6, 7 lei.” (scena 4), „7 ori 2, 14 lei.” și „Deci B.” (scena 5), „42 ori 2.” și „mai scumpe decât 6?” (scena 7), „5 pixuri costă” / „35 de lei.” / „Cât costă 3?” (scena 9).
- Liniile cele mai lungi (24 de caractere): „42 împărțit la 6, 7 lei.” și „întâi prețul unei bucăți” (fără virgulă, intenționat). Verifică să stea pe un rând.

## Checklist QA înainte de publicare
- [ ] Pauza de 1,5 s după „Cât costă două?” există și ecranul stă nemișcat (timp de ales)
- [ ] Vocea spune „două caiete” și „Cât costă două?”, nu „doi”; „paisprezece”, nu „patruzeci”
- [ ] Fără sunet se înțelege: calculul corect („42 : 6 = 7”, „7 · 2 = 14”) e albastru/roșu, drumul greșit („42 · 2 = 84”) e tot gri; C și D tăiate, cerc roșu pe „B) 14 lei”, A neagră, neatinsă
- [ ] Înainte de scena 9 dispar complet cercul roșu de pe B, „14 lei” roșu și markerul galben de pe „14”: la itemul cu pixurile nicio variantă nu pare marcată
- [ ] Subtitrările nu acoperă variantele A–D, enunțul sau caseta cu regula; „lei”, „·” și „:” lizibile pe telefon
- [ ] Răspunsul la itemul cu pixurile nu apare nicăieri: nici în clip, nici în descriere, nici în comentariul fixat
- [ ] Durata ≤ 55 s (estimat ~44,8 s), fără subtitrări duble
