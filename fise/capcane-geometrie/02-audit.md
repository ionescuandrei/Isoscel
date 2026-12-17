# Audit matematic: Capcane de geometrie · Fișa 3 (versiunea: fisa.html și previzualizările pagina-1…5.png, runda 2, regenerate pe 2026-12-17 09:30)
VERDICT: APROBAT

Runda 2 reauditează toată fișa, nu doar modificările. Diferențele față de runda 1, din git diff pe fisa.html, sunt doar cele patru texte din stare.md (runda 2) și înălțimea caroiajului de la 2h (48 mm → 44 mm). Enunțurile, numerele, variantele, cheia și SVG-urile sunt identice, iar comenzile de mai jos le-am rulat din nou pe versiunea nouă, cu aceleași rezultate.

## Modificările din runda 2
- Item 3, capcana D: „31 + 7, baza adunată în loc de scăzută și fără împărțirea la 2”. Descrie acum exact cum se obține 38 (31 + 7 = 38, fără : 2), cu ambele greșeli ✔.
- 2h, enunțul: „Măsoară lungimile cu rigla (la tipărirea la scara 100%, un pătrățel are 5 mm).” E corect: CSS-ul are pătrățele de 5 mm, iar condiția de tipărire e spusă. Rezolvarea „Desenezi cu rigla AB = 6 cm” nu mai depinde de scară ✔.
- 2h, rezolvarea: „C este unul dintre cele două puncte în care se taie arcele.” E corect: cercurile (A, 5) și (B, 4), cu AB = 6, se taie în două puncte simetrice față de AB (|5 − 4| < 6 < 5 + 4), iar oricare dintre ele dă un triunghi congruent ✔.
- Caseta 3: „baza + de două ori lungimea unei laturi congruente” ✔. Capcanele 3a și I3: „luat drept lungimea fiecărei laturi congruente” ✔. Ambele formulări sunt corecte și mai precise decât în runda 1.
- Caroiajul de 44 mm (verificat în CSS: .work.draw{height:44mm}). Pentru triunghiul 6, 5, 4 cm, înălțimea din C pe AB e 2 · √(7,5 · 1,5 · 2,5 · 3,5) : 6 ≈ 3,31 cm. Piciorul ei e la (36 + 25 − 16) : 12 = 3,75 cm de A, deci în interiorul lui AB. Cu AB așezat la ~5 mm de marginea de jos, C ajunge la ~38 mm, sub 44 mm. Pe lățime, 60 mm din ~171 mm. Triunghiul încape, cu loc pentru arcele de lângă C ✔. Pe previzualizarea 2, caseta e întreagă și pagina nu e tăiată ✔.
- Previzualizările 1–5 regenerate (09:30) le-am revăzut. Paginile 2, 3 și 5 au textele noi, fără tăieturi sau rânduri rupte după operatori. Paginile 1 și 4 sunt neschimbate ✔.

Criteriile sunt aceleași ca la fișele 1 și 2: rezultate refăcute de la zero, exact o variantă corectă la fiecare item grilă, capcane care chiar provin din greșeala descrisă, reguli fără generalizări false, notația din model, fără dezvăluirea întrebărilor deschise din clipuri, iar despre examen doar fapte din `serii/en-clasa-8.md`.

## Calcule verificate
Toate rezultatele le-am refăcut din textul HTML (nu din tabelul din stare.md), apoi le-am verificat numeric:
`node -e "const ex=t=>{const s=[...t].sort((a,b)=>a-b);const d=s[0]+s[1]-s[2];return d>0?'DA':d<0?'NU':'EGAL'};console.log([[5,6,9],[2,3,8],[1,2,5],[7,9,4],[10,3,5],[6,6,10],[6,8,12],[6,5,4],[3,6,10],[2,5,9],[1,4,8],[5,7,11],[5,5,15],[10,10,5],[7,7,5],[5,5,7],[4,4,9],[9,9,4],[12,12,7],[7,7,17]].map(t=>t+':'+ex(t)).join(' '));console.log((180-50)/2,180-2*55,(180-55)/2,(180-30)/2,180-60,(180-60)/2,180-120,180-100,(25-5)/2,25-10,7+7+5,7+5+5,9+9+4,4+4+9,(31-7)/2,31-14,31-7,31+7,36/4,36/2,36/3,6*6)"`
Ieșire: DA NU NU DA NU DA | DA DA | NU NU NU DA | NU DA DA DA NU DA DA NU, fără niciun „EGAL”. Apoi: 65 70 62,5 75 120 60 60 80 10 15 19 17 22 17 12 17 24 38 9 18 12 36.

