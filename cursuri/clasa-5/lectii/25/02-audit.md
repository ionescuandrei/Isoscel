# Audit matematic: Lecția 25, Fracții zecimale periodice, video.md (runda 2 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 2: corecturile
- Sc. 5, Voce: „Periodica simplă: la numărător perioada, la numitor câte un nouă pentru fiecare cifră. Zero virgulă șapte în perioadă e șapte noimi.” ✔ (132 de caractere). Regula e restrânsă acum la periodicele simple, deci 0,1(6) nu mai e un contraexemplu ✔. Ce se vede: „„periodică simplă: la numărător perioada; la numitor câte un 9 pentru fiecare cifră a perioadei” pe galben; 0,(7) = 7/9” ✔.
- Sc. 7, Voce: „Trei patruzecimi și șapte treizecimi sunt ireductibile. Patruzeci are doar divizorii primi doi și cinci: se termină. Treizeci îl are și pe trei: periodică.” ✔ (155 de caractere). Ipoteza ireductibilității e spusă înainte de criteriu ✔. Ce se vede: pastila „ireductibile”, apoi 3/40 (40 = 2 · 2 · 2 · 5, „se termină”) și 7/30 (30 = 2 · 3 · 5, 3 în roșu, „periodică”) = vocea ✔.

## Video, runda 2: calcule verificate
Comenzi (scratchpad, prefix `av2-`): `node av2-check.mjs` (lungimea fiecărei scene din coloana Voce, comparată cu numărătoarea pe scene din runda 1; textul scenelor corectate comparat caracter cu caracter cu corecturile din runda 1; calculele de mai jos).
- Sc. 5: 7/9 = 0,777… ✔.
- Sc. 7: cmmdc(3, 40) = 1, cmmdc(7, 30) = 1 ✔; 3/40 = 0,075 ✔; 7/30 = 0,2333… = 0,2(3) ✔.
- Restul scenelor: lungimile 75, 100, 104, 129, 140, 80 sunt identice cu runda 1, deci textul lor e cel deja verificat (1 : 3 = 0,(3); 18/99 = 2/11, cmmdc 9; 0,(63) = 7/11) ✔.

## Video: lungimea vocii
- 915 de caractere (75, 100, 104, 129, 132, 140, 155, 80): în 750–920 ✔.

## Video: ambiguități și riscuri în comentarii
- Sc. 5: în voce, „fiecare cifră” înseamnă fiecare cifră a perioadei. Se înțelege din „la numărător perioada”, iar ecranul o spune explicit. Acceptabil.
- Regula dă doar partea de după virgulă (de exemplu 2,(3) = 2 + 3/9). În video apar doar numere 0,(…), deci acceptabil.

## Video: răspunsul la întrebarea de final
0,(63) = 63/99 = 7/11 (simplificat cu 9; cmmdc(7, 11) = 1). Răspuns unic; nu apare pe ecran sau în voce.

## Video: observații (nu blochează)
1. Antetul din `video.md` spune încă „runda 1” și „Vocea: 895 de caractere (estimat)”; acum sunt 915.
2. Din runda 1: 0,(7) = 0,777… (sc. 2) e răspunsul exercițiului 1 a) din caiet. E doar notația.

