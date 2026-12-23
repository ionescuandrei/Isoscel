# Audit matematic: 0,45 > 0,5. De ce e greșit? (versiunea scriptului: runda 2, 23.12.2026)
VERDICT: APROBAT

## Corecturile din runda 1
1. Scena 3: „Adaugi un zero la dreapta zecimalelor. Valoarea nu se schimbă.” ✔ reparat. Proprietatea e acum formulată doar pentru partea zecimală, adică exact proprietatea din manualul de clasa a V-a (zerourile adăugate la sfârșitul părții zecimale nu schimbă valoarea). Nu mai poate fi auzită ca „5 → 50”. „Zecimalelor” la plural e forma generală („la dreapta zecimalelor” = după ultima zecimală) și e corectă și când numărul are o singură zecimală.
2. Scena 6: „Completezi cu zerouri la dreapta până au tot atâtea zecimale. Apoi compari.” ✔ reparat. „La dreapta” exclude 0,6 → 0,06. În CTA, metoda dă 0,60 față de 0,61, deci CTA-ul verifică metoda, nu exemplul.

## Calcule verificate
- 0,5 = 5/10 = 50/100 = 0,50 ✔; 0,45 = 45/100 ✔; 0,5 > 0,45 (50 > 45, același numitor) ✔. `node -e "console.log(0.5===0.50, 50/100===0.5, 45/100===0.45, 0.5>0.45)"` → true true true true
- Diferența: 50 − 45 = 5 sutimi ✔ („Cu 5 mai puține”)
- Grila stângă: 5 coloane × 10 = 50 ✔; grila dreaptă: 4 × 10 + 5 = 45 ✔; goale în coloana a 5-a a grilei drepte: 10 − 5 = 5 ✔. Ambele grile se colorează pe coloane, de sus în jos, deci cele 5 pătrățele goale din dreapta corespund exact ultimelor 5 pătrățele colorate din coloana a 5-a a grilei stângi ✔. Un pătrățel = 1/100 = 0,01 ✔.
- CTA: 0,6 = 0,60 < 0,61 ✔ (`0.6<0.61` → true)
- Caracterele rostite (numerele în litere), refăcute cu `node` (`[...fraza].length` pe fiecare scenă): 15 + 73 + 62 + 38 + 50 + 107 + 47 = 392, plus 6 spații între scene = 398 ✔ (`f.join(" ").length` → 398). În ținta 360–400, sub maximul 440 ✔. Numărătoarea manuală a scenaristului e corectă.
- Timpii de sfârșit ai scenelor la 14 car./s (cu spațiile dintre scene): 1,07 · 6,36 · 10,86 · 13,64 · 17,29 · 25,00 · 28,43 s ✔, identici cu tabelul. Plus ~2,3 s de final: ~30,7 s, în 25–35 s ✔. Hook-ul se termină la ~1,1 s, sub limita de 2 s ✔.
- Cuvinte: 4 + 12 + 10 + 6 + 7 + 17 + 9 = 65 cu cifre; în litere 4 + 14 + 10 + 6 + 9 + 17 + 9 = 69 ✔.

## Condiții și cazuri particulare
- Metoda (zerouri la dreapta ultimei zecimale, apoi comparare) e corectă pentru orice două fracții zecimale nenegative, inclusiv cu părți întregi diferite. În clip și în CTA partea întreagă e 0. Numerele negative nu sunt în programa clasei a V-a.
- Cazul de egalitate (0,5 și 0,50) e acoperit de metodă, nu apare în clip.
- Programă: compararea și ordonarea fracțiilor zecimale, clasa a V-a, capitolul „Fracții zecimale” ✔. Termenii „zecimi”, „sutimi” și virgula zecimală corespund manualului ✔.
- Nicio frază nu sugerează „mai puține zecimale = mai mare” ✔. Nicăieri nu se spune că 0,45 > 0,5 ar fi corect ✔ (scena 2: „45 > 5” gri, fără bifă, retras imediat de „Dar după virgulă nu merge așa”).