Secțiunea 1
- a) Din AB = AC, vârful e A: (180° − 50°) : 2 = 65°, deci ∢B = ∢C = 65° ✔. Capcana: 130° = 180° − 50°, fără „: 2” ✔.
- b) Din AB = AC, ∢C = ∢B = 55°, iar ∢A = 180° − 110° = 70° ✔. Capcana: 62,5° = (180° − 55°) : 2, cu B luat drept vârf ✔.
- c) Cu 30° în vârf: 30°, 75°, 75°. Cu 30° la bază: 30°, 30°, 120° ✔. Capcana „un singur caz” e corect descrisă ✔.
- d) Ambele cazuri dau 60°, 60°, 60°: un singur triunghi (ca măsuri ale unghiurilor), echilateral, „care este și isoscel” ✔.
- Item 1: ∢C = ∢B = 50°, ∢A = 80°, deci C ✔. Capcana B: 65° = (180° − 50°) : 2, cu 50° pus în vârf ✔. Capcana D: 130° = 180° − 50° ✔. A (50°) e distractor plauzibil (∢A = ∢B). Variantele sunt distincte și doar C e corectă ✔.

Secțiunea 2
- a) 11 > 9, DA; b) 5 < 8, NU; c) 3 < 5, NU; d) ordonat 4, 7, 9, 11 > 9, DA; e) ordonat 3, 5, 10, 8 < 10, NU; f) 12 > 10, DA ✔.
- Capcana de la e): 10 + 3 > 5 e adevărat, dar e perechea greșită ✔.
- g) 6 + 8 = 14 > 12, triunghiul există, deci Mihai nu are dreptate (NU) ✔. Capcana e descrisă corect ✔.
- h) 4 + 5 = 9 > 6 ✔. Construcția LLL e corectă: AB = 6 cm desenat cu rigla, arc din A cu raza AC = 5 cm, arc din B cu raza BC = 4 cm ✔. Înălțimea din C pe AB: 2 · √(7,5 · 1,5 · 2,5 · 3,5) : 6 ≈ 3,31 cm, iar caseta are 44 mm, deci triunghiul încape (detaliile sunt mai sus) ✔.
- Item 2: doar D (5 + 7 = 12 > 11). La A, B, C: 9 < 10, 7 < 9, 5 < 8 ✔. Capcana A (6 + 10 > 3, perechea greșită) ✔.

Secțiunea 3
- a) DE + DF = 25 − 5 = 20, DE = 10 cm ✔. Capcana: 15 = 25 − 5 − 5, dacă iei 5 cm drept lungimea fiecărei laturi congruente. Atunci 5, 5, 15 nu e triunghi (10 < 15) ✔.
- b) AC = AB = 7, P = 19 cm ✔. Capcana: 17 = 7 + 5 + 5, cu AC luat 5 ✔.
- c) 4, 4, 9 nu există (8 < 9), 9, 9, 4 există (13 > 9), P = 22 cm ✔. Capcana: 17 = perimetrul variantei 1 ✔.
- Item 3: RS = (31 − 7) : 2 = 12 cm, deci A ✔. Capcana B: 17 = 31 − 7 − 7, iar 7, 7, 17 nu există ✔. Capcana C: 24, fără „: 2” ✔. Capcana D: 38 = 31 + 7, baza adunată în loc de scăzută și fără : 2 ✔. Variantele sunt distincte și doar A e corectă ✔.

Secțiunea 4
- a) A; b) F (6 cm pe 2 cm); c) A; d) F (figura 3 are unghiuri drepte și nu e paralelogram); e) A; f) F, cu definiția exclusivă a trapezului ✔.
- g) F1: paralelogram, dreptunghi, pătrat. F2: paralelogram, dreptunghi (6 ≠ 5,8 pe laturi consecutive). F3: trapez (MN = 7 ≠ 4 = QP, deci MQ ∦ NP, altfel ar fi paralelogram cu laturile opuse congruente). F4: paralelogram (60° și 120°). Toate sunt corecte ✔.
- Item 4: dreptunghi cu laturile consecutive AB = BC, deci pătrat (B). A și D sunt false, iar C e fals după definiția din casetă ✔.
- Item 5: 36 : 4 = 9 cm, deci C ✔. Capcana A: 6 · 6 = 36 („ca la arie”) ✔. Capcana B: 36 : 2 ✔. D (12) = 36 : 3. Variantele sunt distincte ✔.
- Cheia 1 C · 2 D · 3 A · 4 B · 5 C coincide cu rezolvările ✔.

