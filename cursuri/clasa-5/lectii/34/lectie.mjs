// Lecția 34, fără clip (video: false). Teoria și capcana vin din caiet (cap4.mjs, lecția 7); aici stau exercițiile.
// Formatul: vezi lectii/20–33. Activitatea: „Numărăm pătrățele” (L = 3–6 cm, l = 2–3 cm: aria și perimetrul).
// Numerele exercițiilor nu apar în caiet (cap4, lecția 7), în activitate sau în rezolvate. Figurile în L sunt la scară (1 cm = 20 px).
import { svg, T, fig } from '../../../../fise/caiet-clasa-5/motor.mjs';
const rect = (w, h, a, b, f = '#cfe0ff') => svg(w + 80, h + 34, `<rect x="6" y="6" width="${w}" height="${h}" fill="${f}" stroke="#15171c" stroke-width="2.6"/>` + T(6 + w / 2, h + 26, a) + `<text x="${w + 14}" y="${h / 2 + 10}">${b}</text>`);
const figL = (d, et, h = 190) => svg(260, h, `<path d="${d}" fill="#cfe0ff" stroke="#15171c" stroke-width="2.6"/>` + et.map(([x, y, t]) => `<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`).join(''), 65);
export default {
  nr: 34, cap: 3, idx: 6, activ: 'patratele', video: false, teorie: { intro: [0, 1], regula: 2 },
  pregatire: { t: 'Ce trebuie să știi deja: pătratul unui număr', lectie: 5, p: [
    'Pătratul unui număr este numărul înmulțit cu el însuși: 7² = 7 · 7 = 49.',
    'Nu îl confunda cu dublul: 7² nu este 7 · 2 = 14.'],
    q: [['Cât este 5²?', '5 · 5 = 25.'], ['Cât este 10²?', '10 · 10 = 100.'], ['Care e mai mare: 3² sau 3 · 2?', '3² = 9, iar 3 · 2 = 6: 3² e mai mare.']], ok: 7 * 7 === 49 && 5 * 5 === 25 && 10 * 10 === 100 && 9 > 6 },
  rezolvate: [
    { t: 'Aria dreptunghiului', q: 'Un dreptunghi are 9 cm pe 5 cm. Câte pătrățele de 1 cm² îl acoperă?', f: fig(rect(180, 100, '9 cm', '5 cm')), s: [
      ['5 rânduri a câte 9 pătrățele', 'Fiecare pătrățel are latura de 1 cm.'],
      ['A = L · l = 9 · 5 = 45', 'Numărăm prin înmulțire.'],
      ['A = 45 cm²', 'Aria se măsoară în unități pătrate: cm².']], ok: 9 * 5 === 45 },
    { t: 'Aria pătratului', q: 'Un pătrat are latura de 7 m. Cât este aria lui?', s: [
      ['A = l · l = l²', 'La pătrat, lungimea și lățimea sunt egale.'],
      ['7 · 7 = 49', 'Nu 7 · 4 = 28: acela e perimetrul.'],
      ['A = 49 m²', 'Metri pătrați.']], ok: 7 * 7 === 49 && 7 * 4 === 28 },
    { t: 'Dimensiuni în unități diferite', q: 'O fâșie de covor are 2 m pe 40 cm. Cât este aria, în cm² și în m²?', s: [
      ['2 m = 200 cm', 'Întâi aducem dimensiunile la aceeași unitate.'],
      ['A = 200 · 40 = 8 000 cm²', 'Acum înmulțim.'],
      ['8 000 cm² = 0,8 m²', 'Pentru că 1 m² = 10 000 cm². Verificare: 2 · 0,4 = 0,8 m².']], ok: 200 * 40 === 8000 && 8000 / 10000 === 0.8 },
    { t: 'De ce 1 m² = 10 000 cm²', q: 'Câți centimetri pătrați are 3 m²?', s: [
      ['1 m² este un pătrat cu latura de 100 cm', 'Are 100 de rânduri a câte 100 de pătrățele de 1 cm².'],
      ['100 · 100 = 10 000; 1 m² = 10 000 cm²', 'Nu 100 cm²: la arii, fiecare treaptă înseamnă de 100 de ori.'],
      ['3 m² = 30 000 cm²', '3 · 10 000.']], ok: 3 * 10000 === 30000 },
    { t: 'O figură în formă de L', q: 'Calculează aria figurii (toate unghiurile sunt drepte).',
      f: fig(figL('M20 20H60V80H140V120H20Z', [[40, 14, '2 cm'], [80, 140, '6 cm'], [160, 105, '2 cm'], [84, 56, '3 cm']], 150)), s: [
      ['Tăiem figura în două dreptunghiuri', 'Jos: 6 cm pe 2 cm. Sus, deasupra lui: 2 cm pe 3 cm.'],
      ['6 · 2 = 12; 2 · 3 = 6', 'Aria fiecăruia, în cm².'],
      ['12 + 6 = 18 cm²', 'Aria figurii este suma. Dreptunghiul mare din jur, 6 · 5 = 30, ar număra și colțul gol.']], ok: 6 * 2 + 2 * 3 === 18 && 6 * 5 === 30 }],
  ex: [
    { n: 'Aria dreptunghiului', h: 'Aria numără pătrățelele: A = L · l. Perimetrul e altceva: 2 · (L + l). Vezi exercițiul rezolvat 1.', v: [
      { q: 'Calculează aria unui dreptunghi de 13 cm pe 6 cm.', tip: 'num', u: 'cm²', r: '78', z: '38', w: {
        '38': 'Ai calculat perimetrul, 2 · (13 + 6). Aria numără pătrățelele dinăuntru: 13 · 6 = 78 cm².',
        '19': 'Ai adunat lungimea și lățimea. Aria este produsul lor: 13 · 6 = 78 cm².' },
        s: [['A = L · l', '6 rânduri a câte 13 pătrățele.'], ['13 · 6 = 78', 'A = 78 cm².']], ok: 13 * 6 === 78 && 2 * (13 + 6) === 38 },
      { q: 'Calculează aria unui dreptunghi de 16 cm pe 5 cm.', tip: 'num', u: 'cm²', r: '80', z: '42', w: {
        '42': 'Ai calculat perimetrul, 2 · (16 + 5). Aria numără pătrățelele dinăuntru: 16 · 5 = 80 cm².',
        '21': 'Ai adunat lungimea și lățimea. Aria este produsul lor: 16 · 5 = 80 cm².' },
        s: [['A = L · l', '5 rânduri a câte 16 pătrățele.'], ['16 · 5 = 80', 'A = 80 cm².']], ok: 16 * 5 === 80 && 2 * (16 + 5) === 42 }] },
    { n: 'Aria pătratului', h: 'La pătrat, A = l · l. Nu înmulți cu 4: așa obții perimetrul. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Calculează aria unui pătrat cu latura de 11 m.', tip: 'num', u: 'm²', r: '121', z: '44', w: {
        '44': 'Ai calculat perimetrul, 4 · 11. Aria este latura înmulțită cu ea însăși: 11 · 11 = 121 m².',
        '22': 'Ai calculat 11 · 2, dublul laturii. Aria este 11 · 11 = 121 m².' },
        s: [['A = l · l', 'Latura înmulțită cu ea însăși.'], ['11 · 11 = 121', 'A = 121 m².']], ok: 11 * 11 === 121 },
      { q: 'Calculează aria unui pătrat cu latura de 12 m.', tip: 'num', u: 'm²', r: '144', z: '48', w: {
        '48': 'Ai calculat perimetrul, 4 · 12. Aria este latura înmulțită cu ea însăși: 12 · 12 = 144 m².',
        '24': 'Ai calculat 12 · 2, dublul laturii. Aria este 12 · 12 = 144 m².' },
        s: [['A = l · l', 'Latura înmulțită cu ea însăși.'], ['12 · 12 = 144', 'A = 144 m².']], ok: 12 * 12 === 144 }] },
    { n: 'Din perimetru, aria', h: 'Întâi latura pătratului: P : 4 (are patru laturi egale). Apoi aria: latura înmulțită cu ea însăși.', v: [
      { q: 'Un pătrat are perimetrul de 52 cm. Cât este aria lui?', tip: 'num', u: 'cm²', r: '169', z: '676', w: {
        '676': 'Ai împărțit perimetrul la 2 și ai luat 26 drept latură. Pătratul are 4 laturi egale: l = 52 : 4 = 13 cm, iar A = 13 · 13 = 169 cm².',
        '13': 'Aceasta e latura. Mai ai un pas: A = 13 · 13 = 169 cm².' },
        s: [['l = 52 : 4 = 13 cm', 'Patru laturi egale.'], ['A = 13 · 13 = 169', 'A = 169 cm².']], ok: 52 / 4 === 13 && 13 * 13 === 169 && 26 * 26 === 676 },
      { q: 'Un pătrat are perimetrul de 60 cm. Cât este aria lui?', tip: 'num', u: 'cm²', r: '225', z: '900', w: {
        '900': 'Ai împărțit perimetrul la 2 și ai luat 30 drept latură. Pătratul are 4 laturi egale: l = 60 : 4 = 15 cm, iar A = 15 · 15 = 225 cm².',
        '15': 'Aceasta e latura. Mai ai un pas: A = 15 · 15 = 225 cm².' },
        s: [['l = 60 : 4 = 15 cm', 'Patru laturi egale.'], ['A = 15 · 15 = 225', 'A = 225 cm².']], ok: 60 / 4 === 15 && 15 * 15 === 225 && 30 * 30 === 900 }] },
    { n: 'Transformarea ariilor', h: 'La arii, fiecare treaptă înseamnă de 100 de ori: 1 m² = 100 dm² = 10 000 cm². Vezi exercițiul rezolvat 4.', v: [
      { q: 'Transformă 4 m² în centimetri pătrați.', tip: 'num', u: 'cm²', r: '40000', z: '400', w: {
        '400': 'Ai înmulțit cu 100, ca la lungimi. Un metru pătrat are 100 de rânduri a câte 100 de pătrățele: 1 m² = 10 000 cm², deci 4 m² = 40 000 cm².',
        '4000': 'Ai înmulțit cu 1 000. La arii, de la m² la cm² sunt două trepte de câte 100: 4 · 10 000 = 40 000 cm².' },
        s: [['1 m² = 10 000 cm²', '100 · 100 de pătrățele.'], ['4 · 10 000 = 40 000', '4 m² = 40 000 cm².']], ok: 4 * 100 * 100 === 40000 },
      { q: 'Transformă 7 dm² în centimetri pătrați.', tip: 'num', u: 'cm²', r: '700', z: '70', w: {
        '70': 'Ai înmulțit cu 10, ca la lungimi. Un decimetru pătrat are 10 rânduri a câte 10 pătrățele: 1 dm² = 100 cm², deci 7 dm² = 700 cm².',
        '7000': 'Ai înmulțit cu 1 000. La arii, o treaptă înseamnă de 100 de ori: 7 · 100 = 700 cm².' },
        s: [['1 dm² = 100 cm²', '10 · 10 pătrățele.'], ['7 · 100 = 700', '7 dm² = 700 cm².']], ok: 7 * 10 * 10 === 700 }] },
    { n: 'Figura în formă de L', h: 'Taie figura în două dreptunghiuri, calculează aria fiecăruia și adună. Nu lua dreptunghiul mare din jur: are un colț în plus. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Calculează aria figurii (toate unghiurile sunt drepte).', f: figL('M20 20H80V100H180V160H20Z', [[50, 14, '3 cm'], [100, 180, '8 cm'], [200, 135, '3 cm'], [104, 64, '4 cm']]), tip: 'num', u: 'cm²', r: '36', z: '56', w: {
        '56': 'Ai calculat dreptunghiul mare din jur, 8 · 7. Figura nu are colțul din dreapta sus. Jos: 8 · 3 = 24; sus: 3 · 4 = 12; în total 36 cm².',
        '27': 'Ai adunat 8 · 3 cu 3, fără să înmulțești partea de sus. Sus e un dreptunghi de 3 cm pe 4 cm: 12 cm². În total 24 + 12 = 36 cm².' },
        s: [['Jos: 8 · 3 = 24', 'Dreptunghiul de jos, 8 cm pe 3 cm.'], ['Sus: 3 · 4 = 12', 'Dreptunghiul de deasupra, 3 cm pe 4 cm.'], ['24 + 12 = 36', 'Aria figurii: 36 cm².']], ok: 8 * 3 + 3 * 4 === 36 && 8 * 7 === 56 },
      { q: 'Calculează aria figurii (toate unghiurile sunt drepte).', f: figL('M20 40H100V100H220V140H20Z', [[60, 34, '4 cm'], [120, 160, '10 cm'], [240, 125, '2 cm'], [124, 76, '3 cm']]), tip: 'num', u: 'cm²', r: '32', z: '50', w: {
        '50': 'Ai calculat dreptunghiul mare din jur, 10 · 5. Figura nu are colțul din dreapta sus. Jos: 10 · 2 = 20; sus: 4 · 3 = 12; în total 32 cm².',
        '24': 'Ai adunat 10 · 2 cu 4, fără să înmulțești partea de sus. Sus e un dreptunghi de 4 cm pe 3 cm: 12 cm². În total 20 + 12 = 32 cm².' },
        s: [['Jos: 10 · 2 = 20', 'Dreptunghiul de jos, 10 cm pe 2 cm.'], ['Sus: 4 · 3 = 12', 'Dreptunghiul de deasupra, 4 cm pe 3 cm.'], ['20 + 12 = 32', 'Aria figurii: 32 cm².']], ok: 10 * 2 + 4 * 3 === 32 && 10 * 5 === 50 }] }
  ]
};
