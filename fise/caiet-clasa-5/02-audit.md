# Audit matematic: Matematica lui Iso și Zero · clasa a V-a (versiunea: corectura din 23.12.2026, L27, graficele)
VERDICT: APROBAT

## Istoric
- Versiunea anterioară (21.12.2026): APROBAT integral. Lecțiile 1–19 în runda 3 (02-audit-A.md), lecțiile 20–35 și testul final în runda 2 (02-audit-B.md). PDF de 82 de pagini.
- Corectura din 22.12.2026, L16 (cap2.mjs, p. 34, „Introducem întregii în fracție”: 3 = 15/5, apoi 15/5 + 2/5 = 17/5): APROBAT. Calcule verificate cu `node -e "console.log(3*5, 3*5+2, 17/5===3+2/5, 15/5===3, (15+2)/5===17/5, 4*7+3)"` → `15 17 true true true 31`; ex. 2 din L16 (31/7) rămâne corect; pagina 34 fără nimic tăiat. Corectura este deja în HEAD (commitul b7a6d40).
- Corectura din 22.12.2026, L17 / L18 / test final: reaudit după corectura cerută de utilizator ca, în caiet, să nu mai apară răspunsul la întrebarea clipului 012 („1/2 + 1/4 = ?”): dialogul din L17 (p. 36), L18 ex. 8 (p. 39, răspuns p. 78), testul final ex. 12 (p. 75, răspuns p. 81). APROBAT; detaliile în secțiunile de mai jos (Ce s-a schimbat, punctele 1–3). Corectura este deja în HEAD (commitul 64d8e21).
- Corectura din 22.12.2026, L26 ex. 7: reaudit după corectura L26 ex. 7 (cap3.mjs r. 137, p. 55, răspuns p. 79), ultimul loc din caiet cu suma 1/4 + 1/2 (întrebarea deschisă a clipului 012). APROBAT. Detaliile în secțiunea „Corectura L26 ex. 7” de mai jos (păstrată).
- Runda de acum (23.12.2026): reaudit după corectura graficelor din L27 (cap3.mjs r. 145, 146 și ex. 3; p. 56–57), cerută de utilizator pentru că unele valori cădeau între liniile ajutătoare. APROBAT. Detaliile în secțiunea „Corectura L27, graficele” de mai jos.

## Corectura L27, graficele (runda de acum, 23.12.2026)
**Ce s-a schimbat (verificat cu git).** `git diff -- fise/caiet-clasa-5/cap3.mjs`: 3 linii. (1) r. 145, graficul cu bare din teorie: `bars(..., 8, 1, ...)` în loc de pasul 2; valorile 2, 5, 7, 4, 2 neschimbate. (2) r. 145, graficul cu linii din teorie: 6, 9, 13, 12 → 6, 10, 14, 12, axa 4–14 cu pasul 2 neschimbată. (3) r. 146: „ca temperatura din desenul din dreapta” → „ca temperatura din al doilea desen”. (4) Ex. 3: `bars(..., 40, 5, 330)` în loc de pasul 10; valorile 20, 35, 25 neschimbate. `git diff --word-diff=porcelain` pe fisa.html: doar liniile ajutătoare noi (1, 3, 5, 7 la bare; 5, 15, 25, 35 la ex. 3), coordonatele celor două puncte mutate (10:00 și 12:00) și textul r. 146. Nimic altceva.

**Valorile pe liniile axei.** `bars`/`linie` (motor.mjs r. 82–98) desenează o linie la fiecare v = min, min + step, …, max.
`node -e "const chk=(vals,min,max,step)=>{const g=[];for(let v=min;v<=max;v+=step)g.push(v);return [g.join(','),vals.map(v=>g.includes(v))]}; console.log(chk([2,5,7,4,2],0,8,1)); console.log(chk([6,10,14,12],4,14,2)); console.log(chk([20,35,25],0,40,5))"`
→ `['0,1,2,3,4,5,6,7,8', [true×5]]`, `['4,6,8,10,12,14', [true×4]]`, `['0,5,10,15,20,25,30,35,40', [true×3]]` ✔. Toate valorile cad pe linii.

