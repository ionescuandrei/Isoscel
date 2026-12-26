# Audit matematic: Lecția 28, Punct, dreaptă, plan, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av28-`): `node av28-len.mjs 28 … 35` (suma coloanei Voce), `node av28-calc.mjs` (toate calculele de mai jos) și `node av28-supr.mjs <tipare>` (căutare în `lectii/28–35/lectie.mjs`, `pagini/28–35.html`, `pagini/lectie.js`, `fise/caiet-clasa-5/cap4.mjs`, `teste/geometrie/test.mjs`). Clipurile 001, 002, 003, 008: întrebările lor deschise (isoscelul cu 90°, triunghiul 3, 4, 7, rombul, perimetrul isoscelului) nu apar în niciun scenariu ✔.
- Sc. 1–2: a prin (0, 0) și (6, 1), pantă 1/6; b prin (0, 4) și (6, 3), pantă −1/6. Intersecția: x/6 = 4 − x/6 → x = 12, y = 2, deci P(12, 2) ✔. Golul vertical: 4 cm la x = 0, 2 cm la x = 6, 0 în P ✔. Desenabil: 12 cm pe orizontală.
- Capcana („nu se ating pe foaie, deci paralele”) e cea din caiet și e corectată explicit în sc. 2 ✔.
- Sc. 3: „Două drepte distincte dintr-un plan sunt concurente dacă au exact un punct comun și paralele dacă nu au niciunul” = definiția din caiet ✔.
- Sc. 4: „Prin două puncte distincte trece o dreaptă și numai una” = regula din caiet ✔. Sc. 5: coliniare = „o dreaptă le conține pe toate” ✔.
- Sc. 6–7: 20 de puncte pe un cerc (oricare trei necoliniare ✔); 20 · 19 = 380, 380 : 2 = 190 ✔; n · (n − 1) : 2 ✔. Ipoteza „oricare trei necoliniare” e rostită înainte de calcul ✔.

## Video: lungimea vocii
- 876 de caractere (96, 108, 136, 56, 113, 134, 106, 127): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Sc. 8: A, B, C coliniari la câte 3 cm, D la 3 cm deasupra lui B. D nu e pe dreapta ABC, iar orice pereche din A, B, C dă aceeași dreaptă, deci nicio altă dreaptă nu trece prin trei puncte ✔.
- Genul: „trei sute optzeci”, „o sută nouăzeci”, „douăzeci de puncte” ✔.
- Răspunsul 4 (și tipul „3 coliniare + 1”) nu apare în rezolvate (4 puncte oricare trei necoliniare → 6), exerciții (9 → 36, 10 → 45), activitatea `drepte` (n = 2…6, oricare trei necoliniare: 1, 3, 6, 10, 15), caiet (jocul cu 4, 5, 6 puncte; ex. cu 3 drepte) sau test (11 → 55, 14 → 91, 12 → 66) ✔. 190 apare doar în coordonate SVG ✔.

## Video: ambiguități și riscuri în comentarii
- „oricât le-ai prelungi” (sc. 3): dreptele sunt deja nemărginite; e formularea caietului („oricât le-am prelungi”) și se referă la desen. Acceptabil.

## Video: răspunsul la întrebarea de final
4 drepte: dreapta ABC (una singură pentru cei trei coliniari) și DA, DB, DC. Răspuns unic; nu apare în voce sau pe ecran.

## Video: observații (nu blochează)
1. Sc. 5 arată alăturat „necoliniare: 3 drepte”, ceea ce ajută la sc. 8 fără să dea răspunsul. Nu blochează.

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 28, Punct, dreaptă, plan (runda 2, 2026-12-26)”, VERDICT: APROBAT. Auditul ei urmează neschimbat:

- Runda 1: RESPINS, cu 3 corecturi, toate de același tip. Matematica e corectă peste tot. Problema e că răspunsurile apar deja pe pagină. (1) La ex. 4 v1 și v2, activitatea „Câte drepte?” afișează răspunsurile pentru n = 5 și n = 6, iar jocul din caiet le dă și el. (2) Ex. 3 v2 e exercițiul 6 din caiet. (3) Ex. 3 v1 e rezolvatul 3, doar cu alte litere.
- Runda 2: APROBAT. Toate cele 3 corecturi sunt aplicate, la fel observațiile 1–5 și 8. Observația 6 rămâne la decizia utilizatorului.

