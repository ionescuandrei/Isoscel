// Lecția 5, fără clip (video: false). Teoria și capcana vin din caiet (cap1.mjs, lecția 5); aici stau exercițiile.
// Activitatea: pătratul unui număr, cu puncte așezate în pătrat (de la 1 la 5).
export default {
  nr: 5, cap: 0, idx: 4, activ: 'patrat', video: false, teorie: { intro: [0], regula: 1 },
  pregatire: { t: 'Ce trebuie să știi deja: înmulțirea repetată', lectie: 3, p: [
    'Putem înmulți un număr cu el însuși de mai multe ori: 3 · 3 · 3.',
    'Calculăm pe rând, de la stânga: 3 · 3 = 9, apoi 9 · 3 = 27.'],
    q: [['Cât face 2 · 2 · 2?', '8.'], ['Cât face 6 · 6?', '36.'], ['Cât face 10 · 10 · 10?', '1 000.']],
    ok: 2 * 2 * 2 === 8 && 6 * 6 === 36 && 1000 === 10 * 10 * 10 },
  rezolvate: [
    { t: 'Calculăm o putere', q: 'Calculează 7^3.', s: [
      ['7^3 = 7 · 7 · 7', 'Exponentul 3 spune de câte ori scriem baza 7 ca factor.'],
      ['7 · 7 = 49, apoi 49 · 7 = 343', 'Înmulțim pe rând.'],
      ['7^3 = 343', 'Se citește „șapte la puterea a treia”.']], ok: 7 ** 3 === 343 },
    { t: 'Exponentul 1 și exponentul 0', q: 'Calculează 7^1, 7^0 și 0^5.', s: [
      ['7^1 = 7', 'Un singur factor: numărul însuși.'],
      ['7^0 = 1', 'Orice număr nenul la puterea 0 este 1.'],
      ['0^5 = 0 · 0 · 0 · 0 · 0 = 0', 'Atenție: 0^0 nu are sens.']], ok: 7 ** 1 === 7 && 7 ** 0 === 1 && 0 ** 5 === 0 },
    { t: 'Puterile lui 10', q: 'Calculează 10^5.', s: [
      ['10^5 = 10 · 10 · 10 · 10 · 10', 'Cinci factori de 10.'],
      ['Fiecare 10 adaugă un 0', 'Exponentul numără zerourile.'],
      ['10^5 = 100 000', 'Un 1 urmat de 5 zerouri.']], ok: 10 ** 5 === 100000 },
    { t: 'Pătrat perfect sau nu?', q: 'Este 49 pătrat perfect? Dar 50?', s: [
      ['7^2 = 7 · 7 = 49', 'Deci 49 este pătrat perfect.'],
      ['7^2 = 49 < 50 < 64 = 8^2', '50 e între două pătrate perfecte consecutive.'],
      ['50 nu este pătrat perfect', 'Niciun număr natural înmulțit cu el însuși nu dă 50.']], ok: 7 * 7 === 49 && 8 * 8 === 64 },
    { t: 'Puteri într-un calcul', q: 'Calculează 5^2 − 2^4.', s: [
      ['5^2 = 25', 'Calculăm întâi fiecare putere.'],
      ['2^4 = 2 · 2 · 2 · 2 = 16', 'Nu 2 · 4 = 8!'],
      ['25 − 16 = 9', 'Apoi scăderea.']], ok: 5 ** 2 - 2 ** 4 === 9 }],
  ex: [
    { n: 'Calculăm o putere', h: 'Exponentul spune de câte ori scrii baza ca factor. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Calculează 4^3.', tip: 'num', r: '64', z: '12', w: {
        '12': 'Ai înmulțit baza cu exponentul. 4^3 = 4 · 4 · 4.',
        '7': 'Ai adunat baza cu exponentul. 4^3 = 4 · 4 · 4.',
        '16': 'Ai scris baza doar de două ori. Exponentul 3 cere trei factori: 4 · 4 · 4.' },
        s: [['4^3 = 4 · 4 · 4', 'Trei factori de 4.'], ['16 · 4 = 64', 'Înmulțim pe rând.']], ok: 4 ** 3 === 64 },
      { q: 'Calculează 6^3.', tip: 'num', r: '216', z: '18', w: {
        '18': 'Ai înmulțit baza cu exponentul. 6^3 = 6 · 6 · 6.',
        '9': 'Ai adunat baza cu exponentul. 6^3 = 6 · 6 · 6.',
        '36': 'Ai scris baza doar de două ori. Exponentul 3 cere trei factori: 6 · 6 · 6.' },
        s: [['6^3 = 6 · 6 · 6', 'Trei factori de 6.'], ['36 · 6 = 216', 'Înmulțim pe rând.']], ok: 6 ** 3 === 216 }] },
    { n: 'Exponentul 0 și exponentul 1', h: 'Orice număr nenul la puterea 0 este 1, iar la puterea 1 este chiar numărul. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Calculează 9^0 + 9^1.', tip: 'num', r: '10', z: '9', w: {
        '9': 'Ai socotit 9^0 = 0. Orice număr nenul la puterea 0 este 1: 1 + 9 = 10.',
        '18': 'Ai socotit 9^0 = 9. Orice număr nenul la puterea 0 este 1: 1 + 9 = 10.' },
        s: [['9^0 = 1', 'Exponentul 0.'], ['9^1 = 9', 'Exponentul 1.'], ['1 + 9 = 10', 'Rezultatul.']], ok: 9 ** 0 + 9 ** 1 === 10 },
      { q: 'Calculează 6^1 + 6^0.', tip: 'num', r: '7', z: '6', w: {
        '6': 'Ai socotit 6^0 = 0. Orice număr nenul la puterea 0 este 1: 6 + 1 = 7.',
        '12': 'Ai socotit 6^0 = 6. Orice număr nenul la puterea 0 este 1: 6 + 1 = 7.' },
        s: [['6^1 = 6', 'Exponentul 1.'], ['6^0 = 1', 'Exponentul 0.'], ['6 + 1 = 7', 'Rezultatul.']], ok: 6 ** 1 + 6 ** 0 === 7 }] },
    { n: 'Puterile lui 10', h: 'La puterile lui 10, exponentul numără zerourile. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Calculează 10^4.', tip: 'num', r: '10000', z: '40', w: {
        '40': 'Ai înmulțit 10 cu 4. 10^4 = 10 · 10 · 10 · 10: un 1 urmat de 4 zerouri.',
        '1000': 'Ai scris 3 zerouri. Exponentul 4 cere 4 zerouri.' },
        s: [['10^4 = 10 · 10 · 10 · 10', 'Patru factori de 10.'], ['10 000', 'Un 1 urmat de 4 zerouri.']], ok: 10 ** 4 === 10000 },
      { q: 'Calculează 10^7.', tip: 'num', r: '10000000', z: '70', w: {
        '70': 'Ai înmulțit 10 cu 7. 10^7 este un 1 urmat de 7 zerouri.',
        '1000000': 'Ai scris 6 zerouri. Exponentul 7 cere 7 zerouri.' },
        s: [['10^7 = 10 · 10 · 10 · 10 · 10 · 10 · 10', 'Șapte factori de 10.'], ['10 000 000', 'Un 1 urmat de 7 zerouri: zece milioane.']], ok: 10 ** 7 === 1e7 }] },
    { n: 'Pătratul perfect', h: 'Un pătrat perfect este un număr natural înmulțit cu el însuși. Caută pătratele vecine. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Care dintre numere este pătrat perfect?', tip: 'alege', o: ['180', '196', '200', '210'], r: '196', z: '200', w: {
        '180': '13 · 13 = 169 și 14 · 14 = 196: 180 e între ele, deci nu este pătrat perfect.',
        '200': '14 · 14 = 196 și 15 · 15 = 225: 200 e între ele, deci nu este pătrat perfect.',
        '210': '14 · 14 = 196 și 15 · 15 = 225: 210 e între ele, deci nu este pătrat perfect.' },
        s: [['14 · 14 = 196', '196 = 14^2, deci este pătrat perfect.']], ok: 14 * 14 === 196 && ![180, 200, 210].some(n => Number.isInteger(Math.sqrt(n))) },
      { q: 'Care dintre numere este pătrat perfect?', tip: 'alege', o: ['220', '240', '250', '225'], r: '225', z: '250', w: {
        '220': '14 · 14 = 196 și 15 · 15 = 225: 220 e între ele, deci nu este pătrat perfect.',
        '240': '15 · 15 = 225 și 16 · 16 = 256: 240 e între ele, deci nu este pătrat perfect.',
        '250': '15 · 15 = 225 și 16 · 16 = 256: 250 e între ele, deci nu este pătrat perfect.' },
        s: [['15 · 15 = 225', '225 = 15^2, deci este pătrat perfect.']], ok: 15 * 15 === 225 && ![220, 240, 250].some(n => Number.isInteger(Math.sqrt(n))) }] },
    { n: 'Puteri într-un calcul', h: 'Calculează întâi fiecare putere, apoi adunarea. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Calculează 4^2 + 2^4.', tip: 'num', r: '32', z: '16', w: {
        '16': 'Ai înmulțit bazele cu exponenții: 4 · 2 + 2 · 4. Corect: 4^2 = 4 · 4 = 16 și 2^4 = 2 · 2 · 2 · 2 = 16.',
        '12': 'Ai adunat toate numerele. Calculează întâi puterile: 4^2 = 16 și 2^4 = 16.' },
        s: [['4^2 = 16', 'Prima putere.'], ['2^4 = 16', 'A doua putere.'], ['16 + 16 = 32', 'Rezultatul.']], ok: 4 ** 2 + 2 ** 4 === 32 },
      { q: 'Calculează 3^2 + 2^3.', tip: 'num', r: '17', z: '12', w: {
        '12': 'Ai înmulțit bazele cu exponenții: 3 · 2 + 2 · 3. Corect: 3^2 = 3 · 3 = 9 și 2^3 = 2 · 2 · 2 = 8.',
        '10': 'Ai adunat toate numerele. Calculează întâi puterile: 3^2 = 9 și 2^3 = 8.' },
        s: [['3^2 = 9', 'Prima putere.'], ['2^3 = 8', 'A doua putere.'], ['9 + 8 = 17', 'Rezultatul.']], ok: 3 ** 2 + 2 ** 3 === 17 }] }
  ]
};
