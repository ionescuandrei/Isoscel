// Lecția 33, fără clip (video: false). Teoria și capcana vin din caiet (cap4.mjs, lecția 6); aici stau exercițiile.
// Formatul: vezi lectii/20–32. La 'num', r se scrie cu punct ('2.6'). Activitatea: „Scara unităților” (2,5 m, 47 cm, 1,2 km în oricare unitate).
// Numerele exercițiilor nu apar în caiet (cap4, lecția 6), în activitate sau în rezolvate.
import { svg, T, fig } from '../../../../fise/caiet-clasa-5/motor.mjs';
const eq = (a, b) => Math.abs(a - b) < 1e-9;
const rect = (w, h, a, b, f = '#cfe0ff') => svg(w + 80, h + 34, `<rect x="6" y="6" width="${w}" height="${h}" fill="${f}" stroke="#15171c" stroke-width="2.6"/>` + T(6 + w / 2, h + 26, a) + `<text x="${w + 14}" y="${h / 2 + 10}">${b}</text>`);
export default {
  nr: 33, cap: 3, idx: 5, activ: 'scara', video: false, teorie: { intro: [0, 1], regula: 2 },
  pregatire: { t: 'Ce trebuie să știi deja: înmulțirea și împărțirea cu 10, 100, 1 000', lectie: 23, p: [
    'Când înmulțești cu 10, 100, 1 000, muți virgula spre **dreapta** cu atâtea locuri câte zerouri sunt: 3,47 · 100 = 347.',
    'Când împarți, o muți spre **stânga**: 36,2 : 100 = 0,362. Dacă se termină cifrele, completezi cu zerouri.'],
    q: [['Cât face 1,8 · 10?', '18.'], ['Cât face 64 : 100?', '0,64.'], ['Cât face 0,5 · 1 000?', '500.']], ok: eq(1.8 * 10, 18) && eq(64 / 100, 0.64) && eq(0.5 * 1000, 500) && eq(3.47 * 100, 347) && eq(36.2 / 100, 0.362) },
  rezolvate: [
    { t: 'Spre unități mai mici', q: 'Transformă 5,6 m în centimetri.', s: [
      ['m → dm → cm: două trepte', 'Cobori pe scară, spre unități mai mici.'],
      ['Înmulțești cu 100', 'La fiecare treaptă, de 10 ori: 10 · 10 = 100.'],
      ['5,6 · 100 = 560; 5,6 m = 560 cm', 'Virgula se mută cu două locuri spre dreapta.']], ok: eq(5.6 * 100, 560) },
    { t: 'Spre unități mai mari', q: 'Transformă 830 m în kilometri.', s: [
      ['m → dam → hm → km: trei trepte', 'Urci pe scară, spre unități mai mari.'],
      ['Împarți la 1 000', '10 · 10 · 10 = 1 000.'],
      ['830 : 1 000 = 0,83; 830 m = 0,83 km', 'Virgula se mută cu trei locuri spre stânga.']], ok: eq(830 / 1000, 0.83) },
    { t: 'Adunăm doar unități la fel', q: 'Calculează 3 m + 45 cm, în centimetri.', s: [
      ['3 m = 300 cm', 'Aducem totul la aceeași unitate.'],
      ['300 cm + 45 cm = 345 cm', 'Acum putem aduna.'],
      ['Nu 48', 'Metrii și centimetrii nu se adună direct, ca mere cu pere.']], ok: 3 * 100 + 45 === 345 },
    { t: 'Perimetrul dreptunghiului', q: 'Un dreptunghi are lungimea de 14 m și lățimea de 9,5 m. Cât este perimetrul?', f: fig(rect(168, 114, '14 m', '9,5 m')), s: [
      ['P = 2 · (L + l)', 'Două lungimi și două lățimi.'],
      ['14 + 9,5 = 23,5', 'O lungime și o lățime: jumătate din drum.'],
      ['2 · 23,5 = 47; P = 47 m', 'Turul complet.']], ok: eq(2 * (14 + 9.5), 47) },
    { t: 'Lățimea din perimetru', q: 'Un dreptunghi are perimetrul de 40 cm și lungimea de 13 cm. Cât este lățimea?', s: [
      ['L + l = 40 : 2 = 20 cm', 'Jumătate din perimetru este o lungime plus o lățime.'],
      ['l = 20 − 13 = 7 cm', 'Scădem lungimea.'],
      ['Verificare: 2 · (13 + 7) = 40', 'Lățimea este 7 cm.']], ok: 2 * (13 + 7) === 40 }],
  ex: [
    { n: 'Spre unități mai mici', h: 'De la m la cm sunt două trepte: înmulțești cu 100, adică muți virgula cu două locuri spre dreapta. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Transformă 7,3 m în centimetri.', tip: 'num', u: 'cm', r: '730', z: '73', w: {
        '73': 'Ai coborât doar o treaptă (până la dm). De la m la cm sunt două trepte: 7,3 · 100 = 730 cm.',
        '7300': 'Ai coborât trei trepte (până la mm). De la m la cm sunt două: 7,3 · 100 = 730 cm.',
        '0.073': 'Ai împărțit în loc să înmulțești. Centimetrul e mai mic, deci sunt mai mulți: 7,3 · 100 = 730 cm.' },
        s: [['m → cm: două trepte', 'Înmulțim cu 100.'], ['7,3 · 100 = 730', '7,3 m = 730 cm.']], ok: eq(7.3 * 100, 730) },
      { q: 'Transformă 0,85 m în centimetri.', tip: 'num', u: 'cm', r: '85', z: '8.5', w: {
        '8.5': 'Ai coborât doar o treaptă (până la dm). De la m la cm sunt două trepte: 0,85 · 100 = 85 cm.',
        '850': 'Ai coborât trei trepte (până la mm). De la m la cm sunt două: 0,85 · 100 = 85 cm.',
        '0.0085': 'Ai împărțit în loc să înmulțești. Centimetrul e mai mic, deci sunt mai mulți: 0,85 · 100 = 85 cm.' },
        s: [['m → cm: două trepte', 'Înmulțim cu 100.'], ['0,85 · 100 = 85', '0,85 m = 85 cm.']], ok: eq(0.85 * 100, 85) }] },
    { n: 'Spre unități mai mari', h: 'De la m la km sunt trei trepte în sus: împarți la 1 000, adică muți virgula cu trei locuri spre stânga. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Transformă 2 600 m în kilometri.', tip: 'num', u: 'km', r: '2.6', z: '26', w: {
        '26': 'Ai împărțit doar la 100. De la m la km sunt trei trepte: 2 600 : 1 000 = 2,6 km.',
        '260': 'Ai împărțit doar la 10. De la m la km sunt trei trepte: 2 600 : 1 000 = 2,6 km.',
        '2600000': 'Ai înmulțit în loc să împarți. Kilometrul e mai mare, deci sunt mai puțini: 2 600 : 1 000 = 2,6 km.' },
        s: [['m → km: trei trepte în sus', 'Împărțim la 1 000.'], ['2 600 : 1 000 = 2,6', '2 600 m = 2,6 km.']], ok: eq(2600 / 1000, 2.6) },
      { q: 'Transformă 540 m în kilometri.', tip: 'num', u: 'km', r: '0.54', z: '5.4', w: {
        '5.4': 'Ai împărțit doar la 100. De la m la km sunt trei trepte: 540 : 1 000 = 0,54 km.',
        '54': 'Ai împărțit doar la 10. De la m la km sunt trei trepte: 540 : 1 000 = 0,54 km.',
        '540000': 'Ai înmulțit în loc să împarți. Kilometrul e mai mare, deci sunt mai puțini: 540 : 1 000 = 0,54 km.' },
        s: [['m → km: trei trepte în sus', 'Împărțim la 1 000.'], ['540 : 1 000 = 0,54', '540 m = 0,54 km.']], ok: eq(540 / 1000, 0.54) }] },
    { n: 'Doar unitățile la fel se adună', h: 'Întâi aduci totul în aceeași unitate, apoi aduni. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Calculează 4 m + 25 cm. Scrie rezultatul în centimetri.', tip: 'num', u: 'cm', r: '425', z: '29', w: {
        '29': 'Ai adunat 4 cu 25, dar unul înseamnă metri, celălalt centimetri. 4 m = 400 cm, deci 400 + 25 = 425 cm.',
        '4.25': 'Acesta e rezultatul în metri. Întrebarea cere centimetri: 4,25 m = 425 cm.',
        '65': 'Ai socotit 4 m = 40 cm. Un metru are 100 cm: 4 m = 400 cm, iar 400 + 25 = 425 cm.' },
        s: [['4 m = 400 cm', 'Aducem la centimetri.'], ['400 + 25 = 425', '4 m + 25 cm = 425 cm.']], ok: 4 * 100 + 25 === 425 },
      { q: 'Calculează 1 m + 8 dm. Scrie rezultatul în centimetri.', tip: 'num', u: 'cm', r: '180', z: '9', w: {
        '9': 'Ai adunat 1 cu 8, dar unul înseamnă metri, celălalt decimetri. 1 m = 100 cm și 8 dm = 80 cm: 100 + 80 = 180 cm.',
        '18': 'Acesta e rezultatul în decimetri. Întrebarea cere centimetri: 18 dm = 180 cm.',
        '108': 'Ai socotit 8 dm = 8 cm. Un decimetru are 10 cm: 8 dm = 80 cm, deci 100 + 80 = 180 cm.' },
        s: [['1 m = 100 cm; 8 dm = 80 cm', 'Aducem la centimetri.'], ['100 + 80 = 180', '1 m + 8 dm = 180 cm.']], ok: 100 + 8 * 10 === 180 }] },
    { n: 'Perimetrul dreptunghiului', h: 'P = 2 · (L + l): întâi aduni lungimea și lățimea, apoi dublezi. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Calculează perimetrul dreptunghiului.', f: rect(180, 112, '12 cm', '7,5 cm'), tip: 'num', u: 'cm', r: '39', z: '19.5', w: {
        '19.5': 'Ai adunat doar o lungime și o lățime: jumătate din tur. Dreptunghiul are două lungimi și două lățimi: 2 · 19,5 = 39 cm.',
        '90': 'Ai înmulțit lungimea cu lățimea. Perimetrul este lungimea marginii, adică suma laturilor: 2 · (12 + 7,5) = 39 cm.',
        '31.5': 'Ai dublat doar lungimea și ai uitat a doua lățime: 2 · 12 + 7,5. P = 12 + 7,5 + 12 + 7,5 = 39 cm.' },
        s: [['12 + 7,5 = 19,5', 'O lungime și o lățime.'], ['2 · 19,5 = 39', 'P = 39 cm.']], ok: eq(2 * (12 + 7.5), 39) && eq(12 * 7.5, 90) },
      { q: 'Calculează perimetrul dreptunghiului.', f: rect(192, 66, '16 cm', '5,5 cm'), tip: 'num', u: 'cm', r: '43', z: '21.5', w: {
        '21.5': 'Ai adunat doar o lungime și o lățime: jumătate din tur. Dreptunghiul are două lungimi și două lățimi: 2 · 21,5 = 43 cm.',
        '88': 'Ai înmulțit lungimea cu lățimea. Perimetrul este lungimea marginii, adică suma laturilor: 2 · (16 + 5,5) = 43 cm.',
        '27': 'Ai dublat doar lățimea și ai uitat a doua lungime: 16 + 2 · 5,5. P = 16 + 5,5 + 16 + 5,5 = 43 cm.' },
        s: [['16 + 5,5 = 21,5', 'O lungime și o lățime.'], ['2 · 21,5 = 43', 'P = 43 cm.']], ok: eq(2 * (16 + 5.5), 43) && eq(16 * 5.5, 88) && eq(16 + 2 * 5.5, 27) }] },
    { n: 'Lățimea din perimetru', h: 'Jumătate din perimetru este L + l. Din ea scazi lungimea. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Un dreptunghi are perimetrul de 46 cm și lungimea de 15 cm. Cât este lățimea?', tip: 'num', u: 'cm', r: '8', z: '31', w: {
        '31': 'Ai scăzut lungimea din tot perimetrul, dar perimetrul are două lungimi. Întâi 46 : 2 = 23 (L + l), apoi 23 − 15 = 8 cm.',
        '15.5': 'Ai scăzut o singură lungime și ai împărțit apoi la 2. Perimetrul are două lungimi: 46 : 2 = 23, iar 23 − 15 = 8 cm.' },
        s: [['L + l = 46 : 2 = 23', 'Jumătate din perimetru.'], ['l = 23 − 15 = 8', 'Lățimea: 8 cm. Verificare: 2 · (15 + 8) = 46.']], ok: 2 * (15 + 8) === 46 && (46 - 15) / 2 === 15.5 },
      { q: 'Un dreptunghi are perimetrul de 62 cm și lungimea de 19 cm. Cât este lățimea?', tip: 'num', u: 'cm', r: '12', z: '43', w: {
        '43': 'Ai scăzut lungimea din tot perimetrul, dar perimetrul are două lungimi. Întâi 62 : 2 = 31 (L + l), apoi 31 − 19 = 12 cm.',
        '21.5': 'Ai scăzut o singură lungime și ai împărțit apoi la 2. Perimetrul are două lungimi: 62 : 2 = 31, iar 31 − 19 = 12 cm.' },
        s: [['L + l = 62 : 2 = 31', 'Jumătate din perimetru.'], ['l = 31 − 19 = 12', 'Lățimea: 12 cm. Verificare: 2 · (19 + 12) = 62.']], ok: 2 * (19 + 12) === 62 && (62 - 19) / 2 === 21.5 }] }
  ]
};
