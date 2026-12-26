# Audit matematic: Lecția 30, Unghiuri și măsurarea lor, video.md (runda 2 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 2: corecturile
Comenzi (scratchpad, prefix `av28-`): `node av28-len.mjs 30` (lungimea fiecărei scene din coloana Voce, comparată cu runda 1), `node av28-calc.mjs`, `node av28-supr.mjs`.
- Sc. 7, Voce: „Colțul foii are nouăzeci de grade. Vârful în colț, o margine pe o latură: cealaltă latură sub foaie, ascuțit; pe margine, drept; în afară, obtuz.” = textul cerut, caracter cu caracter ✔ (145 de caractere). Cele trei cazuri sunt acum distincte și complete pentru unghiurile mai mici decât alungitul, ca în caiet („ascuțit, drept sau obtuz”) ✔.
- Sc. 7, Ce se vede: OB la 50° (sub foaie, ascuțit), la 90° (pe cealaltă margine, drept), la 130° (în afara foii, obtuz) = vocea ✔. 50 < 90 < 130 < 180 ✔.
- Sc. 7 nu dă răspunsul de la sc. 8: arată 90° ca drept, nu 60° ✔.
- Restul scenelor: lungimile 84, 113, 89, 114, 124, 126, 123 sunt identice cu runda 1, deci textul lor e cel deja verificat (40° < 115°; 180° − 25° = 155°; felurile unghiurilor; 26° + 51° = 77°; 150° − 90° = 60°) ✔.

## Video: lungimea vocii
- 918 caractere (84, 113, 89, 114, 124, 126, 145, 123): în 750–920 ✔.

## Video: ambiguități și riscuri în comentarii
- Sc. 7: „în afară, obtuz” nu acoperă alungitul (180°); acesta se recunoaște direct, iar caietul folosește colțul foii doar pentru ascuțit/drept/obtuz. Acceptabil (la fel ca în runda 1).

## Video: răspunsul la întrebarea de final
∢COB = 150° − 90° = 60° (ascuțit). Răspuns unic; nu apare în voce, pe ecran, în lecție, în activitatea `raportor` sau în test.

## Video, runda 1 (pe scurt)
RESPINS, cu o corectură: sc. 7 nu avea cazul drept („sub foaie, ascuțit; în afara foii, obtuz”). Corectura e aplicată exact în runda 2 (mai sus).

## Istoric
- Video, runda 1 (2026-12-26): RESPINS, cu 1 corectură (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 30, Unghiuri și măsurarea lor (runda 2, 2026-12-26)”, VERDICT: APROBAT. Auditul ei urmează neschimbat:

- Runda 1: RESPINS. Figura `taiat` desena mereu 43°, iar în activitate eticheta B ieșea din desen la 90°.
- Runda 2: ambele corecturi sunt rezolvate. Au fost preluate și observațiile 2 și 5. Calculele, cheile și pașii nu s-au schimbat și rămân corecte.

## Corectura 1: figura `taiat`, la scară
`taiat(a, b, x, y)` are O în (160, 140) și viewBox-ul 320 × 160. Laturile au 112 px, literele stau la raza 126, iar măsurile la raza 72, pe bisectoare. Am calculat unghiurile din coordonatele scrise în SVG (`node r2-l30-taiat.mjs`):

| Figura | OC (cerut) | OB (cerut) | Abaterea maximă |
|---|---|---|---|
| rez. 3 | 26,98° (27°) | 73,02° (73°) | 0,02° |
| rez. 4 | 50,00° (50°) | 125,00° (125°) | 0,00° |
| ex. 3 v1 | 33,97° (34°) | 91,02° (91°) | 0,03° |
| ex. 3 v2 | 46,01° (46°) | 84,00° (84°) | 0,01° |
| ex. 4 v1 | 57,98° (58°) | 140,00° (140°) | 0,02° |
| ex. 4 v2 | 78,98° (79°) | 165,00° (165°) | 0,02° |

- Toate abaterile sunt sub pragul de 1° ✔. OC e mereu între OA și OB ✔. La ex. 3 v1, „chiar un unghi obtuz” are acum un desen obtuz (91°) ✔.
- Literele A, C și B stau exact pe direcția laturilor (0°, a°, (a + b)°) ✔. Măsurile stau pe bisectoare, la a/2 și la a + b/2, adică în unghiul lor. Exemplu, cazul cel mai strâmt (27°, la 13,5°): colțurile textului sunt la 5,8 px și la 16,7 px sub OC și la circa 11 px deasupra lui OA ✔.
- Nicio etichetă nu iese din viewBox (verificat cu getBBox). Singura excepție e caseta lui „O”, care are 1–2 px de spațiu pentru coada literelor sub marginea de jos. Litera în sine se vede întreagă în capturi ✔.
- Capturile r2-l30-390-rezolvate.png, r2-l30-390-ex3.png, r2-l30-390-ex4.png și r2-l30-figs-v2.png (ex. 3 v1 și v2, ex. 4 v2 la 165°) se citesc fără suprapuneri ✔.

## Corectura 2: activitatea „Raportorul”
- La 90°, B e acum la (208, 16), în viewBox, în dreapta capătului lui OB. Se vede în captură ✔.
- Celelalte măsuri au B în aceleași poziții ca în runda 1 ✔.
- OB e la d° (abatere ≤ 0,01°) la toate cele 6 măsuri. Gradațiile, cifrele și textul cu felul unghiului sunt corecte ✔.
- Raza arcului la 160° variază între 33,8 și 34. Asta vine din rotunjirea capătului la o zecimală, era cunoscut din runda 1 și nu se vede.

## Celelalte modificări
- Indiciul de la ex. 5: „Dacă e împărțit în unghiuri congruente, împarți 180° la câte sunt.” ✔
- Rezolvatul 2: „72° → ascuțit: Între 0° și 90°.” ✔
- `node cursuri/clasa-5/genereaza.mjs 30` → „5 exerciții × 2 variante, verificate”, cod 0 ✔. Valorile exercițiilor nu s-au schimbat, deci verificarea suprapunerilor din runda 1 rămâne valabilă.

## Browser (Chrome headless, la 390 și 900 px)
- Toate răspunsurile corecte trec din prima, iar finalul arată „5 din 5 din prima încercare” ✔.
- Fiecare cheie din `w` își arată explicația: 24 de chei × 2 lățimi = 48, 0 abateri. Și „22,5”, tastat cu virgulă, își arată explicația ✔.
- La a doua greșeală apare rezolvarea, apoi „Unul la fel”, iar răspunsul corect al lui v2 trece ✔.
- Erori de pagină: 0. Derulare orizontală: niciuna ✔.

## Observații (nu blochează)
1. Indiciul de la ex. 1 și cheia „ascuțit” de la v1 spun tot „mai mic decât 90°”, fără „între 0° și 90°”. Pentru măsurile din lecție nu contează.
2. Ex. 4: cheile 92 și 96 („ai împrumutat, dar n-ai micșorat zecile”) ar fi utile. Sunt opționale.
3. La 390 px, figurile `taiat` sunt mici (85 mm). Măsurile se citesc totuși.

## Fișiere de lucru (scratchpad)
- C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2-l30-taiat.mjs, r2-l30-figs.mjs, r2-l30-audit.mjs, r2-l30-audit.json.
- Capturi: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\r2-l30-390-rezolvate.png, r2-l30-900-rezolvate.png, r2-l30-figs-v2.png, r2-l30-390-activ20.png … r2-l30-900-activ180.png, r2-l30-390-ex1.png … r2-l30-900-ex5.png.