## Runda 2: ce am verificat
Comandă (enumerare completă a perechilor):
`node -e "const seg=P=>P.flatMap((a,i)=>P.slice(i+1).map(b=>a+b));for(const P of ['MNPQRST','ABCDEFGH','ABCDEFGHI','ABCDEFGHIJ'])console.log(P,seg([...P]).length,seg([...P]).join(' '));console.log(6+5+4+3+2+1,7+6+5+4+3+2+1,7*6,8*7,9*8,72/2,10*9,90/2)"`
→ `MNPQRST 21 MN MP MQ MR MS MT NP NQ NR NS NT PQ PR PS PT QR QS QT RS RT ST`; `ABCDEFGH 28 AB … GH`; `ABCDEFGHI 36 AB … HI`; `ABCDEFGHIJ 45 AB … IJ`; `21 28 42 56 72 36 90 45` ✔.

- **Ex. 3 v1** (M…T, 7 puncte): r 21 ✔. z 6 = vecinii MN, NP, PQ, QR, RS, ST (exact 6, listați toți) ✔. 42 = 7 · 6, fiecare segment numărat de două ori ✔. 7 = punctele ✔.
  - Pașii: din M 6, din N 5, din P 4; din Q 3, din R 2, din S 1 → 21 ✔. „Din T nu mai pleacă niciun segment nou” e corect ✔.
  - `ok` folosește enumerarea, suma și produsul ✔.
- **Ex. 3 v2** (A…H, 8 puncte): r 28 ✔. z 7 = vecinii AB … GH ✔. 56 = 8 · 7 ✔. 8 = punctele ✔.
  - Pașii 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28 se opresc la G, cu 1 ✔.
- **Ex. 4 v1** (9 puncte): 9 · 8 = 72, 72 : 2 = 36 ✔. Cheile 72 (de două ori), 9 (punctele), 8 (dreptele printr-un singur punct) ✔.
- **Ex. 4 v2** (10 puncte): 10 · 9 = 90, 90 : 2 = 45 ✔. Cheile 90, 10, 9 ✔.
  - `ok` verifică și prin enumerare: `seg([...'ABCDEFGHI']).length === 36` și `seg([...'ABCDEFGHIJ']).length === 45` ✔. Ipoteza „oricare trei necoliniare” e în enunț ✔.
- **Suprapuneri.**
  - Activitatea, n = 2…6, afișează doar 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30 (n, n − 1, n · (n − 1), n · (n − 1) : 2). Niciunul dintre noile răspunsuri (21, 28, 36, 45) nu apare. Dintre noile z (6, 7, 72, 90), doar 6 apare în activitate, ca răspuns corect pentru n = 4. Acolo e alt număr de puncte, iar ex. 3 v1 nu primește pe ecran răspunsul ei. Nu se scurge nimic ✔.
  - Rezolvatele folosesc doar 4 puncte (6 segmente, 12 și 6 la drepte) ✔.
  - Caietul (cap4, lecția 1, cu `j`, `jr` și `ex`): 21, 28, 36, 42, 45, 56, 72 nu apar. 90 apare doar ca o coordonată SVG din figură, `T(90, 78, …)` ✔. Comanda: `sed -n 7,25p fise/caiet-clasa-5/cap4.mjs | grep -oE "\b(21|28|36|45|42|56|72|90)\b"`.
- **Rezolvatul 5:** liniile punctate sunt acum `M200 54L320 70` și `M200 86L320 70`. Ambele se termină exact în P (320, 70), adică în intersecția calculată a dreptelor a și b. Pantele, +16/120 și −16/120, sunt aceleași ca la a și b (±24/180) ✔. Captura arată că nu mai e niciun „x” după P ✔.
- **Observațiile preluate:**
  - Rezolvatul 1: „Întâi punctul, apoi simbolul, apoi dreapta” ✔.
  - Rezolvatul 2: `ok: true` ✔.
  - Rezolvatul 5 și ex. 5 (ambele variante): „Golul dintre ele se micșorează” ✔.
  - Rezolvatul 4: „Pentru n puncte: n · (n − 1) : 2. Iese tot cât la segmentele de pe o dreaptă, unde am adunat 3 + 2 + 1.” E corect: 4 · 3 : 2 = 6 = 3 + 2 + 1 ✔.
