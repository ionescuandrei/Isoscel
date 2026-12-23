// Lecția 8, fără clip (video: false). Teoria și capcana vin din caiet (cap1.mjs, lecția 8); aici stau exercițiile.
// Activitatea: un calcul făcut pas cu pas, cu regula fiecărui pas.
export default {
  nr: 8, cap: 0, idx: 7, activ: 'ordine', video: false, teorie: { intro: [1], regula: 0 },
  pregatire: { t: 'Ce trebuie să știi deja: puterile', lectie: 5, p: [
    'O putere este o înmulțire scurtă: 3^2 = 3 · 3 = 9, iar 2^3 = 2 · 2 · 2 = 8.',
    'Într-un calcul, puterile se fac înaintea înmulțirilor și a adunărilor.'],
    q: [['Cât face 4^2?', '16.'], ['Cât face 2^4?', '16, pentru că 2 · 2 · 2 · 2 = 16.'], ['Cât face 5 · 6 + 0?', '30.']],
    ok: 4 ** 2 === 16 && 2 ** 4 === 16 && 5 * 6 + 0 === 30 },
  rezolvate: [
    { t: 'Înmulțirea înaintea adunării', q: 'Calculează 5 + 6 · 4.', s: [
      ['5 + 6 · 4 = 5 + 24', 'Înmulțirea se face înaintea adunării.'],
      ['5 + 24 = 29', 'Apoi adunarea.'],
      ['Nu: (5 + 6) · 4 = 44', 'Ca să aduni întâi, ar trebui o paranteză.']], ok: 5 + 6 * 4 === 29 && (5 + 6) * 4 === 44 },
    { t: 'De la stânga la dreapta', q: 'Calculează 40 − 15 + 3.', s: [
      ['40 − 15 = 25', 'Adunările și scăderile se fac în ordinea în care apar.'],
      ['25 + 3 = 28', 'Apoi adunarea.'],
      ['Nu: 40 − 18 = 22', 'Dacă aduni întâi 15 + 3, schimbi rezultatul.']], ok: 40 - 15 + 3 === 28 },
    { t: 'Împărțirea și înmulțirea, de la stânga', q: 'Calculează 48 : 6 · 2.', s: [
      ['48 : 6 = 8', 'Înmulțirile și împărțirile se fac și ele în ordinea în care apar.'],
      ['8 · 2 = 16', 'Apoi înmulțirea.'],
      ['Nu: 48 : 12 = 4', 'Dacă înmulțești întâi 6 · 2, schimbi rezultatul.']], ok: 48 / 6 * 2 === 16 },
    { t: 'Puterile primele', q: 'Calculează 3 · 2^3 − 5.', s: [
      ['2^3 = 8', 'Puterile se fac primele.'],
      ['3 · 8 = 24', 'Apoi înmulțirea.'],
      ['24 − 5 = 19', 'La urmă scăderea.']], ok: 3 * 2 ** 3 - 5 === 19 },
    { t: 'Paranteze în paranteze', q: 'Calculează 60 − [4 · (7 − 2) + 9].', s: [
      ['7 − 2 = 5', 'Începem cu paranteza rotundă, cea mai din interior.'],
      ['60 − (4 · 5 + 9) = 60 − (20 + 9)', 'Paranteza pătrată devine rotundă; în ea, înmulțirea înaintea adunării.'],
      ['60 − 29 = 31', 'Rezultatul.']], ok: 60 - (4 * (7 - 2) + 9) === 31 }],
  ex: [
    { n: 'Înmulțirea înaintea adunării', h: 'Înmulțirile și împărțirile se fac înaintea adunărilor și scăderilor. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Calculează 15 + 5 · 3.', tip: 'num', r: '30', z: '60', w: {
        '60': 'Ai adunat întâi: (15 + 5) · 3. Înmulțirea se face înaintea adunării: 15 + 15.' },
        s: [['5 · 3 = 15', 'Înmulțirea întâi.'], ['15 + 15 = 30', 'Apoi adunarea.']], ok: 15 + 5 * 3 === 30 },
      { q: 'Calculează 50 − 4 · 8.', tip: 'num', r: '18', z: '368', w: {
        '368': 'Ai scăzut întâi: (50 − 4) · 8. Înmulțirea se face înaintea scăderii: 50 − 32.' },
        s: [['4 · 8 = 32', 'Înmulțirea întâi.'], ['50 − 32 = 18', 'Apoi scăderea.']], ok: 50 - 4 * 8 === 18 }] },
    { n: 'Adunări și scăderi, de la stânga', h: 'Adunările și scăderile se fac în ordinea în care apar, de la stânga la dreapta. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Calculează 36 − 16 + 4.', tip: 'num', r: '24', z: '16', w: {
        '16': 'Ai făcut întâi 16 + 4. Se lucrează de la stânga la dreapta: 36 − 16 = 20, apoi 20 + 4.' },
        s: [['36 − 16 = 20', 'Prima operație din stânga.'], ['20 + 4 = 24', 'Apoi următoarea.']], ok: 36 - 16 + 4 === 24 },
      { q: 'Calculează 72 − 30 + 8.', tip: 'num', r: '50', z: '34', w: {
        '34': 'Ai făcut întâi 30 + 8. Se lucrează de la stânga la dreapta: 72 − 30 = 42, apoi 42 + 8.' },
        s: [['72 − 30 = 42', 'Prima operație din stânga.'], ['42 + 8 = 50', 'Apoi următoarea.']], ok: 72 - 30 + 8 === 50 }] },
    { n: 'Împărțiri și înmulțiri, de la stânga', h: 'Înmulțirile și împărțirile se fac în ordinea în care apar. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Calculează 36 : 4 · 3.', tip: 'num', r: '27', z: '3', w: {
        '3': 'Ai înmulțit întâi 4 · 3. Se lucrează de la stânga la dreapta: 36 : 4 = 9, apoi 9 · 3.' },
        s: [['36 : 4 = 9', 'Prima operație din stânga.'], ['9 · 3 = 27', 'Apoi înmulțirea.']], ok: 36 / 4 * 3 === 27 },
      { q: 'Calculează 60 : 5 · 2.', tip: 'num', r: '24', z: '6', w: {
        '6': 'Ai înmulțit întâi 5 · 2. Se lucrează de la stânga la dreapta: 60 : 5 = 12, apoi 12 · 2.' },
        s: [['60 : 5 = 12', 'Prima operație din stânga.'], ['12 · 2 = 24', 'Apoi înmulțirea.']], ok: 60 / 5 * 2 === 24 }] },
    { n: 'Puterile primele', h: 'Ordinea: întâi puterile, apoi înmulțirile și împărțirile, la urmă adunările și scăderile. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Calculează 2 + 3^2 · 2.', tip: 'num', r: '20', z: '22', w: {
        '22': 'Ai adunat înainte de înmulțire: (2 + 9) · 2. După putere vine înmulțirea: 9 · 2 = 18, apoi 2 + 18.',
        '50': 'Ai adunat 2 + 3 înainte de putere. Puterea se face prima: 3^2 = 9.',
        '14': '3^2 = 3 · 3 = 9, nu 3 · 2 = 6.' },
        s: [['3^2 = 9', 'Puterea întâi.'], ['9 · 2 = 18', 'Apoi înmulțirea.'], ['2 + 18 = 20', 'La urmă adunarea.']], ok: 2 + 3 ** 2 * 2 === 20 },
      { q: 'Calculează 40 − 2^4 : 2.', tip: 'num', r: '32', z: '12', w: {
        '12': 'Ai scăzut înainte de împărțire: (40 − 16) : 2. După putere vine împărțirea: 16 : 2 = 8, apoi 40 − 8.',
        '36': '2^4 = 2 · 2 · 2 · 2 = 16, nu 2 · 4 = 8.' },
        s: [['2^4 = 16', 'Puterea întâi.'], ['16 : 2 = 8', 'Apoi împărțirea.'], ['40 − 8 = 32', 'La urmă scăderea.']], ok: 40 - 2 ** 4 / 2 === 32 }] },
    { n: 'Paranteze', h: 'Începi cu paranteza cea mai din interior, iar în fiecare paranteză respecți ordinea operațiilor. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Calculează 5 · [18 − (2 + 4) · 2].', tip: 'num', r: '30', z: '120', w: {
        '120': 'În paranteza pătrată ai scăzut întâi: (18 − 6) · 2. Înmulțirea 6 · 2 se face înaintea scăderii: 18 − 12.' },
        s: [['2 + 4 = 6', 'Paranteza rotundă.'], ['18 − 6 · 2 = 18 − 12 = 6', 'În paranteza pătrată, înmulțirea înaintea scăderii.'], ['5 · 6 = 30', 'Rezultatul.']], ok: 5 * (18 - (2 + 4) * 2) === 30 },
      { q: 'Calculează 3 · [20 − (5 − 1) · 4].', tip: 'num', r: '12', z: '192', w: {
        '192': 'În paranteza pătrată ai scăzut întâi: (20 − 4) · 4. Înmulțirea 4 · 4 se face înaintea scăderii: 20 − 16.' },
        s: [['5 − 1 = 4', 'Paranteza rotundă.'], ['20 − 4 · 4 = 20 − 16 = 4', 'În paranteza pătrată, înmulțirea înaintea scăderii.'], ['3 · 4 = 12', 'Rezultatul.']], ok: 3 * (20 - (5 - 1) * 4) === 12 }] }
  ]
};
