// Lecția 25, fără clip (video: false). Teoria și capcana vin din caiet (cap3.mjs, lecția 6); aici stau exercițiile.
// Formatul: vezi lectii/20. Periodicele nu se pot tasta în căsuță: scrierea cu perioadă se alege, transformarea în fracție se scrie la 'frac'.
// Activitatea: împărțirea pas cu pas, până se repetă un rest.
const eq = (a, b) => Math.abs(a - b) < 1e-9;
export default {
  nr: 25, cap: 2, idx: 5, activ: 'perioada', video: false, teorie: { intro: [0, 1], regula: 3 },
  pregatire: { t: 'Ce trebuie să știi deja: fracția ireductibilă și divizorii primi', lectie: 13, p: [
    'O fracție este **ireductibilă** când numărătorul și numitorul au ca divizor comun doar pe 1: {12/18}«(6» = {2/3}.',
    'Orice număr natural mai mare decât 1 se scrie ca produs de numere prime: 12 = 2 · 2 · 3 și 40 = 2 · 2 · 2 · 5.'],
    q: [['Simplifică {9/12}.', '{9/12}«(3» = {3/4}.'], ['Scrie 30 ca produs de numere prime.', '30 = 2 · 3 · 5.'], ['Ce divizori primi are 20?', '2 și 5, pentru că 20 = 2 · 2 · 5.']],
    ok: 12 / 6 === 2 && 18 / 6 === 3 && 2 * 2 * 3 === 12 && 2 * 2 * 2 * 5 === 40 && 9 / 3 === 3 && 12 / 3 === 4 && 2 * 3 * 5 === 30 && 2 * 2 * 5 === 20 },
  rezolvate: [
    { t: 'Restul care se repetă', q: 'Transformă {2/3} în fracție zecimală.', s: [
      ['2 : 3 = 0, rest 2', '3 nu încape în 2: scriem 0, virgula și adăugăm un zero la rest.'],
      ['20 : 3 = 6, rest 2', 'Restul este iar 2: de acum, aceleași calcule se repetă la nesfârșit.'],
      ['{2/3} = 0,666… = 0,(6)', 'Perioada este 6 și o scriem în paranteză.']], ok: 3 * 6 + 2 === 20 && eq(2 / 3, 0.6666666666666666) },
    { t: 'Periodica mixtă', q: 'Transformă {7/12} în fracție zecimală.', s: [
      ['70 : 12 = 5, rest 10', '12 nu încape în 7: scriem 0, virgula și adăugăm un zero la rest.'],
      ['100 : 12 = 8, rest 4', 'Un rest nou: 4.'],
      ['40 : 12 = 3, rest 4', 'Restul 4 se repetă, deci și cifra 3 se repetă.'],
      ['{7/12} = 0,58(3)', 'Periodică mixtă: 58 nu se repetă, 3 se repetă.']], ok: 70 - 60 === 10 && 100 - 96 === 4 && 40 - 36 === 4 && Math.abs(7 / 12 - 0.5833333333) < 1e-9 },
    { t: 'Recunoaștem fără să împărțim', q: 'Care dintre fracțiile {3/8} și {5/6} se scrie ca zecimală finită?', s: [
      ['8 = 2 · 2 · 2', 'Numitorul are doar divizorul prim 2: {3/8} este finită ({3/8} = 0,375).'],
      ['6 = 2 · 3', 'Apare divizorul prim 3: {5/6} este periodică ({5/6} = 0,8(3)).'],
      ['Întâi simplificăm', 'Ambele fracții erau ireductibile. Altfel le simplificăm întâi: {3/12} = {1/4} este finită, deși 12 se împarte la 3.']], ok: eq(3 / 8, 0.375) && 2 * 2 * 2 === 8 && Math.abs(5 / 6 - 0.8333333333) < 1e-9 && eq(3 / 12, 0.25) },
    { t: 'Periodica simplă în fracție', q: 'Scrie 0,(36) ca fracție ireductibilă.', s: [
      ['0,(36) = {36/99}', 'Perioada are două cifre: la numitor punem 99.'],
      ['{36/99}«(9» = {4/11}', '36 și 99 se împart la 9.'],
      ['Verificare: 4 : 11 = 0,3636…', '40 : 11 = 3, rest 7; 70 : 11 = 6, rest 4; restul 4 se repetă.']], ok: 36 / 9 === 4 && 99 / 9 === 11 && 40 - 33 === 7 && 70 - 66 === 4 && Math.abs(4 / 11 - 0.3636363636) < 1e-9 },
    { t: 'Periodica mixtă în fracție', q: 'Scrie 0,2(7) ca fracție ireductibilă.', s: [
      ['Numărătorul: 27 − 2 = 25', 'Toate zecimalele până la capătul primei perioade (27), minus partea care nu se repetă (2).'],
      ['Numitorul: 90', 'Un 9 pentru cifra din perioadă, apoi un 0 pentru cifra care nu se repetă.'],
      ['{25/90}«(5» = {5/18}', 'Verificare: 5 : 18 = 0,2777…']], ok: 27 - 2 === 25 && 25 / 5 === 5 && 90 / 5 === 18 && Math.abs(5 / 18 - 0.2777777777) < 1e-9 }],
  ex: [
    { n: 'Scriem cu perioadă', h: 'Grupul de cifre care se repetă este perioada: îl scrii o singură dată, în paranteză. Ce stă între virgulă și perioadă rămâne în afara parantezei. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Cum se scrie 0,515151…?', tip: 'alege', o: ['0,(51)', '0,5(1)', '0,(515)', '0,51'], r: '0,(51)', z: '0,5(1)', w: {
        '0,5(1)': '0,5(1) = 0,5111…: s-ar repeta doar 1. Aici se repetă grupul 51.',
        '0,(515)': '0,(515) = 0,515515…, alt număr. Perioada este grupul cel mai scurt care se repetă: 51.',
        '0,51': '0,51 se oprește după două zecimale. Aici cifrele continuă la nesfârșit.' },
        s: [['0,51 51 51…', 'Despărțim cifrele în grupuri care se repetă.'], ['Perioada: 51', 'Grupul începe imediat după virgulă: periodică simplă.'], ['0,515151… = 0,(51)', 'Scriem perioada o singură dată.']], ok: true },
      { q: 'Cum se scrie 2,3888…?', tip: 'alege', o: ['2,(38)', '2,3(8)', '2,(3)8', '2,38'], r: '2,3(8)', z: '2,(38)', w: {
        '2,(38)': '2,(38) = 2,383838…: s-ar repeta 38. Aici 3 apare o singură dată, apoi se repetă doar 8.',
        '2,(3)8': 'Perioada stă mereu la sfârșit: după ea nu mai vine nimic. Aici se repetă 8.',
        '2,38': '2,38 se oprește după două zecimale. Aici 8 continuă la nesfârșit.' },
        s: [['2,3 888…', '3 apare o dată, apoi se repetă 8.'], ['Perioada: 8', 'Între virgulă și perioadă stă 3: periodică mixtă.'], ['2,3888… = 2,3(8)', 'Doar perioada intră în paranteză.']], ok: true }] },
    { n: 'Din fracție în periodică', h: 'Împarte numărătorul la numitor și urmărește resturile: când un rest se repetă, se repetă și cifrele. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Transformă {1/9} în fracție zecimală.', tip: 'alege', o: ['0,(1)', '0,1', '0,(19)', '0,11'], r: '0,(1)', z: '0,1', w: {
        '0,1': '0,1 = {1/10}, nu {1/9}. Împarte: 10 : 9 = 1, rest 1; restul se repetă la nesfârșit, deci 0,111… = 0,(1).',
        '0,(19)': 'Nu se repetă numărătorul și numitorul, ci cifrele câtului. 10 : 9 = 1, rest 1, mereu la fel: 0,(1).',
        '0,11': '0,11 se oprește. Restul 1 se repetă, deci cifra 1 continuă: 0,(1).' },
        s: [['1 : 9 = 0, rest 1', 'Scriem 0, virgula și adăugăm un zero la rest.'], ['10 : 9 = 1, rest 1', 'Restul 1 se repetă.'], ['{1/9} = 0,(1)', 'Cifra 1 se repetă la nesfârșit.']], ok: 9 * 1 + 1 === 10 && Math.abs(1 / 9 - 0.1111111111) < 1e-9 },
      { q: 'Transformă {2/15} în fracție zecimală.', tip: 'alege', o: ['0,1(3)', '0,(13)', '0,(3)', '0,13'], r: '0,1(3)', z: '0,(13)', w: {
        '0,(13)': '0,(13) = 0,131313…. Împarte: 20 : 15 = 1, rest 5; 50 : 15 = 3, rest 5; se repetă doar 3.',
        '0,(3)': '0,(3) = {1/3}. Prima cifră este 1 (20 : 15 = 1, rest 5); abia apoi se repetă 3.',
        '0,13': '0,13 se oprește. Restul 5 se repetă, deci 3 continuă: 0,1333… = 0,1(3).' },
        s: [['20 : 15 = 1, rest 5', 'Scriem 0, virgula; prima zecimală este 1.'], ['50 : 15 = 3, rest 5', 'Restul 5 se repetă.'], ['{2/15} = 0,1(3)', '1 nu se repetă, 3 se repetă: periodică mixtă.']], ok: 20 - 15 === 5 && 50 - 45 === 5 && Math.abs(2 / 15 - 0.1333333333) < 1e-9 }] },
    { n: 'Finită sau periodică?', h: 'Adu fracția la forma ireductibilă, apoi descompune numitorul: dacă nu are alți divizori primi decât 2 și 5, zecimala e finită; orice alt divizor prim o face periodică. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Fracția {7/15} se scrie ca zecimală finită sau periodică?', tip: 'alege', o: ['finită', 'periodică'], r: 'periodică', z: 'finită', w: {
        'finită': '15 = 3 · 5: are și divizorul prim 3. Fracția e ireductibilă, deci e periodică: 7 : 15 = 0,4(6).' },
        s: [['{7/15} este ireductibilă', '7 și 15 au ca divizor comun doar pe 1.'], ['15 = 3 · 5', 'Apare divizorul prim 3.'], ['Periodică: {7/15} = 0,4(6)', '70 : 15 = 4, rest 10; 100 : 15 = 6, rest 10, și restul se repetă.']], ok: 70 - 60 === 10 && 100 - 90 === 10 && Math.abs(7 / 15 - 0.4666666666) < 1e-9 },
      { q: 'Fracția {6/15} se scrie ca zecimală finită sau periodică?', tip: 'alege', o: ['finită', 'periodică'], r: 'finită', z: 'periodică', w: {
        'periodică': 'Simplifică întâi: {6/15}«(3» = {2/5}. Numitorul 5 are doar divizorul prim 5, deci zecimala e finită: {2/5} = 0,4.' },
        s: [['{6/15}«(3» = {2/5}', 'Întâi o aducem la forma ireductibilă.'], ['5 este prim', 'Numitorul are doar divizorul prim 5.'], ['Finită: {2/5} = 0,4', 'Divizorul 3 al lui 15 a dispărut la simplificare.']], ok: 6 / 3 === 2 && 15 / 3 === 5 && eq(6 / 15, 0.4) }] },
    { n: 'Periodica simplă în fracție', h: 'La numărător scrii perioada, la numitor atâția de 9 câte cifre are perioada, apoi simplifici. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Scrie 0,(8) ca fracție ireductibilă.', tip: 'frac', r: '8/9', z: '8/10', e: 'Valoarea e bună, dar se mai poate simplifica.', w: {
        '8/10': '{8/10} = 0,8, care se oprește. La periodică numitorul se scrie cu 9: 0,(8) = {8/9}.',
        '4/5': '{4/5} = 0,8, care se oprește. La periodică numitorul se scrie cu 9: 0,(8) = {8/9}.',
        '8/99': 'Perioada are o singură cifră, deci un singur 9 la numitor: {8/9}.' },
        s: [['Perioada: 8, o cifră', 'La numitor punem un 9.'], ['0,(8) = {8/9}', '8 și 9 au ca divizor comun doar pe 1: fracția e ireductibilă.'], ['Verificare: 8 : 9 = 0,888…', '80 : 9 = 8, rest 8, mereu la fel.']], ok: 9 * 8 + 8 === 80 && Math.abs(8 / 9 - 0.8888888888) < 1e-9 },
      { q: 'Scrie 0,(45) ca fracție ireductibilă.', tip: 'frac', r: '5/11', z: '45/100', e: 'Valoarea e bună, dar se mai poate simplifica.', w: {
        '45/100': '{45/100} = 0,45, care se oprește. Perioada are două cifre, deci numitorul este 99: {45/99} = {5/11}.',
        '9/20': '{9/20} = 0,45, care se oprește. Perioada are două cifre, deci numitorul este 99: {45/99} = {5/11}.',
        '45/90': 'Numitorul cu 0 e pentru periodicele mixte. Aici perioada începe imediat după virgulă: {45/99}.' },
        s: [['Perioada: 45, două cifre', 'La numitor punem 99.'], ['0,(45) = {45/99}', 'Periodica simplă în fracție.'], ['{45/99}«(9» = {5/11}', '45 și 99 se împart la 9.']], ok: 45 / 9 === 5 && 99 / 9 === 11 && Math.abs(5 / 11 - 0.4545454545) < 1e-9 }] },
    { n: 'Periodica mixtă în fracție', h: 'Numărătorul: toate zecimalele până la capătul primei perioade, minus partea care nu se repetă. Numitorul: un 9 pentru fiecare cifră din perioadă, apoi un 0 pentru fiecare cifră care nu se repetă. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Scrie 0,3(6) ca fracție ireductibilă.', tip: 'frac', r: '11/30', z: '36/90', e: 'Valoarea e bună, dar se mai poate simplifica.', w: {
        '36/90': 'Ai uitat să scazi partea care nu se repetă: numărătorul este 36 − 3 = 33. Apoi {33/90} = {11/30}.',
        '2/5': 'Ai uitat să scazi partea care nu se repetă: numărătorul este 36 − 3 = 33, nu 36. Apoi {33/90} = {11/30}.',
        '33/99': 'Numitorul are un 9 pentru perioadă și un 0 pentru cifra 3, care nu se repetă: 90, nu 99.' },
        s: [['Numărătorul: 36 − 3 = 33', 'Zecimalele până la capătul perioadei (36), minus ce nu se repetă (3).'], ['Numitorul: 90', 'Un 9 pentru 6, un 0 pentru 3.'], ['{33/90}«(3» = {11/30}', 'Verificare: 11 : 30 = 0,3666…']], ok: 36 - 3 === 33 && 33 / 3 === 11 && 90 / 3 === 30 && Math.abs(11 / 30 - 0.3666666666) < 1e-9 },
      { q: 'Scrie 0,1(5) ca fracție ireductibilă.', tip: 'frac', r: '7/45', z: '15/90', e: 'Valoarea e bună, dar se mai poate simplifica.', w: {
        '15/90': 'Ai uitat să scazi partea care nu se repetă: numărătorul este 15 − 1 = 14. Apoi {14/90} = {7/45}.',
        '1/6': 'Ai uitat să scazi partea care nu se repetă: numărătorul este 15 − 1 = 14, nu 15. Apoi {14/90} = {7/45}.',
        '14/99': 'Numitorul are un 9 pentru perioadă și un 0 pentru cifra 1, care nu se repetă: 90, nu 99.' },
        s: [['Numărătorul: 15 − 1 = 14', 'Zecimalele până la capătul perioadei (15), minus ce nu se repetă (1).'], ['Numitorul: 90', 'Un 9 pentru 5, un 0 pentru 1.'], ['{14/90}«(2» = {7/45}', 'Verificare: 7 : 45 = 0,1555…']], ok: 15 - 1 === 14 && 14 / 2 === 7 && 90 / 2 === 45 && Math.abs(7 / 45 - 0.1555555555) < 1e-9 }] }
  ]
};