**Calculele L27, refăcute.** `node -e "console.log(2+5+7+4+2, 0*2+1*5+2*7+3*4+4*2, 39/20, 20+35+25, 35-20, Math.round(800/3)/10)"` → `20 39 1.95 80 15 26.7` ✔. Suma frecvențelor rămâne 20 (consecventă cu „20 de elevi”), exemplul cu media rămâne 1,95; ex. 3 = 80 și ex. 4 = 15; 26,7, neschimbate.

**Temperaturile vechi.** `grep` în cap1–cap4.mjs și final.mjs după „temperatur”, „grafic cu linii”, „din dreapta”, „9 grade”, „13 grade”: singurele apariții legate de temperatură sunt r. 145 (graficul nou), r. 146 (textul nou) și L27 ex. 5 (12, 14, 13, 17, 16, 15, 11 grade, un set de date independent, fără legătură cu graficul; media 98 : 7 = 14 ✔). Niciun text, exercițiu sau răspuns nu se referă la 9 sau 13 grade de pe grafic. Textul nu citează nicio valoare din graficul cu linii, deci schimbarea valorilor nu cere altă modificare. „Din desenul din dreapta” nu mai apare nicăieri (singurul „din dreapta” rămas e la rotunjire, cap1 r. 10, fără legătură).

**Previzualizări.**
- p. 56: graficul cu bare are axa 0–8 cu toate cele 9 etichete lizibile, nesuprapuse; vârfurile barelor 2, 5, 7, 4, 2 stau pe linii. Graficul cu linii: 6, 10, 14, 12 exact pe linii; punctul de 14 la 12:00 stă pe linia de sus, întreg, fără să atingă eticheta „grade”. Textul „ca temperatura din al doilea desen” e pe două rânduri, nimic tăiat. Exemplul, capcana, jocul și subsolul 56 întregi.
- p. 57: ex. 3, axa 0–40 cu pasul 5 (9 etichete), barele 20, 35, 25 pe linii; etichetele sunt mici, dar lizibile și nesuprapuse. Ex. 1–8 complete, subsolul 57.

**Generarea.** `node fise/caiet-clasa-5/genereaza.mjs` → „Lecții: 35 · exerciții: 296 · verificate prin calcul: 268 · picate: 0”, „Pagini: 82”, cod de ieșire 0. fisa.html regenerat este identic octet cu octet cu cel dinainte (`cmp`), deci rularea nu a schimbat nimic. Numerotarea paginilor nu s-a schimbat.

**Formulări.** „Al doilea desen” e corect în ambele așezări (alăturate pe A4, una sub alta pe telefon): ordinea din sursă e bare, apoi linii. „Ca temperatura” fără unitate pe axă: eticheta „grade” e deasupra axei, ca înainte. Datele (6 → 10 → 14 → 12 grade între 8:00 și 14:00) sunt plauzibile pentru o zi de primăvară.

**Consecvență cu lecția online 27.** Ex. 5 v1 online are 4, 6, 8, 10, 8 la 8:00–16:00, altă formă și alt răspuns (6) decât graficul din teoria caietului; nu se repetă datele.

**Corecturi obligatorii (runda de acum):** niciuna.