- **Generatorul:** `node cursuri/clasa-5/genereaza.mjs 28` → „5 exerciții × 2 variante, verificate”, cod 0 ✔.
- **Browserul** (același script, la 390 și 900 px):
  - toate răspunsurile corecte trec din prima, iar finalul arată „5 din 5 din prima încercare” ✔;
  - fiecare cheie din `w` afișează explicația ei: 26 de chei × 2 lățimi, 0 abateri ✔;
  - a doua greșeală deschide rezolvarea cu toți pașii (2 sau 3), apoi apare „Unul la fel”, iar răspunsul corect primește „Ai găsit capcana” ✔;
  - activitatea, la n = 2…6: 1, 3, 6, 10, 15 drepte, fiecare prin exact 2 puncte, prelungită dincolo de margini; nu există trei puncte coliniare, iar textul e corect ✔;
  - erori de pagină sau de consolă: 0. Derulare orizontală: niciuna ✔.

## Observații, runda 2 (nu blochează)
1. Eticheta activității, „Câte puncte pun (de la 3 puncte în sus, oricare trei necoliniare)”, se poate citi „alege cel puțin 3 puncte”. Butonul 2 rămâne însă și e chiar primul. Un elev pedant ar vedea o contradicție. Mai exact ar fi „Câte puncte pun (când sunt cel puțin 3, oricare trei necoliniare)”. Nu e o eroare matematică.
2. Observația 6 din runda 1 rămâne valabilă: ambele variante de la ex. 5 au răspunsul „concurente”. Decide utilizatorul.
3. Ex. 3 v1 („6 + 5 + 4 + 3 + 2 + 1 = 21”) și rezolvatul 4 („3 + 2 + 1”) folosesc aceeași metodă, cum e și firesc. Răspunsurile diferă ✔.

## Runda 1 (păstrată pentru referință)

## Calcule verificate
Comandă (enumerare completă, nu formulă):
`node -e "const seg=P=>P.flatMap((a,i)=>P.slice(i+1).map(b=>a+b));for(const P of ['ABCD','MNPQ','ABCDE','ABCDEF'])console.log(P,seg([...P]).length,seg([...P]).join(' '));console.log([2,3,4,5,6,7,8,10].map(n=>n+':'+n*(n-1)/2).join(' '))"`
→ `ABCD 6 AB AC AD BC BD CD`; `MNPQ 6 MN MP MQ NP NQ PQ`; `ABCDE 10 AB AC AD AE BC BD BE CD CE DE`; `ABCDEF 15 …`; `2:1 3:3 4:6 5:10 6:15 7:21 8:28 10:45` ✔.