## Figurile (din coordonatele SVG)
Am rulat a doua comandă din stare.md (unghiuri și laturi pentru fiecare `<polygon>`). Rezultat:
- 1a: 50/65/65 ✔. 1b: 70/55/55 ✔. 1c, cazul 1: 30/75/75 ✔. 1c, cazul 2: 120/30/30 ✔.
- 3b: laturile 168/120/168, adică 7 : 5 ✔.
- 3c: schițele sunt identice (69,4/55,3/55,3). „Schițele nu sunt la scară” e necesar, pentru că varianta 1 (4, 4, 9) nu există și nu poate fi desenată ✔.
- F1: 4 × 90°, laturi egale. F2: 4 × 90°, 104 : 100,5 = 1,0348 ≈ 6 : 5,8 = 1,0345. F3: 90/53,1/126,9/90, cu MN : QP = 112 : 64 = 7 : 4. F4: 60/120/60/120, cu RS ∥ UT și RU ∥ ST (vectorii (120, 0) și (47,3; −82), la 60,02°) ✔.

Am verificat separat arcele, mărcile și etichetele:
- Arcele de unghi: capetele sunt la raza declarată și pe laturile corecte. Arcul de 50° (raza 34), arcul de la B din 1a (65°), cel de la B din 1b (54,9°), cel de 30° din cazul 1 (14,95° față de verticală) și cel din cazul 2, arcul de 60° de la R (25,98 px, 60°) ✔.
- Liniuțele de laturi congruente sunt la mijlocul laturilor AB și AC (de exemplu, 1a la (87,5; 121,15)) și aproape perpendiculare pe ele ✔.
- Mărcile de unghi drept: F1 și F2 au 4 fiecare. F3 are doar la M și Q, unde unghiurile chiar sunt de 90° ✔.
- Etichetele: „7 cm” sub MN, „4 cm” deasupra QP, „6 cm” sub EF, „5,8 cm” lângă FG (laturi consecutive) ✔.
- F2 se clasifică doar din marcaje, fără ambiguitate. Cele 4 unghiuri drepte dau laturile opuse paralele, deci paralelogram cu unghi drept, adică dreptunghi. Laturile consecutive 6 cm ≠ 5,8 cm, deci nu e pătrat (într-un dreptunghi laturile opuse sunt congruente, deci nicio pereche consecutivă nu e congruentă). Pe previzualizare arată ca un pătrat, cum s-a dorit ✔.
- Previzualizările 1–5 le-am verificat: nimic tăiat, etichetele lizibile, „?” roșu pe elementele căutate, albastru pe datele cunoscute ✔.

## Condiții și cazuri particulare
- Caseta 1 e corectă: vârful e punctul comun al laturilor congruente, unghiurile de la bază sunt congruente, suma e 180°. „Ia pe rând ambele cazuri” e o instrucțiune, nu afirmă că ambele cazuri dau triunghiuri, deci nu e o generalizare falsă. Fișa nu are niciun unghi ≥ 90° dat fără poziție, deci regula nu e niciodată aplicată unde un caz ar fi imposibil.
- Caseta 2 e corectă și strictă („mai mare”: există; „mai mică”: nu există). Egalitatea nu e tratată, intenționat. Nu e o afirmație falsă, ci o regulă incompletă la limită, cum cere protejarea întrebării 002 ✔.
- Caseta 3 e corectă: P = baza + de două ori lungimea unei laturi congruente, valabilă și la echilateral. Pentru baza dată: (P − b) : 2 ✔.
- Caseta 4 e conformă manualelor de clasa a VII-a. Paralelogramul, dreptunghiul și pătratul au definițiile aprobate în auditul 003. Trapezul are definiția din manual (convex, o pereche de laturi paralele, celelalte neparalele), de unde „pătratul nu e trapez” (4f) ✔. Trapezul dreptunghic nu e definit și nici cerut (lista de la 4g are doar „trapez”). F3 e trapez dreptunghic, deci și trapez, iar răspunsul e complet ✔.
- Domeniul: toate lungimile sunt pozitive, toate unghiurile pozitive, toate împărțirile exacte (62,5° apare doar în capcană) ✔.
- Notația: „·”, „:”, minus U+2212, virgula zecimală (62,5°; 5,8 cm), ∢, ∥, ≠, cm, grade. Am căutat „×”, „*”, „^”, „/” în textul din `<body>`: niciun rezultat, în afară de numerotarea „1 / 5” din subsol. Pe fișă nu apare „6 × 5,8 cm”: în rezolvări scrie „6 cm pe 2 cm”, iar eticheta aria-label spune „laturile de 6 cm și 5,8 cm”. Notația „6 × 5,8” apare doar în stare.md, care nu se publică ✔.
- Programa (V–VIII, EN 2027), toate temele sunt în ea:
  - triunghiul isoscel, suma unghiurilor și construcția triunghiurilor, inclusiv cazul LLL cu rigla și compasul: clasa a VI-a;
  - inegalitatea triunghiului: gimnaziu, aceeași temă ca în clipul 002, aprobat;
  - patrulaterele: clasa a VII-a ✔.
