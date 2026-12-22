# Audit matematic: Lecția 15, Fracții echivalente. Simplificare (runda 2, 2026-12-22)
VERDICT: APROBAT

Runda 1 a fost respinsă pentru cinci probleme. În runda 2 am verificat corecturile, animația (`animatie.html`, textele din `draw()`), activitatea „bare” și pagina generată `pagini/15.html`. Calculele și diagnosticele din runda 1 rămân valabile: nu s-au schimbat.

## Corecturile din runda 1
1. `lectie.mjs`, ex. 4.1 și 4.2, '12/1': „Ai scris divizorul comun, nu fracția. Împarți la el și numărătorul, și numitorul.” ✔ Adevărat și nu dă 4/5 sau 3/4. În `pagini/15.html` apare de 2 ori, iar „Ai pus jos” nu mai apare.
2. `video.md`, scena 3: „Părțile colorate sunt la fel de mari.” ✔
3. Scena 6, ce se vede: calculul (1 + 1)/(2 + 1) = 2/3 e scris în gri, fără să fie tăiat, iar dedesubt apare „2/3 > 1/2, deci 1/2 ≠ 2/3” ✔. Concluzia e corectă: 4/6 > 3/6, deci egalitatea lui Zero e falsă, iar calculul adevărat nu mai e tăiat. Barele: 2 părți cu 1 colorată și 3 părți cu 2 colorate, aceeași lungime (800) ✔
4. Acordurile: „Fracția șase optimi, simplificată cu doi, devine trei pătrimi” ✔; „iar două treimi sunt mai mult decât o doime” ✔; „Fracția trei pătrimi este ireductibilă” ✔
5. `pagini/lectie.js`: `${x.e || '…textul lecției 14…'}` ✔. Lecția 14 nu are câmpul `e` (în `pagini/14.html` apare de 0 ori), deci își păstrează textul aprobat. În `pagini/15.html` sunt toate cele 6 mesaje `e`, corecte pe variante: înmulțești cu 3 și 4, împarți la 5 și 9, iar de 2 ori „se mai poate simplifica” ✔

## Animația față de video.md
`vo` din fiecare scenă este identic cu textul din `video.md`. Numerele de pe ecran:
- Scena 1: 1/2 (Zero), 2/4 (Iso) ✔
- Scena 2: bara în 2 părți, 1 colorată; bara în 4 părți, 2 colorate ✔
- Scena 3: aceleași bare, linia punctată la x = 540 = 140 + 800/2, adică exact la capătul ambelor părți colorate ✔; 1/2 = 2/4 ✔
- Scena 4: 1/2, „· 2” sus și jos, 2/4 ✔
- Scena 5: 6/8, „: 2” sus și jos, 3/4 ✔
- Scena 6: vezi corectura 3 ✔
- Scena 7: 3/4, „3 și 4: doar divizorul 1”, „fracție ireductibilă” ✔
- Scena 8: 6/9 = ?; răspunsul 2/3 nu apare ✔

## Activitatea „bare” (pagini/lectie.js)
- Fracțiile de pornire sunt 1/2, 2/3, 3/4 și 2/5. Bara de jos are b·k părți, dintre care a·k colorate. k merge de la 1 la 6.
- „a/b = (a·k)/(b·k): am amplificat cu k” ✔ Este chiar definiția amplificării.
- „Partea albastră a rămas la fel de mare.” ✔ Am verificat numeric, pentru toate cele 4 × 6 cazuri, că lățimea colorată a·k·396/(b·k) este egală cu a·396/b: `node -e "for(const[a,b]of[[1,2],[2,3],[3,4],[2,5]])for(let k=1;k<=6;k++){if((a*k)/(b*k)!==a/b||Math.abs(a*k*396/(b*k)-a*396/b)>1e-9)console.log('err',a,b,k)};console.log('bare ok')"` → `bare ok`
- La k = 1 apare „Nu ai tăiat nimic: rămâne a/b.” ✔ Nu mai spune „am amplificat cu 1”, deci evită cazul banal.

## Condiții și cazuri particulare (din runda 1, valabile)
- Forma ireductibilă e unică. Dintre fracțiile cu aceeași valoare și termeni ≤ 500, singura ireductibilă este răspunsul, deci „se mai poate simplifica” e adevărat de fiecare dată. O fracție ireductibilă cu alți termeni nu există.
- Numitorii sunt nenuli. Factorii de amplificare și divizorii din enunțuri sunt corecți. Ex. 3 și 5 au o singură soluție naturală (12, 15; 9, 12).

## Ambiguități și riscuri în comentarii
- „8/14 e tot amplificarea lui 4/7” → Da, cu 2; mesajul o recunoaște, dar cerința era cu 3.
- „12/15 e simplificată” → Se mai simplifică cu 3, până la 4/5.
- „Dacă sunt echivalente, de ce bucățile sunt mai multe?” → Bucățile sunt mai mici, dar partea colorată e aceeași (scena 3, activitatea „bare”).

## Răspunsul la întrebarea de final
6/9 = 2/3 (c.m.m.d.c.(6, 9) = 3). Răspunsul e unic.

## Observații (nu blochează)
- Activitatea „bare”, etichetele de accesibilitate „1 pe 2”: în manuale fracția se citește „1 supra 2” sau „o doime”. Ar fi mai bine „1 supra 2”.
- Scena 6: textul galben are linia de bază la y = 1275, aproape de marginea zonei sigure (1280). De verificat pe planșa QA (Agentul 7).
- Scena 1 întreabă „Are dreptate?”, dar „Nu” nu se spune explicit; răspunsul reiese din scena 3.
- Scena 5, „la același divizor comun”: caietul adaugă „diferit de 1”. Formularea nu e falsă.