## Istoric
- Video, runda 2 (2026-12-26): APROBAT. Corecturile din runda 1 aplicate exact.
- Video, runda 1 (2026-12-26): RESPINS, cu 2 corecturi (sc. 5 „periodica simplă”, sc. 7 „ireductibile”).
- Lecția, fără video: „Audit matematic: Lecția 25, Fracții zecimale periodice (runda 2, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
- Runda 1: RESPINS, cu 2 corecturi. (1) Ex. 2 v2 {1/6} → 0,1(6) era exercițiul 5 din caiet, invers. (2) Ex. 2 v1 {4/9} → 0,(4) lua numerele 0,(4), 0,4, 0,44 din exercițiul de ordonare al caietului.
- Runda 2: ambele corecturi sunt aplicate. Au fost preluate și observațiile 1–4 (ex. 4 v1 „ca fracție ireductibilă”, mesajele `e` generice la ex. 5, indiciul ex. 3, marcajul restului doar la final).

## Runda 2: ce am verificat
- Ex. 2 v1: {1/9} = 0,(1): 1 : 9 = 0 rest 1; 10 : 9 = 1 rest 1 ✔. Diagnosticele: 0,1 = {1/10} ✔; 0,(19) ✔; 0,11 se oprește ✔. `ok` ✔. 1/9 și 0,(1) nu apar în caiet sau în pagină ✔.
- Ex. 2 v2: {2/15} = 0,1(3): 20 : 15 = 1 rest 5; 50 : 15 = 3 rest 5 ✔. Diagnosticele: 0,(13) = 0,1313… ✔; 0,(3) = {1/3} ✔; 0,13 se oprește ✔. `ok` ✔.
- Comandă: `node -e "console.log(1/9, 2/15, 20%15, 50%15)"` → 0.111… 0.1333… 5 5 ✔.
- Ex. 4 v1: enunțul cere acum forma ireductibilă ✔. Ex. 5: mesajele `e` sunt „Valoarea e bună, dar se mai poate simplifica.” ✔. Ex. 3: indiciul spune „dacă nu are alți divizori primi decât 2 și 5” ✔.
- Activitatea `perioada` (lectie.js, rândul 385): marcajul apare doar când `gata`, pe prima apariție a restului repetat și pe repetarea lui. L-am rulat din nou în node pe toate cele 5 fracții: 1/3 (rest 1, pașii 0 și 1), 5/6 (rest 2, pașii 1 și 2), 3/11 (rest 3, pașii 0 și 2), 1/7 (rest 1, pașii 0 și 6), 7/20 (fără marcaj, finită). Pe pașii intermediari nu e marcat nimic ✔.
- Pagina: `node cursuri/clasa-5/genereaza.mjs 25` → cod 0, „5 exerciții × 2 variante, verificate” ✔.
- Răspunsurile, runda 2: Ex. 1: 0,(51); 2,3(8). Ex. 2: 0,(1); 0,1(3). Ex. 3: periodică; finită. Ex. 4: 8/9; 5/11. Ex. 5: 11/30; 7/45. Toate sunt unice ✔.

## Observație rămasă (nu blochează)
- Ex. 4 v2: mesajul `e` („45 și 99 se împart la 9”) presupune că elevul a scris 45/99. La altă fracție echivalentă (10/22) nu se potrivește. La fel ca la ex. 5, ar putea fi generic.

## Runda 1 (păstrată pentru referință)


## Calcule verificate
Comandă (toate valorile de mai jos):
`node -e "const g=(a,b)=>b?g(b,a%b):a; console.log(2/3, 7/12, 3/8, 5/6, 36/99, 4/11, 25/90, 5/18, 515/999, 51/99, 4/9, 1/6, 7/15, 6/15, 8/9, 8/99, 45/99, 5/11, 45/90, 33/90, 11/30, 36/90, 33/99, 14/90, 7/45, 15/90, 14/99, g(33,90), g(14,90), g(45,99), g(25,90), g(7,15))"`
→ `0.666… 0.58333… 0.375 0.8333… 0.3636… 0.3636… 0.2777… 0.2777… 0.515515… 0.515151… 0.444… 0.1666… 0.4666… 0.4 0.888… 0.0808… 0.4545… 0.4545… 0.5 0.3666… 0.3666… 0.4 0.333… 0.1555… 0.1555… 0.1666… 0.1414… 3 2 9 5 1`.

- Caseta `pregatire`: 12/18 = 2/3 (cmmdc 6); 12 = 2 · 2 · 3; 40 = 2 · 2 · 2 · 5; 9/12 = 3/4; 30 = 2 · 3 · 5; divizorii primi ai lui 20: 2 și 5 ✔. `ok` verifică exact aceste calcule ✔.
- Rezolvatul 1: 2 : 3 = 0 rest 2; 20 : 3 = 6 rest 2 → 0,(6) ✔.
- Rezolvatul 2: 70 : 12 = 5 rest 10; 100 : 12 = 8 rest 4; 40 : 12 = 3 rest 4 → 0,58(3) ✔.
- Rezolvatul 3: 3/8 = 0,375 (8 = 2³) finită; 5/6 = 0,8(3) (6 = 2 · 3) periodică; 3/12 = 1/4 = 0,25 ✔.
- Rezolvatul 4: 0,(36) = 36/99 = 4/11 (cmmdc 9); 40 : 11 = 3 rest 7, 70 : 11 = 6 rest 4 ✔.
- Rezolvatul 5: 0,2(7) = (27 − 2)/90 = 25/90 = 5/18 (cmmdc 5) ✔. Regula e cea din caiet ✔.
- Ex. 1: 0,515151… = 0,(51) ✔; 0,(515) = 0,515515… ≠ 0,(51) ✔; 2,3888… = 2,3(8) ✔.
- Ex. 2: 4/9 = 0,(4) (40 : 9 = 4 rest 4) ✔; 1/6 = 0,1(6) (10 : 6 = 1 rest 4, 40 : 6 = 6 rest 4) ✔; 0,(6) = 2/3 ✔.
- Ex. 3: 7/15 ireductibilă, 15 = 3 · 5 → periodică, 0,4(6) (70 : 15 = 4 rest 10, 100 : 15 = 6 rest 10) ✔; 6/15 = 2/5 = 0,4 finită ✔.
- Ex. 4: 0,(8) = 8/9 (ireductibilă) ✔; 8/10 = 4/5 = 0,8 ✔; 8/99 = 0,(08) ✔. 0,(45) = 45/99 = 5/11 ✔; 45/100 = 9/20 = 0,45 ✔; 45/90 = 0,5 ✔.
- Ex. 5: 0,3(6) = 33/90 = 11/30 ✔; 36/90 = 2/5 ✔; 33/99 = 1/3 ✔. 0,1(5) = 14/90 = 7/45 ✔; 15/90 = 1/6 ✔; 14/99 = 0,(14) ✔.
- Toate cheile din `w` sunt chiar rezultatul greșelii descrise; fiecare `z` e cheie în `w` ✔. La `frac`, nicio cheie din `w` nu e echivalentă cu `r` (deci nu e „mâncată” de mesajul `e`) ✔.
- Câmpurile `ok` verifică resturile, simplificările și valorile zecimale ale fiecărei variante ✔ (la ex. 1 sunt `true`, nu e nimic de calculat).
- Pagina: `node cursuri/clasa-5/genereaza.mjs 25` → „5 exerciții × 2 variante, verificate”, cod 0; fișierul rezultat e identic cu `pagini/25.html` existent (`cmp`) ✔.

## Activitatea `perioada`
Am copiat `zec` și `arata` în node și am afișat toate cele 5 fracții, la fiecare pas k (scriptul: `C:\Users\Administrator\AppData\Local\Temp\claude\s\464018816219\scratchpad\act.js`, rulat cu `node act.js`).
- 1/3: 1 : 3 = 0 r 1; 10 : 3 = 3 r 1 → 0,(3), „periodică simplă” ✔.
- 5/6: 5 : 6 = 0 r 5; 50 : 6 = 8 r 2; 20 : 6 = 3 r 2 → 0,8(3), „periodică mixtă” ✔.
- 3/11: 3 : 11 = 0 r 3; 30 : 11 = 2 r 8; 80 : 11 = 7 r 3 → 0,(27) ✔.
- 1/7: resturile 1, 3, 2, 6, 4, 5, 1 → 0,(142857) ✔.
- 7/20: 70 : 20 = 3 r 10; 100 : 20 = 5 r 0 → 0,35, „zecimală finită”, „Restul 0: împărțirea s-a terminat.” ✔.
- Marcajul (`<mark>`) cade pe prima apariție a restului care se repetă și pe repetarea lui ✔. Textele sunt corecte gramatical ✔.
- Observație: marcajul primei apariții apare de la primul pas (la 1/3, 3/11, 1/7 chiar la k = 0; la 5/6 la k = 1), înainte ca restul să se fi repetat. E corect, dar dă dinainte răspunsul la „care rest se repetă?”. Mai bine marcat doar când `gata`.

## Suprapuneri
- Caiet (cap3, idx 5): 1/3, 5/6 = 0,8(3), 3/11 = 0,(27), 7/20, 0,8(3) = 5/6, 2,(4), capcana 0,(6) = 6/10; exerciții: 0,777…, 1,454545…, 0,2(16), 2/9, 0,(5), 0,(12), **0,1(6) = 1/6**, **0,4; 0,(4); 0,45; 0,44**, 9/40, 5/12, 7/35, 0,(285), 1/7, 2/7, 3/7.
- **Ex. 2 v2** (1/6 → 0,1(6)) este exact exercițiul 5 al caietului, invers: rezolvarea din caiet scrie „0,1(6) = … = 1/6”. Blochează (corectura 1).
- **Ex. 2 v1** (4/9 → 0,(4)) are răspunsul și două variante greșite (0,4; 0,44) luate din exercițiul de ordonare al caietului (0,4; 0,(4); 0,45; 0,44). Blochează (corectura 2).
- Ex. 4 v2 (0,(45)) seamănă cu 1,(45) și 0,45 din caiet, dar sarcina diferă (caietul doar scrie perioada, nu transformă în fracție). Observație.
- Rezolvatul 3 folosește 5/6 = 0,8(3), exemplul caietului; rezolvatul 1 dă 2/3 = 0,(6), care e capcana caietului. Sunt exemple, nu exerciții: observație.
- Între exerciții și rezolvatele sau activitatea din pagină nu se repetă numere ✔.

## Răspunsurile exercițiilor
Ex. 1: 0,(51); 2,3(8). Ex. 2: 0,(4); 0,1(6). Ex. 3: periodică; finită. Ex. 4: 8/9; 5/11. Ex. 5: 11/30; 7/45. Toate sunt unice ✔.

## Corecturi obligatorii (runda 1, aplicate)
1. Ex. 2 v2 („Transformă {1/6} în fracție zecimală.”) → copiază exercițiul 5 din caiet → înlocuiește cu {2/15}: `o: ['0,1(3)', '0,(13)', '0,(3)', '0,13']`, `r: '0,1(3)'`, `z: '0,(13)'`; `w`: '0,(13)': „0,(13) = 0,131313…. Împarte: 20 : 15 = 1, rest 5; 50 : 15 = 3, rest 5; se repetă doar 3.”; '0,(3)': „0,(3) = {1/3}. Prima cifră este 1 (20 : 15 = 1, rest 5); abia apoi se repetă 3.”; '0,13': „0,13 se oprește. Restul 5 se repetă, deci 3 continuă: 0,1333… = 0,1(3).”; pașii: „20 : 15 = 1, rest 5”, „50 : 15 = 3, rest 5”, „{2/15} = 0,1(3)”; `ok: 20 - 15 === 5 && 50 - 45 === 5 && Math.abs(2 / 15 - 0.1333333333) < 1e-9`. (Verificat: `zec(2,15)` = 0,1(3); 2/15 nu apare în caiet sau în pagină; 7/15 de la ex. 3 e alt număr.)
2. Ex. 2 v1 („Transformă {4/9} în fracție zecimală.”) → numerele 0,(4), 0,4, 0,44 vin din exercițiul de ordonare al caietului → înlocuiește cu {1/9}: `o: ['0,(1)', '0,1', '0,(19)', '0,11']`, `r: '0,(1)'`, `z: '0,1'`, cu aceleași trei diagnostice adaptate (0,1 = {1/10}; 10 : 9 = 1, rest 1) și `ok: 9 * 1 + 1 === 10 && Math.abs(1 / 9 - 0.1111111111) < 1e-9`.

## Observații (nu blochează)
1. Ex. 4 v1: enunțul „Scrie 0,(8) ca fracție.” nu cere forma ireductibilă, dar la {16/18} pagina răspunde „se mai poate simplifica”. Pentru consecvență cu v2 și ex. 5: „ca fracție ireductibilă”.
2. Ex. 5: mesajele `e` („33 și 90 se împart la 3”, „14 și 90 se împart la 2”) presupun că elevul a scris exact 33/90, respectiv 14/90. La altă fracție echivalentă (de exemplu 22/60) mesajul nu se potrivește. Mai sigur: „Valoarea e bună, dar se mai poate simplifica.”
3. Indiciul ex. 3: „dacă are doar divizorii primi 2 și 5” poate fi citit „trebuie să le aibă pe amândouă”. Caietul spune „doar 2 sau 5”; de exemplu: „dacă nu are alți divizori primi decât 2 și 5”.
4. Activitatea: marcajul restului înainte de a se repeta (vezi mai sus).
5. Suprapunerile minore: ex. 4 v2 cu 1,(45)/0,45 din caiet; rezolvatele 1 și 3 cu exemplul și capcana caietului.
