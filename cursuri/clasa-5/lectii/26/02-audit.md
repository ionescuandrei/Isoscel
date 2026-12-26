# Audit matematic: Lecția 26, Calcule și probleme cu de toate, video.md (runda 2 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 2: corecturile
- Sc. 6, Voce: „Ai fracții și zecimale? Le scrii pe toate în același fel. O cincime e zero virgulă doi, deci o cincime plus zero virgulă șapte fac zero virgulă nouă.” ✔ (149 de caractere). Nu se mai poate înțelege „fracțiile și zecimalele se scriu la fel” ✔. Ce se vede, neschimbat: „1/5 + 0,7 = 0,2 + 0,7 = 0,9” = vocea ✔.
- Sc. 8, Voce: „Acum tu: cât înseamnă trei ore și optsprezece minute, în ore, cu virgulă?” ✔. Ce se vede: „3 h 18 min = ? h pe galben; răspunsul (3,3 h) nu apare” ✔.

## Video, runda 2: calcule verificate
Comenzi (scratchpad, prefix `av2-`): `node av2-check.mjs` (lungimea fiecărei scene din coloana Voce, comparată cu numărătoarea pe scene din runda 1; textul scenelor corectate comparat caracter cu caracter cu corecturile din runda 1; calculele de mai jos).
- Sc. 6: 1/5 + 0,7 = 0,2 + 0,7 = 0,9 ✔.
- Sc. 8: 3 h 18 min = 3 + 18/60 = 3 + 0,3 = 3,3 h ✔.
- Restul scenelor: lungimile 93, 107, 123, 123, 120, 124 sunt identice cu runda 1, deci textul lor e cel deja verificat (1 h 30 min = 1,5 h; 12 min = 0,2 h; 3,2 + 0,8 · 4 = 6,4; 0,(3) · 2,4 = 0,8) ✔.

## Video: lungimea vocii
- 912 de caractere (93, 107, 123, 123, 120, 149, 124, 73): în 750–920 ✔.

## Video: suprapuneri ale noilor numere
- 18 minute nu apar în activitatea `ceas` (`M = [6, 12, 15, 20, 30, 45, 50]`), în `lectii/26/lectie.mjs`, în caiet sau în testul `zecimale` ✔. Nici în clipuri (fără 015) ✔.

## Video: ambiguități și riscuri în comentarii
- Activitatea arată 12 min = 0,2 h (exemplul din sc. 3). De acolo, 18 min = 0,3 h nu reiese direct, se calculează. Acceptabil.

## Video: răspunsul la întrebarea de final
3 h 18 min = 3 + 18/60 h = 3 + 3/10 h = 3,3 h. Răspuns unic; nu apare pe ecran, în voce sau pe pagină.

## Video: observații (nu blochează)
1. Antetul din `video.md` spune încă „runda 1” și „Vocea: 888 de caractere (estimat)”; acum sunt 912.

