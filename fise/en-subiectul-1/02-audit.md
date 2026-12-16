# Audit matematic: Tipul de EN: Subiectul I · Fișa 2 (versiunea: fisa.html și previzualizările regenerate pe 2026-12-16 16:01, runda 2)
VERDICT: APROBAT

## Calcule verificate
Am refăcut de la zero toate rezultatele din textul HTML al rundei 2. Enunțurile, variantele, SVG-ul și cheia sunt identice cu cele din runda 1; s-au schimbat doar caseta 2, explicațiile gri și CSS-ul radicalilor. Verificare numerică:
`node -e "const S=Math.sqrt;console.log(20+4*3,(20+4)*3,60-16/4*2,((60-16)/4)*2,60-16/(4*2),20/5*3,20*3,6/100*250,2*6,2.4+1/30,2+43/99,1/3,S(2*18),(2+18)/2,S(S(2)*S(8)),(S(2)+S(8))/2,3*S(2)/2,S(10),S(2)+8,40+30+10+20,20/100*100,30+20-40,40-8*3/4,12/3*2,100*0.9*1.1,-(2**4),30-2*8);for(const [y,h] of [[72,180],[117,135],[207,45],[162,90]])console.log(y+h,h/45*10)"`
Ieșire: 32 72 52 22 58 12 60 15 12 2.4333… 2.4343… 0.333… 6 10 2 2.1213 2.1213 3.1623 9.4142 100 20 10 34 8 99 −16 14. Coloanele: 252 40 / 252 30 / 252 10 / 252 20.

- 1. 20 + 4 · 3 = 32, B ✔. Capcana A: (20 + 4) · 3 = 72 ✔.
- 2. 60 − 2⁴ : 4 · 2 = 60 − 8 = 52, C ✔. Capcana A: ((60 − 16) : 4) · 2 = 22 ✔. Capcana B: 60 − 16 : (4 · 2) = 58 ✔.
- 3. 20 : 5 · 3 = 12 lei, C ✔. Capcana A: 20 · 3 = 60 ✔. Capcana D: prețul unui caiet, 4 lei ✔.
- 4. 6 : 100 · 250 = 15 litri, A ✔. Capcana B: 2 · 6 = 12 ✔.
- 5. 2,43 < 2,4(3) < 2,434 < 2,(43). Maximul este unic: 2,(43), B ✔. Comparația la a patra zecimală (3 față de 0) e corectă ✔.
- 6. 0,(3) = 3/9 = 1/3, D ✔. Celelalte variante (0,3; 0,33; 0,03) sunt diferite de 1/3 ✔.
- 7. √(2 · 18) = 6, A ✔. Capcana B = 10 (media aritmetică) ✔. Capcana C = 36 (produsul) ✔.
- 8. √(√2 · √8) = √4 = 2, C ✔. Capcanele: A = 4, produsul a · b ✔. B = √10 = √(2 + 8) ✔. D = (√2 + 2√2) : 2 = 3√2/2, media aritmetică ✔.
- Diagrama: toate coloanele pornesc de la y = 252, iar înălțimile 180, 135, 45 și 90 px corespund valorilor 40, 30, 10 și 20 (45 px la 10 elevi) ✔. Grila e la 10…50 ✔. Pe previzualizarea 3 se vede la fel.
- 9. 20 din 100 = 20%, adevărat, A ✔. 10. 30 + 20 = 50 > 40, fals, B ✔. Explicația „Capcana A (adevărat): diferența e într-adevăr 10, dar în sens invers” e corectă ✔.
- Fiecare item are exact o variantă corectă, iar variantele sunt distincte. Cheia 1 B, 2 C, 3 C, 4 A, 5 B, 6 D, 7 A, 8 C, 9 A, 10 B coincide cu rezolvările ✔.

## Verificarea corecturii din runda 1
- Pagina 4, itemul 8, mărită: fiecare bară stă orizontal exact peste radicandul ei: √2, √8, √16, √4 pe primul rând, √10 peste „10”, √(2 + 8) peste „2 + 8” și cele două √2 din „(√2 + 2√2) : 2”. Pe rândurile cu „produsul” sau „radical” nu mai e nicio bară rătăcită ✔.
- Textul scurtat e corect și clar. „Capcana A (4): produsul a · b, fără radical.” „Capcana B (√10): adunare sub radical, √(2 + 8).” „Capcana D: media aritmetică, (√2 + 2√2) : 2.” Fiecare variantă-capcană provine din greșeala descrisă ✔.
- Am verificat și celelalte radicale după trecerea la `text-decoration: overline`: caseta 4, itemul 8 cu variantele B și D (pagina 2) și itemul 7 (pagina 4). Toate sunt corecte ✔.

## Condiții și cazuri particulare
- Caseta 1 (ordinea operațiilor, „Fără paranteze: …”, același ordin de la stânga la dreapta) e corectă ✔.
- Caseta 2, acum la imperativ („Află … apoi înmulțește …”), descrie corect reducerea la unitate pentru mărimi direct proporționale ✔.
- Caseta 3 e corectă pentru numere cu aceeași parte întreagă, cum sunt toate cele din fișă. Cazul 0,(9) nu apare ✔.
- Caseta 4: media geometrică a numerelor pozitive este √(a · b), conform manualului de clasa a VII-a. Media aritmetică „(a + b) : 2” e corectă ✔.
- Caseta 5 e corectă, fără generalizări ✔.
- Programa: toate temele sunt din clasele V–VII (ordinea operațiilor, proporționalitate, fracții periodice, media geometrică și radicali, diagrame), deci în programa EN ✔.
- Notația: „·”, „:”, minus U+2212, perioada în paranteză, virgula zecimală, fracții cu linie de fracție, radicali cu bară. Nu apar „/”, „×”, „*” sau „^” ✔.
- Nota despre examen (pagina 3) folosește doar fapte din `serii/en-clasa-8.md`. Nu spune „vine sigur” și nu dă cifre ✔.

## Ambiguități și riscuri în comentarii
- Clipul 007 (40 − 2³ · 3 : 4 = 34): itemul 2 are o structură asemănătoare, dar rezultatul 34 nu apare, iar ordinea operațiilor diferă. Același criteriu ca la fișa 1: acceptabil.
- Clipul 004 (12 : 3 · 2 = 8): rezolvarea itemului 2 face „16 : 4, apoi · 2”, cu alte numere. Valoarea 8 apare ca variantă D, dar ca rezultat al altei expresii. Acceptabil.
- Clipul 006 (−2⁴ = −16): în itemul 2, „− 2⁴” e o scădere, iar fișa nu discută dacă minusul intră în bază. Nu dă răspunsul. Risc mic, rămas conștient.
- Clipul 005 (= 99) și clipul 008 (baza 14 cm) nu apar ✔.

## Răspunsul la întrebarea de final
Fișa nu are o întrebare de final. Cheia e 1 B, 2 C, 3 C, 4 A, 5 B, 6 D, 7 A, 8 C, 9 A, 10 B, verificată mai sus. Nu dezvăluie întrebările deschise din clipurile 004–008.

## Observații (nu blochează)
- Pagina 4, itemul 8: litera „C.” din rezolvare a rămas singură pe al doilea rând. Ține de așezare, nu de matematică.
- Barele radicalilor stau puțin mai sus decât ar fi ideal, cu un mic spațiu față de cifre, dar acoperă exact radicandul și nu lasă loc de ambiguitate.
