// Lecția 9, fără clip (video: false). Teoria și capcana vin din caiet (cap1.mjs, lecția 9); aici stau exercițiile.
// Activitatea: tabelul reducerii la unitate (prețul unei bucăți, apoi al mai multora).
export default {
  nr: 9, cap: 0, idx: 8, activ: 'unitate', video: false, teorie: { intro: [0, 1], regula: 3 },
  pregatire: { t: 'Ce trebuie să știi deja: împărțirea exactă', lectie: 4, p: [
    'Dacă 6 · 8 = 48, atunci 48 : 6 = 8: împărțirea „desface” înmulțirea.',
    'În multe probleme din lecție, împărțirea îți spune cât costă o singură bucată.'],
    q: [['Cât face 48 : 6?', '8.'], ['Cât face 8 · 9?', '72.'], ['Cât face 120 : 4?', '30.']],
    ok: 48 / 6 === 8 && 8 * 9 === 72 && 120 / 4 === 30 },
  rezolvate: [
    { t: 'Reducerea la unitate', q: '5 pixuri la fel costă 35 de lei. Cât costă 8 pixuri?', s: [
      ['5 pixuri … 35 de lei', 'Scriem ce știm.'],
      ['1 pix … 35 : 5 = 7 lei', 'Reducem la unitate: cât costă unul singur.'],
      ['8 pixuri … 7 · 8 = 56 de lei', 'Apoi înmulțim cu câte vrem.']], ok: 35 / 5 * 8 === 56 },
    { t: 'Drumul și timpul', q: 'O mașină parcurge 180 km în 3 ore, mereu cu aceeași viteză. Câți km parcurge în 7 ore?', s: [
      ['3 ore … 180 km', 'Ce știm.'],
      ['1 oră … 180 : 3 = 60 km', 'Cât parcurge într-o oră.'],
      ['7 ore … 60 · 7 = 420 km', 'Înmulțim cu 7.']], ok: 180 / 3 * 7 === 420 },
    { t: 'Problema „pe dos”', q: '4 pompe la fel golesc o piscină în 9 ore. În câte ore o golesc 6 pompe?', s: [
      ['4 pompe … 9 ore', 'Mai multe pompe termină mai **repede**.'],
      ['1 pompă … 4 · 9 = 36 de ore', 'O singură pompă face toată munca, deci îi trebuie de 4 ori mai mult.'],
      ['6 pompe … 36 : 6 = 6 ore', 'Șase pompe împart munca.']], ok: 4 * 9 / 6 === 6 },
    { t: 'Metoda comparației', q: '2 mere și 3 pere costă 22 de lei. 2 mere și 5 pere costă 30 de lei. Cât costă un măr și cât costă o pară?', s: [
      ['2 mere + 3 pere … 22 de lei; 2 mere + 5 pere … 30 de lei', 'Scriem situațiile una sub alta.'],
      ['5 − 3 = 2 pere … 30 − 22 = 8 lei', 'Merele sunt la fel de multe, deci diferența vine numai de la pere.'],
      ['1 pară … 4 lei; 2 mere … 22 − 12 = 10 lei, deci 1 măr … 5 lei', 'Proba: 2 · 5 + 5 · 4 = 30.']], ok: 8 / 2 === 4 && (22 - 3 * 4) / 2 === 5 && 2 * 5 + 5 * 4 === 30 },
    { t: 'Comparația, cu un rând dublat', q: '1 caiet și 2 pixuri costă 13 lei. 2 caiete și 1 pix costă 14 lei. Cât costă un pix?', s: [
      ['Dublăm primul rând: 2 caiete + 4 pixuri … 26 de lei', 'Acum caietele sunt la fel de multe în ambele rânduri.'],
      ['4 − 1 = 3 pixuri … 26 − 14 = 12 lei', 'Diferența vine numai de la pixuri.'],
      ['1 pix … 4 lei; 1 caiet … 13 − 8 = 5 lei', 'Proba: 2 · 5 + 4 = 14.']], ok: (26 - 14) / 3 === 4 && 13 - 2 * 4 === 5 && 2 * 5 + 4 === 14 }],
  ex: [
    { n: 'Reducerea la unitate', h: 'Află întâi cât costă o singură bucată, apoi înmulțește. Vezi exercițiul rezolvat 1.', v: [
      { q: '4 cărți la fel costă 96 de lei. Cât costă 7 cărți?', tip: 'num', u: 'lei', r: '168', z: '24', w: {
        '24': 'Atât costă o singură carte. Mai înmulțește cu 7.',
        '672': 'Ai înmulțit prețul a 4 cărți cu 7. Află întâi cât costă o carte: 96 : 4.' },
        s: [['1 carte … 96 : 4 = 24 de lei', 'Reducem la unitate.'], ['7 cărți … 24 · 7 = 168 de lei', 'Înmulțim.']], ok: 96 / 4 * 7 === 168 },
      { q: '6 sticle la fel costă 42 de lei. Cât costă 9 sticle?', tip: 'num', u: 'lei', r: '63', z: '7', w: {
        '7': 'Atât costă o singură sticlă. Mai înmulțește cu 9.',
        '378': 'Ai înmulțit prețul a 6 sticle cu 9. Află întâi cât costă o sticlă: 42 : 6.' },
        s: [['1 sticlă … 42 : 6 = 7 lei', 'Reducem la unitate.'], ['9 sticle … 7 · 9 = 63 de lei', 'Înmulțim.']], ok: 42 / 6 * 9 === 63 }] },
    { n: 'Drumul și timpul', h: 'Află câți km se parcurg într-o oră, apoi înmulțește cu orele. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Un tren parcurge 300 km în 4 ore, mereu cu aceeași viteză. Câți km parcurge în 6 ore?', tip: 'num', u: 'km', r: '450', z: '75', w: {
        '75': 'Atât parcurge într-o oră. Mai înmulțește cu 6.',
        '1800': 'Ai înmulțit drumul din 4 ore cu 6. Află întâi cât parcurge într-o oră: 300 : 4.' },
        s: [['1 oră … 300 : 4 = 75 km', 'Reducem la unitate.'], ['6 ore … 75 · 6 = 450 km', 'Înmulțim.']], ok: 300 / 4 * 6 === 450 },
      { q: 'Un biciclist parcurge 45 km în 3 ore, mereu cu aceeași viteză. Câți km parcurge în 5 ore?', tip: 'num', u: 'km', r: '75', z: '15', w: {
        '15': 'Atât parcurge într-o oră. Mai înmulțește cu 5.',
        '225': 'Ai înmulțit drumul din 3 ore cu 5. Află întâi cât parcurge într-o oră: 45 : 3.' },
        s: [['1 oră … 45 : 3 = 15 km', 'Reducem la unitate.'], ['5 ore … 15 · 5 = 75 km', 'Înmulțim.']], ok: 45 / 3 * 5 === 75 }] },
    { n: 'Problema „pe dos”', h: 'Mai mulți lucrători termină mai repede. Află întâi cât i-ar lua unuia singur. Vezi exercițiul rezolvat 3.', v: [
      { q: '6 muncitori la fel de harnici sapă un șanț în 10 zile. În câte zile îl sapă 4 muncitori?', tip: 'num', u: 'zile', r: '15', z: '60', w: {
        '60': 'Atâtea zile i-ar trebui unui singur muncitor. Cu 4 muncitori, munca se împarte: 60 : 4.',
        '8': 'Nu e o scădere. Cu mai puțini muncitori, lucrul durează **mai mult**, nu mai puțin.' },
        s: [['1 muncitor … 6 · 10 = 60 de zile', 'Unul singur face toată munca.'], ['4 muncitori … 60 : 4 = 15 zile', 'Patru împart munca.']], ok: 6 * 10 / 4 === 15 },
      { q: '3 robinete la fel umplu un bazin în 8 ore. În câte ore îl umplu 2 robinete?', tip: 'num', u: 'ore', r: '12', z: '24', w: {
        '24': 'Atâtea ore i-ar trebui unui singur robinet. Cu 2 robinete, munca se împarte: 24 : 2.',
        '7': 'Nu e o scădere. Cu mai puține robinete, bazinul se umple **mai încet**.' },
        s: [['1 robinet … 3 · 8 = 24 de ore', 'Unul singur face toată munca.'], ['2 robinete … 24 : 2 = 12 ore', 'Două împart munca.']], ok: 3 * 8 / 2 === 12 }] },
    { n: 'Metoda comparației', h: 'Scrie situațiile una sub alta. Ce e la fel se anulează, iar diferența îți arată prețul celuilalt lucru. Vezi exercițiul rezolvat 4.', v: [
      { q: '3 caiete și 2 pixuri costă 31 de lei. 3 caiete și 4 pixuri costă 41 de lei. Cât costă un pix?', tip: 'num', u: 'lei', r: '5', z: '10', w: {
        '10': 'Atât costă 4 − 2 = 2 pixuri. Mai împarte la 2.',
        '7': 'Acesta este prețul unui caiet. Întrebarea cere prețul unui pix.' },
        s: [['4 − 2 = 2 pixuri … 41 − 31 = 10 lei', 'Caietele sunt la fel de multe.'], ['1 pix … 10 : 2 = 5 lei', 'Împărțim.'], ['Proba: un caiet costă (31 − 10) : 3 = 7 lei', 'Și 3 · 7 + 4 · 5 = 41.']], ok: (41 - 31) / 2 === 5 && 3 * 7 + 4 * 5 === 41 },
      { q: '2 kg de mere și 1 kg de pere costă 16 lei. 2 kg de mere și 4 kg de pere costă 34 de lei. Cât costă un kilogram de pere?', tip: 'num', u: 'lei', r: '6', z: '18', w: {
        '18': 'Atât costă 4 − 1 = 3 kg de pere. Mai împarte la 3.',
        '5': 'Acesta este prețul unui kilogram de mere. Întrebarea cere perele.' },
        s: [['4 − 1 = 3 kg de pere … 34 − 16 = 18 lei', 'Merele sunt la fel de multe.'], ['1 kg de pere … 18 : 3 = 6 lei', 'Împărțim.'], ['Proba: 1 kg de mere costă (16 − 6) : 2 = 5 lei', 'Și 2 · 5 + 4 · 6 = 34.']], ok: (34 - 16) / 3 === 6 && 2 * 5 + 4 * 6 === 34 }] },
    { n: 'Comparația, cu un rând înmulțit', h: 'Dacă nimic nu e la fel în cele două rânduri, înmulțește un rând întreg ca să faci o cantitate la fel. Vezi exercițiul rezolvat 5.', v: [
      { q: '1 suc și 3 covrigi costă 13 lei. 2 sucuri și 1 covrig costă 11 lei. Cât costă un covrig?', tip: 'num', u: 'lei', r: '3', z: '15', w: {
        '15': 'Atât costă 6 − 1 = 5 covrigi (după ce ai dublat primul rând). Mai împarte la 5.',
        '4': 'Acesta este prețul unui suc. Întrebarea cere prețul unui covrig.' },
        s: [['Dublăm primul rând: 2 sucuri + 6 covrigi … 26 de lei', 'Acum sucurile sunt la fel de multe.'], ['6 − 1 = 5 covrigi … 26 − 11 = 15 lei', 'Diferența vine numai de la covrigi.'], ['1 covrig … 3 lei', 'Proba: sucul costă 13 − 9 = 4 lei, și 2 · 4 + 3 = 11.']], ok: (26 - 11) / 5 === 3 && 13 - 9 === 4 && 2 * 4 + 3 === 11 },
      { q: '2 pâini și 1 cutie de lapte costă 14 lei. 1 pâine și 3 cutii de lapte costă 17 lei. Cât costă o cutie de lapte?', tip: 'num', u: 'lei', r: '4', z: '20', w: {
        '20': 'Atât costă 6 − 1 = 5 cutii de lapte (după ce ai dublat al doilea rând). Mai împarte la 5.',
        '5': 'Acesta este prețul unei pâini. Întrebarea cere prețul unei cutii de lapte.' },
        s: [['Dublăm al doilea rând: 2 pâini + 6 cutii … 34 de lei', 'Acum pâinile sunt la fel de multe.'], ['6 − 1 = 5 cutii … 34 − 14 = 20 de lei', 'Diferența vine numai de la lapte.'], ['1 cutie … 4 lei', 'Proba: pâinea costă 17 − 12 = 5 lei, și 2 · 5 + 4 = 14.']], ok: (34 - 14) / 5 === 4 && 17 - 12 === 5 && 2 * 5 + 4 === 14 }] }
  ]
};
