// Lecția 21, fără clip (video: false). Teoria și capcana vin din caiet (cap3.mjs, lecția 2); aici stau exercițiile.
// Formatul: vezi lectii/20. Activitatea: comparăm cifră cu cifră, după ce completăm cu zerouri.
const eq = (a, b) => Math.abs(a - b) < 1e-9;
export default {
  nr: 21, cap: 2, idx: 1, activ: 'compara', video: false, teorie: { intro: [1], regula: 0 },
  pregatire: { t: 'Ce trebuie să știi deja: rotunjirea numerelor naturale', lectie: 1, p: [
    'Ca să rotunjești, te uiți la **prima cifră pe care o tai**: de la 5 în sus, ultima cifră păstrată crește cu 1; sub 5, rămâne cum este.',
    '5 371 rotunjit la sute: păstrăm 53 de sute, prima cifră tăiată este 7, deci 5 400.'],
    q: [['Rotunjește 2 648 la zeci.', '2 650: prima cifră tăiată este 8.'], ['Rotunjește 7 149 la sute.', '7 100: prima cifră tăiată este 4.'], ['Rotunjește 3 961 la sute.', '4 000: prima cifră tăiată este 6, iar 39 de sute devin 40 de sute.']],
    ok: Math.round(5371 / 100) * 100 === 5400 && Math.round(2648 / 10) * 10 === 2650 && Math.round(7149 / 100) * 100 === 7100 && Math.round(3961 / 100) * 100 === 4000 },
  rezolvate: [
    { t: 'Comparăm la zecimi', q: 'Compară 4,7 și 4,65.', s: [
      ['4 = 4', 'Părțile întregi sunt egale: trecem la zecimi.'],
      ['4,70 și 4,65', 'Completăm cu un zero la coadă, ca amândouă să aibă două zecimale.'],
      ['7 > 6, deci 4,7 > 4,65', 'Prima diferență e la zecimi. Nu contează că 4,65 are mai multe cifre.']], ok: 4.7 > 4.65 },
    { t: 'Ordonăm', q: 'Ordonează crescător: 0,6; 0,06; 0,66; 0,606.', s: [
      ['0,600; 0,060; 0,660; 0,606', 'Completăm cu zerouri, ca toate să aibă trei zecimale.'],
      ['60 < 600 < 606 < 660', 'Acum comparăm miimile ca pe niște numere naturale.'],
      ['0,06 < 0,6 < 0,606 < 0,66', 'Scriem numerele cum erau la început.']], ok: 0.06 < 0.6 && 0.6 < 0.606 && 0.606 < 0.66 },
    { t: 'Rotunjim', q: 'Rotunjește 5,348 la zecimi și la sutimi.', s: [
      ['La zecimi: păstrăm 5,3; prima cifră tăiată este 4', '4 < 5: zecimile rămân cum sunt. 5,348 ≈ 5,3.'],
      ['La sutimi: păstrăm 5,34; prima cifră tăiată este 8', '8 ≥ 5: sutimile cresc cu 1. 5,348 ≈ 5,35.'],
      ['Cifrele tăiate dispar', 'După virgulă nu le înlocuim cu zerouri: scriem 5,3, nu 5,300.']], ok: Math.round(5348 / 100) / 10 === 5.3 && Math.round(5348 / 10) / 100 === 5.35 },
    { t: 'Rotunjirea care trece peste 9', q: 'Rotunjește 2,97 la zecimi.', s: [
      ['Păstrăm 2,9; prima cifră tăiată este 7', '7 ≥ 5: zecimile cresc cu 1.'],
      ['9 zecimi + 1 zecime = 10 zecimi = 1 întreg', 'Zecimile trec peste 9: se face un întreg în plus.'],
      ['2,97 ≈ 3,0', 'Scriem 3,0: zeroul arată că am rotunjit la zecimi.']], ok: Math.round(297 / 10) / 10 === 3 },
    { t: 'Un număr între două', q: 'Scrie trei numere cuprinse între 1,7 și 1,8.', s: [
      ['1,70 și 1,80', 'Adăugăm un zero la coadă la amândouă.'],
      ['1,71; 1,75; 1,79', 'Între 70 și 80 de sutimi sunt multe sutimi.'],
      ['Și 1,701 sau 1,7999', 'Putem adăuga zecimale oricât: între două fracții zecimale diferite există mereu altele.']], ok: 1.7 < 1.71 && 1.75 < 1.79 && 1.79 < 1.8 && 1.7 < 1.701 && 1.7999 < 1.8 }],
  ex: [
    { n: 'Comparăm', h: 'Completează cu zerouri la coadă, ca să aibă la fel de multe zecimale, apoi compară cifră cu cifră. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Compară: 0,8 … 0,75.', tip: 'alege', o: ['<', '=', '>'], r: '>', z: '<', w: {
        '<': '75 pare mai mare decât 8, dar după virgulă contează locul. Completează: 0,80 și 0,75. La zecimi, 8 > 7.',
        '=': 'Numerele sunt diferite: 0,80 și 0,75 au zecimi diferite.' },
        s: [['0,80 și 0,75', 'Completăm cu un zero la coadă.'], ['0 = 0; la zecimi, 8 > 7', 'Prima diferență e la zecimi.'], ['0,8 > 0,75', 'Rezultatul.']], ok: 0.8 > 0.75 },
      { q: 'Compară: 3,09 … 3,1.', tip: 'alege', o: ['<', '=', '>'], r: '<', z: '>', w: {
        '>': '09 pare mai mare decât 1, dar compară pe locuri: 3,09 și 3,10. La zecimi, 0 < 1.',
        '=': 'Numerele sunt diferite: 3,09 și 3,10 au zecimi diferite.' },
        s: [['3,09 și 3,10', 'Completăm cu un zero la coadă.'], ['3 = 3; la zecimi, 0 < 1', 'Prima diferență e la zecimi.'], ['3,09 < 3,1', 'Rezultatul.']], ok: 3.09 < 3.1 }] },
    { n: 'Zerourile', h: 'Zerourile de la coada zecimalelor nu schimbă valoarea. Un zero între virgulă și celelalte cifre le mută pe locuri mai mici. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Compară: 9,60 … 9,6.', tip: 'alege', o: ['<', '=', '>'], r: '=', z: '>', w: {
        '>': 'Zeroul de la coadă nu schimbă valoarea: 9,60 = {960/100} = {96/10} = 9,6.',
        '<': 'Zeroul de la coadă nu schimbă valoarea: 9,60 și 9,6 au amândouă 6 zecimi și nicio sutime.' },
        s: [['9,60 și 9,60', 'Completăm 9,6 cu un zero la coadă.'], ['Toate cifrele sunt la fel', 'Nu găsim nicio diferență.'], ['9,60 = 9,6', 'Sunt același număr, scris în două feluri.']], ok: eq(9.60, 9.6) },
      { q: 'Compară: 2,05 … 2,5.', tip: 'alege', o: ['<', '=', '>'], r: '<', z: '=', w: {
        '=': 'Zeroul dintre virgulă și 5 contează: 2,05 are 0 zecimi și 5 sutimi, iar 2,5 are 5 zecimi. 2,05 < 2,50.',
        '>': 'Compară pe locuri: 2,05 și 2,50. La zecimi, 0 < 5.' },
        s: [['2,05 și 2,50', 'Completăm cu un zero la coadă.'], ['2 = 2; la zecimi, 0 < 5', 'Prima diferență e la zecimi.'], ['2,05 < 2,5', 'Cinci sutimi sunt mai puțin decât cinci zecimi.']], ok: 2.05 < 2.5 }] },
    { n: 'Cel mai mic, cel mai mare', h: 'Completează toate numerele cu zerouri până au la fel de multe zecimale, apoi compară-le ca pe numere naturale. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Care este cel mai mic număr: 0,5; 0,45; 0,405; 0,54?', tip: 'alege', o: ['0,5', '0,45', '0,405', '0,54'], r: '0,405', z: '0,5', w: {
        '0,5': '0,5 are cele mai puține cifre, dar asta nu îl face cel mai mic. Completează: 0,500; 0,450; 0,405; 0,540.',
        '0,45': 'Compară 0,450 cu 0,405: la sutimi, 5 > 0, deci 0,45 e mai mare.',
        '0,54': '0,540 este chiar cel mai mare dintre ele.' },
        s: [['0,500; 0,450; 0,405; 0,540', 'Completăm cu zerouri până la trei zecimale.'], ['405 < 450 < 500 < 540', 'Comparăm miimile.'], ['Cel mai mic: 0,405', 'Scris cum era la început.']], ok: Math.min(0.5, 0.45, 0.405, 0.54) === 0.405 },
      { q: 'Care este cel mai mare număr: 2,3; 2,29; 2,301; 2,03?', tip: 'alege', o: ['2,3', '2,29', '2,301', '2,03'], r: '2,301', z: '2,29', w: {
        '2,29': '29 pare mult, dar compară pe locuri: 2,290 < 2,300, pentru că la zecimi 2 < 3.',
        '2,3': 'Compară 2,300 cu 2,301: la miimi, 0 < 1, deci 2,301 e mai mare.',
        '2,03': '2,030 este chiar cel mai mic dintre ele.' },
        s: [['2,300; 2,290; 2,301; 2,030', 'Completăm cu zerouri până la trei zecimale.'], ['2 030 < 2 290 < 2 300 < 2 301', 'Comparăm ca pe numere naturale.'], ['Cel mai mare: 2,301', 'Scris cum era la început.']], ok: Math.max(2.3, 2.29, 2.301, 2.03) === 2.301 }] },
    { n: 'Rotunjim', h: 'Păstrezi cifrele până la locul cerut și te uiți la prima cifră tăiată: de la 5 în sus, ultima cifră păstrată crește cu 1. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Rotunjește 8,462 la zecimi.', tip: 'num', r: '8.5', z: '8.4', w: {
        '8.4': 'Prima cifră tăiată este 6. Cum 6 ≥ 5, zecimile cresc cu 1: 8,5.',
        '8.46': 'Aceasta este rotunjirea la sutimi. La zecimi păstrezi o singură cifră după virgulă.',
        '8': 'Aceasta este rotunjirea la unități. La zecimi păstrezi o cifră după virgulă.' },
        s: [['Păstrăm 8,4; prima cifră tăiată: 6', 'La zecimi păstrăm o cifră după virgulă.'], ['6 ≥ 5: în sus', 'Zecimile cresc cu 1: 4 devine 5.'], ['8,462 ≈ 8,5', 'Cifrele tăiate dispar.']], ok: Math.round(8462 / 100) / 10 === 8.5 },
      { q: 'Rotunjește 12,735 la sutimi.', tip: 'num', r: '12.74', z: '12.73', w: {
        '12.73': 'Prima cifră tăiată este 5. De la 5 în sus, sutimile cresc cu 1: 12,74.',
        '12.7': 'Aceasta este rotunjirea la zecimi. La sutimi păstrezi două cifre după virgulă.',
        '13': 'Aceasta este rotunjirea la unități. La sutimi păstrezi două cifre după virgulă.' },
        s: [['Păstrăm 12,73; prima cifră tăiată: 5', 'La sutimi păstrăm două cifre după virgulă.'], ['5 ≥ 5: în sus', 'Sutimile cresc cu 1: 3 devine 4.'], ['12,735 ≈ 12,74', 'Cifrele tăiate dispar.']], ok: Math.round(12735 / 10) / 100 === 12.74 }] },
    { n: 'Rotunjirea peste 9', h: 'Dacă ultima cifră păstrată este 9 și crește, devine 10: scrii 0 pe locul ei și adaugi 1 la cifra din stânga. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Rotunjește 4,96 la zecimi.', tip: 'num', r: '5', z: '4.1', w: {
        '4.1': '9 zecimi + 1 zecime = 10 zecimi, adică un întreg. Nu scrii 10 după virgulă: întregii cresc, 4,96 ≈ 5,0.',
        '4.9': 'Prima cifră tăiată este 6 ≥ 5: rotunjești în sus, nu în jos.' },
        s: [['Păstrăm 4,9; prima cifră tăiată: 6', '6 ≥ 5: zecimile cresc cu 1.'], ['9 zecimi + 1 zecime = 1 întreg', 'Zecimile devin 0, iar întregii cresc: 4 devine 5.'], ['4,96 ≈ 5,0', 'Se scrie 5,0 (sau, ca valoare, 5).']], ok: Math.round(496 / 10) / 10 === 5 },
      { q: 'Rotunjește 0,697 la sutimi.', tip: 'num', r: '0.7', z: '0.61', w: {
        '0.61': 'Nu scrii 10 pe locul sutimilor: 69 de sutimi + 1 sutime = 70 de sutimi, adică 0,70.',
        '0.69': 'Prima cifră tăiată este 7 ≥ 5: rotunjești în sus, nu în jos.' },
        s: [['Păstrăm 0,69; prima cifră tăiată: 7', '7 ≥ 5: sutimile cresc cu 1.'], ['69 de sutimi + 1 = 70 de sutimi', 'Sutimile devin 0, iar zecimile cresc: 6 devine 7.'], ['0,697 ≈ 0,70', 'Se scrie 0,70 (sau, ca valoare, 0,7).']], ok: Math.round(697 / 10) / 100 === 0.7 }] }
  ]
};
