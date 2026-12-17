# Stare: Capcane de geometrie · Fișa 3

- Titlul: Capcane de geometrie
- Numărul fișei: 3 (pe site: Fișa 1 „Capcane de aritmetică”, Fișa 2 „Tipul de EN: Subiectul I”)
- Slug: `capcane-geometrie` (sursa: `fise/capcane-geometrie/fisa.html`; PDF: `fisa.pdf`; previzualizări: `previzualizare/pagina-1…5.png`)
- Publicul: clasele 6–7, elevii de clasa a 8-a care recapitulează pentru EN, părinții lor
- Pagini: 5 (4 de exerciții + 1 de rezolvări)
- Runda: 2 (aprobată de Agentul 3 în runda 1; runda 2 aplică observațiile opționale din 02-audit.md)
- Etapa următoare: reverificare de către Agentul 3, apoi orchestratorul înlocuiește PDF-ul publicat

## Secțiunile
1. **Triunghiul isoscel: unghiurile** (clipul 001, Capcane de geometrie ep. 1). Pagina 1: a) ∢A = 50°, figură de completat; b) ∢B = 55°, figură de completat; c) un unghi de 30°, două figuri de completat (în vârf / la bază); d) un unghi de 60°, câte triunghiuri; itemul grilă 1.
2. **Există triunghiul?** (clipul 002, Capcane de geometrie ep. 2). Pagina 2: a)–f) șase triplete DA/NU; g) argumentul greșit al lui Mihai (6, 8, 12); h) construcție cu rigla și compasul (6, 5, 4 cm) pe caroiaj; itemul grilă 2.
3. **Triunghiul isoscel: perimetrul** (clipul 008, Tipul de EN ep. 2). Pagina 3: a) baza 5 cm, P = 25 cm, se cere latura congruentă; b) figură de completat (7, 7, 5 cm), perimetrul; c) isoscel cu laturile de 4 și 9 cm, două schițe de completat (nu sunt la scară), se alege varianta care există; itemul grilă 3 (tip II.3).
4. **Pătratul, dreptunghiul și alte patrulatere** (clipul 003, Capcane de geometrie ep. 3). Pagina 4: a)–f) adevărat/fals; g) patru figuri de clasificat după marcaje (pătrat; dreptunghi 6 × 5,8 cm care „pare pătrat”; trapez dreptunghic; paralelogram cu 60°); itemii grilă 4 și 5.

Definițiile din caseta 4 sunt cele aprobate în `clipuri/003-patrat-dreptunghi/02-audit.md` (paralelogram, dreptunghi, pătrat), plus trapezul („patrulaterul convex cu două laturi paralele și celelalte două neparalele”).

## Cheia
1 C · 2 D · 3 A · 4 B · 5 C

## Rezultate și capcane
| Ex. | Rezultat | Capcana (gri) |
|---|---|---|
| 1a | ∢B = ∢C = 65° | 130° (fără împărțirea la 2) |
| 1b | ∢C = 55°, ∢A = 70° | 62,5° (B luat drept vârf) |
| 1c | 30°, 75°, 75° și 30°, 30°, 120° | un singur caz |
| 1d | un singur triunghi, echilateral | „două triunghiuri” |
| I1 | 80° (C) | B 65° (50° în vârf), D 130° |
| 2a–f | DA, NU, NU, DA, NU, DA | e): perechea greșită 10 + 3 > 5 |
| 2g | NU, Mihai nu are dreptate (14 > 12) | compararea cu fiecare latură |
| 2h | există (9 > 6); construcția cu arce de 5 și 4 cm | — |
| I2 | 5, 7, 11 (D) | A: perechea greșită 6 + 10 > 3 |
| 3a | DE = 10 cm | 15 cm (5 luat latură congruentă; 5, 5, 15 nu e triunghi) |
| 3b | P = 19 cm | 17 cm (AC luat 5) |
| 3c | varianta 2 (9, 9, 4), P = 22 cm | 17 cm (varianta 1, 4, 4, 9, nu există) |
| I3 | 12 cm (A) | B 17 (7 luat latură congruentă; 7, 7, 17 nu există), C 24 (fără : 2), D 38 (baza adunată) |
| 4a–f | A, F, A, F, A, F | d): figura 3 are unghiuri drepte, dar nu e paralelogram |
| 4g | F1 paralelogram, dreptunghi, pătrat; F2 paralelogram, dreptunghi; F3 trapez; F4 paralelogram | F2 „arată ca un pătrat”; F3 are unghiuri drepte |
| I4 | pătrat (B) | A „dreptunghi, deci nu pătrat” |
| I5 | 9 cm (C) | A 6 cm (ca la arie), B 18 cm (36 : 2) |