## Limbă (punctele cerute)
- „5 zecimi înseamnă mai mult.” ✔ corect: „înseamnă” e și forma de plural, persoana a 3-a (ele înseamnă), deci acordul cu „5 zecimi” e corect. „Mai mult” e comparat implicit cu „45 de sutimi”, din fraza precedentă; sensul e clar.
- „până au tot atâtea zecimale” ✔ corect. Subiectul subînțeles („numerele”) e pe ecran (0,5 și 0,45); „tot atâtea” fără termen de comparație explicit e uzual când e vorba de două obiecte („să aibă tot atâtea”). Sens identic cu „același număr de zecimale”.
- „Adaugi”, „Completezi”, „compari”: indicativ, persoana a 2-a, consecvent ✔. „Scrie în comentarii”: imperativ în CTA, acceptat.
- „45 de sutimi”, „50 de sutimi” cu „de” ✔; „5 zecimi” fără „de” ✔; „Cu 5 mai puține” acordat cu „sutimi” ✔.
- Scena 5 fără „Aici,”: „45 de sutimi.” e legat vizual de grila dreaptă și de „0,45” care apar odată cu fraza. Fără problemă matematică.

## Desenul („Ce se vede”)
- Scena 3: zeroul albastru apare după cifra 5, nu între virgulă și 5, apoi „0,50” și „0,5 = 0,50” ✔.
- Scena 4: 5 coloane colorate, „50/100” ✔. Scena 5: 4 coloane + 5 pătrățele, „45/100”, conturul roșu pe cele 5 goale ✔.
- Scena 6: „0,5 > 0,45” cu marker galben, apoi „0,50 > 0,45”, zeroul la capătul din dreapta ✔. Ambele inegalități sunt adevărate ✔.
- Scena 7: fără grile, fără zerouri adăugate, fără valori propuse; răspunsul nu e sugerat ✔.
- Consecvență: numerele din voce, din „Ce se vede” și din brief coincid (0,45; 0,5; 0,50; 50/100; 45/100; 0,6; 0,61) ✔.

## Ambiguități și riscuri în comentarii
- „Zeroul la dreapta lui 5 dă 50!” → Fraza spune acum „la dreapta zecimalelor”; 0,5 și 0,50 înseamnă amândouă cinci zecimi.
- „După virgulă se compară cifră cu cifră, deci merge.” → Nu merge citirea părții zecimale ca număr natural când numerele au număr diferit de zecimale; după completarea cu zerouri merge, și asta e metoda din clip.
- „0,6 e mai mare, ca 0,5.” sau „0,6 are mai puține cifre, deci e mai mic.” → Ambele sunt reguli false. Răspuns: 0,60 față de 0,61.
- „La dreapta” la un număr natural (de exemplu 5 față de 4,5) ar cere întâi virgula (5 = 5,0). Nu apare în clip; dacă apare în comentarii: 5 = 5,0, apoi 5,0 > 4,5.

## Răspunsul la întrebarea de final
0,61 e mai mare: 0,6 = 0,60 = 60 de sutimi, 0,61 = 61 de sutimi, 61 > 60. Răspuns unic (numerele nu sunt egale). Greșeala plauzibilă: 0,6, din generalizarea exemplului.

## Observații (stil, nu motive de respingere)
- Momentele din interiorul scenelor sunt puțin decalate față de începutul cuvintelor la 14 car./s (de exemplu „un zero” începe pe la ~6,9 s, nu ~7,5 s; „la dreapta zecimalelor” ~7,5 s, nu ~8,3 s; „45 de sutimi” ~13,7 s, nu ~14,2 s; „Cu 5 mai puține” ~15,9 s, nu ~16,2 s). Scriptul spune deja că se aliniază după voce; Agenții 4 și 8 le iau din timpii reali.
