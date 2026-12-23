// Lecția 6, fără clip (video: false). Teoria și capcana vin din caiet (cap1.mjs, lecția 6); aici stau exercițiile.
// Activitatea: numărăm factorii la înmulțirea puterilor lui 2.
export default {
  nr: 6, cap: 0, idx: 5, activ: 'factori', video: false, teorie: { intro: [0], regula: 1 },
  pregatire: { t: 'Ce trebuie să știi deja: puterile', lectie: 5, p: [
    '2^4 = 2 · 2 · 2 · 2 = 16: **baza** este 2, iar **exponentul** 4 arată câți factori de 2 sunt.',
    'Orice număr nenul la puterea 0 este 1, iar la puterea 1 este chiar numărul.'],
    q: [['Cât face 3^3?', '27, pentru că 3 · 3 · 3 = 27.'], ['Ce înseamnă 5^4?', '5 · 5 · 5 · 5, adică patru factori de 5.'], ['Cât face 8^0?', '1.']],
    ok: 3 ** 3 === 27 && 8 ** 0 === 1 },
  rezolvate: [
    { t: 'Înmulțim puteri cu aceeași bază', q: 'Scrie ca o singură putere: 3^2 · 3^5.', s: [
      ['3^2 · 3^5 = (3 · 3) · (3 · 3 · 3 · 3 · 3)', 'Scriem factorii.'],
      ['2 + 5 = 7 factori de 3', 'Îi numărăm.'],
      ['3^2 · 3^5 = 3^7', 'La înmulțire, exponenții se adună.']], ok: 3 ** 2 * 3 ** 5 === 3 ** 7 },
    { t: 'Împărțim puteri cu aceeași bază', q: 'Calculează 2^9 : 2^4.', s: [
      ['2^9 : 2^4 = 2^{9 − 4}', 'La împărțire, exponenții se scad: din 9 factori „tăiem” 4.'],
      ['2^5', 'Rămân 5 factori.'],
      ['2^5 = 32', 'Calculăm.']], ok: 2 ** 9 / 2 ** 4 === 32 },
    { t: 'Putere la putere', q: 'Scrie ca o singură putere: (5^2)^3.', s: [
      ['(5^2)^3 = 5^2 · 5^2 · 5^2', 'Exponentul 3 înseamnă că 5^2 apare de 3 ori.'],
      ['2 + 2 + 2 = 6', 'Adunăm exponenții, adică 2 · 3.'],
      ['(5^2)^3 = 5^6', 'La putere la putere, exponenții se înmulțesc.']], ok: (5 ** 2) ** 3 === 5 ** 6 },
    { t: 'Puterea unui produs', q: 'Calculează 2^3 · 5^3.', s: [
      ['2^3 · 5^3 = (2 · 5)^3', 'Același exponent: grupăm bazele.'],
      ['(2 · 5)^3 = 10^3', '2 · 5 = 10.'],
      ['10^3 = 1 000', 'Fără să calculăm 2^3 și 5^3 separat.']], ok: 2 ** 3 * 5 ** 3 === 1000 },
    { t: 'Comparăm puteri', q: 'Compară 2^12 și 4^5.', s: [
      ['4 = 2^2', 'Scriem 4 ca putere a lui 2.'],
      ['4^5 = (2^2)^5 = 2^10', 'Acum ambele au baza 2.'],
      ['2^12 > 2^10, deci 2^12 > 4^5', 'Cu aceeași bază mai mare decât 1, câștigă exponentul mai mare.']], ok: 4 ** 5 === 2 ** 10 && 2 ** 12 > 4 ** 5 }],
  ex: [
    { n: 'Înmulțirea puterilor', h: 'La înmulțirea puterilor cu aceeași bază, numeri toți factorii: exponenții se adună. Vezi exercițiul rezolvat 1.', v: [
      { q: '7^4 · 7^6 = 7^{?} Scrie exponentul.', tip: 'num', r: '10', z: '24', w: {
        '24': 'Ai înmulțit exponenții. La înmulțirea puterilor cu aceeași bază, exponenții se **adună**: 4 + 6.' },
        s: [['4 factori și încă 6 factori de 7', 'Îi numărăm.'], ['4 + 6 = 10', '7^4 · 7^6 = 7^10.']], ok: 7 ** 4 * 7 ** 6 === 7 ** 10 },
      { q: '5^3 · 5^8 = 5^{?} Scrie exponentul.', tip: 'num', r: '11', z: '24', w: {
        '24': 'Ai înmulțit exponenții. La înmulțirea puterilor cu aceeași bază, exponenții se **adună**: 3 + 8.' },
        s: [['3 factori și încă 8 factori de 5', 'Îi numărăm.'], ['3 + 8 = 11', '5^3 · 5^8 = 5^11.']], ok: 3 + 8 === 11 }] },
    { n: 'Împărțirea puterilor', h: 'La împărțirea puterilor cu aceeași bază, exponenții se scad. Vezi exercițiul rezolvat 2.', v: [
      { q: '9^10 : 9^3 = 9^{?} Scrie exponentul.', tip: 'num', r: '7', z: '13', w: {
        '13': 'Ai adunat exponenții. La împărțire, exponenții se **scad**: 10 − 3.' },
        s: [['10 factori de 9, din care tăiem 3', 'Împărțirea.'], ['10 − 3 = 7', '9^10 : 9^3 = 9^7.']], ok: 10 - 3 === 7 && 9 ** 10 / 9 ** 3 === 9 ** 7 },
      { q: '4^15 : 4^6 = 4^{?} Scrie exponentul.', tip: 'num', r: '9', z: '21', w: {
        '21': 'Ai adunat exponenții. La împărțire, exponenții se **scad**: 15 − 6.' },
        s: [['15 factori de 4, din care tăiem 6', 'Împărțirea.'], ['15 − 6 = 9', '4^15 : 4^6 = 4^9.']], ok: 15 - 6 === 9 }] },
    { n: 'Putere la putere', h: 'Puterea se repetă de atâtea ori cât spune exponentul de afară: exponenții se înmulțesc. Vezi exercițiul rezolvat 3.', v: [
      { q: '(3^4)^2 = 3^{?} Scrie exponentul.', tip: 'num', r: '8', z: '6', w: {
        '6': 'Ai adunat exponenții. (3^4)^2 = 3^4 · 3^4, deci 4 + 4 = 4 · 2 = 8.',
        '16': 'Ai calculat 4^2. Exponenții se înmulțesc: 4 · 2.' },
        s: [['(3^4)^2 = 3^4 · 3^4', 'De două ori 3^4.'], ['4 · 2 = 8', '(3^4)^2 = 3^8.']], ok: (3 ** 4) ** 2 === 3 ** 8 },
      { q: '(2^3)^5 = 2^{?} Scrie exponentul.', tip: 'num', r: '15', z: '8', w: {
        '8': 'Ai adunat exponenții. (2^3)^5 = 2^3 · 2^3 · 2^3 · 2^3 · 2^3, deci 3 · 5 = 15.',
        '243': 'Ai calculat 3^5. Exponenții se înmulțesc: 3 · 5.' },
        s: [['(2^3)^5 = 2^3 · 2^3 · 2^3 · 2^3 · 2^3', 'De cinci ori 2^3.'], ['3 · 5 = 15', '(2^3)^5 = 2^15.']], ok: (2 ** 3) ** 5 === 2 ** 15 }] },
    { n: 'Puterea unui produs', h: 'Cu același exponent, grupezi bazele: a^n · b^n = (a · b)^n. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Calculează 2^5 · 5^5.', tip: 'num', r: '100000', z: '1000', w: {
        '1000': '(2 · 5)^5 = 10^5, adică un 1 urmat de **5** zerouri.',
        '10': 'Ai calculat doar 2 · 5. Exponentul rămâne: (2 · 5)^5 = 10^5.' },
        s: [['2^5 · 5^5 = (2 · 5)^5', 'Grupăm bazele.'], ['10^5 = 100 000', 'Un 1 urmat de 5 zerouri.']], ok: 2 ** 5 * 5 ** 5 === 100000 },
      { q: 'Calculează 4^2 · 25^2.', tip: 'num', r: '10000', z: '100', w: {
        '100': 'Ai calculat doar 4 · 25. Exponentul rămâne: (4 · 25)^2 = 100^2 = 100 · 100.',
        '200': '100^2 înseamnă 100 · 100, nu 100 · 2.' },
        s: [['4^2 · 25^2 = (4 · 25)^2', 'Grupăm bazele.'], ['100^2 = 100 · 100 = 10 000', 'Calculăm.']], ok: 4 ** 2 * 25 ** 2 === 10000 }] },
    { n: 'Comparăm puteri', h: 'Scrie ambele puteri cu aceeași bază, apoi compară exponenții. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Compară: 3^20 … 9^9.', tip: 'alege', o: ['<', '=', '>'], r: '>', z: '<', w: {
        '<': '9 e mai mare decât 3, dar exponenții diferă. Scrie 9^9 = (3^2)^9 = 3^18.',
        '=': 'Scrie 9^9 = (3^2)^9 = 3^18. Puterile 3^20 și 3^18 nu sunt egale.' },
        s: [['9^9 = (3^2)^9 = 3^18', 'Aceeași bază, 3.'], ['20 > 18', 'Comparăm exponenții.'], ['3^20 > 9^9', 'Rezultatul.']], ok: 3 ** 20 > 9 ** 9 && 9 ** 9 === 3 ** 18 },
      { q: 'Compară: 2^30 … 8^11.', tip: 'alege', o: ['<', '=', '>'], r: '<', z: '>', w: {
        '>': '30 e mai mare decât 11, dar bazele diferă. Scrie 8^11 = (2^3)^11 = 2^33.',
        '=': 'Scrie 8^11 = (2^3)^11 = 2^33. Puterile 2^30 și 2^33 nu sunt egale.' },
        s: [['8^11 = (2^3)^11 = 2^33', 'Aceeași bază, 2.'], ['30 < 33', 'Comparăm exponenții.'], ['2^30 < 8^11', 'Rezultatul.']], ok: 2 ** 30 < 8 ** 11 && 3 * 11 === 33 }] }
  ]
};