## Corectura L26 ex. 7 (22.12.2026)
**Ce s-a schimbat (verificat cu git).** `git diff HEAD --stat -- fise/caiet-clasa-5/` arată exact trei fișiere urmărite: `cap3.mjs` (1 linie, r. 137), `fisa.html` (2 linii regenerate), `stare.md` (1 linie nouă de jurnal). Diferența la nivel de cuvânt din fisa.html conține doar fragmentele ex. 7: în enunț „+ 0,5]” → „+ 0,2]”, în răspuns „3/4 · 8/3 = 2.” → „0,45 · 8/3 = 9/20 · 8/3 = 6/5.”; nimic altceva. cap1.mjs, cap2.mjs, cap4.mjs, final.mjs, motor.mjs, genereaza.mjs: neschimbate față de HEAD. fisa.pdf și previzualizare/ sunt în .gitignore (nu apar în diff); au fost regenerate la 14:39, odată cu cap3.mjs; previzualizarea are 82 de pagini.
- Vechi: [(1/2)² + 0,5] · (3 − 1/3) = 3/4 · 8/3 = 2.
- Nou: [(1/2)² + 0,2] · (3 − 1/3); răspuns „0,45 · 8/3 = 9/20 · 8/3 = 6/5”. Verificarea din sursă: `eq((.25 + .2) * (3 - 1 / 3), 6 / 5)` cu eq = |a − b| < 1e-9 (motor.mjs r. 101): adevărată.

**Calcule verificate.**
`node -e "const F=(a,b)=>{const g=(x,y)=>y?g(y,x%y):x;const d=g(a,b);return a/d+'/'+b/d}; console.log(0.25+0.2, F(45,100), F(9*8,20*3), (0.25+0.2)*(3-1/3), 6/5, 3-1/3===8/3)"` → `0.45 9/20 6/5 1.2 1.2 true`
`node -e "console.log((.25 + .2) * (3 - 1 / 3), 6/5, Math.abs((.25+.2)*(3-1/3)-6/5))"` → `1.2 1.2 0`
- (1/2)² = 1/4 = 0,25 ✔; 0,25 + 0,2 = 0,45 ✔; 0,45 = 45/100 = 9/20 ✔ (simplificare cu 5); 3 − 1/3 = 9/3 − 1/3 = 8/3 ✔; 9/20 · 8/3 = 72/60 = 6/5 ✔ (simplificând 9 cu 3 și 8 cu 20: 3/5 · 2/1 = 6/5). 6/5 = 1 1/5 = 1,2.
- Ordinea operațiilor: puterea în paranteza rotundă, adunarea în paranteza dreaptă, scăderea în a doua paranteză, apoi înmulțirea ✔.
- Răspunsul nu mai conține suma 1/4 + 1/2 și nici 3/4 ca rezultat.

**Enunț ↔ răspuns, pe previzualizări.**
- p. 55: ex. 7 ★★★ „Calculează: [(1/2)² + 0,2] · (3 − 1/3).” — se citește integral, fracțiile randate corect, nimic tăiat; ex. 1–6 și 8 neschimbate; subsolul 55.
- p. 79: „26. Calcule și probleme cu de toate”, 7. „0,45 · 8/3 = 9/20 · 8/3 = 6/5.” pe un rând, fără suprapuneri; se potrivește cu enunțul de la p. 55. Secțiunile 20–25 și restul L26 neschimbate.

**Nivelul (clasa a V-a).** Transformarea 0,45 → 45/100 → 9/20 este firească: L20 ex. 4 b) cere exact acest tip de transformare (răspuns 7/20), iar simplificarea cu 5 e predată în capitolul fracțiilor. Înmulțirea cu simplificare încrucișată (9 cu 3, 8 cu 20) e predată în L18. Exercițiul rămâne potrivit pentru ★★★, la aceeași dificultate ca varianta veche (care avea și ea un pas de transformare 0,5 → 1/2 implicit). Un elev poate merge și numai în zecimale după primul pas (0,45 · 8 : 3 = 3,6 : 3 = 1,2), rezultat echivalent.