- Rezolvatul 1: A (120, 70) e pe d (y = 70) ✔. B (230, 24) e la 46 px deasupra ✔. A ∈ d, B ∉ d ✔.
- Rezolvatul 2: dreapta 0 capete, semidreapta 1 (originea), segmentul 2 ✔. În desen, dreapta AB trece de A și de B (10–230, cu A la 80 și B la 160). Semidreapta pornește exact din O (x = 40) și trece de M. Segmentul se oprește exact în C și D ✔.
- Rezolvatul 3: AB, AC, AD, BC, BD, CD → 3 + 2 + 1 = 6 ✔.
- Rezolvatul 4: 4 · 3 = 12, 12 : 2 = 6 ✔. Ipoteza „oricare trei necoliniare” e spusă ✔. Fără ea, numărul ar putea fi mai mic.
- Rezolvatul 5: a trece prin (20, 30) și (200, 54), b prin (20, 110) și (200, 86). Intersecția calculată e **(320, 70)**, exact unde e desenat P ✔. Liniile punctate M200 54L335 72 și M200 86L335 68 au aceleași pante ca a și b (±18/135 = ±24/180) și trec la x = 320 prin y = 70 ✔. Distanța pe verticală e 80 la x = 20 și 32 la x = 200. Dreptele se apropie spre dreapta, cum spune textul ✔.
- Ex. 1 v1: A (150, 70) e pe d, B (240, 22) e la 48 px deasupra ✔. r „B ∉ d” ✔. z „B ∈ d” e greșeala de citire a desenului. „d ∉ B” e ordinea inversată. „B = d” confundă punctul cu dreapta. Fiecare explicație spune exact de unde vine greșeala ✔.
- Ex. 1 v2: M e pe a, N e în afara ei. r „M ∈ a” ✔. Cheile sunt simetrice cu v1. Explicația lui z spune și care e punctul din afară (N) ✔.
- Ex. 2 v1: 1 ✔. Cheile: 2 (confuzia cu segmentul), 0 (confuzia cu dreapta) ✔. Ex. 2 v2: 0 ✔. Cheile: 2 (punctele din nume luate drept capete), 1 (confuzia cu semidreapta) ✔. Câmpul `num` primește corect „0”, verificat în browser ✔.
- Ex. 3 v1: 6 ✔. Cheile: 3 (doar vecinii MN, NP, PQ), 12 (fiecare segment numărat de două ori), 4 (punctele) ✔.
- Ex. 3 v2: 10 ✔ (enumerat). Cheile: 4 (vecinii), 20 (de două ori), 5 (punctele) ✔.
- Ex. 4 v1: 10 ✔. Cheile: 20 (de două ori), 5 (punctele), 4 (dreptele printr-un singur punct) ✔. Ex. 4 v2: 15 ✔. Cheile: 30, 6, 5 ✔.
- Ex. 5 v1: a trece prin (20, 30) și (190, 52), b prin (20, 116) și (190, 86). Distanța pe verticală e 86 la stânga și 34 la dreapta. Intersecția e la **(301,2; 66,4)**, la dreapta ✔. Textul spune „spre dreapta” ✔.
- Ex. 5 v2: a trece prin (150, 50) și (340, 22), b prin (150, 82) și (340, 112). Distanța pe verticală e 32 la stânga și 90 la dreapta. Intersecția e la **(45,2; 65,5)**, la stânga ✔. Enunțul, w și s spun „spre stânga” ✔.
  - Comandă: intersecția a două drepte prin câte două puncte, în node → `R5 [320, 70]`, `E5v1 [301.15, 66.38]`, `E5v2 [45.17, 65.45]`. Punctatele la x = 320: 70 și 70 ✔.
- Toate câmpurile `ok` sunt adevărate. `node cursuri/clasa-5/genereaza.mjs 28` → „5 exerciții × 2 variante, verificate”, cod 0. Pagina regenerată e identică (`cmp`) cu pagini/28.html existent ✔.

## Activitatea `drepte` (Chrome headless, n = 2…6, la 390 și 900 px)
Scriptul, scris în scratchpad, citește din DOM cercurile și dreptele (`<path>`). Pentru fiecare n verifică:
- n = 2, 3, 4, 5, 6 → 1, 3, 6, 10, 15 drepte desenate, adică n · (n − 1) : 2 ✔;
- fiecare dreaptă trece la mai puțin de 1 px de exact 2 puncte, iar perechile sunt toate distincte ✔;
- ambele capete ale fiecărei drepte sunt în afara viewBox-ului 400 × 260 ✔. Prelungirea e de 500 px, mai mult decât diagonala de 477. SVG-ul are `overflow: hidden` ✔.
- oricare trei puncte sunt necoliniare: punctele stau pe un cerc, iar o dreaptă taie cercul în cel mult 2 puncte ✔. Numeric, cel mai mic triunghi are aria 4 329 px² (la n = 6) ✔.
- textul: la n = 2, „Prin două puncte distincte trece o singură dreaptă.” ✔. La n ≥ 3: „n · (n − 1) = …, … : 2 = … drepte” cu valorile 6 : 2 = 3, 12 : 2 = 6, 20 : 2 = 10, 30 : 2 = 15 ✔.
- Etichetele sunt A…F ✔. Nicio eroare de pagină sau de consolă ✔. Nu există derulare orizontală (scrollWidth = 390 / 900) ✔.

