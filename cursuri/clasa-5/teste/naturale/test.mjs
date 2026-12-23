// Testul de final pentru „Numere naturale” (lecțiile 1–13), în formatul unei evaluări — același motor ca testul de la fracții (teste/fractii/test.mjs).
// Partea I: 5 itemi cu variante (1 p); Partea a II-a: 3 itemi cu răspuns scris (1 p); Partea a III-a: 2 probleme, a) și b) câte 0,5 p.
// Fiecare item are 3 variante de numere; încercarea k primește varianta (k − 1) mod 3. Numerele nu repetă exercițiile, rezolvatele sau activitățile din lecții.
const prim = n => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every(d => n % d !== 0);
const sc = n => String(n).split('').reduce((a, c) => a + +c, 0);
const g = (a, b) => b ? g(b, a % b) : a;
export default {
  titlu: 'Testul de final: Numere naturale', capitol: 'numere naturale', slug: 'test-naturale', lectii: [1, 13],
  itemi: [
    { p: 1, n: 'Rotunjirea', v: [
      { q: 'Numărul 63 571, rotunjit la sute, este:', tip: 'alege', o: ['63 600', '63 500', '63 570', '64 000'], r: '63 600',
        s: [['După cifra sutelor (5) urmează 7', '7 ≥ 5, deci rotunjim în sus.'], ['63 571 ≈ 63 600', '63 570 e rotunjirea la zeci, 64 000 la mii.']], ok: Math.round(63571 / 100) * 100 === 63600 },
      { q: 'Numărul 72 418, rotunjit la zeci, este:', tip: 'alege', o: ['72 420', '72 410', '72 400', '72 000'], r: '72 420',
        s: [['După cifra zecilor (1) urmează 8', '8 ≥ 5, deci rotunjim în sus.'], ['72 418 ≈ 72 420', '72 400 e rotunjirea la sute, 72 000 la mii.']], ok: Math.round(72418 / 10) * 10 === 72420 },
      { q: 'Numărul 26 951, rotunjit la sute, este:', tip: 'alege', o: ['27 000', '26 900', '26 950', '26 000'], r: '27 000',
        s: [['După cifra sutelor (9) urmează 5', '5 ≥ 5, deci rotunjim în sus: 269 de sute devin 270 de sute.'], ['26 951 ≈ 27 000', '26 950 e rotunjirea la zeci.']], ok: Math.round(26951 / 100) * 100 === 27000 }] },
    { p: 1, n: 'Ordinea operațiilor', v: [
      { q: 'Rezultatul calculului 24 + 6 · 3 este:', tip: 'alege', o: ['42', '90', '33', '78'], r: '42',
        s: [['6 · 3 = 18', 'Înmulțirea înaintea adunării.'], ['24 + 18 = 42', '90 ar fi (24 + 6) · 3.']], ok: 24 + 6 * 3 === 42 },
      { q: 'Rezultatul calculului 50 − 20 : 5 este:', tip: 'alege', o: ['46', '6', '54', '30'], r: '46',
        s: [['20 : 5 = 4', 'Împărțirea înaintea scăderii.'], ['50 − 4 = 46', '6 ar fi (50 − 20) : 5.']], ok: 50 - 20 / 5 === 46 },
      { q: 'Rezultatul calculului 3 · 4^2 este:', tip: 'alege', o: ['48', '144', '24', '19'], r: '48',
        s: [['4^2 = 16', 'Puterea se face prima.'], ['3 · 16 = 48', '144 ar fi (3 · 4)^2, 24 vine din 4^2 = 8, iar 19 din 3 + 16.']], ok: 3 * 4 ** 2 === 48 }] },
    { p: 1, n: 'Reguli cu puteri', v: [
      { q: 'Produsul 2^3 · 2^5 este egal cu:', tip: 'alege', o: ['2^8', '2^15', '4^8', '2^2'], r: '2^8',
        s: [['2^3 · 2^5 = 2^{3 + 5}', 'La înmulțirea puterilor cu aceeași bază, exponenții se adună.'], ['2^8', '2^15 ar însemna exponenți înmulțiți.']], ok: 2 ** 3 * 2 ** 5 === 2 ** 8 },
      { q: 'Câtul 5^7 : 5^4 este egal cu:', tip: 'alege', o: ['5^3', '5^11', '1^3', '5^28'], r: '5^3',
        s: [['5^7 : 5^4 = 5^{7 − 4}', 'La împărțire, exponenții se scad.'], ['5^3', 'Baza rămâne 5.']], ok: 5 ** 7 / 5 ** 4 === 5 ** 3 },
      { q: 'Puterea (6^2)^4 este egală cu:', tip: 'alege', o: ['6^8', '6^6', '36^8', '12^4'], r: '6^8',
        s: [['(6^2)^4 = 6^{2 · 4}', 'La putere la putere, exponenții se înmulțesc.'], ['6^8', '6^6 ar însemna exponenți adunați.']], ok: (6 ** 2) ** 4 === 6 ** 8 }] },
    { p: 1, n: 'Divizibilitatea', v: [
      { q: 'Numărul divizibil cu 9 este:', tip: 'alege', o: ['1 236', '2 478', '3 465', '5 431'], r: '3 465',
        s: [['Sumele cifrelor: 12, 21, 18, 13', 'Pentru 9 adunăm cifrele.'], ['3 + 4 + 6 + 5 = 18', 'Doar 18 se împarte la 9, deci 3 465.']], ok: [1236, 2478, 3465, 5431].map(sc).join() === '12,21,18,13' && 3465 % 9 === 0 },
      { q: 'Numărul divizibil și cu 3, și cu 5 este:', tip: 'alege', o: ['245', '342', '345', '350'], r: '345',
        s: [['Cu 5: ultima cifră 0 sau 5', '342 nu se împarte la 5.'], ['Cu 3: suma cifrelor 11, 12, 8', 'Pentru 245, 345 și 350; doar 3 + 4 + 5 = 12 se împarte la 3, deci 345.']], ok: 345 % 15 === 0 && [245, 342, 350].every(n => n % 15 !== 0) },
      { q: 'Numărul prim este:', tip: 'alege', o: ['49', '57', '61', '91'], r: '61',
        s: [['49 = 7 · 7; 57 = 3 · 19; 91 = 7 · 13', 'Acestea sunt compuse.'], ['61', 'Nu se împarte la 2, 3, 5 sau 7, iar 11 · 11 = 121 trece de 61.']], ok: prim(61) && [49, 57, 91].every(n => !prim(n)) }] },
    { p: 1, n: 'Divizori și multipli comuni', v: [
      { q: 'Cel mai mare divizor comun al numerelor 30 și 45 este:', tip: 'alege', o: ['15', '5', '90', '3'], r: '15',
        s: [['30: 1, 2, 3, 5, 6, 10, 15, 30; 45: 1, 3, 5, 9, 15, 45', 'Divizorii.'], ['Comuni: 1, 3, 5, 15; cel mai mare: 15', '90 este c.m.m.m.c., nu c.m.m.d.c.']], ok: g(30, 45) === 15 },
      { q: 'Cel mai mic multiplu comun nenul al numerelor 8 și 14 este:', tip: 'alege', o: ['56', '112', '2', '28'], r: '56',
        s: [['Multiplii lui 14: 14, 28, 42, 56', 'Ne oprim la primul care se împarte la 8.'], ['[8, 14] = 56', '112 = 8 · 14 e multiplu comun, dar nu cel mai mic.']], ok: 8 * 14 / g(8, 14) === 56 },
      { q: 'Cel mai mare divizor comun al numerelor 28 și 42 este:', tip: 'alege', o: ['14', '7', '84', '2'], r: '14',
        s: [['28: 1, 2, 4, 7, 14, 28; 42: 1, 2, 3, 6, 7, 14, 21, 42', 'Divizorii.'], ['Comuni: 1, 2, 7, 14; cel mai mare: 14', '84 este c.m.m.m.c.']], ok: g(28, 42) === 14 }] },
    { p: 2, n: 'Restul', v: [
      { q: 'Află restul împărțirii lui 250 la 17.', tip: 'num', r: '12',
        s: [['17 · 14 = 238, 17 · 15 = 255', '255 trece de 250, deci câtul este 14.'], ['250 − 238 = 12', 'Restul este 12, mai mic decât 17.']], ok: 250 % 17 === 12 },
      { q: 'Află restul împărțirii lui 400 la 23.', tip: 'num', r: '9',
        s: [['23 · 17 = 391, 23 · 18 = 414', '414 trece de 400, deci câtul este 17.'], ['400 − 391 = 9', 'Restul este 9, mai mic decât 23.']], ok: 400 % 23 === 9 },
      { q: 'Află restul împărțirii lui 333 la 14.', tip: 'num', r: '11',
        s: [['14 · 23 = 322, 14 · 24 = 336', '336 trece de 333, deci câtul este 23.'], ['333 − 322 = 11', 'Restul este 11, mai mic decât 14.']], ok: 333 % 14 === 11 }] },
    { p: 2, n: 'Baza 2', v: [
      { q: 'Scrie în baza 10 numărul 110110<sub>(2)</sub>.', tip: 'num', r: '54',
        s: [['Locurile: 32, 16, 8, 4, 2, 1', 'De la stânga la dreapta.'], ['32 + 16 + 4 + 2 = 54', 'Adunăm locurile cu cifra 1.']], ok: parseInt('110110', 2) === 54 },
      { q: 'Scrie în baza 10 numărul 101101<sub>(2)</sub>.', tip: 'num', r: '45',
        s: [['Locurile: 32, 16, 8, 4, 2, 1', 'De la stânga la dreapta.'], ['32 + 8 + 4 + 1 = 45', 'Adunăm locurile cu cifra 1.']], ok: parseInt('101101', 2) === 45 },
      { q: 'Scrie în baza 10 numărul 111010<sub>(2)</sub>.', tip: 'num', r: '58',
        s: [['Locurile: 32, 16, 8, 4, 2, 1', 'De la stânga la dreapta.'], ['32 + 16 + 8 + 2 = 58', 'Adunăm locurile cu cifra 1.']], ok: parseInt('111010', 2) === 58 }] },
    { p: 2, n: 'Reducerea la unitate', v: [
      { q: '9 kg de mere costă 36 de lei. Cât costă 14 kg de mere?', tip: 'num', u: 'lei', r: '56',
        s: [['1 kg … 36 : 9 = 4 lei', 'Reducem la unitate.'], ['14 kg … 4 · 14 = 56 de lei', 'Înmulțim.']], ok: 36 / 9 * 14 === 56 },
      { q: '4 bilete la fel costă 60 de lei. Cât costă 7 bilete?', tip: 'num', u: 'lei', r: '105',
        s: [['1 bilet … 60 : 4 = 15 lei', 'Reducem la unitate.'], ['7 bilete … 15 · 7 = 105 lei', 'Înmulțim.']], ok: 60 / 4 * 7 === 105 },
      { q: '3 muncitori la fel de harnici termină o lucrare în 12 zile. În câte zile o termină 4 muncitori?', tip: 'num', u: 'zile', r: '9',
        s: [['1 muncitor … 3 · 12 = 36 de zile', 'Unul singur face toată munca, deci îi trebuie mai mult.'], ['4 muncitori … 36 : 4 = 9 zile', 'Patru împart munca.']], ok: 3 * 12 / 4 === 9 }] },
    { p: 3, n: 'Metoda figurativă', v: [
      { q: 'Suma a două numere este 84, iar unul este cu 12 mai mare decât celălalt.', parti: [{ q: 'a) Care este numărul mai mic?', tip: 'num', r: '36' }, { q: 'b) Care este numărul mai mare?', tip: 'num', r: '48' }],
        s: [['84 − 12 = 72; 72 : 2 = 36', 'a) Dăm la o parte diferența și împărțim la 2.'], ['36 + 12 = 48', 'b) Proba: 36 + 48 = 84.']], ok: (84 - 12) / 2 === 36 && 36 + 48 === 84 },
      { q: 'Suma a două numere este 95, iar unul este de 4 ori mai mare decât celălalt.', parti: [{ q: 'a) Care este numărul mai mic?', tip: 'num', r: '19' }, { q: 'b) Care este numărul mai mare?', tip: 'num', r: '76' }],
        s: [['1 + 4 = 5 segmente; 95 : 5 = 19', 'a) Numărul mic.'], ['19 · 4 = 76', 'b) Proba: 19 + 76 = 95.']], ok: 95 / 5 === 19 && 19 * 4 === 76 },
      { q: 'Suma a două numere este 120, iar diferența lor este 30.', parti: [{ q: 'a) Care este numărul mai mic?', tip: 'num', r: '45' }, { q: 'b) Care este numărul mai mare?', tip: 'num', r: '75' }],
        s: [['120 − 30 = 90; 90 : 2 = 45', 'a) Dăm la o parte diferența și împărțim la 2.'], ['45 + 30 = 75', 'b) Proba: 45 + 75 = 120.']], ok: (120 - 30) / 2 === 45 && 45 + 75 === 120 }] },
    { p: 3, n: 'Metoda falsei ipoteze', v: [
      { q: 'Într-o parcare sunt mașini și motociclete: 20 de vehicule și 64 de roți.', parti: [{ q: 'a) Câte roți ar fi dacă toate vehiculele ar fi motociclete?', tip: 'num', r: '40', u: 'roți' }, { q: 'b) Câte mașini sunt?', tip: 'num', r: '12', u: 'mașini' }],
        s: [['20 · 2 = 40', 'a) Presupunem că toate sunt motociclete.'], ['64 − 40 = 24; 24 : 2 = 12', 'b) O mașină aduce 2 roți în plus: 12 mașini (și 8 motociclete). Proba: 48 + 16 = 64.']], ok: (64 - 40) / 2 === 12 && 12 * 4 + 8 * 2 === 64 },
      { q: 'Într-o parcare sunt mașini și motociclete: 18 vehicule și 56 de roți.', parti: [{ q: 'a) Câte roți ar fi dacă toate vehiculele ar fi motociclete?', tip: 'num', r: '36', u: 'roți' }, { q: 'b) Câte mașini sunt?', tip: 'num', r: '10', u: 'mașini' }],
        s: [['18 · 2 = 36', 'a) Presupunem că toate sunt motociclete.'], ['56 − 36 = 20; 20 : 2 = 10', 'b) O mașină aduce 2 roți în plus: 10 mașini (și 8 motociclete). Proba: 40 + 16 = 56.']], ok: (56 - 36) / 2 === 10 && 10 * 4 + 8 * 2 === 56 },
      { q: 'Într-o fermă sunt găini și oi: 16 capete și 50 de picioare.', parti: [{ q: 'a) Câte picioare ar fi dacă toate animalele ar fi găini?', tip: 'num', r: '32', u: 'picioare' }, { q: 'b) Câte oi sunt?', tip: 'num', r: '9', u: 'oi' }],
        s: [['16 · 2 = 32', 'a) Presupunem că toate sunt găini.'], ['50 − 32 = 18; 18 : 2 = 9', 'b) O oaie aduce 2 picioare în plus: 9 oi (și 7 găini). Proba: 36 + 14 = 50.']], ok: (50 - 32) / 2 === 9 && 9 * 4 + 7 * 2 === 50 }] }
  ]
};