**Căutarea sumei 1/2 + 1/4 în surse.** `grep` în cap1–cap4.mjs și final.mjs după „{1/2} + {1/4}”, „{1/4} + {1/2}”, „1/2 + 1/4”, „1/4 + 1/2”, „0,5 + 0,25”, „0,25 + 0,5”, „.5 + .25”, „.25 + .5”, plus o căutare largă (orice „{1/2}|0,5|{2/4}|.5” urmat de „+” și „{1/4}|0,25|.25”, și invers): zero potriviri. Singurele sume cu 1/2 rămase sunt 1/2 + 1/2 (L17, dialogul „două jumătăți”, cap2 r. 71; L25 exemplul, cap3 r. 123), care nu ating întrebarea clipului 012. Toate aparițiile lui {3/4} rămase (cap2 r. 26, 28, 40, 47, 48, 67, 77, 86, 92, 95, 99, 103–106; cap3 r. 19, 123, 127, 132, 135; cap4 r. 155) sunt fracții date, simplificări, comparații sau produse/câturi, nu suma 1/2 + 1/4. (L26 ex. 2, 3/4 + 0,25 = 1, nu e întrebarea clipului.)

**Ambiguități și riscuri în comentarii (L26 ex. 7).**
- „Rezultatul e 1,2, nu 6/5.” → Echivalente (6/5 = 1,2 = 1 1/5); oricare formă e corectă.
- „De ce 0,45 = 9/20?” → 45/100, simplificat cu 5. Observație opțională (nu e motiv de respingere): răspunsul ar putea arăta pasul „0,25 + 0,2 = 0,45”, dar la ★★★ e acceptabil așa.

**Notă de proces.** În această rundă nu am rulat genereaza.mjs și nu am modificat nicio sursă; am citit doar diff-ul, previzualizările și am rulat verificările node de mai sus. Linia din stare.md („268 verificate, 0 picate”) aparține corecturii.

## Corectura L17 / L18 / test final (runda anterioară, păstrată)

### Ce s-a schimbat (verificat cu git)
`git diff HEAD -- fise/caiet-clasa-5/` arată exact patru fișiere:
- `cap2.mjs`: două linii (63, dialogul L17; 101, L18 ex. 8);
- `final.mjs`: o linie (14, ex. 12);
- `fisa.html`: trei linii regenerate; diferența la nivel de cuvânt conține doar fragmentele de mai jos (33 de fragmente, toate din cele trei locuri);
- `stare.md`: o linie nouă de jurnal.
cap1.mjs, cap3.mjs, cap4.mjs, motor.mjs și genereaza.mjs sunt neschimbate. Verificările numerice din surse s-au schimbat odată cu exercițiile: `eq(4 / 9 / (8 / 9) + 1 / 3, 5 / 6)` și `eq(4 / 9 * 9 / 8 + .3, 4 / 5)`, ambele adevărate.

1. L17, dialogul (p. 36). Vechi: Zero „Am un sfert de pizza și jumătate de pizza. Adun: 1 + 1 sus, 4 + 2 jos, deci 2/6!” / Iso „2/6 e mai puțin decât jumătatea pe care o aveai deja.” Nou: Zero „Am o treime de pizza și o șesime. Adun: 1 + 1 sus, 3 + 6 jos, deci 2/9!” / Iso „2/9 e mai puțin decât treimea pe care o aveai deja.” Replica 3 („Cine mi-a mâncat din pizza?!”) neschimbată.
2. L18 ex. 8 (p. 39 / p. 78). Vechi: (2/3)² : 8/9 + 1/4 = 1/2 + 1/4 = 3/4. Nou: (2/3)² : 8/9 + 1/3; răspuns 4/9 · 9/8 + 1/3 = 1/2 + 1/3 = 3/6 + 2/6 = 5/6.
3. Test final ex. 12 (p. 75 / p. 81). Vechi: 0,(4) · 9/8 + 0,25 = 3/4. Nou: 0,(4) · 9/8 + 0,3; răspuns 4/9 · 9/8 + 3/10 = 1/2 + 3/10 = 5/10 + 3/10 = 8/10 = 4/5.

