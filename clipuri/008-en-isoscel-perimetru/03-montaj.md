# Montaj: Isoscel, baza 10, perimetrul 36. Cât e AB?

## Vocea
Vocea și subtitrările sunt deja în `export/video-cu-voce.mp4`. Ascult-o o dată cap-coadă și verifică:
- „AB” = „a be”, „AC” = „a ce” (scenele 1 și 3), nu „ab”, „ac” sau „ei bi”.
- Literele „B” și „C” (scenele 3 și 4) rostite clar „be”, „ce”: „Deci B.” și „Capcana e C.”.
- „36” = „treizeci și șase” (scenele 1, 2, 5), întreg; „26” = „douăzeci și șase” (scenele 2, 3); „16” = „șaisprezece” (scenele 5, 6), nu „șaizeci”.
- „10, 10, 16” (scena 6) cu mici pauze între numere, ca o listă de laturi.
- „de două ori” (scena 7) rostit ca atare, nu „2 ori”.
- „încercuiești” (scena 1) întreg, fără silabe sărite.
- **Pauza de 1,5 s după „Pe care o încercuiești?”** (scena 1, din `voce-pauze.json` { "1": 1.5 }): trebuie să existe, cu ecranul nemișcat. E timpul de ales varianta; nu o tăia.

Dacă îți înregistrezi singur vocea:
- Scena 1: datele rar, „baza **10**”, „perimetrul **36**”; „Pe care o **încercuiești**?” ca întrebare, apoi taci 1,5 s.
- Scenele 2–3: pas cu pas; accent pe „**Scoți baza**” și „**două laturi egale**”. Mică pauză înainte de „13”; „Deci **B**.” sigur.
- Scena 4: „Capcana e **C**.” apăsat, pauză scurtă după.
- Scena 5: ritm puțin mai rapid, ton neutru (e drumul greșit).
- Scena 6: accent pe „**Citește ce latură e baza**”.
- Scena 7: rar, ca o dictare.
- Scena 8: ton de provocare; nu sugera nicio literă.

## Repere de montaj
Timpii sunt orientativi; vocea îi poate muta cu 1–2 s. Clipul se poate posta direct; ce urmează e opțional.

| Scena și momentul | Ce se întâmplă | Acțiune în CapCut |
|---|---|---|
| 1 Hook (~0–8,1 s) | Eticheta „Tip EN · Subiectul II.3”, enunțul, variantele A–D, triunghiul cu AB roșu și „?” | Începe direct, fără intro. **Pauza de 1,5 s de după întrebare rămâne întreagă**: NU tăia, NU accelera |
| 2 Scoți baza (~8,1–14,9 s) | „P = AB + AC + BC = 36 cm”, apoi „36 − 10 = 26” | Pop discret la „26” |
| 3 Împarți la 2 (~14,9–21,2 s) | „26 : 2 = 13”, „13 cm” pe AB, cerc roșu pe „B) 13 cm” | Ding la cerc (momentul-cheie) |
| 4 Capcana (~21,2–25,9 s) | Contur gri pe „C) 16 cm”, triunghiul gri cu „10 cm” pe laturile oblice | Whoosh scurt la apariția triunghiului gri |
| 5 Drumul greșit (~25,9–31,4 s) | „10 + 10 = 20”, „36 − 20 = 16”, „16 cm” cu „baza (citire greșită)” | Fără efect. Dacă vocea e mai lungă, Freeze aici pe „16 cm” |
| 6 Nu te salvează (~31,4–38,4 s) | „10 + 10 = 20 > 16”, linie gri spre „C) 16 cm”, C tăiat, marker galben pe „baza BC = 10 cm” | Swipe discret la tăierea lui C |
| 7 Regula (~38,4–42,7 s) | Caseta „perimetrul = baza + 2 · latura egală” | Pop la marker. Bun pentru captură de ecran: nu tăia |
| 8 Itemul de final (~42,7–49,3 s) | Itemul MNP, variante A–D nemarcate | Ține ultimul cadru 1–1,5 s după voce. Fără răspuns nicăieri |

Vocea mai scurtă → tai din coada scenei 8 (minimum 1 s după „comentarii”), niciodată din pauza scenei 1. Vocea mai lungă → Freeze pe ultimul cadru al scenei 5 sau 7. Nu trece de 55 s.

## Sunet
- Voce 100%. Reduce noise doar dacă auzi zgomot.
- Muzică 10–15%, calmă, fără versuri; continuă și în pauza de 1,5 s din scena 1; fade out în ultimele ~2 s.
- Efecte sonore la ~40%: pop (scenele 2, 7), ding (scena 3), whoosh (scena 4), swipe (scena 6). Nimic în pauza din scena 1.

## Subtitrări
- Sunt deja arse în video (34 de linii). NU adăuga Auto captions în CapCut și nici subtitrările automate ale platformei: ar apărea de două ori.
- În subtitrări nu apar simboluri: „minus”, „plus”, „la 2”, „de două ori”, în cuvinte. Ecuațiile scrise (cu −, :, ·, >) se văd doar în animație.
- Intenționat fără două puncte: „Scoți baza,” / „Baza, 36 minus 20, 16.” / „De salvat,” / „Acum tu,”.
- Verifică la vizionare numerele: „baza 10,” și „perimetrul 36.” (scena 1), „36 minus 10, 26.” (scena 2), „Împarți la 2, 13.” și „Deci B.” (scena 3), „Capcana e C.” (scena 4), „10 plus 10, 20.” și „Baza, 36 minus 20, 16.” (scena 5), „10, 10, 16 există.” (scena 6), „laturile egale au 8,” și „perimetrul 30.” (scena 8).
- Linia cea mai lungă (24 de caractere): „Inegalitatea nu te ajută” (fără punct, intenționat). Verifică să stea pe un rând.

## Checklist QA înainte de publicare
- [ ] Pauza de 1,5 s după „Pe care o încercuiești?” există și ecranul stă nemișcat (timp de ales)
- [ ] Fără sunet se înțelege: calculul corect (26, 13) e roșu/albastru, drumul greșit (20, 16) e tot gri, iar „16 cm” are eticheta „baza (citire greșită)”
- [ ] Triunghiul gri nu are literele A, B, C; linia gri duce „16 cm” la „C) 16 cm”, iar C e tăiat
- [ ] Cerc roșu pe „B) 13 cm”; A și D rămân negre, neatinse
- [ ] Subtitrările nu acoperă variantele A–D, enunțul sau caseta cu regula; „cm”, „·” și „:” lizibile pe telefon
- [ ] Itemul final: nicio variantă marcată și răspunsul (C) 14 cm) nu apare nicăieri: nici în clip, nici în descriere sau în comentariul fixat
- [ ] Durata ≤ 55 s (estimat ~50,3 s), fără subtitrări duble
