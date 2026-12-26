# Audit matematic: Lecția 27, Date, tabele și grafice, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av-`): `node av-len.mjs 14 … 27` (suma coloanei Voce, fără bare și spații de margine; 14–19: 758, 863, 848, 804, 890, 869) și `node av-calc.mjs` (toate calculele de mai jos).
- Sc. 1: 3 + 5 + 2 = 10 copii ✔; media greșită a lui Zero (0 + 1 + 2) : 3 = 1 ✔. Capcana e cea din caiet (fără frecvențe) și e corectată explicit în sc. 2, 5, 6 ✔.
- Sc. 5: 0 · 3 + 1 · 5 + 2 · 2 = 0 + 5 + 4 = 9 ✔.
- Sc. 6: 9 : 10 = 0,9 ✔.
- Sc. 7: 0 ≤ 0,9 ≤ 2 ✔.
- Sc. 8: (4 · 8 + 6 · 10) : 10 = 92 : 10 = 9,2 ✔ (`(4*8+6*10)/10` → 9.2).

## Video: lungimea vocii
- 879 de caractere (167, 92, 122, 78, 120, 91, 102, 107): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Genul: „trei n-au niciunul, cinci au un frate, doi au doi frați” (copii) ✔; „patru elevi”, „șase elevi” ✔.
- Sc. 7: „media stă între cea mai mică și cea mai mare valoare” ✔ (inclusiv capetele; caietul o spune la lecția 24).
- Suprapuneri cu rezolvatele (12 elevi și animalele; graficul cu fructe; 5 elevi 7, 3 elevi 8, 2 elevi 10; temperatura; media 8 cu 7, 9, 7) și exercițiile (golurile; mărimile de pantofi; culorile; animalele; bibliotecile; bicicletele; 3 · 5, 5 · 7, 2 · 9; 2 · 1, 5 · 2, 3 · 3; graficele): niciuna ✔. Activitatea `frecventa` („Câți frați ai?”: 0 → 2, 1 → 5, 2 → 2, 3 → 1, media 1,2; notele; minutele): alte date decât sc. 1 și sc. 8 ✔. Clipurile: 0 apariții ✔.

## Video: ambiguități și riscuri în comentarii
- „Nouă împărțit la zece fac zero virgulă nouă” → acordul „face” ar fi mai îngrijit; nu ține de matematică.

## Video: răspunsul la întrebarea de final
(4 · 8 + 6 · 10) : (4 + 6) = 92 : 10 = 9,2. Răspuns unic; nu apare pe ecran sau în voce. Verificare: 8 ≤ 9,2 ≤ 10.