## Calcule verificate
Cu fracții exacte (c.m.m.d.c.), nu doar în virgulă mobilă:
`node -e "const g=(a,b)=>b?g(b,a%b):a; const fr=(n,d)=>{const k=g(n,d);return n/k+'/'+d/k}; console.log('L17:',fr(1*6+1*3,18), '2/9<1/3:',2*3<1*9, 'Zero 1+1/3+6 =',fr(2,9)); console.log('L18:',fr(4*9,9*8), fr(1*3+1*2,6), fr(3+2,6)); console.log('TF:',fr(4*9,9*8), fr(1*10+3*2,20), fr(5+3,10), fr(8,10)); console.log('0,(4)=4/9:', Math.abs(0.4444444444-4/9)<1e-9);"`
→ `L17: 1/2 2/9<1/3: true Zero 1+1/3+6 = 2/9` · `L18: 1/2 5/6 5/6` · `TF: 1/2 4/5 4/5 4/5` · `0,(4)=4/9: true`
Și în virgulă mobilă: `node -e "console.log(1/3+1/6, 2/9<1/3); console.log((2/3)**2/(8/9), (2/3)**2/(8/9)+1/3, 5/6); console.log(4/9*9/8, 4/9*9/8+0.3, 4/5)"` → `0.5 true` · `0.5 0.8333… 0.8333…` · `0.5 0.8 0.8`.

- L17, greșeala lui Zero: (1 + 1)/(3 + 6) = 2/9 ✔ (aritmetica greșelii e făcută corect, ca greșeala să fie „curată”). Argumentul lui Iso: 2/9 < 3/9 = 1/3 ✔ (2 · 3 = 6 < 9 = 1 · 9). Argumentul e valid: am adăugat o cantitate pozitivă (1/6) la 1/3, deci suma trebuie să fie mai mare decât 1/3, iar 2/9 e mai mică. Suma corectă, 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2 ✔, nu apare în dialog (nu e nevoie).
- L18 ex. 8: (2/3)² = 4/9 ✔; 4/9 : 8/9 = 4/9 · 9/8 = 36/72 = 1/2 ✔; 1/2 + 1/3 = 3/6 + 2/6 = 5/6 ✔ (c.m.m.m.c.(2, 3) = 6). Ordinea operațiilor: puterea, apoi împărțirea, apoi adunarea ✔.
- Test final ex. 12: 0,(4) = 4/9 ✔; 4/9 · 9/8 = 1/2 ✔; 0,3 = 3/10 ✔; 1/2 + 3/10 = 5/10 + 3/10 = 8/10 = 4/5 ✔ (c.m.m.m.c.(2, 10) = 10, apoi simplificare cu 2). Ordinea operațiilor: înmulțirea înaintea adunării ✔.

## Enunț ↔ răspuns, pe previzualizări
- p. 36: dialogul nou se citește integral, fracția 2/9 apare în ambele bule, nimic tăiat; caseta galbenă, exemplul, banda, capcana și jocul sunt întregi; subsolul 36 la locul lui.
- p. 39: ex. 8 „Calculează: (2/3)² : 8/9 + 1/3.” ★★★ — se potrivește cu răspunsul de la p. 78.
- p. 78: L18 8. „4/9 · 9/8 + 1/3 = 1/2 + 1/3 = 3/6 + 2/6 = 5/6.” pe un rând, fără suprapuneri; secțiunile 14–19 complete.
- p. 75: ex. 12 „Calculează: 0,(4) · 9/8 + 0,3.” ★★☆ — se potrivește cu răspunsul de la p. 81.
- p. 81: Nivelul final 12. „4/9 · 9/8 + 3/10 = 1/2 + 3/10 = 5/10 + 3/10 = 8/10 = 4/5.” încape pe un rând; 13–16 neschimbate.
- fisa.html are tot 82 de secțiuni `page`, previzualizarea are 82 de pagini; numerotarea nu s-a schimbat, deci trimiterile la răspunsuri rămân valabile.

