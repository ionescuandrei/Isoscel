// Lecția 3, fără clip (video: false). Teoria și capcana vin din caiet (cap1.mjs, lecția 3); aici stau exercițiile.
// Activitatea: dreptunghiul care arată distributivitatea, a · (b + c) = a · b + a · c.
export default {
  nr: 3, cap: 0, idx: 2, activ: 'dreptunghi', video: false, teorie: { intro: [0], regula: 1 },
  pregatire: { t: 'Ce trebuie să știi deja: adunarea repetată', lectie: 2, p: [
    'Înmulțirea este o adunare repetată: 3 · 6 = 6 + 6 + 6 = 18.',
    'Nici ordinea factorilor nu contează: 3 · 6 = 6 · 3, pentru că 3 rânduri de câte 6 pătrățele sunt tot atâtea cât 6 rânduri de câte 3.'],
    q: [['Scrie 4 · 5 ca adunare.', '5 + 5 + 5 + 5 = 20.'], ['Cât face 9 · 7?', '63.'], ['Cât face 10 · 46?', '460: înmulțirea cu 10 adaugă un 0 la sfârșit.']],
    ok: 5 + 5 + 5 + 5 === 20 && 9 * 7 === 63 && 10 * 46 === 460 },
  rezolvate: [
    { t: 'Înmulțirea cu un număr de două cifre', q: 'Calculează 128 · 23.', s: [
      ['23 = 20 + 3', 'Desfacem al doilea factor în zeci și unități.'],
      ['128 · 20 = 2 560 și 128 · 3 = 384', 'Înmulțim cu fiecare bucată.'],
      ['2 560 + 384 = 2 944', 'Adunăm rezultatele: 128 · 23 = 2 944.']], ok: 128 * 23 === 2944 && 128 * 20 === 2560 && 128 * 3 === 384 },
    { t: 'Grupăm factorii', q: 'Calculează rapid: 5 · 37 · 2.', s: [
      ['5 · 2 = 10', 'Putem schimba ordinea factorilor și îi putem grupa.'],
      ['10 · 37 = 370', 'Înmulțirea cu 10 e ușoară.'],
      ['5 · 37 · 2 = 370', 'Fără să calculăm 5 · 37.']], ok: 5 * 37 * 2 === 370 },
    { t: 'Distributivitatea', q: 'Calculează rapid: 6 · 104.', s: [
      ['104 = 100 + 4', 'Scriem al doilea factor ca o sumă comodă.'],
      ['6 · 100 + 6 · 4 = 600 + 24', 'Înmulțim cu **fiecare** termen din paranteză.'],
      ['6 · 104 = 624', 'Rezultatul.']], ok: 6 * 104 === 624 },
    { t: 'Factorul comun', q: 'Calculează cu factor comun: 14 · 63 + 14 · 37.', s: [
      ['14 apare în ambii termeni', 'El este factorul comun.'],
      ['14 · (63 + 37)', 'Îl scoatem în fața unei paranteze.'],
      ['14 · 100 = 1 400', 'În paranteză a ieșit un număr rotund.']], ok: 14 * 63 + 14 * 37 === 1400 },
    { t: 'Factorul comun, cu scădere', q: 'Calculează cu factor comun: 45 · 112 − 45 · 12.', s: [
      ['45 · (112 − 12)', 'Scoatem factorul comun 45.'],
      ['45 · 100', 'Paranteza: 112 − 12 = 100.'],
      ['4 500', 'Rezultatul.']], ok: 45 * 112 - 45 * 12 === 4500 }],
  ex: [
    { n: 'Înmulțim o paranteză', h: 'Numărul din fața parantezei înmulțește **fiecare** termen din ea. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Calculează 9 · (20 + 3).', tip: 'num', r: '207', z: '183', w: {
        '183': 'Ai înmulțit doar primul termen: 9 · 20 + 3. 9 înmulțește tot ce e în paranteză: 9 · 20 + 9 · 3.' },
        s: [['9 · 20 + 9 · 3', 'Înmulțim fiecare termen.'], ['180 + 27', 'Calculăm produsele.'], ['207', 'Sau direct: 9 · 23 = 207.']], ok: 9 * (20 + 3) === 207 },
      { q: 'Calculează 6 · (30 + 4).', tip: 'num', r: '204', z: '184', w: {
        '184': 'Ai înmulțit doar primul termen: 6 · 30 + 4. 6 înmulțește tot ce e în paranteză: 6 · 30 + 6 · 4.' },
        s: [['6 · 30 + 6 · 4', 'Înmulțim fiecare termen.'], ['180 + 24', 'Calculăm produsele.'], ['204', 'Sau direct: 6 · 34 = 204.']], ok: 6 * (30 + 4) === 204 }] },
    { n: 'Cu 0 și cu 1', h: 'Orice număr înmulțit cu 0 dă 0; înmulțit cu 1 rămâne neschimbat.', v: [
      { q: 'Calculează 8 · 0 · 37 + 1.', tip: 'num', r: '1', z: '0', w: {
        '0': 'Produsul 8 · 0 · 37 este 0, dar mai adunăm 1: 0 + 1 = 1.',
        '297': 'Ai sărit peste 0. Un produs în care apare 0 este 0: 8 · 0 · 37 = 0.' },
        s: [['8 · 0 · 37 = 0', 'Un singur factor 0 face tot produsul 0.'], ['0 + 1 = 1', 'Apoi adunăm.']], ok: 8 * 0 * 37 + 1 === 1 },
      { q: 'Calculează 47 · 1 · 1 + 0 · 9.', tip: 'num', r: '47', z: '0', w: {
        '0': 'Doar al doilea produs e 0. Primul, 47 · 1 · 1, rămâne 47.',
        '56': 'Ai adunat 9. Dar 0 · 9 = 0.' },
        s: [['47 · 1 · 1 = 47', 'Înmulțirea cu 1 nu schimbă numărul.'], ['0 · 9 = 0', 'Înmulțirea cu 0 dă 0.'], ['47 + 0 = 47', 'Rezultatul.']], ok: 47 * 1 * 1 + 0 * 9 === 47 }] },
    { n: 'Factorul comun', h: 'Scoate în față numărul care se repetă și adună ce rămâne în paranteză. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Calculează cu factor comun: 16 · 73 + 16 · 27.', tip: 'num', r: '1600', z: '100', w: {
        '100': 'Ai calculat doar paranteza: 73 + 27 = 100. Mai înmulțește cu factorul comun, 16.' },
        s: [['16 · (73 + 27)', 'Scoatem factorul comun.'], ['16 · 100', 'Paranteza.'], ['1 600', 'Rezultatul.']], ok: 16 * 73 + 16 * 27 === 1600 },
      { q: 'Calculează cu factor comun: 29 · 58 + 29 · 42.', tip: 'num', r: '2900', z: '100', w: {
        '100': 'Ai calculat doar paranteza: 58 + 42 = 100. Mai înmulțește cu factorul comun, 29.' },
        s: [['29 · (58 + 42)', 'Scoatem factorul comun.'], ['29 · 100', 'Paranteza.'], ['2 900', 'Rezultatul.']], ok: 29 * 58 + 29 * 42 === 2900 }] },
    { n: 'Factorul comun, cu scădere', h: 'La fel ca la adunare: factorul comun în față, diferența în paranteză. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Calculează cu factor comun: 18 · 135 − 18 · 35.', tip: 'num', r: '1800', z: '100', w: {
        '100': 'Ai calculat doar paranteza: 135 − 35 = 100. Mai înmulțește cu factorul comun, 18.' },
        s: [['18 · (135 − 35)', 'Scoatem factorul comun.'], ['18 · 100', 'Paranteza.'], ['1 800', 'Rezultatul.']], ok: 18 * 135 - 18 * 35 === 1800 },
      { q: 'Calculează cu factor comun: 42 · 216 − 42 · 116.', tip: 'num', r: '4200', z: '100', w: {
        '100': 'Ai calculat doar paranteza: 216 − 116 = 100. Mai înmulțește cu factorul comun, 42.' },
        s: [['42 · (216 − 116)', 'Scoatem factorul comun.'], ['42 · 100', 'Paranteza.'], ['4 200', 'Rezultatul.']], ok: 42 * 216 - 42 * 116 === 4200 }] },
    { n: 'O problemă', h: 'Află întâi câte sunt într-o singură bucată (o sală, un raft), apoi înmulțește cu numărul de bucăți. Vezi exercițiul rezolvat 2.', v: [
      { q: 'O sală are 12 rânduri cu câte 15 scaune. Câte scaune sunt în 4 săli la fel?', tip: 'num', u: 'scaune', r: '720', z: '180', w: {
        '180': 'Atâtea scaune are o singură sală. Sunt 4 săli: 180 · 4.',
        '31': 'Ai adunat 12, 15 și 4. Aici se repetă grupe egale, deci înmulțim: 12 · 15 · 4.' },
        s: [['12 · 15 = 180', 'Scaunele dintr-o sală.'], ['180 · 4 = 720', 'Scaunele din 4 săli.'], ['Sau: 15 · 4 = 60, apoi 12 · 60 = 720', 'Grupăm cum ne convine.']], ok: 12 * 15 * 4 === 720 },
      { q: 'Un raft are 6 polițe cu câte 25 de cărți. Câte cărți sunt pe 8 rafturi la fel?', tip: 'num', u: 'cărți', r: '1200', z: '150', w: {
        '150': 'Atâtea cărți are un singur raft. Sunt 8 rafturi: 150 · 8.',
        '39': 'Ai adunat 6, 25 și 8. Aici se repetă grupe egale, deci înmulțim: 6 · 25 · 8.' },
        s: [['6 · 25 = 150', 'Cărțile de pe un raft.'], ['150 · 8 = 1 200', 'Cărțile de pe 8 rafturi.'], ['Sau: 25 · 8 = 200, apoi 6 · 200 = 1 200', 'Grupăm cum ne convine.']], ok: 6 * 25 * 8 === 1200 }] }
  ]
};
