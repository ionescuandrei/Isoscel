# Audit matematic: Lecția 16, Întregi din fracții. Comparare (runda 3, 2026-12-22)
VERDICT: APROBAT

## Runda 3: introducerea întregilor, cu transformarea întregului întâi
La cererea utilizatorului s-au schimbat doar scena 7 și ex. 2. Am verificat numai aceste schimbări; restul raportului (runda 2) rămâne valabil.
- `video.md`, scena 7: „Invers, introducem întregul în fracție. Întâi îl transformăm: o pizza întreagă înseamnă patru pătrimi. Apoi adunăm: patru pătrimi plus trei pătrimi fac șapte pătrimi.” ✔ 1 = 4/4 și 4/4 + 3/4 = 7/4. Acordurile sunt corecte („fac”, plural). Textul e identic în `animatie.html` (vo) și în `03-subtitrari.txt`.
- `animatie.html`, scena 7, `draw()`: sus 1 3/4; o pizza în 4 felii, toate colorate; „1 = 4/4”; jos 4/4 + 3/4 = 7/4 ✔. Corespunde cu „Ce se vede”. Pizza ocupă x 160–380 și y 750–970, iar rândul de jos se termină la circa y 1205, deci totul e în zona sigură.
- `lectie.mjs`, ex. 2, indiciul: „Transformă întâi întregii într-o fracție cu același numitor, apoi adună fracția de după ei.” ✔
- Ex. 2.1, pașii: 4 = 28/7 („4 întregi au 4 · 7 = 28 de șeptimi”), 28/7 + 3/7 = 31/7, 4 3/7 = 31/7 ✔. Ex. 2.2: 2 = 18/9 („2 · 9 = 18 noimi”), 18/9 + 5/9 = 23/9, 2 5/9 = 23/9 ✔. „28 de șeptimi” și „18 noimi” sunt corecte gramatical.
- Mesajele de greșeală se potrivesc în continuare: '12/7' și '10/9' („întregul se înmulțește cu numitorul: câte șeptimi/noimi are un întreg?”) trimit chiar la pasul 1; '7/7' și '7/9' („fiecare întreg are 7 șeptimi / 9 noimi”) la fel; '28/7' și '18/9' („ai transformat bine întregii, dar ai uitat…”) corespund exact pasului 2 ✔. Mesajele e (aceeași valoare cu alt numitor) rămân adevărate.
- `pagini/16.html` este regenerată: indiciul nou apare o dată, iar pașii noi o dată pe fiecare variantă.
- Verificare: `node -e "console.log(4*7===28, (28+3)/7===4+3/7, 2*9===18, (18+5)/9===2+5/9, 4/4+3/4===7/4)"` → toate `true`.
- Observație (nu blochează): adunarea fracțiilor apare abia în lecția următoare a caietului („Adunarea și scăderea fracțiilor”). Aici se adună fracții cu același numitor, explicate în cuvinte („adunăm cele 3 șeptimi”), deci pasul e accesibil. Caietul scrie aceeași regulă ca {3 · 5 + 2/5}; valoarea e aceeași.

Runda 1 a fost respinsă pentru cinci probleme. În runda 2 am verificat corecturile, cele două variante noi (1.2 și 4.2), animația (`animatie.html`, textele `vo` și numerele din `draw()`), `03-subtitrari.txt` și pagina generată `pagini/16.html`. Calculele și diagnosticele din runda 1 care nu s-au schimbat rămân valabile (exercițiile 1.1, 2, 3, 4.1, 5 și mesajele `e`).

## Corecturile din runda 1
1. `video.md`, scena 3: „Când numărătorii sunt egali și nenuli, e mai mare fracția cu numitorul mai mic…” ✔ Corespunde caietului („același numărător nenul”). Același text apare în `animatie.html` (vo) și în subtitrări.
2. Acordurile: scena 4, „Cinci șeptimi sunt mai mult decât trei șeptimi.” ✔; scena 5, „Dar șapte pătrimi? Sunt mai mult decât o pizza.” ✔ Sunt identice în `video.md`, în `animatie.html` și în `03-subtitrari.txt`.
3. Ex. 5.1, '6': „Ai numărat numerele de la 1 la 6. Dar x trebuie să fie și mai mare decât 3.” ✔ E adevărat ({1, …, 6} are 6 elemente) și nu dă răspunsul 3.
4. Ex. 5.2, '8': „Ai numărat 8 numere: fie ai pus și marginile 2 și 9, fie ai numărat de la 1 la 8. x trebuie să fie mai mare decât 2 și mai mic decât 9.” ✔ Acoperă ambele căi ({2, …, 9} și {1, …, 8} au câte 8 elemente). Mesajul repetă condiția 2 < x < 9, dar nu spune numărul 6.
5. `pagini/lectie.js`, activitatea „axa”: `k === 0` este testat primul și afișează „0/n = 0: punctul cade exact pe 0.” ✔ Pentru 0 < k < n, punctul e într-adevăr strict între 0 și 1. Am găsit mesajul o dată în `lectie.js`.