## Nivelul (clasa a V-a)
- Dialogul L17: treimi și șesimi, numitori pe care elevul îi compară ușor (2/9 vs 3/9). Potrivit.
- L18 ex. 8: aceeași structură ca înainte, doar al doilea termen are numitor 3 în loc de 4. Adunarea 1/2 + 1/3 cere c.m.m.m.c. 6, predată în L17 (care e înaintea L18). Rămâne potrivit pentru ★★★.
- Test final ex. 12: 0,(4) era deja în varianta aprobată; 0,3 → 3/10 e transformarea de bază din programa clasei a V-a. Finalul cere o simplificare (8/10 = 4/5), ca în manual. Potrivit pentru ★★☆; dificultatea e practic aceeași.

## Întrebările deschise din clipuri
- Clipul 012 („1/2 + 1/4 = ?”, răspuns 3/4): cele trei locuri corectate nu mai conțin 1/2 + 1/4 sau 3/4 ca sumă. Căutare în surse (`grep` după „1/2} + {1/4}”, „1/4} + {1/2}”, „0,5 + 0,25”, „.5 + .25”, „.25 + .5”): singurul loc rămas este L26 ex. 7 (cap3.mjs r. 137, p. 55, răspuns p. 79), [(1/2)² + 0,5] · (3 − 1/3), unde (1/2)² + 0,5 = 0,25 + 0,5 = 3/4 este chiar suma 1/4 + 1/2. Matematic e corect; rămâne decizia utilizatorului (semnalat deja în stare.md). Nu e motiv de respingere. **Actualizare (runda de acum):** L26 ex. 7 a fost corectat; în caiet nu mai rămâne niciun loc cu suma 1/4 + 1/2.
- L18 ex. 8 dă acum 1/2 + 1/3 = 5/6. Acesta este calculul corect pe care clipul 012 îl arată el însuși (brief: „Corect: 1/2 + 1/3 = 3/6 + 2/6 = 5/6”), nu răspunsul la întrebarea clipului. Nu dezvăluie nimic.
- Exemplul de pe p. 36, 2 1/3 + 1 1/2 = 14/6 + 9/6 = 23/6, era în varianta aprobată și nu atinge 1/2 + 1/4.
- Lecția online 17 (site/curs/clasa-5/17.html) are același dialog („o treime de pizza și o șesime… 3 + 6 jos, deci 2/9”), deci caietul și lecția online sunt consecvente.

## Ambiguități și riscuri în comentarii
- „O șesime din ce?” → din context, din pizza (replica începe cu „o treime de pizza”). Formularea e firească în vorbire; nu induce în eroare.
- „Ex. 12 se putea face și în zecimale: 0,5 + 0,3 = 0,8.” → Corect și echivalent (0,8 = 4/5). Răspunsul din caiet arată varianta în fracții; ambele sunt acceptabile. Observație opțională: se poate adăuga „(adică 0,8)” la final, dar nu e necesar.
- „De ce 0,(4) = 4/9?” → era deja în varianta aprobată (fracții periodice simple, cu perioada imediat după virgulă: 0,(a) = a/9).

## Notă de proces
Pentru a citi lista de verificări am rulat o dată `node genereaza.mjs` (fără opțiuni recunoscute), care a regenerat fisa.html din aceleași surse. Diferența față de HEAD a rămas identică (aceleași 33 de fragmente, aceleași 3 linii); fisa.pdf și previzualizările (14:28) nu au fost atinse. Nicio sursă (.mjs) nu a fost modificată.

## Răspunsul la întrebarea de final
Nu se aplică: caietul nu are o întrebare de final proprie. Răspunsurile exercițiilor afectate sunt verificate mai sus: L18 ex. 8 = 5/6; test final ex. 12 = 4/5. L26 ex. 7 = 6/5 (= 1,2).

## Corecturi obligatorii
Niciuna.