## Istoric
- Video, runda 2 (2026-12-26): APROBAT. Corecturile din runda 1 aplicate exact.
- Video, runda 1 (2026-12-26): RESPINS, cu 2 corecturi (sc. 6 „în același fel”, sc. 8 alt număr de minute).
- Lecția, fără video: „Audit matematic: Lecția 26, Calcule și probleme cu de toate (runda 2, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
- Runda 1: RESPINS, cu 2 corecturi. (1) Ex. 5 v2 „1 h 12 min” era afișat cu răspuns cu tot în activitatea `ceas`. (2) Ex. 4 v1 0,(6) · 1,5 folosea numerele exercițiului din caiet 0,(6) · 3/4 + 1,5.
- Runda 2: ambele corecturi sunt aplicate. A fost preluată și observația 1 (`pregatire.lectie: 25`).

## Runda 2: ce am verificat
- Ex. 4 v1: 0,(6) · 3,3 = {2/3} · 3,3 = 1,1 · 2 = 2,2 ✔; z 0,6 · 3,3 = 1,98 ✔; 0,66 · 3,3 = 2,178 ✔. `ok` verifică toate cele patru valori ✔. 3,3 nu apare în caiet ✔.
- Ex. 5 v2: 1 h 48 min = 1,8 h (48/60 = 4/5 = 0,8; 0,8 · 60 = 48) ✔; z 1,48 ✔. 48 nu e în lista activității {6, 12, 15, 20, 30, 45, 50} și nici în caiet ✔.
- Comandă: `node -e "console.log(2/3*3.3, 0.6*3.3, 0.66*3.3, 3.3/3, 48/60, 0.8*60)"` → 2.2 1.98 2.178 1.1 0.8 48 (cu rotunjirea erorilor de virgulă mobilă) ✔.
- `pregatire.lectie` este 25, lecția despre periodice ✔.
- Pagina: `node cursuri/clasa-5/genereaza.mjs 26` → cod 0, „5 exerciții × 2 variante, verificate” ✔.
- Răspunsurile, runda 2: Ex. 1: 3; 1. Ex. 2: 0,75; 1,85. Ex. 3: 3; 8. Ex. 4: 2,2; 2,4. Ex. 5: 2,4 h; 1,8 h. Toate sunt unice ✔.

## Runda 1 (păstrată pentru referință)


## Calcule verificate
Comandă:
`node -e "console.log(4.5-1.5*2.4, (4.5-1.5)*2.4, 2/5+0.35, 15/20, 4.5/3, 0.33*4.5, (3-0.6)/(4/5), 15/60, 0.15*60, 1.8+0.4*3, (1.8+0.4)*3, 6-2.5*2, (6-2.5)*2, 1/4+0.5, 1.4+0.5, 0.25+0.05, 3/5+1.25, 3.5+1.25, 0.06+1.25, 2.7/0.9, 27/0.9, 2.7/9, 3.2/0.4, 3.2/4, 32/0.4, 2/3*1.5, 0.6*1.5, 0.66*1.5, 7.2/3, 0.3*7.2, 0.33*7.2, 24/60, 12/60)"`
→ `0.9 7.2 0.75 0.75 1.5 1.485 3 0.25 9 3 6.6 1 7 0.75 1.9 0.3 1.85 4.75 1.31 3 30 0.3 8 0.8 80 1 0.9 0.99 2.4 2.16 2.376 0.4 0.2` (după rotunjirea erorilor de virgulă mobilă).

- Caseta `pregatire`: 3/4 = 0,75; 0,6 = 6/10 = 3/5; 0,(3) = 3/9 = 1/3; 1/2 = 0,5; 0,25 = 25/100 = 1/4; 0,(6) = 6/9 = 2/3 ✔. `ok` verifică aceste calcule ✔.
- Rezolvatul 1: 1,5 · 2,4 = 3,6 (15 · 24 = 360); 4,5 − 3,6 = 0,9; varianta greșită (4,5 − 1,5) · 2,4 = 7,2 ✔.
- Rezolvatul 2: 2/5 = 0,4; 0,40 + 0,35 = 0,75 = 3/4; 8/20 + 7/20 = 15/20 = 3/4 ✔.
- Rezolvatul 3: 0,(3) = 1/3; 4,5 : 3 = 1,5; cu 0,33: 1,485 ✔.
- Rezolvatul 4: 3 − 0,6 = 2,4; 4/5 = 0,8; 24 : 8 = 3 ✔.
- Rezolvatul 5: 15/60 = 1/4 = 0,25 → 2,25 h; 0,15 h = 9 min ✔.
- Ex. 1: 1,8 + 0,4 · 3 = 3 (greșit 6,6) ✔; 6 − 2,5 · 2 = 1 (greșit 7) ✔.
- Ex. 2: 1/4 + 0,5 = 0,75 (1,4 + 0,5 = 1,9; 0,25 + 0,05 = 0,3) ✔; 3/5 + 1,25 = 1,85 (3,5 + 1,25 = 4,75; 0,06 + 1,25 = 1,31) ✔.
- Ex. 3: 2,7 : 0,9 = 3 (27 : 0,9 = 30; 2,7 : 9 = 0,3) ✔; 3,2 : 0,4 = 8 (3,2 : 4 = 0,8; 32 : 0,4 = 80) ✔.
- Ex. 4: 0,(6) · 1,5 = 1 (0,6 · 1,5 = 0,9; 0,66 · 1,5 = 0,99) ✔; 0,(3) · 7,2 = 2,4 (0,3 · 7,2 = 2,16; 0,33 · 7,2 = 2,376) ✔.
- Ex. 5: 24 min = 24/60 h = 2/5 h = 0,4 h → 2,4 h ✔; 12 min = 1/5 h = 0,2 h → 1,2 h ✔.
- Toate cheile din `w` sunt rezultatul greșelii descrise; fiecare `z` e cheie în `w` ✔. La ex. 2 (`fr: true`), o fracție cu valoarea răspunsului (3/4, 37/20) primește „Valoarea e bună: scrie rezultatul ca număr” și nu e numărată ca greșeală ✔; 19/10 sau 3/10 sunt recunoscute după valoare ✔.
- Câmpurile `ok` verifică rezultatul corect și rezultatele greșite din `w` ✔.
- Pagina: `node cursuri/clasa-5/genereaza.mjs 26` → „5 exerciții × 2 variante, verificate”, cod 0; fișierul rezultat e identic cu `pagini/26.html` existent (`cmp`) ✔.

## Activitatea `ceas`
Am rulat `arata` în node pentru toate minutele (același script, `C:\Users\Administrator\AppData\Local\Temp\claude\s\464018816219\scratchpad\act.js`):
- 6 min = 6/60 = 1/10 = 0,1 h; 1 h 6 min = 1,1 h, nu 1,6 h ✔
- 12 min = 1/5 = 0,2 h; 1,2 h, nu 1,12 h ✔
- 15 min = 1/4 = 0,25 h; 1,25 h, nu 1,15 h ✔
- 20 min = 1/3 = 0,(3) h; 1,(3) h, nu 1,20 h; „Zecimala e periodică: la calcule păstrează fracția.” ✔
- 30 min = 1/2 = 0,5 h; 1,5 h, nu 1,30 h ✔
- 45 min = 3/4 = 0,75 h; 1,75 h, nu 1,45 h ✔
- 50 min = 5/6 = 0,8(3) h; 1,8(3) h, nu 1,50 h; mesajul de periodică ✔
- Bara: 60 min = 300 px, liniuțe la 5 min, liniuțe mari și etichete la 0, 15, 30, 45, 60 ✔. Texte corecte gramatical ✔.

## Suprapuneri
- Caiet (cap3, idx 6): 1/2 + 0,3 · 5/3; (2,5 − 3/4) : 0,7; 0,(3) · 6; 5 l : 3/4 l; capcana 1 h 30 min ≠ 1,30 h; exerciții: 2,4 + 0,6 · 5; 3/4 + 0,25; 2,3 kg, 45 min; (1,2 + 4/5) : 0,4; **0,(6) · 3/4 + 1,5**; 1,5 l − 3 · 250 ml; …
- **Ex. 5 v2** („Scrie 1 h 12 min în ore, cu virgulă.”): activitatea din aceeași pagină afișează, la butonul 12, exact „1 h 12 min = 1,2 h, nu 1,12 h”, adică răspunsul și greșeala lui Zero. Blochează (corectura 1).
- **Ex. 4 v1** (0,(6) · 1,5) folosește aceleași două numere ca exercițiul caietului 0,(6) · 3/4 + 1,5. Blochează (corectura 2).
- Ex. 3 v2: împărțitorul 2/5 = 0,4 e același ca în caiet ((1,2 + 4/5) : 0,4), dar restul calculului diferă. Observație.
- Ex. 2 v1 dă 0,75, același rezultat ca rezolvatul 2 și ca exemplul din casetă (3/4 = 0,75), prin alt calcul. Observație.
- Rezolvatul 5 (2 h 15 min) și minutul implicit din activitate (15) dau aceeași transformare, 15 min = 0,25 h. Sunt amândouă exemple: observație.

## Răspunsurile exercițiilor
Ex. 1: 3; 1. Ex. 2: 0,75; 1,85. Ex. 3: 3; 8. Ex. 4: 1; 2,4. Ex. 5: 2,4 h; 1,2 h. Toate sunt unice ✔.

## Corecturi obligatorii (runda 1, aplicate)
1. Ex. 5 v2: minutele 12 sunt în activitate → înlocuiește cu „Scrie 1 h 48 min în ore, cu virgulă.”, `r: '1.8'`, `z: '1.48'`, `w: { '1.48': 'Ora are 60 de minute, nu 100. 48 min = {48/60} h = {4/5} h = 0,8 h, deci 1,8 h.' }`; pașii: „48 min = {48/60} h”, „{48/60}«(12» = {4/5} = 0,8”, „1 h 48 min = 1,8 h” cu „Verificare: 0,8 · 60 = 48 de minute.”; `ok: eq(48 / 60, 0.8) && 48 / 12 === 4 && 60 / 12 === 5 && eq(0.8 * 60, 48)`. (48 nu e în activitate {6, 12, 15, 20, 30, 45, 50} și nici în caiet. Alternativ: se scoate 12 din lista `M` a activității.)
2. Ex. 4 v1: 0,(6) și 1,5 vin din exercițiul caietului → înlocuiește 1,5 cu 3,3: „Calculează: 0,(6) · 3,3.”, `r: '2.2'`, `z: '1.98'` (0,6 · 3,3), a doua cheie `'2.178'` (0,66 · 3,3); textele: „Atunci {2/3} · 3,3 = 3,3 : 3 · 2 = 2,2.” și „Cu fracția: {2/3} · 3,3 = 1,1 · 2 = 2,2.”; pașii „3,3 : 3 = 1,1” (o treime din 3,3), „1,1 · 2 = 2,2”; `ok: eq(2 / 3 * 3.3, 2.2) && eq(0.6 * 3.3, 1.98) && eq(0.66 * 3.3, 2.178)`. (Verificat: `node -e "console.log(2/3*3.3, 0.6*3.3, 0.66*3.3, 3.3/3)"` → 2.2, 1.98, 2.178, 1.1.)

## Observații (nu blochează)
1. `pregatire.lectie: 24` trimite la „Împărțirea zecimalelor. Media”, dar paragraful 2 și întrebarea 3 (0,(3), 0,(6)) sunt din lecția 25. Poate `lectie: 25`.
2. Ex. 2 (`fr: true`): la 3/4 pagina spune „scrie rezultatul ca număr, fără fracție”, deși enunțul „Calculează” nu cere forma. Nu e greșit (nu se numără ca greșeală), dar se poate preciza în enunț „scrie rezultatul cu virgulă”.
3. Suprapunerile minore de mai sus (0,4 ca împărțitor, rezultatul 0,75, 15 min).