- Despre examen: nota de pe pagina 3 spune format CNCE, numere noi și itemul 3 de tipul II.3. Corespunde faptelor din `serii/en-clasa-8.md` (Subiectele I și II sunt itemi grilă de 5 puncte, iar „II.3 Triunghi isoscel, perimetru dat” e în tabelul seriei). Nu are date, nu are cifre, nu spune „vine sigur” ✔.

## Întrebările deschise din clipuri
- 001 („La 90°, câte răspunsuri sunt?”, răspunsul: unul, 90°, 45°, 45°). Nu apare niciun unghi de 90° și niciun unghi obtuz dat fără poziție. Tiparul fișei e 30° → două triunghiuri și 60° → unul, pentru că ambele cazuri coincid. Din tipar nu rezultă răspunsul pentru 90°: un elev care extrapolează ar zice mai degrabă „două”, iar răspunsul corect cere să observi că la bază vârful ar avea 0°, lucru pe care fișa nu îl arată nicăieri. Caseta nu spune „verifică dacă unghiurile ies pozitive” și nici „≥ 90°”. Cazul 2 de la 1c dă un unghi obtuz în vârf (120°), dar ca rezultat, nu ca dată. Nu e evident ✔.
- 002 („3, 4, 7?”). Niciun triplet nu e la limită: comanda dă zero cazuri „EGAL” pe toate cele 20 de triplete (exerciții și capcane). Caseta nu spune ce se întâmplă la egalitate. Tripletele 3, 4, 7 și „degenerat” nu apar ✔.
- 003 („Pătratul e romb?”). Cuvântul „romb” nu apare. F4 nu are laturile marcate congruente, iar lista de denumiri nu are rombul ✔.
- 008 (laturile congruente de 8, P = 30, se cere baza; răspunsul 14). Nu apar 8 cm ca latură congruentă, 30 cm sau baza 14. Numerele 14 și 11 apar doar ca sume la inegalitatea triunghiului (6 + 8 = 14 > 12; 5 + 6 = 11), fără legătură cu item-ul. Explicațiile capcanelor de la 3a și I3 (25 − 5 − 5, 31 − 7 − 7) fac aceeași operație ca problema-oglindă din clipul 008, care o arăta deja ca pe capcana sa (36 − 10 − 10 = 16). Fișa nu dezvăluie mai mult decât clipul. Același criteriu ca la fișa 2: acceptabil.
- 004–007: nu apar 12 : 3 · 2, −10%/+10%, −2⁴ sau 40 − 2³ · 3 : 4. Fișa nu are deloc puteri sau procente ✔.

## Ambiguități și riscuri în comentarii
- 1d, „Un singur triunghi”: un pedant ar zice că sunt infinit de multe triunghiuri echilaterale. → Fișa vorbește despre măsurile unghiurilor, aceeași convenție ca în clipul 001.
- 4d, „Un patrulater cu un unghi drept”: un pedant ar zice că figura 3 are două unghiuri drepte, nu unul. → „Un unghi drept” înseamnă cel puțin unul, ca în definiția dreptunghiului. Contraexemplu cu exact un unghi drept: patrulaterul convex cu unghiurile de 90°, 80°, 95°, 95° (suma 360°), care nu e dreptunghi.
- 4f, „Pătratul este trapez”: F. Cine a învățat definiția incluzivă (din unele surse străine) va contesta. → În manualele românești trapezul are celelalte două laturi neparalele, iar definiția e chiar în casetă.
- 3c și caseta 3, „verifică fiecare variantă”: un elev ar putea crede că mereu iese exact o variantă (de exemplu, la 5 și 7 ies două: 5, 5, 7 și 7, 7, 5). → Caseta nu afirmă unicitatea. Exercițiul 3c are o singură variantă bună, iar asta e verificat.

## Răspunsul la întrebarea de final
Fișa nu are o întrebare de final proprie. Cheia e 1 C · 2 D · 3 A · 4 B · 5 C, verificată mai sus. Răspunsurile clipurilor (001: un singur triunghi, 90°, 45°, 45°; 002: NU; 003: DA; 008: 14 cm) nu apar și nu sunt făcute evidente.

## Observații (nu blochează)
1. Caseta 3, „baza + de două ori lungimea…”: semnul „+” între cuvinte e o notație mixtă. „baza plus de două ori…” sau „P = b + 2 · l” ar fi mai uniform. E o observație de stil.
2. Riscul de la 4d rămâne pentru comentarii, fără modificări pe fișă. Un patrulater convex cu exact un unghi drept, de exemplu cu unghiurile 90°, 80°, 95°, 95°, nu e dreptunghi. Figura 3 rămâne un contraexemplu valid, pentru că „un” înseamnă „cel puțin unul”.
3. Observațiile 1, 2, 3 și 5 din runda 1 sunt rezolvate.