## Video: observații (nu blochează)
1. Sc. 8 are aceleași frecvențe (4 și 6 elevi) ca exercițiul 8 din caiet („4 elevi au luat 6, 6 elevi au luat 8…”), dar alte note și alt răspuns. Nu blochează.

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 27, Date, tabele și grafice (runda 2, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
- Runda 1: RESPINS, cu 2 corecturi. (1) La rezolvatul 2, barele 3 și 7 cădeau între liniile ajutătoare. (2) Ex. 4 v1 repeta datele exercițiului 8 din caiet.
- Runda 2: ambele corecturi sunt aplicate. Au fost preluate și observațiile 1–3.

## Runda 2: ce am verificat
- Rezolvatul 2: `bars([mere 6, banane 4, pere 2, struguri 8], 8, 2)`. Toate valorile cad pe liniile 0–8 ✔. Totalul 6 + 4 + 2 + 8 = 20 ✔, diferența 8 − 2 = 6 ✔. Enunțul e acum „Cu câți elevi mai mulți au ales strugurii decât perele?” ✔. `ok` e actualizat ✔.
- Ex. 4 v1: (5 · 3 + 7 · 5 + 9 · 2) : 10 = 68 : 10 = 6,8 ✔. Cheile: z 7 = (5 + 7 + 9) : 3, apoi 68 (suma neîmpărțită) și 6 (partea întreagă). Sunt distincte și fiecare explicație corespunde ✔. Nu mai repetă caietul ✔.
- Ex. 4 v2: cheia '2' acoperă acum și tăierea zecimalelor. Textul e corect pentru ambele greșeli ✔.
- Ex. 5: indiciul are ghilimele („Cu cât a crescut”) ✔.
- Ex. 5 v1: `linie([4, 6, 8, 10, 6], 0, 12, 2)`. Toate valorile sunt pe liniile ajutătoare ✔. De la 8:00 la 14:00: 10 − 4 = 6 ✔. Cheile: 10 (valoarea de la 14:00), 14 (suma), 4 (valoarea de la 8:00) ✔. Răspunsul diferă de al rezolvatului 4 (8) ✔.
- Comandă: `node -e "console.log(6+4+2+8, 8-2, 5*3+7*5+9*2, 68/10, (5+7+9)/3, 1*2+2*5+3*3, 21/10, 10-4, 10+4)"` → 20 6 68 6.8 7 21 2.1 6 14 ✔.
- Pagina: `node cursuri/clasa-5/genereaza.mjs 27` se termină cu cod 0 și raportează „5 exerciții × 2 variante, verificate” ✔.
- Răspunsurile, runda 2: Ex. 1: 4; 5. Ex. 2: 25; 28. Ex. 3: 12; 24. Ex. 4: 6,8; 2,1. Ex. 5: 6; 8. Toate sunt unice ✔.

## Observații, runda 2 (nu blochează)
1. Ex. 5 v1 folosește aceleași ore (8:00–14:00) ca graficul cu linii din teoria caietului. Temperaturile (4, 6, 8, 10 față de 6, 9, 13, 12) și răspunsul diferă, deci se acceptă.
2. Ex. 5 v1: răspunsul 6 este și temperatura de la 16:00. Un elev care citește din greșeală punctul de la 16:00 primește „Corect”. E un risc mic.
3. În caiet, graficele din teorie au valori între liniile ajutătoare (5 și 7; 9 și 13). Rămâne la decizia utilizatorului.

## Runda 1 (păstrată pentru referință)


## Calcule verificate
Comandă:
`node -e "console.log((4+6+8)/3,7/2,14/2,16/4,15/2,7+9+4+5,8+11+3+6,6*4+8*5+10,74/10,2+10+9,21/10,21/3,(6+8+10)/3,(1+2+3)/3,7*5+8*3+20,79/10,25/3,32-23,(7+9+7+9)/4)"`
→ `6 3.5 7 4 7.5 25 28 74 7.4 21 2.1 7 8 2 79 7.9 8.333333333333334 9 8` ✔.

- Caseta `pregatire`: (4 + 6 + 8) : 3 = 6; 7 : 2 = 3,5; (5 + 9) : 2 = 7; 16 : 4 = 4; 15 : 2 = 7,5 ✔. `lectie: 24` (media) ✔.
- Rezolvatul 1: 0 → 3 (locurile 1, 5, 10), 1 → 6 (2, 3, 6, 8, 11, 12), 2 → 2 (4, 9), 3 → 1 (7); 3 + 6 + 2 + 1 = 12 ✔.
- Rezolvatul 2: 6 + 4 + 3 + 7 = 20; 7 − 3 = 4 ✔ la calcul, dar graficul nu se poate citi exact (corectura 1).
- Rezolvatul 3: 35 + 24 + 20 = 79; 79 : 10 = 7,9; fără frecvențe 25 : 3 = 8,(3) ✔.
- Rezolvatul 4: 12 − 4 = 8; maximul 12 la 12:00, apoi 10 și 6 ✔.
- Rezolvatul 5: 8 · 4 = 32; 7 + 9 + 7 = 23; 32 − 23 = 9; verificare 32 : 4 = 8 ✔.
- Ex. 1 v1: 2 apare pe locurile 1, 4, 6, 9 → 4 ✔; chei: 2 (valoarea), 9 (toate meciurile), 3 (unul scăpat) ✔. v2: 36 pe locurile 1, 3, 6, 8, 10 → 5 ✔; chei 36, 10, 4 ✔.
- Ex. 2 v1: 25 ✔; 4 (culorile), 9 (frecvența maximă) ✔. v2: 28 ✔; 4 (răspunsuri diferite), 22 (fără „niciunul”), 11 (maximul) ✔.
- Ex. 3 v1: 16 − 4 = 12 ✔; 16 (doar miercuri), 20 (suma), 4 (doar marți) ✔. v2: 4 + 8 + 12 = 24 ✔; 12 (bara maximă), 3 (lunile), 8 = 12 − 4 ✔.
- Ex. 4 v1: 74 : 10 = 7,4 ✔; 8 = (6 + 8 + 10) : 3, 74, 7 ✔. v2: 21 : 10 = 2,1 ✔; 2 = (1 + 2 + 3) : 3, 21, 7 = 21 : 3 ✔.
- Ex. 5 v1: 10 − 2 = 8 ✔; 10, 12, 2 ✔. v2: 12 − 4 = 8 ✔; 12, 16, 10 = 12 − 2 ✔.
- Fiecare `z` e cheie în `w`; nicio cheie nu e egală cu `r`; fiecare explicație din `w` descrie exact calculul care dă cheia ✔ (excepție de formulare: observația 2).
- Câmpurile `ok` verifică răspunsul corect și greșelile ✔.
- Pagina: `node cursuri/clasa-5/genereaza.mjs 27` → „5 exerciții × 2 variante, verificate”, cod 0; rezultatul e identic (`cmp`) cu `pagini/27.html` existent ✔.

## Graficele: citirea pe liniile ajutătoare
`bars` și `linie` desenează linii la min, min + step, …, max.
- Rezolvatul 2: `bars(..., 8, 2)` → linii la 0, 2, 4, 6, 8. **Pere 3 și struguri 7 cad între linii** → nu se citesc exact ✘ (corectura 1).
- Rezolvatul 4: `linie(..., 0, 12, 2)`: 4, 8, 12, 10, 6 pe linii ✔.
- Ex. 3 v1: `bars(..., 16, 4)`: 12, 4, 16, 8 ✔. v2: 4, 8, 12 ✔.
- Ex. 5 v1: `linie(..., 0, 12, 2)`: 2, 6, 10, 8, 4 ✔. v2: 2, 4, 8, 12 ✔.

## Activitatea `frecventa`
Am rulat aceeași logică din `lectie.js` în node:
`node -e "const S=[[1,0,2,1,1,3,0,1,2,1],[9,10,8,9,7,9,10,9,8,9],[10,5,15,10,20,10,5,15]];for(const D of S){const V=[...new Set(D)].sort((a,b)=>a-b),F=V.map(v=>D.filter(d=>d===v).length),t=V.reduce((a,v,i)=>a+v*F[i],0);console.log(V.join(),F.join(),D.length,t,t/D.length,V.reduce((a,b)=>a+b,0)/V.length)}"`
- Frați: 0 → 2; 1 → 5; 2 → 2; 3 → 1; suma 10; (0 · 2 + 1 · 5 + 2 · 2 + 3 · 1) : 10 = 12 : 10 = 1,2; fără frecvențe 6 : 4 = 1,5 ✔.
- Note: 7 → 1; 8 → 2; 9 → 5; 10 → 2; suma 10; 88 : 10 = 8,8; fără frecvențe 34 : 4 = 8,5 ✔.
- Minute: 5 → 2; 10 → 3; 15 → 2; 20 → 1; suma 8; 90 : 8 = 11,25; fără frecvențe 50 : 4 = 12,5 ✔.
- Sortarea e numerică (comparator), deci 5 < 10 < 15 < 20 ✔. Bara cea mai înaltă: 5 · 26 = 130 px < 160 px, eticheta la y = 24, fără suprapunere cu „câți elevi ↑” ✔. `vg` pune virgula ✔.
- Seturile activității nu apar în exerciții și nici în rezolvate ✔.

## Suprapuneri cu caietul (cap3, ultima lecție)
- Caiet, ex. 8: „4 elevi au luat 6, 6 elevi au luat 8 și restul au luat 10”. **Ex. 4 v1**: „4 elevi au luat 6 puncte, 5 elevi au luat 8 puncte și 1 elev a luat 10 puncte”. Aceleași valori (6, 8, 10), același „4 elevi au luat 6” și aceeași cerință (media) ✘ (corectura 2).
- Ex. 5 v1 folosește orele 8:00, 10:00, 12:00 ca graficul cu linii din teoria caietului (cu alte temperaturi). Observație.
- Restul (notele 7, 8, 8, 9…, înghețatele 20/35/25, temperaturile 12…11, frații 8/12/4/1, 6 din 20) nu se repetă ✔.

## Ambiguități și riscuri
- Rezolvatul 4, „Când a început să scadă? După 12:00”: graficul are doar puncte din 3 în 3 ore; „după 12:00” e corect și nu pretinde ora exactă ✔.
- Ex. 4 v2: cine scrie 2 pentru că a tăiat zecimala din 2,1 primește explicația „Ai făcut media valorilor (1 + 2 + 3) : 3”. Rezultatul e același, iar calculul corect arătat e bun. Observația 2.

## Răspunsurile exercițiilor
Ex. 1: 4; 5. Ex. 2: 25; 28. Ex. 3: 12; 24. Ex. 4: 7,4; 2,1. Ex. 5: 8; 8. Toate sunt unice.

## Corecturi obligatorii
1. **Rezolvatul 2**: barele „pere 3” și „struguri 7” cad între liniile 0, 2, 4, 6, 8 → valorile nu se pot citi exact. Varianta propusă: valori pare, de exemplu `bars([['mere', 6], ['banane', 4], ['pere', 2], ['struguri', 8]], 8, 2, 400, 'elevi')`. Atunci pașii devin „mere 6, banane 4, pere 2, struguri 8”, „6 + 4 + 2 + 8 = 20 de elevi”, „8 − 2 = 6” cu „au ales strugurii cu 6 elevi mai mulți decât perele”, iar `ok: 6 + 4 + 2 + 8 === 20 && 8 - 2 === 6`. (Altă variantă: valorile rămân și se pune `step` 1.) Tot aici, enunțul „Cu câți au ales mai mulți strugurii decât perele?” sună stângaci. Varianta propusă: „Cu câți elevi mai mulți au ales strugurii decât perele?”.
2. **Ex. 4 v1** repetă datele exercițiului 8 din caiet (6, 8, 10 puncte, „4 elevi au luat 6”). Varianta propusă: „La un concurs, 3 elevi au luat 5 puncte, 5 elevi au luat 7 puncte și 2 elevi au luat 9 puncte. Care este media punctelor?”, `r: '6.8'`, `z: '7'`, `w`:
   - `'7'`: „Ai făcut media valorilor (5 + 7 + 9) : 3, fără frecvențe. Cei 5 elevi cu 7 puncte contează de 5 ori: (5 · 3 + 7 · 5 + 9 · 2) : 10 = 68 : 10 = 6,8.”
   - `'68'`: „Ai făcut suma, dar n-ai împărțit-o. Sunt 3 + 5 + 2 = 10 elevi: 68 : 10 = 6,8.”
   - `'6'`: „Ai păstrat doar partea întreagă. Împărțirea continuă după virgulă: 68 : 10 = 6,8.”
   - Pașii: „3 + 5 + 2 = 10 elevi”, „5 · 3 + 7 · 5 + 9 · 2 = 15 + 35 + 18 = 68”, „68 : 10 = 6,8”; `ok: 5 * 3 + 7 * 5 + 9 * 2 === 68 && eq(68 / 10, 6.8) && (5 + 7 + 9) / 3 === 7`.
   - Verificat: `node -e "console.log(5*3+7*5+9*2, 68/10, (5+7+9)/3)"` → 68 6.8 7. Cheile 7, 68, 6 sunt distincte și diferite de 6,8 ✔.

## Observații (nu blochează)
1. Indiciul ex. 5: „Cât a crescut înseamnă diferența lor” → mai clar „„Cu cât a crescut” înseamnă diferența lor”, cu ghilimele.
2. Ex. 4 v2, cheia `'2'`: pentru cine a tăiat zecimala, explicația nu descrie greșeala lui. O formulare care le acoperă pe amândouă: „Ai făcut media valorilor (1 + 2 + 3) : 3, fără frecvențe, sau ai păstrat doar partea întreagă. …”.
3. Ex. 5 v1 seamănă mult cu rezolvatul 4: aceeași formă a graficului, aceeași axă 0–12, același răspuns 8. Merge, dar ar putea fi variat.
4. În caiet (în afara acestei lecții), graficele din teorie au valori între liniile ajutătoare: barele 5 și 7 la pasul 2, iar la grafic cu linii 9 și 13, cu pasul 2 de la 4. Problema e aceeași ca la corectura 1.

## Notă, 23.12.2026 (după runda 2): ex. 5 v1 și caietul
- Schimbarea: în ex. 5 v1, punctul de la 16:00 este acum 8 grade, nu 6. Graficul devine `linie([4, 6, 8, 10, 8], 0, 12, 2)`. Rezolvă observația 2 din runda 2: citirea greșită a ultimului punct nu mai dă răspunsul 6.
- Verificat: 8 e pe liniile 0, 2, …, 12 ✔. Răspunsul rămâne 10 − 4 = 6 ✔. Cheile 10, 14 și 4 rămân corecte, iar 8 nu e cheie de eroare. Pașii rezolvării nu citează punctul de la 16:00. `ok` (10 − 4 === 6 && 10 + 4 === 14) e adevărat. Comanda: `node -e "console.log(10-4, 10+4, 8-4)"` → 6 14 4 ✔.
- `node cursuri/clasa-5/genereaza.mjs 27`: cod 0, „5 exerciții × 2 variante, verificate”. pagini/27.html regenerat e identic cu cel existent (`cmp`), deci pagina conține deja schimbarea.
- Observații, fără să blocheze: (a) răspunsul 6 e tot temperatura de la 10:00; un elev care citește 10:00 în loc de 14:00 primește „Corect”, dar riscul e mai mic decât la ultimul punct. (b) Cine scade 16:00 − 8:00 (8 − 4) obține 4 și primește explicația „Ai citit temperatura de la 8:00”, care nu descrie greșeala lui. Ambele sunt riscuri mici.
- Observațiile 1 și 3 din runda 2 (caietul): graficul cu linii din teoria caietului are acum 6, 10, 14, 12 (pe linii), iar barele sunt la pasul 1. Ex. 5 v1 online (4, 6, 8, 10, 8) diferă în continuare. Detaliile sunt în fise/caiet-clasa-5/02-audit.md.
- Verdictul rămâne APROBAT.