## Lecția în browser (390 și 900 px)
- Toate cele 5 răspunsuri corecte trec din prima („Corect! Din prima încercare.”) și duc la finalul „5 din 5 din prima încercare” ✔.
- Fiecare cheie din `w`, din ambele variante ale fiecărui exercițiu, dată ca primă greșeală, afișează exact explicația ei. În total, 26 de chei × 2 lățimi ✔.
- A doua greșeală deschide „Hai să rezolvăm împreună”. Se parcurg toți pașii din `s` (2 sau 3). Apoi apare „Încearcă unul la fel” la v1, respectiv „Mai departe” sau „Vezi rezultatul” la v2 ✔.
- „Unul la fel” afișează enunțul lui v2, iar răspunsul corect primește „Corect! Ai găsit capcana și ai ocolit-o.” ✔.
- Erori de pagină: niciuna ✔.

## Terminologie și notații
- ∈ / ∉ cu punctul în stânga și dreapta în dreapta, citite „aparține / nu aparține dreptei d” ✔ (manualele de clasa a V-a).
- „Concurente: au exact un punct comun”, „paralele: nu au niciun punct comun” (în același plan, cum spune caietul) ✔. Rezolvatul 5 și ex. 5 se potrivesc cu definiția și cu capcana caietului („nu se ating pe foaie, deci sunt paralele”) ✔.
- Capete: dreapta niciunul, semidreapta unul (originea), segmentul două ✔. Ce se spune e corect și pentru semidreapta deschisă (OA, și pentru cea închisă [OA. Originea rămâne capătul, chiar dacă (OA nu o conține. Lecția nu spune nimic fals aici.
- „Doar segmentul are o lungime pe care o putem măsura.” ✔
- Distractorii de la ex. 5: „paralele” e capcana caietului. „nu sunt drepte” e confuzia plauzibilă „pe desen sunt segmente”, iar explicația o desface corect, pentru că enunțul spune „bucățile din dreptele a și b”. Ambii sunt rezonabili ✔. Înlocuirea lui „nu se poate spune” e bună: desenul chiar arată că dreptele se apropie, deci „nu se poate spune” ar fi fost discutabil ca greșeală.

## Suprapuneri cu caietul, cu activitatea și cu rezolvatele
- Caietul (cap4, lecția 1) are: ex. 1 (A ∈ d, B ∉ d), ex. 2 (capetele segmentului, semidreptei și dreptei), ex. 4 (A, B, C → 3 segmente), **ex. 6 (5 puncte pe o dreaptă → 10 segmente)**, ex. 7–8 (3 drepte: 3 puncte, 7 regiuni) și jocul **„6 drepte cu 4 puncte, 10 cu 5 și 15 cu 6”**.
- **Ex. 4 v1 (5 puncte → 10 drepte) și ex. 4 v2 (6 puncte → 15 drepte).** Activitatea de pe aceeași pagină afișează la butoanele 5 și 6 exact aceeași problemă, cu tot cu greșeala lui Zero: „5 · 4 = 20 … 20 : 2 = 10 drepte”, „6 · 5 = 30 … 30 : 2 = 15 drepte”. Sunt și răspunsurile jocului din caiet. Blochează (corectura 1, ca la lecțiile 21 și 26).
- **Ex. 3 v2 (5 puncte pe o dreaptă → 10 segmente)** e exercițiul 6 din caiet: același n, aceeași cerință, același răspuns. Blochează (corectura 2, ca la lecția 25).
- **Ex. 3 v1 (M, N, P, Q în ordine → 6 segmente)** e rezolvatul 3 (A, B, C, D în ordine → 6), cu alte litere. Rezolvarea pas cu pas stă pe aceeași pagină, deasupra. Blochează (corectura 3).
- Rezolvatul 4 (4 puncte → 6 drepte) e prima valoare din jocul caietului și starea inițială a activității. Un rezolvat nu e exercițiu, deci e doar observație (ca la lecția 20).
- Ex. 1 și ex. 2 reiau ex. 1 și ex. 2 din caiet, iar rezolvatele 1 și 2 dau răspunsurile. Răspunsurile posibile sunt doar trei (0, 1, 2 capete; ∈ sau ∉), deci întrebarea nu poate fi variată numeric. E doar observație.

## Ambiguități și riscuri
- Rezolvatul 1, pasul 3: „Simbolul pune punctul în stânga și dreapta în dreapta”. „Dreapta” apare aici în două sensuri, linia și partea dreaptă, în aceeași propoziție. Se înțelege, dar sună ca un joc de cuvinte. Vezi observația 1.
- Rezolvatul 5, pasul 2: „Distanța dintre ele scade”. Distanța dintre două drepte concurente e 0. Aici se înțelege golul dintre ele măsurat pe verticală, pe desen. Pentru clasa a V-a se acceptă (observația 3).
- Enunțurile 3 și 4 („Câte segmente au capetele printre aceste puncte?”, „Câte drepte trec prin câte două dintre ele?”) au o singură lectură ✔. Punctele sunt distincte implicit („în această ordine”, respectiv „oricare trei necoliniare”).

## Răspunsurile exercițiilor
Ex. 1: B ∉ d; M ∈ a. Ex. 2: 1; 0. Ex. 3: 6; 10. Ex. 4: 10; 15. Ex. 5: concurente; concurente. Toate sunt corecte și unice.

## Corecturi obligatorii
Matematica, desenele și activitatea sunt corecte. Corecturile privesc doar numerele exercițiilor 3 și 4, care apar deja pe pagină sau în caiet. Numerele propuse nu apar în activitate (n = 2…6), în caiet, în rezolvate și nici în celelalte exerciții. Verificat: `node -e "console.log([7,8,9,10].map(n=>n+':'+n*(n-1)/2+' dublu '+n*(n-1)))"` → 7:21 (42), 8:28 (56), 9:36 (72), 10:45 (90).

1. **Ex. 4 v1 și v2** („Câte drepte”). Activitatea afișează exact răspunsurile, cu tot cu z. Propunere:
   - v1: „Avem 9 puncte, oricare trei necoliniare. Câte drepte trec prin câte două dintre ele?”, `r: '36'`, `z: '72'`, `w`: `'72'` „Ai numărat fiecare dreaptă de două ori: AB și BA sunt aceeași dreaptă. 9 · 8 = 72, apoi 72 : 2 = 36.”; `'9'` „Ai numărat punctele, nu dreptele. Fiecare punct se unește cu celelalte 8: 9 · 8 : 2 = 36.”; `'8'` „Ai numărat doar dreptele care trec printr-un punct. Toate dreptele sunt 9 · 8 : 2 = 36.”; `s`: [„9 · 8 = 72”, „Fiecare dintre cele 9 puncte se unește cu celelalte 8.”], [„72 : 2 = 36”, „Fiecare dreaptă a fost numărată de două ori.”]; `ok: perechi(9) === 36 && 9 * 8 === 72`.
   - v2: același text cu 10 puncte, `r: '45'`, `z: '90'`, chei `'90'`, `'10'`, `'9'` (10 · 9 = 90, 90 : 2 = 45); `ok: perechi(10) === 45 && 10 * 9 === 90`.
2. **Ex. 3 v2** („Segmentele de pe o dreaptă”, 5 puncte → 10) e exercițiul 6 din caiet. Propunere: „Punctele A, B, C, D, E, F, G, H sunt pe o dreaptă, în această ordine. Câte segmente au capetele printre aceste puncte?”, `r: '28'`, `z: '7'`, `w`: `'7'` „Ai numărat doar segmentele „vecine”: AB, BC, CD, DE, EF, FG, GH. Unește fiecare punct cu toate cele de după el: 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28.”; `'56'` „Ai numărat fiecare segment de două ori: AB și BA sunt același segment. 56 : 2 = 28.”; `'8'` „Ai numărat punctele, nu segmentele. Din A pleacă 7 segmente, din B încă 6 și așa mai departe: 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28.”; `s`: [„Din A: 7 segmente; din B: 6; din C: 5”], [„Din D: 4; din E: 3; din F: 2; din G: 1”], [„7 + 6 + 5 + 4 + 3 + 2 + 1 = 28”]; `ok: seg([...'ABCDEFGH']).length === 28 && 8 * 7 === 56`.
3. **Ex. 3 v1** (M, N, P, Q → 6) e rezolvatul 3 cu alte litere. Propunere: „Punctele M, N, P, Q, R, S, T sunt pe o dreaptă, în această ordine. Câte segmente au capetele printre aceste puncte?”, `r: '21'`, `z: '6'`, `w`: `'6'` „Ai numărat doar segmentele „vecine”: MN, NP, PQ, QR, RS, ST. Unește fiecare punct cu toate cele de după el: 6 + 5 + 4 + 3 + 2 + 1 = 21.”; `'42'` „Ai numărat fiecare segment de două ori: MN și NM sunt același segment. 42 : 2 = 21.”; `'7'` „Ai numărat punctele, nu segmentele. Din M pleacă 6 segmente, din N 5 și așa mai departe: 6 + 5 + 4 + 3 + 2 + 1 = 21.”; pașii, la fel ca la corectura 2; `ok: seg([...'MNPQRST']).length === 21 && 7 * 6 === 42`.
   - Dacă se preferă puncte mai puține la ex. 3, merg și 6 și 7 puncte (15 și 21), cu ex. 4 la 9 și 10. Cu 6 puncte, însă, răspunsul 15 apare în activitate la n = 6 (la drepte, nu la segmente). Asta rămâne la decizia utilizatorului.
   - Indiciile `h` ale ex. 3 și 4 sunt generale și rămân valabile ✔.

## Observații (nu blochează)
1. Rezolvatul 1, pasul 3: „Simbolul pune punctul în stânga și dreapta în dreapta” → mai clar: „Întâi punctul, apoi simbolul, apoi dreapta”, cum spune indiciul ex. 1, cu explicația „Scriem A ∈ d, nu d ∈ A.”.
2. Rezolvatul 2: `ok: [0, 1, 2].join() === '0,1,2'` e o tautologie, nu verifică nimic. Ar fi mai cinstit `ok: true`, ca la rezolvatul 1.
3. Rezolvatul 5, pasul 2: „Distanța dintre ele scade: la stânga e mare, la dreapta e mică” → mai riguros: „Golul dintre ele se micșorează”. Pentru două drepte concurente, distanța în sens geometric nu există ca număr pozitiv.
4. Rezolvatul 4, pasul 3: „Aceeași socoteală ca la segmente: n · (n − 1) : 2.” La rezolvatul 3 socoteala a fost 3 + 2 + 1, nu formula. Ar merge: „Ca la segmente: 3 + 2 + 1 = 6 = 4 · 3 : 2. În general, n · (n − 1) : 2.”
5. Rezolvatul 5: punctatele continuă 15 px după P (până la x = 335) și se încrucișează după P. E corect geometric, dar se vede ca un mic „x” după punct. Se pot opri la x = 320.
6. Ex. 5: ambele variante au răspunsul „concurente”. După rezolvarea lui v1, „Unul la fel” se poate ghici fără să te uiți la desen. Direcția diferă (stânga, nu dreapta), deci exercițiul tot verifică ceva. Rămâne la decizia utilizatorului.
7. Rezolvatul 4 (4 puncte → 6) e și starea inițială a activității, și prima valoare din jocul caietului. Ex. 1 și 2 reiau ex. 1 și 2 din caiet. Ambele sunt inerente sau acceptate (vezi suprapunerile).
8. Activitatea, la n = 2: eticheta „oricare trei necoliniare” e adevărată, dar nu spune nimic, pentru că nu există trei puncte. Nu e greșit.

## Fișiere de lucru (scratchpad)
- Scriptul: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\l28-audit.mjs; rezultatul: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\l28-audit.json.
- Capturi: C:\Users\iones\AppData\Local\Temp\claude\s\325292970978\scratchpad\l28-a-activ2.png … l28-a-activ6.png, l28-a-rezolvate.png, l28-a-ex5v1.png, l28-a-ex5v2.png, l28-a-390-ex1.png … l28-a-900-ex5.png.
