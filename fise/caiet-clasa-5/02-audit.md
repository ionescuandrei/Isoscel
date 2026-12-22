# Audit matematic: Matematica lui Iso și Zero · clasa a V-a (versiunea: corectura din 22.12.2026, L17, L18, test final)
VERDICT: APROBAT

## Istoric
- Versiunea anterioară (21.12.2026): APROBAT integral. Lecțiile 1–19 în runda 3 (02-audit-A.md), lecțiile 20–35 și testul final în runda 2 (02-audit-B.md). PDF de 82 de pagini.
- Corectura din 22.12.2026, L16 (cap2.mjs, p. 34, „Introducem întregii în fracție”: 3 = 15/5, apoi 15/5 + 2/5 = 17/5): APROBAT. Calcule verificate cu `node -e "console.log(3*5, 3*5+2, 17/5===3+2/5, 15/5===3, (15+2)/5===17/5, 4*7+3)"` → `15 17 true true true 31`; ex. 2 din L16 (31/7) rămâne corect; pagina 34 fără nimic tăiat. Corectura este deja în HEAD (commitul b7a6d40).
- Runda de acum (22.12.2026): reaudit după corectura cerută de utilizator ca, în caiet, să nu mai apară răspunsul la întrebarea clipului 012 („1/2 + 1/4 = ?”): dialogul din L17 (p. 36), L18 ex. 8 (p. 39, răspuns p. 78), testul final ex. 12 (p. 75, răspuns p. 81).

## Ce s-a schimbat (verificat cu git)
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
- Clipul 012 („1/2 + 1/4 = ?”, răspuns 3/4): cele trei locuri corectate nu mai conțin 1/2 + 1/4 sau 3/4 ca sumă. Căutare în surse (`grep` după „1/2} + {1/4}”, „1/4} + {1/2}”, „0,5 + 0,25”, „.5 + .25”, „.25 + .5”): singurul loc rămas este L26 ex. 7 (cap3.mjs r. 137, p. 55, răspuns p. 79), [(1/2)² + 0,5] · (3 − 1/3), unde (1/2)² + 0,5 = 0,25 + 0,5 = 3/4 este chiar suma 1/4 + 1/2. Matematic e corect; rămâne decizia utilizatorului (semnalat deja în stare.md). Nu e motiv de respingere.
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
Nu se aplică: caietul nu are o întrebare de final proprie. Răspunsurile exercițiilor afectate sunt verificate mai sus: L18 ex. 8 = 5/6; test final ex. 12 = 4/5.

## Corecturi obligatorii
Niciuna.
