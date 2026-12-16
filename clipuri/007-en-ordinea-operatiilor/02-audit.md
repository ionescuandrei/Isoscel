# Audit matematic: 45 − 3² · 4 : 6. Pe care o încercuiești? (versiunea scriptului: runda 1, 15.12.2026)
VERDICT: APROBAT

## Calcule verificate
Comanda folosită (o singură rulare, toate rezultatele de mai jos):
```
node -e "const L2R=(a)=>{let r=a[0];for(let i=1;i<a.length;i+=2){const o=a[i],v=a[i+1];r=o=='-'?r-v:o=='*'?r*v:r/v}return r};
console.log('corect1',45-9*4/6,'L2R1',L2R([45,'-',9,'*',4,'/',6]),'A',9*4/6,'D',45-6*4/6,'div-first',45-9*(4/6));
console.log('corect2',40-8*3/4,'L2R2',L2R([40,'-',8,'*',3,'/',4]),'B',8*3/4,'A',(40-8*3)/4,'2x3',40-6*3/4,'div-first',40-8*(3/4));
console.log('pasi',45-9,36*4,144/6,40-8,32*3,96/4,40-24,16/4);
console.log(new Set([6,24,39,41]).size,new Set([4,6,24,34]).size);"
```
Ieșire: `corect1 39 L2R1 24 A 6 D 41 div-first 39` / `corect2 34 L2R2 24 B 6 A 4 2x3 35.5 div-first 34` / `pasi 36 144 24 32 96 24 16 4` / `4 4`.

Itemul principal, 45 − 3² · 4 : 6:
- 3² = 9; 9 · 4 = 36; 36 : 6 = 6; 45 − 6 = 39 ✔ → C) 39, singura variantă corectă.
- Capcana B), de la stânga la dreapta: 45 − 9 = 36; 36 · 4 = 144; 144 : 6 = 24 ✔, toți pașii naturali, împărțire exactă.
- A) 6 = 3² · 4 : 6, fără scăderea finală ✔.
- D) 41 = 3² citit ca 3 · 2: 45 − 6 · 4 : 6 = 45 − 24 : 6 = 45 − 4 = 41 ✔ (pași naturali).
- Variantele 6, 24, 39, 41: distincte ✔ (4 valori diferite); doar 39 e corect.

Itemul de final, 40 − 2³ · 3 : 4:
- 2³ = 8; 8 · 3 = 24; 24 : 4 = 6; 40 − 6 = 34 ✔ → D) 34, singura variantă corectă.
- Capcana C), de la stânga la dreapta: 40 − 8 = 32; 32 · 3 = 96; 96 : 4 = 24 ✔, pași naturali.
- B) 6 = 2³ · 3 : 4, fără scăderea finală ✔.
- A) 4 = (40 − 8 · 3) : 4 = 16 : 4 = 4 ✔ (scăderea înaintea împărțirii).
- Respingerea lui „2³ citit ca 2 · 3” e corectă: 40 − 6 · 3 : 4 = 40 − 4,5 = 35,5, nenatural ✔.
- Variantele 4, 6, 24, 34: distincte ✔; doar 34 e corect. Litera corectă diferă de cea din itemul principal (D față de C) ✔.

Buget (numărat cu node pe textul rostit din script): 710 caractere + 8 = 718 ≤ 720 ✔. Durate pe scene la 14 car./s: 6,5 · 3,1 · 7,8 · 5,6 · 4,1 · 8,8 · 3,0 · 5,1 · 6,8 s. Scena 7 iese 3,0 s (scriptul spune minim 3,1 s): diferență de rotunjire, nu e problemă matematică. Timpii finali îi stabilește oricum Agentul 8 după voce.

## Condiții și cazuri particulare
- Toate împărțirile sunt exacte (36 : 6, 144 : 6, 24 : 6, 24 : 4, 96 : 4, 16 : 4); niciun rezultat intermediar negativ sau fracționar în variantele afișate.
- Ordinea dintre „·” și „:” nu schimbă rezultatul în niciunul din itemi: a · b : c = a · (b : c) (verificat: „div-first” dă tot 39 și 34). Deci nu există a doua lectură care să ducă la altă variantă și nici o variantă-capcană din „împărțirea înaintea înmulțirii”. Consecință: itemul nu testează efectiv „de la stânga la dreapta” în interiorul ordinului II; testează doar prioritatea ordinului II față de ordinul I. Clipul nu pretinde altceva, deci e corect (vezi observațiile).
- Programa: ordinea efectuării operațiilor cu numere naturale și puteri, clasa a V-a, inclusă în programa EN (clasele V–VIII) ✔.
- Notația: „·”, „:”, exponent superior, fără „×”, „÷”, „*”, „/”, „^”, fără paranteze ✔ (cele din acest audit, la A) 4, sunt doar explicația mea, nu apar în clip).
- Exact o variantă corectă din patru, la ambii itemi ✔. Capcana (B 24, respectiv C 24) este rezultatul exact al greșelii explicate în scena 6 ✔.
- Examenul: doar eticheta „Tip EN · Subiectul I.1” și „Exersează și pe itemul 1 din modelul oficial”; nicio dată, punctaj, „vine sigur” sau statistică ✔. Conform faptelor verificate din `serii/en-clasa-8.md`.

