// Test online de tip Evaluarea Națională, Subiectul I: 6 itemi grilă a câte 5 puncte, cu câte 3 variante de numere.
// Forma: modelul oficial pentru 2027 (I.3 ecuație în numere întregi) și proba din 24.06.2026 (I.1 calcul, I.2 procente sau proporționalitate, I.4 perioadă, I.5 răspunsurile a patru elevi, I.6 diagramă cu a/b).
// Numerele sunt noi, nu din model sau din examen. o: variantele, în ordinea de pe foaie; r: cea corectă; w: de unde vine fiecare greșeală; s: rezolvarea; ok: verificarea calculată.
const eq = (x, y) => Math.abs(x - y) < 1e-9;
const elevi = (cap, l) => ({ cap, l });
export default {
  itemi: [
    { n: 'Ordinea operațiilor', link: ['/capcane/ordinea-operatiilor-cu-puteri', 'Capcana cu ordinea operațiilor'], v: [
      { q: 'Rezultatul calculului 36 − 12 : 3 · 2 este egal cu:', o: ['4', '16', '28', '34'], r: '28',
        w: { 4: 'Ai scăzut întâi, 36 − 12 = 24, apoi ai împărțit la 3 · 2.', 16: 'Ai mers mereu de la stânga la dreapta: 36 − 12 = 24, apoi 24 : 3 = 8 și 8 · 2 = 16.', 34: 'Ai calculat întâi 3 · 2 = 6, apoi 12 : 6 = 2. Împărțirea era prima.' },
        s: [['12 : 3 = 4', 'Împărțirea și înmulțirea se fac în ordinea scrierii.'], ['4 · 2 = 8', ''], ['36 − 8 = 28', 'Scăderea vine la final.']], ok: 36 - 12 / 3 * 2 === 28 && (36 - 12) / 3 * 2 === 16 && 36 - 12 / (3 * 2) === 34 && (36 - 12) / (3 * 2) === 4 },
      { q: 'Rezultatul calculului 5 + 3² · 2 este egal cu:', o: ['17', '23', '28', '41'], r: '23',
        w: { 17: 'Ai calculat 3² ca 3 · 2 = 6. Dar 3² = 3 · 3 = 9.', 28: 'Ai adunat întâi: 5 + 9 = 14, apoi 14 · 2 = 28.', 41: 'Ai înmulțit întâi 3 · 2 = 6 și ai ridicat pe 6 la pătrat. Exponentul e doar al lui 3.' },
        s: [['3² = 9', 'Întâi puterea.'], ['9 · 2 = 18', 'Apoi înmulțirea.'], ['5 + 18 = 23', 'La final adunarea.']], ok: 5 + 3 ** 2 * 2 === 23 && 5 + 6 * 2 === 17 && (5 + 9) * 2 === 28 && 5 + 6 ** 2 === 41 },
      { q: 'Rezultatul calculului 5² − 12 : 4 + 2 este egal cu:', o: ['24', '23', '20', '9'], r: '24',
        w: { 23: 'Ai adunat întâi 4 + 2 = 6, apoi 12 : 6 = 2. Împărțirea se face înaintea adunării.', 20: 'Ai adunat întâi 3 + 2 = 5, apoi ai scăzut din 25. Scăderea era scrisă prima.', 9: 'Ai calculat 5² ca 5 · 2 = 10. Dar 5² = 5 · 5 = 25.' },
        s: [['5² = 25', 'Întâi puterea.'], ['12 : 4 = 3', 'Apoi împărțirea.'], ['25 − 3 + 2 = 22 + 2 = 24', 'Scăderea și adunarea, de la stânga la dreapta.']], ok: 25 - 12 / 4 + 2 === 24 && 25 - 12 / (4 + 2) === 23 && 25 - (3 + 2) === 20 && 10 - 3 + 2 === 9 && 25 - 3 === 22 }] },
    { n: 'Procente și mărimi proporționale', v: [
      { q: 'Dacă 8 kg de portocale costă 48 de lei, atunci 5 kg de portocale de același fel costă:', o: ['6 lei', '30 de lei', '45 de lei', '240 de lei'], r: '30 de lei', link: ['/capcane/cat-costa-doua-caiete', 'Capcana cu cele 6 caiete'],
        w: { '6 lei': 'Acesta e prețul unui singur kilogram. Mai trebuie înmulțit cu 5.', '45 de lei': 'Ai scăzut 3 lei pentru cele 3 kg în minus. Dar un kilogram costă 6 lei.', '240 de lei': 'Ai înmulțit 48 · 5, fără să afli întâi prețul unui kilogram.' },
        s: [['48 : 8 = 6 lei', 'Prețul unui kilogram.'], ['6 · 5 = 30 de lei', 'Prețul a 5 kg.']], ok: 48 / 8 * 5 === 30 && 48 - 3 === 45 && 48 * 5 === 240 },
      { q: 'Dintre cei 240 de elevi ai unei școli, 35% participă la concursul de matematică. Numărul elevilor participanți la concurs este egal cu:', o: ['35', '84', '156', '205'], r: '84', link: ['/curs/clasa-5/19', 'Lecția 19: Fracții și procente dintr-un număr'],
        w: { 35: '35% nu înseamnă 35 de elevi, ci 35 din fiecare 100.', 156: 'Aceștia sunt elevii care nu participă: 240 − 84.', 205: 'Ai scăzut 35 din 240. Trebuia să calculezi 35% din 240.' },
        s: [['35% din 240 = {35/100} · 240', ''], ['35 · 240 : 100 = 8 400 : 100 = 84', 'Verificare: 10% sunt 24, deci 35% sunt 24 · 3,5 = 84.']], ok: eq(240 * 35 / 100, 84) && 35 * 240 === 8400 && 240 - 84 === 156 && 240 - 35 === 205 && 24 * 3.5 === 84 },
      { q: 'Un produs costa 150 de lei. După o scumpire cu 20%, produsul costă:', o: ['30 de lei', '120 de lei', '170 de lei', '180 de lei'], r: '180 de lei', link: ['/capcane/scumpit-apoi-ieftinit', 'Capcana cu scumpirea și ieftinirea'],
        w: { '30 de lei': 'Aceasta e doar scumpirea. Trebuie adunată la prețul vechi.', '120 de lei': 'Ai scăzut scumpirea în loc să o aduni.', '170 de lei': 'Ai adunat 20 de lei. Dar 20% din 150 înseamnă 30 de lei.' },
        s: [['20% din 150 = {20/100} · 150 = 30', 'Cu cât se scumpește.'], ['150 + 30 = 180 de lei', 'Prețul nou.']], ok: eq(150 * 0.2, 30) && 150 + 30 === 180 && 150 - 30 === 120 && 150 + 20 === 170 }] },
    { n: 'Ecuații cu numere întregi', v: [
      { q: 'Soluția ecuației 5 − x = 12 în mulțimea numerelor întregi este egală cu:', o: ['17', '7', '−7', '−17'], r: '−7',
        w: { 17: 'Ai adunat 12 cu 5. Verificare: 5 − 17 = −12, nu 12.', 7: 'Ai ajuns la −x = 7 și ai uitat de minusul lui x. Verificare: 5 − 7 = −2, nu 12.', '−17': 'Ai scris −x = 12 + 5. Când 5 trece în partea cealaltă, devine −5.' },
        s: [['−x = 12 − 5 = 7', 'Scădem 5 din ambii membri.'], ['x = −7', 'Schimbăm semnul în ambii membri.'], ['5 − (−7) = 5 + 7 = 12', 'Verificare în ecuația de la început.']], ok: 5 - -7 === 12 && 5 - 17 === -12 && 5 - 7 === -2 && 5 - -17 === 22 },
      { q: 'Soluția ecuației x − 4 = −9 în mulțimea numerelor întregi este egală cu:', o: ['13', '5', '−5', '−13'], r: '−5',
        w: { 13: 'Ai adunat 9 cu 4. În ecuație este −9, nu 9.', 5: 'Ai pierdut minusul. Verificare: 5 − 4 = 1, nu −9.', '−13': 'Ai scăzut încă 4. Când −4 trece în partea cealaltă, devine +4.' },
        s: [['x = −9 + 4', 'Adunăm 4 în ambii membri.'], ['x = −5', 'Semne diferite: 9 − 4 = 5, cu semnul lui −9.'], ['−5 − 4 = −9', 'Verificare în ecuația de la început.']], ok: -5 - 4 === -9 && 13 - 4 === 9 && 5 - 4 === 1 && -9 - 4 === -13 },
      { q: 'Soluția ecuației 2x + 9 = 3 în mulțimea numerelor întregi este egală cu:', o: ['−6', '−3', '3', '6'], r: '−3',
        w: { '−6': '−6 este 2x, nu x. Mai trebuie împărțit la 2.', 3: 'Ai calculat 9 − 3 în loc de 3 − 9. Verificare: 2 · 3 + 9 = 15, nu 3.', 6: 'Ai adunat 9 cu 3. Când 9 trece în partea cealaltă, devine −9.' },
        s: [['2x = 3 − 9 = −6', 'Scădem 9 din ambii membri.'], ['x = −6 : 2 = −3', 'Împărțim la 2.'], ['2 · (−3) + 9 = −6 + 9 = 3', 'Verificare în ecuația de la început.']], ok: 2 * -3 + 9 === 3 && (9 - 3) / 2 === 3 && (9 + 3) / 2 === 6 && 2 * 3 + 9 === 15 }] },
    { n: 'Fracții zecimale periodice', link: ['/curs/clasa-5/25', 'Lecția 25: Fracții zecimale periodice'], v: [
      { q: 'Transformând fracția zecimală 2,(3) în fracție ordinară, se obține:', o: ['{23/10}', '{23/9}', '{21/10}', '{7/3}'], r: '{7/3}',
        w: { '{23/10}': '{23/10} = 2,3. Aici 3 se repetă la nesfârșit.', '{23/9}': 'Ai uitat să scazi partea care nu se repetă: 23 − 2 = 21.', '{21/10}': 'Numărătorul e bun, dar pentru o cifră în perioadă numitorul este 9, nu 10.' },
        s: [['2,(3) = {23 − 2/9} = {21/9}', 'O cifră în perioadă, deci un 9 la numitor.'], ['{21/9} = {7/3}', 'Simplificăm cu 3. Verificare: 7 : 3 = 2,333…']], ok: eq(7 / 3, 2 + 1 / 3) && 23 - 2 === 21 && eq(21 / 9, 7 / 3) },
      { q: 'Cel mai mare dintre numerele 1,2(5); 1,(25); 1,25 și 1,252 este:', o: ['1,2(5)', '1,(25)', '1,25', '1,252'], r: '1,2(5)',
        w: { '1,(25)': '1,(25) = 1,2525…, iar 1,2(5) = 1,2555… Diferența apare la a treia zecimală: 2 față de 5.', '1,25': '1,25 = 1,2500, iar celelalte au cifre nenule după 1,25.', '1,252': 'Are trei zecimale scrise, dar numerele cu perioadă continuă la nesfârșit: 1,2(5) = 1,2555…' },
        s: [['1,2(5) = 1,2555… și 1,(25) = 1,2525…', 'Desfacem perioadele.'], ['1,25 = 1,2500 și 1,252 = 1,2520', 'Completăm cu zerouri.'], ['Cel mai mare este 1,2(5)', 'La a treia zecimală are 5; celelalte au 2, 0 și 2.']], ok: 1.2 + 5 / 90 > 1 + 25 / 99 && 1 + 25 / 99 > 1.252 && 1.252 > 1.25 },
      { q: 'Numărul 0,1(6) este egal cu:', o: ['{16/99}', '{1/6}', '{4/25}', '{1/16}'], r: '{1/6}',
        w: { '{16/99}': '{16/99} = 0,(16). Aici se repetă doar 6.', '{4/25}': '{4/25} = 0,16, fără perioadă.', '{1/16}': '{1/16} = 0,0625. Cifrele 1 și 6 nu trec direct în fracție.' },
        s: [['0,1(6) = {16 − 1/90} = {15/90}', 'O cifră în perioadă și una înaintea ei: 90 la numitor.'], ['{15/90} = {1/6}', 'Simplificăm cu 15. Verificare: 1 : 6 = 0,1666…']], ok: eq(15 / 90, 1 / 6) && eq(0.1 + 6 / 90, 1 / 6) && 4 / 25 === 0.16 && 1 / 16 === 0.0625 }] },
    { n: 'Răspunsurile a patru elevi', v: [
      { q: 'Patru elevi, Ana, Matei, Sofia și David, calculează media geometrică a numerelor 4 și 9. Rezultatele lor sunt în tabel. Răspunsul corect a fost obținut de:', tab: elevi(['Ana', 'Matei', 'Sofia', 'David'], ['6,5', '6', '36', '13']), o: ['Ana', 'Matei', 'Sofia', 'David'], r: 'Matei',
        w: { Ana: '6,5 este media aritmetică: (4 + 9) : 2.', Sofia: '36 este produsul 4 · 9. Mai trebuie extras radicalul.', David: '13 este suma numerelor.' },
        s: [['Media geometrică = √(4 · 9)', 'Radical din produs.'], ['√36 = 6', 'Matei are dreptate.']], ok: Math.sqrt(4 * 9) === 6 && (4 + 9) / 2 === 6.5 },
      { q: 'Patru elevi, Ioana, Vlad, Elena și Tudor, calculează |2 − 9|⁠ + (−3). Rezultatele lor sunt în tabel. Răspunsul corect a fost obținut de:', tab: elevi(['Ioana', 'Vlad', 'Elena', 'Tudor'], ['−10', '−4', '10', '4']), o: ['Ioana', 'Vlad', 'Elena', 'Tudor'], r: 'Tudor',
        w: { Ioana: 'Ioana a scris că modulul lui −7 este −7. De fapt, este 7.', Vlad: 'Vlad a lăsat modulul negativ și a adunat 3: −7 + 3.', Elena: 'Elena a adunat 3 în loc de −3.' },
        s: [['2 − 9 = −7', 'Întâi calculul din modul.'], ['|−7| = 7', 'Modulul este distanța până la 0, deci nu e negativ.'], ['7 + (−3) = 4', 'Tudor are dreptate.']], ok: Math.abs(2 - 9) - 3 === 4 && -7 - 3 === -10 && -7 + 3 === -4 && 7 + 3 === 10 },
      { q: 'Patru elevi, Mara, Andrei, Ilinca și Radu, determină numărul x din proporția {x/6} = {10/4}. Rezultatele lor sunt în tabel. Răspunsul corect a fost obținut de:', tab: elevi(['Mara', 'Andrei', 'Ilinca', 'Radu'], ['15', '12', '2,4', '{20/3}']), o: ['Mara', 'Andrei', 'Ilinca', 'Radu'], r: 'Mara',
        w: { Andrei: 'A adunat: 10 e cu 6 mai mare decât 4, deci 6 + 6 = 12. Într-o proporție se înmulțește, nu se adună.', Ilinca: 'A calculat 6 · 4 : 10. Produsul mezilor este 6 · 10.', Radu: 'A calculat 10 · 4 : 6. Dar x se înmulțește cu 4, deci împarți la 4.' },
        s: [['4 · x = 6 · 10 = 60', 'Produsul extremilor este egal cu produsul mezilor.'], ['x = 60 : 4 = 15', 'Verificare: 15 : 6 = 2,5 și 10 : 4 = 2,5. Mara are dreptate.']], ok: 15 / 6 === 10 / 4 && eq(6 * 4 / 10, 2.4) && eq(10 * 4 / 6, 20 / 3) }] },
    { n: 'Citirea unei diagrame', link: ['/curs/clasa-5/27', 'Lecția 27: Date, tabele și grafice'], v: [
      { q: 'În diagramă este prezentat numărul de cărți împrumutate de la biblioteca unei școli în patru luni.', dia: { t: 'Număr de cărți', l: ['Ianuarie', 'Februarie', 'Martie', 'Aprilie'], v: [20, 35, 25, 40] },
        q2: 'Enunțul „În luna aprilie s-au împrumutat de două ori mai multe cărți decât în luna ianuarie.” este:', o: ['adevărat', 'fals'], r: 'adevărat',
        w: { fals: 'Citește din nou coloanele: ianuarie are 20, iar aprilie are 40.' },
        s: [['Ianuarie: 20, aprilie: 40', 'Citim pe axa verticală.'], ['20 · 2 = 40', 'Enunțul este adevărat.']], ok: 20 * 2 === 40 },
      { q: 'În diagramă este prezentat modul în care vin la școală elevii claselor a VIII-a.', dia: { t: 'Număr de elevi', l: ['Pe jos', 'Autobuz', 'Bicicletă', 'Mașină'], v: [30, 20, 10, 20] },
        q2: 'Enunțul „Elevii care vin cu autobuzul reprezintă 20% din numărul total de elevi.” este:', o: ['adevărat', 'fals'], r: 'fals',
        w: { adevărat: 'Sunt 20 de elevi, dar asta nu înseamnă 20%. Totalul este 80, nu 100.' },
        s: [['30 + 20 + 10 + 20 = 80', 'Numărul total de elevi.'], ['{20/80} = {1/4} = 25%', 'Enunțul este fals.']], ok: 30 + 20 + 10 + 20 === 80 && 20 / 80 === 0.25 },
      { q: 'În diagramă este prezentat numărul de pagini citite de Ema în patru zile.', dia: { t: 'Număr de pagini', l: ['Luni', 'Marți', 'Miercuri', 'Joi'], v: [10, 25, 30, 15] },
        q2: 'Enunțul „Ema a citit, în medie, 20 de pagini pe zi.” este:', o: ['adevărat', 'fals'], r: 'adevărat',
        w: { fals: 'Media nu trebuie să fie una dintre valorile din diagramă. Aduni paginile și împarți la 4.' },
        s: [['10 + 25 + 30 + 15 = 80', 'Totalul paginilor.'], ['80 : 4 = 20', 'Enunțul este adevărat.']], ok: (10 + 25 + 30 + 15) / 4 === 20 }] },
  ],
};