## Comenzi de verificare
Rezultatele și capcanele (fără niciun caz „EGAL” la inegalitatea triunghiului):
```
node -e "const ex=t=>{const s=[...t].sort((a,b)=>a-b);const d=s[0]+s[1]-s[2];return d>0?'DA':d<0?'NU':'EGAL'};console.log('1a',(180-50)/2,'capc',180-50,'| 1b',180-55-55,'capc',(180-55)/2,'| 1c',[30,(180-30)/2,(180-30)/2],[30,30,180-60],'| 1d',(180-60)/2,180-120,'| I1',180-100,'capcB',(180-50)/2,'capcD',180-50);console.log('2',[[5,6,9],[2,3,8],[1,2,5],[7,9,4],[10,3,5],[6,6,10]].map(ex).join(' '),'| g',ex([6,8,12]),'| h',ex([6,5,4]),'| I2',[[3,6,10],[2,5,9],[1,4,8],[5,7,11]].map(ex).join(' '));console.log('3a',(25-5)/2,'capc',25-10,ex([5,5,15]),'| 3b',7+7+5,'capc',7+5+5,'| 3c',ex([4,4,9]),ex([9,9,4]),9+9+4,'capc',4+4+9,'| I3',(31-7)/2,'capcB',31-14,ex([7,7,17]),'capcC',31-7,'capcD',31+7);console.log('4 I5',36/4,'capcA',Math.sqrt(36),'capcB',36/2,'| F2',6!==5.8,'| F4 unghiuri',60,180-60);"
```
Ieșire: `1a 65 capc 130 | 1b 70 capc 62.5 | 1c [30,75,75] [30,30,120] | 1d 60 60 | I1 80 capcB 65 capcD 130` · `2 DA NU NU DA NU DA | g DA | h DA | I2 NU NU NU DA` · `3a 10 capc 15 NU | 3b 19 capc 17 | 3c NU DA 22 capc 17 | I3 12 capcB 17 NU capcC 24 capcD 38` · `4 I5 9 capcA 6 capcB 18 | F2 true | F4 unghiuri 60 120`.

Unghiurile și laturile figurilor SVG, citite direct din `fisa.html` (rulat din rădăcina proiectului):
```
node -e "const h=require('fs').readFileSync('fise/capcane-geometrie/fisa.html','utf8');const P=[...h.matchAll(/<polygon points=\"([^\"]+)\"/g)].map(m=>m[1].split(' ').map(p=>p.split(',').map(Number)));const ang=(V,A,B)=>{const u=[A[0]-V[0],A[1]-V[1]],v=[B[0]-V[0],B[1]-V[1]];return Math.round(Math.acos((u[0]*v[0]+u[1]*v[1])/Math.hypot(...u)/Math.hypot(...v))*1800/Math.PI)/10};const L=(a,b)=>Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])*10)/10;P.forEach((q,i)=>console.log(i+1,q.length,'unghiuri',q.map((V,k)=>ang(V,q[(k+q.length-1)%q.length],q[(k+1)%q.length])).join(' '),'laturi',q.map((V,k)=>L(V,q[(k+1)%q.length])).join(' ')));"
```
Ieșire: 1a 50/65/65; 1b 70/55/55; 1c cazul 1 30/75/75, cazul 2 120/30/30; 3b laturile 168/120/168 (= 7 : 5); schițele de la 3c sunt identice (nu sunt la scară, scris pe fișă); F1 4 × 90°, laturi egale; F2 4 × 90°, raport 100,5 : 104 = 5,8 : 6; F3 90/53,1/126,9/90, MN : QP = 112 : 64 = 7 : 4; F4 60/120/60/120, RS ≠ RU (fără laturi consecutive egale).

