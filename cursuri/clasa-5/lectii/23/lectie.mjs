// Lecția 23, fără clip (video: false). Teoria și capcana vin din caiet (cap3.mjs, lecția 4); aici stau exercițiile.
// Formatul: vezi lectii/20. Activitatea: virgula rătăcită (27 · 14 = 378, cu zecimale diferite).
const eq = (a, b) => Math.abs(a - b) < 1e-9;
export default {
  nr: 23, cap: 2, idx: 3, activ: 'virgula', video: false, teorie: { intro: [1], regula: 0 },
  pregatire: { t: 'Ce trebuie să știi deja: înmulțirea fracțiilor', lectie: 18, p: [
    'Fracțiile se înmulțesc sus cu sus și jos cu jos: {3/10} · {7/100} = {21/1000}.',
    'Când înmulțești 10 cu 100, zerourile se adună: un zero și încă două fac trei zerouri, 1 000.'],
    q: [['Cât este {4/10} · {2/10}?', '{8/100}.'], ['Cât este 10 · 1 000?', '10 000: un zero și încă trei fac patru zerouri.'], ['Cât este 25 · 4?', '100.']],
    ok: 3 * 7 === 21 && 10 * 100 === 1000 && 4 * 2 === 8 && 10 * 10 === 100 && 10 * 1000 === 10000 && 25 * 4 === 100 },
  rezolvate: [
    { t: 'Numărăm zecimalele', q: 'Calculează 2,3 · 0,6.', s: [
      ['23 · 6 = 138', 'Înmulțim ca și cum nu ar fi virgule.'],
      ['1 + 1 = 2 zecimale', '2,3 are o zecimală, iar 0,6 are una.'],
      ['2,3 · 0,6 = 1,38', 'Despărțim două cifre de la dreapta. Verificare: 0,6 e mai mic decât 1, deci rezultatul e mai mic decât 2,3.']], ok: 23 * 6 === 138 && eq(2.3 * 0.6, 1.38) },
    { t: 'Completăm cu zerouri', q: 'Calculează 0,04 · 0,3.', s: [
      ['4 · 3 = 12', 'Înmulțim fără virgule.'],
      ['2 + 1 = 3 zecimale', '0,04 are două zecimale, iar 0,3 are una.'],
      ['0,04 · 0,3 = 0,012', '12 are doar două cifre: punem un zero în față, ca să avem trei zecimale.']], ok: 4 * 3 === 12 && eq(0.04 * 0.3, 0.012) },
    { t: 'Cu 10, 100, 1 000', q: 'Calculează 0,58 · 100 și 6,2 · 1 000.', s: [
      ['0,58 · 100 = 58', '100 are două zerouri: virgula se mută două locuri la dreapta.'],
      ['6,2 · 1 000 = 6 200', 'Trei locuri: după 2 se termină cifrele, deci completăm cu două zerouri.'],
      ['Ambele rezultate sunt mai mari', 'Înmulțirea cu 10, 100, 1 000 mărește orice număr diferit de 0.']], ok: eq(0.58 * 100, 58) && eq(6.2 * 1000, 6200) },
    { t: 'Un preț', q: 'Un metru de panglică costă 3,40 lei. Cât costă 1,5 m?', s: [
      ['3,4 · 1,5', 'Prețul unui metru ori numărul de metri.'],
      ['34 · 15 = 510', 'Înmulțim fără virgule.'],
      ['1 + 1 = 2 zecimale: 5,10', 'Costă 5,10 lei, adică 5 lei și 10 bani.']], ok: 34 * 15 === 510 && eq(3.4 * 1.5, 5.1) },
    { t: 'Procentul', q: 'Cât este 15% din 80?', s: [
      ['15% = {15/100} = 0,15', 'Procentul înseamnă sutimi.'],
      ['0,15 · 80 = 12', '15 · 80 = 1 200; două zecimale: 12,00 = 12.'],
      ['15% din 80 este 12', 'Verificare: 10% din 80 este 8, iar 5% este jumătate din atât, 4. 8 + 4 = 12.']], ok: 15 * 80 === 1200 && eq(0.15 * 80, 12) && eq(0.1 * 80 + 0.05 * 80, 12) }],
  ex: [
    { n: 'Cu 10, 100, 1 000', h: 'Muți virgula spre dreapta cu atâtea locuri câte zerouri are 10, 100 sau 1 000. Dacă se termină cifrele, completezi cu zerouri. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Calculează: 0,75 · 10.', tip: 'num', r: '7.5', z: '0.75', w: {
        '0.75': 'Ai pus doar un zero la coadă, dar 0,750 = 0,75: zerourile de la coada zecimalelor nu schimbă valoarea. Muți virgula un loc la dreapta: 7,5.',
        '75': 'Ai mutat virgula două locuri. 10 are un singur zero: 7,5.' },
        s: [['10 are un zero', 'Virgula se mută un loc la dreapta.'], ['0,75 · 10 = 7,5', 'Numărul a crescut de 10 ori.']], ok: eq(0.75 * 10, 7.5) },
      { q: 'Calculează: 3,8 · 100.', tip: 'num', r: '380', z: '3.8', w: {
        '3.8': 'Ai pus zerouri la coadă, după virgulă: 3,800 = 3,8, valoarea nu s-a schimbat. Muți virgula două locuri la dreapta: 380.',
        '38': 'Ai mutat virgula un singur loc. 100 are două zerouri: după 8 completezi cu un zero, 380.' },
        s: [['100 are două zerouri', 'Virgula se mută două locuri la dreapta.'], ['3,8 → 38 → 380', 'După 8 se termină cifrele: completăm cu un zero.'], ['3,8 · 100 = 380', 'Numărul a crescut de 100 de ori.']], ok: eq(3.8 * 100, 380) }] },
    { n: 'Zecimală ori număr natural', h: 'Înmulțești fără virgulă, apoi desparți atâtea zecimale câte are factorul zecimal. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Calculează: 1,6 · 3.', tip: 'num', r: '4.8', z: '48', w: {
        '48': 'Ai uitat virgula. 1,6 are o zecimală, deci și rezultatul are una: 4,8.',
        '3.18': 'Ai înmulțit separat 1 · 3 și 6 · 3. Calculează 16 · 3 = 48, apoi pune o zecimală: 4,8.' },
        s: [['16 · 3 = 48', 'Fără virgulă.'], ['O zecimală: 4,8', '1,6 are o zecimală, 3 nu are niciuna. Verificare: 1,6 + 1,6 + 1,6 = 4,8.']], ok: 16 * 3 === 48 && eq(1.6 * 3, 4.8) },
      { q: 'Calculează: 0,45 · 6.', tip: 'num', r: '2.7', z: '27', w: {
        '27': 'Ai pus o singură zecimală: 27,0 = 27. 45 · 6 = 270, iar 0,45 are **două** zecimale: 2,70 = 2,7.',
        '270': 'Ai uitat virgula. 45 · 6 = 270, iar 0,45 are două zecimale: 2,70 = 2,7.' },
        s: [['45 · 6 = 270', 'Fără virgulă.'], ['Două zecimale: 2,70', '0,45 are două zecimale.'], ['2,70 = 2,7', 'Zeroul de la coadă se poate lăsa deoparte.']], ok: 45 * 6 === 270 && eq(0.45 * 6, 2.7) }] },
    { n: 'Zecimală ori zecimală', h: 'Numeri zecimalele ambilor factori și le aduni. Dacă rezultatul are prea puține cifre, completezi cu zerouri în față. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Calculează: 0,9 · 0,6.', tip: 'num', r: '0.54', z: '5.4', w: {
        '5.4': 'Ai pus o singură zecimală. Fiecare factor are una: 1 + 1 = 2, deci 0,54. Verificare: ambii factori sunt mai mici decât 1, deci rezultatul e mai mic decât 1.',
        '0.054': 'Ai pus trei zecimale, dar factorii au doar 1 + 1 = 2: 0,54.' },
        s: [['9 · 6 = 54', 'Fără virgule.'], ['1 + 1 = 2 zecimale', 'Fiecare factor are o zecimală.'], ['0,9 · 0,6 = 0,54', 'Mai mic decât 1, cum trebuia.']], ok: 9 * 6 === 54 && eq(0.9 * 0.6, 0.54) },
      { q: 'Calculează: 0,05 · 0,8.', tip: 'num', r: '0.04', z: '0.4', w: {
        '0.4': '5 · 8 = 40, iar zecimale sunt 2 + 1 = 3: 0,040 = 0,04.',
        '0.004': '5 · 8 = 40 are două cifre: cu trei zecimale scrii 0,040, adică 0,04.' },
        s: [['5 · 8 = 40', 'Fără virgule.'], ['2 + 1 = 3 zecimale: 0,040', '0,05 are două zecimale, 0,8 are una. Completăm cu un zero în față.'], ['0,040 = 0,04', 'Zeroul de la coadă se poate lăsa deoparte.']], ok: 5 * 8 === 40 && eq(0.05 * 0.8, 0.04) }] },
    { n: 'Nu înmulți pe bucăți', h: 'Nu înmulți separat întregii și zecimalele. Înmulțește numerele fără virgulă, apoi pune virgula după numărul total de zecimale. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Calculează: 2,5 · 1,2.', tip: 'num', r: '3', z: '2.1', w: {
        '2.1': 'Nu poți înmulți separat întregii (2 · 1) și zecimalele (0,5 · 0,2). Calculează 25 · 12 = 300 și pune două zecimale: 3,00 = 3.',
        '30': 'Ai pus o singură zecimală. Factorii au 1 + 1 = 2: 3,00 = 3.' },
        s: [['25 · 12 = 300', 'Fără virgule.'], ['1 + 1 = 2 zecimale: 3,00', 'Fiecare factor are o zecimală.'], ['2,5 · 1,2 = 3', 'Estimare: 2,5 · 1 = 2,5 și 2,5 · 2 = 5, deci rezultatul e între 2,5 și 5.']], ok: 25 * 12 === 300 && eq(2.5 * 1.2, 3) },
      { q: 'Calculează: 1,4 · 3,5.', tip: 'num', r: '4.9', z: '3.2', w: {
        '3.2': 'Nu poți înmulți separat întregii (1 · 3) și zecimalele (0,4 · 0,5). Calculează 14 · 35 = 490 și pune două zecimale: 4,90 = 4,9.',
        '49': 'Ai pus o singură zecimală. Factorii au 1 + 1 = 2: 4,90 = 4,9.' },
        s: [['14 · 35 = 490', 'Fără virgule.'], ['1 + 1 = 2 zecimale: 4,90', 'Fiecare factor are o zecimală.'], ['1,4 · 3,5 = 4,9', 'Estimare: 1 · 3,5 = 3,5 și 2 · 3,5 = 7, deci rezultatul e între 3,5 și 7.']], ok: 14 * 35 === 490 && eq(1.4 * 3.5, 4.9) }] },
    { n: 'Procente', h: 'p% înseamnă {p/100}. Scrii procentul cu virgulă și îl înmulțești cu numărul. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Cât este 20% din 45?', tip: 'num', r: '9', z: '900', w: {
        '900': '20 · 45 = 900 este de 100 de ori prea mult: 20% = {20/100} = 0,2, deci 0,2 · 45 = 9.',
        '25': 'Ai scăzut 45 − 20. Procentul este o parte din număr: 20% = 0,2, iar 0,2 · 45 = 9.' },
        s: [['20% = {20/100} = 0,2', 'Procentul înseamnă sutimi.'], ['0,2 · 45 = 9', '2 · 45 = 90; o zecimală: 9,0 = 9.'], ['20% din 45 este 9', 'Verificare: 10% din 45 este 4,5; de două ori atât, 9.']], ok: eq(0.2 * 45, 9) && 2 * 45 === 90 },
      { q: 'Cât este 35% din 40?', tip: 'num', r: '14', z: '1400', w: {
        '1400': '35 · 40 = 1 400 este de 100 de ori prea mult: 35% = 0,35, deci 0,35 · 40 = 14,00 = 14.',
        '5': 'Ai scăzut 40 − 35. Procentul este o parte din număr: 35% = 0,35, iar 0,35 · 40 = 14.' },
        s: [['35% = {35/100} = 0,35', 'Procentul înseamnă sutimi.'], ['0,35 · 40 = 14', '35 · 40 = 1 400; două zecimale: 14,00 = 14.'], ['35% din 40 este 14', 'Verificare: 10% din 40 este 4; 30% este 12, iar 5% este 2. 12 + 2 = 14.']], ok: 35 * 40 === 1400 && eq(0.35 * 40, 14) }] }
  ]
};
