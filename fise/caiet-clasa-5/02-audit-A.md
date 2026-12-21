# Audit matematic: „Matematica lui Iso și Zero”, clasa a V-a, lecțiile 1–19 (cap1.mjs, cap2.mjs; versiunea din 21.12.2026, 13:15, runda 3)
VERDICT: APROBAT

## Calcule verificate
Refăcute independent într-un script `node` (căutare exhaustivă a soluțiilor la probleme, fracții exacte cu numărător/numitor, BigInt la puteri), fără verificările din sursă. Exemplu: `node -e "for(let g=0;g<=10;g++)if(2*g+4*(10-g)==28)console.log(g,10-g)"` → 6 4.
- L1: 8 354 → 8 350; 8 400; 8 000 ✔ 3 472 ≈ 3 500 ✔ 4x7 < 452 → x = 0…4 ✔ 245 și 254 ✔ 9 876 și 1 023 ✔ jocul: maximum 7 încercări, simulat pentru toate numerele 1–100 ✔
- L2: 200; 3 825; 3 154; 200; 400; 313; 555; 820; 55 și 35 ✔ „Magia lui 9”: toate numerele de două cifre diferite ✔
- L3: 1 700; 1 300; 792; 60; 9 342; 5 700; 2 300; 3 500; 714; 4 200; 1 900; 90; jocul 63 și 72 ✔
- L4: 157 = 12 · 13 + 1; 117; (8, 3); (54, 8); 139; 3 autocare; 95; {0, 5, 10, 15}; 100 și 365 de zile → miercuri, marți ✔
- L5: 2^9 = 512 în ziua a zecea; 81; 31; 28; 5^3; 64 și 121; 144 < 150 < 169; 8 ore; 64 de straturi ✔
- L6: 25; 10 000; 2^30 < 3^20; 24 față de 128; 10; 1 000 000; 2^15; 4^15 < 3^20; 32 > 25 ✔
- L7: 22; 1101; 1011 = 11; 5 048; 5; 27; 1001; 11001; 16 − 15 = 1; 36 (unic); 31 ✔
- L8: 14; 23; 20; 5; 37; 4; 23; 60; 32; 60; 2; „Patru de 4”: 1, 2, 4, 5 folosesc exact patru cifre de 4 ✔
- L9: 49 lei; 24 și 6 zile; stilou 12, caiet 7; 1 500 g; 144; 400; 10 ore; 8 și 25; 12 și 8; pix 5, creion 3; încă 4 zugravi (soluții unice) ✔
- L10: 14 și 33; 14; 12 și 48; 18 și 32; 36; 4 ani; 12, 24, 36; 8; 30; 26 ✔
- L11: 6 găini, 4 iepuri; (3, 5); (5, 4); (5, 7); (20, 30); 14; 4; 16; 2; capcana: 32 de picioare (soluții unice) ✔
- L12: divizorii lui 12, 18, 20; tabelul; {1, 2, 4, 8}; 56, 63, 70, 77; 9 feluri; {0, 1, 2, 5}; 24 s; 15, 30, 45, 60 ✔
- L13: primele până la 47 (15 numere); 91 = 7 · 13; 97 prim; 135, 240, 705; 126, 351; {2, 5, 8}; 87 = 3 · 29; 108; 4 770 (unic); 2 și 37 (unic) ✔
- L14: 13/28; 36%; {0, 1, 2, 3}; 7; 6 rezultate din 36 ✔
- L15: 12/20; 3/4; 12/21; 4/7; 12; 15 și 2/3; 4/5; 210 = 210; 2/5; 9 ✔
- L16: 3 2/5; 3 5/6; 31/7; ordonarea; 3 5/8; 7/5; {4, 5, 6}; 14/15 < 15/16 ✔
- L17: 11/12; 11/24; 23/6; 4/7; 8/11; 3/5; 7/10; 19/12; 13/36; 4/15; 17/12; 11/24 ✔
- L18: 1/6; 8/27; 3/4; 12/5; 1; 5/6; 6/35; 21/20; 9/25; 10/9; 3; 8; 14; 3/4; jocul 12 din 24 ✔
- L19: 15; 12; 3/5; 35; 48; 18; 35; 12; 2/7; 765; 12; 64; 36 ✔
- Paginile de răspunsuri 76–78 corespund sursei.

## Condiții și cazuri particulare
- Prezente: Î ≠ 0 și R < Î; a^0 doar pentru a ≠ 0; bazele nenule și m ≥ n; b ≥ c la distributivitate; numitor nenul; numărător nenul la comparare; c nenul la împărțirea fracțiilor; 0 și 1 nici prime, nici compuse; 0 multiplu al oricărui număr.
- Capcanele: greșeala lui Zero duce la rezultatul spus, iar replica lui Iso e corectă, în toate cele 19 lecții.
- Desenele: verificate la paginile 4, 8, 10, 12, 16, 22, 30, 32, 34, 35, 36, 38, 40; corespund textului. Exercițiul cu bara (lecția 14) a fost verificat în sursă (7 părți, 4 colorate).
- Programa: toate noțiunile sunt în lista de conținuturi pentru clasa a V-a.
- Clipuri: nicio întrebare deschisă nu apare cu aceeași expresie și nu primește răspuns direct. Cele mai apropiate: 3 : 1/2 și 6 : 3/4 (lecția 18), diferite de 8 : 1/4; „4 înghețate, 28 de lei” (lecția 9), diferit de „5 pixuri, 35 de lei”.

## Runda 2: modificările verificate
- L2 (descăzut ≥ scăzător), L8 (răspunsul jocului nu se mai rupe), L9 (regula, „uneori chiar pe amândouă”), L10 (paranteza dreaptă pe ambele rânduri), L15 (diferit de 1; număr nenul; perechi prin amplificare), L18 (toate cele 6 jumătăți colorate): corecte ✔ (cap1.mjs și cap2.mjs recitite integral; paginile 20, 22, 32, 38, 40, 77 văzute)
- L19: fracția 1 200/100 se tipărea ca număr mixt ✘ (reparată în runda 3)

## Runda 3: modificările verificate
- L19: 15/100 · 80 = 1 200/100 = 12, tipărit corect (rândul 106, pagina 40) ✔
- L4: „Câtul și restul sunt unice.”, corect cu R < Î și Î ≠ 0 (rândul 65, pagina 10) ✔

## Ambiguități și riscuri în comentarii
- Nicio observație rămasă.

## Răspunsul la întrebarea de final
Nu se aplică (caiet, nu clip).