## Formulările cerute explicit de scenarist
- **Scena 3, „Apoi înmulțirea și împărțirea, în ordinea scrierii”**: corectă și conformă manualelor (operațiile de același ordin se efectuează în ordinea în care sunt scrise). Nu sugerează prioritate a înmulțirii față de împărțire; „și” le pune pe același nivel, iar exemplul le face chiar în ordinea scrierii. Nu e ambiguă.
- **Scena 5, „cine ia totul de la stânga la dreapta”**: nu e ambiguă față de scena 3. „Totul” marchează diferența: greșeala aplică ordinea scrierii tuturor operațiilor, inclusiv scăderii, nu doar celor de același ordin. Imaginea întărește distincția: săgeata gri lungă peste toată expresia (scena 5) față de săgeata mică albastră doar peste blocul de ordinul II (scena 3). Formularea e o observație despre construcția itemului, nu o statistică ✔.
- **Scena 8, vocea „puterile, apoi înmulțiri și împărțiri, apoi adunări și scăderi”**: corectă (ordinul III, apoi II, apoi I). Omisiunea lui „de la stânga la dreapta” în voce nu face fraza falsă; ecranul dă regula completă, cu „de la stânga la dreapta” la punctele 2 și 3, conform manualelor. Nu se afirmă nicăieri că înmulțirea precedă împărțirea sau că adunarea precedă scăderea ✔.

## Ambiguități și riscuri în comentarii
- „Dar dacă fac întâi 4 : 6?” → aici dă același rezultat (9 · 4 : 6 = 9 · (4 : 6) = 6), dar regula e ordinea scrierii, pentru că în alte expresii (de exemplu 24 : 6 · 2 = 8, nu 2) ordinea contează. Răspuns pregătit pentru comentarii, nu pentru clip.
- „Calculatorul meu dă 24 / dă 39” → calculatoarele științifice respectă prioritatea și dau 39; cele simple, cu execuție imediată, pot da 24, exact greșeala din clip.
- „PEMDAS / înmulțirea înaintea împărțirii” → nu; în manualele românești înmulțirea și împărțirea sunt de același ordin, în ordinea scrierii.
- Rostirea „3 la pătrat ori 4” ar putea fi auzită ca 3 la puterea „2 ori 4” → riscul e mic, expresia scrisă e pe ecran din prima secundă; nu e necesară corectură.
- Itemul de final: cine calculează 2³ · 3 = 24 și se oprește alege tot C) 24; tot greșit, nu schimbă unicitatea.
- Scena 7, „Pare corect, pentru că e printre variante”: e despre aparență, nu afirmă că a fi printre variante dovedește ceva; acceptabil.

## Observații (nu sunt motive de respingere)
- Markerul galben pe „de la stânga la dreapta” la punctul 2 subliniază o parte a regulii pe care itemul din clip nu o testează (ordinea · / : nu contează aici). Nu e fals, dar accentul ar fi mai bine pus pe ierarhia ordinelor; decizia rămâne la scenarist/designer.
- Distractorul A) 4 din itemul de final vine dintr-o greșeală mai puțin naturală ((40 − 24) : 4); e acceptabil ca distractor, fiind distinct și greșit.
- Eticheta „Tip EN · Subiectul I.1” folosește „·” ca separator, același semn ca înmulțirea din expresie. Fixată de brief-ul seriei; doar de reținut, dacă se revizuiește formatul.

## Răspunsul la întrebarea de final
**D) 34.** 2³ = 8; 8 · 3 = 24; 24 : 4 = 6; 40 − 6 = 34. Unicitate: A) 4, B) 6, C) 24 sunt diferite de 34 și între ele. Capcana e C) 24 (calcul de la stânga la dreapta: 32, 96, 24).