Randare: `node recorder/fisa.mjs fise/capcane-geometrie/fisa.html` → „Font Lexend: da · pagini: 5 · imagini lipsă: 0 · nimic tăiat”, fără „RADICAL PE RÂNDUL 2+”. Previzualizările 1–5 verificate, plus capturi mărite ale tuturor figurilor SVG (etichete, arce, mărci de laturi congruente, unghiuri drepte).

## Întrebările deschise din clipuri, evitate
- 001 („La 90°, câte răspunsuri sunt?”): niciun unghi de 90° și niciun unghi obtuz dat într-un exercițiu „câte variante”. Caseta spune doar „ia pe rând ambele cazuri: în vârf și la bază”, fără regula „≥ 90°” și fără criteriul de sumă pentru unghiurile de la bază. Cazurile cu două unghiuri date sunt doar 30° și 60°; unghiurile date la poziție fixă sunt 50° și 55° (ascuțite).
- 002 („Dar 3, 4 și 7?”): niciun caz la limită; toate sumele sunt strict mai mari sau strict mai mici (verificat cu comanda, fără „EGAL”). Caseta spune ce se întâmplă doar când suma e mai mare sau mai mică.
- 003 („Pătratul e romb?”): cuvântul „romb” nu apare; nicio figură cu toate laturile congruente fără unghi drept; lista de denumiri de la 4g este „paralelogram, dreptunghi, pătrat, trapez”.
- 008 (laturile egale 8, perimetrul 30, se cere baza): niciun exercițiu „laturile congruente date, se cere baza”; nu apar 8 cm ca latură congruentă, perimetrul 30 sau rezultatele 14 și 11. Tipul folosit e cel invers (baza dată), cu 5/25 și 7/31.
- 004–007: nu apar 12 : 3 · 2, −10%/+10%, −2⁴ sau 40 − 2³ · 3 : 4.

## Despre examen
Doar nota de pe pagina 3: itemii grilă sunt scriși în formatul modelului oficial CNCE pentru EN 2027, cu numere noi; itemul 3 e de tipul itemului II.3 (tipul din `serii/en-clasa-8.md`). Fără date, fără „vine sigur”, fără cifre.

## Runda 2 (observațiile opționale din 02-audit.md)
Rezultatele, cheia (1 C · 2 D · 3 A · 4 B · 5 C), numerele și figurile nu s-au schimbat.
1. Itemul 3, capcana D: „Capcana D (38 cm): 31 + 7, baza adunată în loc de scăzută și fără împărțirea la 2.” Verificat: `node -e "console.log(31+7,(31-7)/2)"` → 38 12.
2. Exercițiul 2h: „Un pătrățel al caroiajului are 5 mm” a devenit „Măsoară lungimile cu rigla (la tipărirea la scara 100%, un pătrățel are 5 mm).” În rezolvare, „Desenezi AB = 6 cm (12 pătrățele)” a devenit „Desenezi cu rigla AB = 6 cm”, ca să nu depindă de scara tipăririi.
3. Rezolvarea 2h: „C este unul dintre cele două puncte în care se taie arcele.”
4. „Latura congruentă” la singular: caseta 3 spune acum „baza + de două ori lungimea unei laturi congruente”; capcanele 3a și I3 spun „luat drept lungimea fiecărei laturi congruente”.
5. Observația despre 4d: nicio modificare pe fișă, cum s-a cerut.
Pentru textul mai lung de la 2h, caroiajul de construcție a scăzut de la 48 mm la 44 mm (triunghiul 6, 5, 4 cm are înălțimea de circa 3,3 cm, deci încape). Randare: „pagini: 5 · nimic tăiat”, fără „RADICAL PE RÂNDUL 2+”. Previzualizările 2, 3 și 5 au fost verificate după modificare.