## Variantele noi
- Ex. 1.2: 22 = 5 · 4 + 2, deci 22/5 = 4 2/5 ✔ (`ok: true`). '2 4/5' (câtul și restul inversate) ✔, '4 2/22' (numitorul înlocuit cu numărătorul) ✔, '5 3/5' (5 · 5 = 25 > 22, iar 25 − 22 = 3; câtul rotunjit în sus, ca la 1.1) ✔. Niciunul nu are valoarea 22/5 (verificat). Fracția 2/5 este ireductibilă, deci mesajul e („păstrează numitorul 5”) rămâne adevărat. Pașii sunt corecți.
- Ex. 4.2: `axis(0, 2, 0.25, [[1.25, 'M']], lab4)` are 9 gradații (8 părți), cu etichetele 0, 1 și 2. M este pe gradația cu indicele 5, deci M = 5/4 = 1 1/4 ✔. '1/4' (numărat de la 1) ✔, '5/8' (toate cele 8 părți ale axei) ✔, '4/5' (inversat) ✔. Niciuna nu are valoarea 5/4. Pașii: „4 părți până la 1, apoi încă 1”, „Cinci pătrimi” ✔.
- Numerele nu se mai pot copia: teoria din `pagini/16.html` conține 17/5 = 3 2/5 și punctele A = 3/4, B = 7/4, dar răspunsurile 4 2/5 și 5/4 nu apar acolo.

Comanda: `node --input-type=module -e "import L from './lectii/16/lectie.mjs'; …"` → toate cele 10 câmpuri `ok` sunt `true`; M are indicele 5 din 9 gradații; răspunsurile greșite de la 1.2 și 4.2 dau `false` la egalitatea valorilor.

## Animația față de video.md
Textul `vo` din fiecare scenă este identic cu `video.md`. Numerele de pe ecran:
- Scena 1: 1/8, 1/4, „?”, „Zero: 1/8, pentru că 8 > 4” ✔
- Scena 2: pizza în 4 felii, cu 1 colorată, și pizza în 8 felii, cu 1 colorată; 1/4, 1/8; „o pătrime = două optimi” ✔ (vezi observațiile)
- Scena 3: pizzele în 4 și în 8 felii, cu câte 3 colorate; 3/4 > 3/8; „felii mai mari” ✔
- Scena 4: bare de câte 7 părți, cu 5 și cu 3 colorate; 5/7 > 3/7 ✔
- Scena 5: două pizze în 4 felii, cu 4 și cu 3 colorate (7 felii); 7/4 > 1 ✔
- Scena 6: „7 : 4 = 1 rest 3”, „7 = 4 · 1 + 3”, 7/4 = 1 3/4, „un întreg și trei pătrimi” ✔
- Scena 7 (runda 3): 1 3/4; pizza în 4 felii, toate colorate; 1 = 4/4; 4/4 + 3/4 = 7/4 ✔
- Scena 8: 11/3 = ?, „câți întregi și cât rămâne?”; răspunsul nu apare ✔

## Condiții și cazuri particulare
- Numitorii sunt nenuli peste tot. Numitorul 0 e blocat în pagină înainte de verificare.
- Ex. 5: x = 0 este exclus de marginea de jos (0 nu e mai mare decât 3/7, respectiv 2/9). Mesajele nu mai afirmă nimic fals despre 0.
- Activitatea „axa”: k = 0, k < n, k multiplu de n și cazul cu rest au fiecare mesajul lor corect.
- Răspunsurile sunt unice: forma mixtă cu rest mai mic decât numitorul e unică, iar ex. 2 și 4 cer numitorul dat.

## Ambiguități și riscuri în comentarii
- „4/11 are numitorul mai mare, deci e mai mare” → numitorul mai mare înseamnă părți mai mici.
- „0 e natural, de ce nu intră?” → 0/7 = 0, care nu e mai mare decât 3/7.
- „Și 0/4 cu 0/8?” → de aceea regula spune „nenuli”.

## Răspunsul la întrebarea de final
11/3 = 3 2/3, pentru că 11 = 3 · 3 + 2. Răspunsul e unic.

## Observații (nu blochează)
- Scena 2: vocea spune „Uite aceeași pizza”, dar pe ecran sunt două pizze la fel de mari. Mai exact ar fi „Uite două pizze la fel de mari…”. Pentru „O pătrime e cât două optimi” ar ajuta două felii evidențiate la pizza în 8, sau un contur pe a doua felie; acum desenul arată 1/4 față de 1/8, iar textul vorbește despre 2/8.
- Scenele 1–2 nu spun explicit că Zero greșește. Răspunsul reiese doar implicit.
- Ex. 5.1, '4', și ex. 5.2, '7': se ajunge la ele și dacă iei marginea de jos (x = 3, respectiv x = 2). Mesajul numește doar marginea de sus. Nu e fals, pentru că începe cu „Verifică marginile”.
- Ex. 4, e: „Scrie-o însă cu numitorul 5, câte părți are o unitate pe axă.” Mai clar: „…cu numitorul 5: atâtea părți are o unitate pe axă.”
- Ex. 5, pasul 1: `==({7/7})==` afișează fracția între paranteze, care nu sunt necesare.
