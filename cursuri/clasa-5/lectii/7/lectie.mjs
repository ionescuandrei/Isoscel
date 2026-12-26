// Lecția 7, fără clip (video: false). Teoria și capcana vin din caiet (cap1.mjs, lecția 7); aici stau exercițiile.
// Activitatea: patru becuri (8, 4, 2, 1), deci numere de la 0 la 15; exercițiile folosesc numere mai mari, ca activitatea să nu le dea gata.
const b2 = n => n.toString(2), din2 = s => parseInt(s, 2);
export default {
  nr: 7, cap: 0, idx: 6, activ: 'binar', video: false, teorie: { intro: [0, 2], regula: 5 },
  pregatire: { t: 'Ce trebuie să știi deja: puterile lui 2 și împărțirea cu rest', lectie: 5, p: [
    'Puterile lui 2 se dublează mereu: 2^0 = 1, 2^1 = 2, 2^2 = 4, 2^3 = 8, 2^4 = 16, 2^5 = 32.',
    'La împărțirea la 2, restul poate fi doar 0 sau 1.'],
    q: [['Cât face 2^6?', '64, dublul lui 32.'], ['Care sunt câtul și restul la 17 : 2?', 'Câtul 8, restul 1, pentru că 2 · 8 + 1 = 17.'], ['Cât face 3 · 100 + 4 · 10 + 2?', '342.']],
    ok: 2 ** 6 === 64 && 2 * 8 + 1 === 17 && 3 * 100 + 4 * 10 + 2 === 342 },
  rezolvate: [
    { t: 'Descompunem în baza 10', q: 'Descompune numărul 6 083 cu puteri ale lui 10.', s: [
      ['6 083 = 6 mii, 0 sute, 8 zeci, 3 unități', 'Fiecare loc valorează o putere a lui 10.'],
      ['6 · 10^3 + 0 · 10^2 + 8 · 10^1 + 3 · 10^0', 'Mia este 10^3, suta 10^2, zecea 10^1, unitatea 10^0 = 1.'],
      ['Și 0 sute se scriu: 0 · 10^2', 'Zeroul ține locul sutelor.']], ok: 6 * 1000 + 0 * 100 + 8 * 10 + 3 === 6083 },
    { t: 'Din baza 2 în baza 10', q: 'Scrie în baza 10 numărul 1110<sub>(2)</sub>.', s: [
      ['Locurile, de la dreapta: 1, 2, 4, 8', 'În baza 2, fiecare loc valorează o putere a lui 2.'],
      ['1110<sub>(2)</sub>: aprinse sunt 8, 4 și 2', 'Cifra 1 înseamnă „aprins”, cifra 0 „stins”.'],
      ['8 + 4 + 2 = 14', 'Adunăm locurile aprinse.']], ok: din2('1110') === 14 },
    { t: 'Un număr mai lung în baza 2', q: 'Scrie în baza 10 numărul 100101<sub>(2)</sub>.', s: [
      ['Locurile, de la dreapta: 1, 2, 4, 8, 16, 32', 'Șase cifre, deci șase locuri.'],
      ['Aprinse sunt 32, 4 și 1', 'Citim cifrele de la stânga: 1 pe locul lui 32, 1 pe locul lui 4, 1 pe locul lui 1.'],
      ['32 + 4 + 1 = 37', 'Rezultatul.']], ok: din2('100101') === 37 },
    { t: 'Din baza 10 în baza 2', q: 'Scrie 11 în baza 2.', s: [
      ['11 : 2 = 5, rest 1; 5 : 2 = 2, rest 1', 'Împărțim mereu la 2.'],
      ['2 : 2 = 1, rest 0; 1 : 2 = 0, rest 1', 'Ne oprim când câtul este 0.'],
      ['Resturile, de la ultimul la primul: 1011', '11 = 1011<sub>(2)</sub>. Proba: 8 + 2 + 1 = 11.']], ok: b2(11) === '1011' },
    { t: 'Încă o trecere în baza 2', q: 'Scrie 20 în baza 2.', s: [
      ['20 : 2 = 10, rest 0; 10 : 2 = 5, rest 0', 'Împărțim mereu la 2.'],
      ['5 : 2 = 2, rest 1; 2 : 2 = 1, rest 0; 1 : 2 = 0, rest 1', 'Până când câtul este 0.'],
      ['Resturile, de la ultimul la primul: 10100', '20 = 10100<sub>(2)</sub>. Proba: 16 + 4 = 20.']], ok: b2(20) === '10100' }],
  ex: [
    { n: 'Numărul din puteri ale lui 10', h: 'Fiecare putere a lui 10 îți spune locul: 10^3 mii, 10^2 sute, 10 zeci. Un loc lipsă se scrie cu 0. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Ce număr este 3 · 10^3 + 5 · 10 + 7?', tip: 'num', r: '3057', z: '357', w: {
        '357': 'Lipsește locul sutelor: 3 mii, **0** sute, 5 zeci, 7 unități.',
        '3507': '5 · 10 înseamnă 5 zeci, nu 5 sute.' },
        s: [['3 · 10^3 = 3 000', 'Miile.'], ['5 · 10 = 50', 'Zecile; sutele lipsesc, deci 0.'], ['3 000 + 50 + 7 = 3 057', 'Rezultatul.']], ok: 3 * 1000 + 5 * 10 + 7 === 3057 },
      { q: 'Ce număr este 8 · 10^4 + 2 · 10^2 + 6?', tip: 'num', r: '80206', z: '826', w: {
        '826': 'Lipsesc locurile miilor și zecilor: 8 zeci de mii, **0** mii, 2 sute, **0** zeci, 6 unități.',
        '80260': 'Ultimul termen, 6, înseamnă 6 unități, nu 6 zeci: 80 206.' },
        s: [['8 · 10^4 = 80 000', 'Zecile de mii.'], ['2 · 10^2 = 200', 'Sutele; miile și zecile lipsesc.'], ['80 000 + 200 + 6 = 80 206', 'Rezultatul.']], ok: 8 * 10000 + 2 * 100 + 6 === 80206 }] },
    { n: 'Din baza 2 în baza 10', h: 'Locurile, de la dreapta, valorează 1, 2, 4, 8, 16, 32. Adună-le pe cele cu cifra 1. Vezi exercițiile rezolvate 2 și 3.', v: [
      { q: 'Scrie în baza 10 numărul 10010<sub>(2)</sub>.', tip: 'num', r: '18', z: '9', w: {
        '9': 'Ai citit locurile de la stânga spre dreapta. Locul din dreapta valorează 1, iar cel din stânga, aici, 16.',
        '2': 'Ai luat doar ultimul 1. Mai e un 1 pe locul lui 16.' },
        s: [['Locurile: 16, 8, 4, 2, 1', 'Cinci cifre.'], ['Aprinse: 16 și 2', 'Cifrele 1.'], ['16 + 2 = 18', 'Rezultatul.']], ok: din2('10010') === 18 },
      { q: 'Scrie în baza 10 numărul 110001<sub>(2)</sub>.', tip: 'num', r: '49', z: '35', w: {
        '35': 'Ai citit locurile de la stânga spre dreapta. Locul din dreapta valorează 1, iar cel din stânga, aici, 32.',
        '3': 'Ai numărat cifrele de 1. Fiecare loc valorează altă putere a lui 2: 32 + 16 + 1.' },
        s: [['Locurile: 32, 16, 8, 4, 2, 1', 'Șase cifre.'], ['Aprinse: 32, 16 și 1', 'Cifrele 1.'], ['32 + 16 + 1 = 49', 'Rezultatul.']], ok: din2('110001') === 49 }] },
    { n: 'Mai multe locuri aprinse', h: 'Adună valoarea fiecărui loc unde e cifra 1. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Scrie în baza 10 numărul 111111<sub>(2)</sub>.', tip: 'num', r: '63', z: '6', w: {
        '6': 'Ai numărat cifrele de 1. Fiecare loc valorează altă putere a lui 2: 32 + 16 + 8 + 4 + 2 + 1.' },
        s: [['Locurile: 32, 16, 8, 4, 2, 1', 'Toate aprinse.'], ['32 + 16 + 8 + 4 + 2 + 1 = 63', 'Rezultatul.'], ['Sau: 64 − 1 = 63', 'E cu 1 mai puțin decât următoarea putere a lui 2.']], ok: din2('111111') === 63 },
      { q: 'Scrie în baza 10 numărul 101010<sub>(2)</sub>.', tip: 'num', r: '42', z: '21', w: {
        '21': 'Ai citit locurile de la stânga spre dreapta. Locul din dreapta valorează 1, iar cel din stânga, aici, 32.',
        '3': 'Ai numărat cifrele de 1. Fiecare loc valorează altă putere a lui 2: 32 + 8 + 2.' },
        s: [['Locurile: 32, 16, 8, 4, 2, 1', 'Șase cifre.'], ['Aprinse: 32, 8 și 2', 'Cifrele 1.'], ['32 + 8 + 2 = 42', 'Rezultatul.']], ok: din2('101010') === 42 }] },
    { n: 'Din baza 10 în baza 2', h: 'Împarte mereu la 2 până când câtul e 0, apoi scrie resturile de la **ultimul** la primul. Vezi exercițiile rezolvate 4 și 5.', v: [
      { q: 'Scrie 19 în baza 2.', tip: 'num', r: '10011', z: '11001', w: {
        '11001': 'Ai scris resturile în ordinea în care au venit. Se citesc de la ultimul la primul. Fă proba: numărul tău nu dă 19.' },
        s: [['19 : 2 = 9 r 1; 9 : 2 = 4 r 1; 4 : 2 = 2 r 0', 'Împărțim la 2.'], ['2 : 2 = 1 r 0; 1 : 2 = 0 r 1', 'Până la câtul 0.'], ['10011<sub>(2)</sub>', 'Resturile citite de la coadă. Proba: 16 + 2 + 1 = 19.']], ok: b2(19) === '10011' },
      { q: 'Scrie 26 în baza 2.', tip: 'num', r: '11010', z: '1011', w: {
        '1011': 'Ai scris resturile în ordinea în care au venit (01011). Se citesc de la ultimul la primul.' },
        s: [['26 : 2 = 13 r 0; 13 : 2 = 6 r 1; 6 : 2 = 3 r 0', 'Împărțim la 2.'], ['3 : 2 = 1 r 1; 1 : 2 = 0 r 1', 'Până la câtul 0.'], ['11010<sub>(2)</sub>', 'Resturile citite de la coadă. Proba: 16 + 8 + 2 = 26.']], ok: b2(26) === '11010' }] },
    { n: 'Care e mai mare?', h: 'Transformă ambele numere în baza 10 și compară-le. Mai multe cifre de 1 nu înseamnă un număr mai mare.', v: [
      { q: 'Care număr este mai mare: 11000<sub>(2)</sub> sau 10111<sub>(2)</sub>?', tip: 'alege', o: ['11000 (în baza 2)', '10111 (în baza 2)', 'sunt egale'], r: '11000 (în baza 2)', z: '10111 (în baza 2)', w: {
        '10111 (în baza 2)': 'Are mai multe cifre de 1, dar valorează 16 + 4 + 2 + 1 = 23, iar 11000<sub>(2)</sub> valorează 16 + 8 = 24.',
        'sunt egale': 'Valorează 24 și 23, deci nu sunt egale.' },
        s: [['11000<sub>(2)</sub> = 16 + 8 = 24', 'Primul număr.'], ['10111<sub>(2)</sub> = 16 + 4 + 2 + 1 = 23', 'Al doilea.'], ['24 > 23', 'Primul este mai mare.']], ok: din2('11000') === 24 && din2('10111') === 23 },
      { q: 'Care număr este mai mare: 11111<sub>(2)</sub> sau 100000<sub>(2)</sub>?', tip: 'alege', o: ['11111 (în baza 2)', '100000 (în baza 2)', 'sunt egale'], r: '100000 (în baza 2)', z: '11111 (în baza 2)', w: {
        '11111 (în baza 2)': 'Are mai multe cifre de 1, dar valorează 16 + 8 + 4 + 2 + 1 = 31, iar 100000<sub>(2)</sub> valorează 32.',
        'sunt egale': 'Valorează 31 și 32, deci nu sunt egale.' },
        s: [['11111<sub>(2)</sub> = 31', 'Primul număr: 16 + 8 + 4 + 2 + 1.'], ['100000<sub>(2)</sub> = 32', 'Al doilea: un singur loc aprins, al șaselea.'], ['31 < 32', 'Al doilea este mai mare.']], ok: din2('100000') === 32 && din2('11111') === 31 }] }
  ]
};
