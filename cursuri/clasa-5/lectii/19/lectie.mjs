// Lecția 19. Teoria și capcana vin din caiet (cap2.mjs, lecția 6); aici stau doar exercițiile interactive.
// Formatul exercițiilor: vezi lectii/14–18. La 'num' cu fr: true, elevul poate scrie și o fracție a/b (potrivită după valoare).
// pregatire și rezolvate: ca la lecția 15. Fără 30% din 50 (întrebarea video-ului) și fără numerele testului de final.
import { bar, fig, RED } from '../../../../fise/caiet-clasa-5/motor.mjs';
const SIMPLU = 'Valoarea e bună, dar se mai poate simplifica. Simplifică înainte să înmulțești.';
export default {
  nr: 19, cap: 1, idx: 5, activ: 'parte', teorie: { intro: [0, 3], regula: 1 },
  pregatire: { t: 'Ce trebuie să știi deja: un număr ori o fracție', lectie: 18, p: [
    'Un număr natural ori o fracție: 6 · {2/3} = {12/3} = 4.',
    'Același rezultat îl obții mai ușor dacă împarți întâi: 6 : 3 = 2, apoi 2 · 2 = 4. Așa lucrăm în lecția aceasta.'],
    q: [['Cât face 10 · {3/5}?', '6: întâi 10 : 5 = 2, apoi 2 · 3 = 6.'], ['Cât face {7/100} · 100?', '7: 100 : 100 = 1, apoi 1 · 7 = 7.'], ['Ce fracție ireductibilă este 50%?', '{50/100}«(50» = {1/2}.']],
    ok: 10 / 5 * 3 === 6 && 100 / 100 * 7 === 7 && 6 / 3 * 2 === 4 },
  rezolvate: [
    { t: 'O fracție dintr-un număr, pe bară', q: 'Calculează {2/3} din 24.', f: fig(bar(3, 2, RED, 270, 'fiecare parte: 8')), s: [
      ['24 : 3 = 8', 'Împărțim 24 în 3 părți egale: o treime din 24 este 8.'],
      ['2 · 8 = 16', 'Luăm 2 părți.'],
      ['{2/3} din 24 = 16', 'Verificare: {2/3} · 24 = {48/3} = 16.']], ok: 24 / 3 * 2 === 16 && 48 / 3 === 16 },
    { t: 'Un procent, cu scurtătură', q: 'Calculează 25% din 36.', s: [
      ['25% = {25/100} = {1/4}', '25 la sută înseamnă un sfert.'],
      ['36 : 4 = 9', 'Un sfert din 36.'],
      ['25% din 36 = 9', 'Verificare: {25/100} · 36 = {900/100} = 9.']], ok: 36 / 4 === 9 && 25 * 36 === 900 },
    { t: 'Reducerea', q: 'O carte costă 40 de lei și se ieftinește cu 30%. Cât costă acum?', s: [
      ['30% din 40 = {30/100} · 40', 'Întâi aflăm cât e reducerea în lei.'],
      ['30 · 40 = 1&nbsp;200; 1&nbsp;200 : 100 = 12', 'Înmulțim cu 30, apoi împărțim la 100: reducerea e de 12 lei.'],
      ['40 − 12 = 28', 'Cartea costă acum 28 de lei. Atenție: nu scădem 30 de lei!']], ok: 40 * 30 / 100 === 12 && 40 - 12 === 28 },
    { t: 'O fracție dintr-o fracție', q: 'Calculează {2/3} din {6/7}.', s: [
      ['{2/3} din {6/7} = {2/3} · {6/7}', '„Din” înseamnă înmulțire și aici.'],
      ['3 cu 6: 1 și 2', 'Simplificăm înainte să înmulțim.'],
      ['{2 · 2/1 · 7} = {4/7}', 'Rezultatul este {4/7}.']], ok: Math.abs(2 / 3 * 6 / 7 - 4 / 7) < 1e-12 },
    { t: 'Drumul invers', q: '{3/4} dintr-un număr înseamnă 18. Care este numărul?', f: fig(bar(4, 3, RED, 270, 'trei părți: 18')), s: [
      ['18 : 3 = 6', 'Trei sferturi fac 18, deci un sfert face 6.'],
      ['6 · 4 = 24', 'Numărul întreg are 4 sferturi.'],
      ['Verificare: {3/4} din 24 = 24 : 4 · 3 = 18', 'Se potrivește: numărul este 24.']], ok: 18 / 3 * 4 === 24 && 24 / 4 * 3 === 18 }],
  ex: [
    { n: 'O fracție dintr-un număr', h: '„Din” înseamnă înmulțire: împarți numărul la numitor, apoi înmulțești cu numărătorul. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Calculează {3/5} din 40.', tip: 'num', fr: true, r: '24', z: '8', w: {
        '8': 'Ai aflat doar o cincime: 40 : 5 = 8. Îți trebuie **trei** cincimi.',
        '120': 'Ai înmulțit cu 3, dar n-ai împărțit la 5. {3/5} din 40 înseamnă 40 : 5 · 3.' },
        s: [['40 : 5 = ==8==', 'O cincime din 40 este 8.'], ['3 · 8 = 24', 'Trei cincimi înseamnă de trei ori mai mult.'], ['{3/5} din 40 = 24', 'Verificare: {3/5} · 40 = {120/5} = 24.']], ok: 40 / 5 * 3 === 24 },
      { q: 'Calculează {2/7} din 63.', tip: 'num', fr: true, r: '18', z: '9', w: {
        '9': 'Ai aflat doar o șeptime: 63 : 7 = 9. Îți trebuie **două** șeptimi.',
        '126': 'Ai înmulțit cu 2, dar n-ai împărțit la 7. {2/7} din 63 înseamnă 63 : 7 · 2.' },
        s: [['63 : 7 = ==9==', 'O șeptime din 63 este 9.'], ['2 · 9 = 18', 'Două șeptimi înseamnă de două ori mai mult.'], ['{2/7} din 63 = 18', 'Verificare: {2/7} · 63 = {126/7} = 18.']], ok: 63 / 7 * 2 === 18 }] },
    { n: 'Un procent dintr-un număr', h: 'p% înseamnă {p/100}: înmulțești numărul cu p, apoi împarți la 100. Vezi exercițiile rezolvate 2 și 3.', v: [
      { q: 'Calculează 20% din 150.', tip: 'num', fr: true, r: '30', z: '130', w: {
        '130': 'Ai scăzut 20 din 150. 20% nu înseamnă 20, ci 20 din fiecare 100: 20% din 150 înseamnă {20/100} · 150.',
        '15/2': 'Ai împărțit 150 la 20. 20% înseamnă {20/100}, adică {1/5}: împarți la 5.' },
        s: [['20% = {20/100} = ==({1/5})==', 'Douăzeci la sută înseamnă o cincime.'], ['150 : 5 = 30', 'O cincime din 150.'], ['20% din 150 = 30', 'Verificare: {20/100} · 150 = {3&nbsp;000/100} = 30.']], ok: 150 * 20 / 100 === 30 },
      { q: 'Calculează 30% din 70.', tip: 'num', fr: true, r: '21', z: '40', w: {
        '40': 'Ai scăzut 30 din 70. 30% nu înseamnă 30, ci 30 din fiecare 100: 30% din 70 înseamnă {30/100} · 70.',
        '7': 'Ai aflat 10% din 70. Ție îți trebuie 30%, adică de trei ori mai mult.' },
        s: [['10% din 70 = 70 : 10 = ==7==', 'Întâi o zecime.'], ['30% = 3 · 10%', 'Treizeci la sută înseamnă trei zecimi.'], ['3 · 7 = 21', 'Verificare: {30/100} · 70 = {2&nbsp;100/100} = 21.']], ok: 70 * 30 / 100 === 21 }] },
    { n: 'Reducerea', h: 'Află întâi cât e reducerea (procentul din preț), apoi scade-o din preț. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Un joc costă 80 de lei și are o reducere de 25%. Cât costă acum?', tip: 'num', fr: true, u: 'lei', r: '60', z: '55', w: {
        '55': 'Ai scăzut 25 de lei. Reducerea nu e 25 de lei, ci 25% din 80, adică un sfert din 80.',
        '20': 'Atât este reducerea: 25% din 80 = 20 de lei. Întrebarea e cât costă jocul **acum**.' },
        s: [['25% = ==({1/4})==', 'Douăzeci și cinci la sută înseamnă un sfert.'], ['80 : 4 = 20', 'Reducerea este de 20 de lei.'], ['80 − 20 = 60', 'Jocul costă acum 60 de lei.']], ok: 80 - 80 / 4 === 60 },
      { q: 'Un ghiozdan costă 120 de lei și are o reducere de 10%. Cât costă acum?', tip: 'num', fr: true, u: 'lei', r: '108', z: '110', w: {
        '110': 'Ai scăzut 10 lei. Reducerea nu e 10 lei, ci 10% din 120, adică o zecime din 120.',
        '12': 'Atât este reducerea: 10% din 120 = 12 lei. Întrebarea e cât costă ghiozdanul **acum**.' },
        s: [['10% = ==({1/10})==', 'Zece la sută înseamnă o zecime.'], ['120 : 10 = 12', 'Reducerea este de 12 lei.'], ['120 − 12 = 108', 'Ghiozdanul costă acum 108 lei.']], ok: 120 - 120 / 10 === 108 }] },
    { n: 'O fracție dintr-o fracție', h: '„Din” înseamnă înmulțire și între fracții. Simplifică înainte să înmulțești. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Calculează {3/4} din {8/9}.', tip: 'frac', r: '2/3', z: '11/13', e: SIMPLU, w: {
        '11/13': 'Ai adunat sus cu sus și jos cu jos. „Din” înseamnă **înmulțire**: {3/4} · {8/9}.',
        '27/32': 'Ai împărțit fracțiile. „Din” înseamnă **înmulțire**: {3/4} · {8/9}.' },
        s: [['{3/4} din {8/9} = {3/4} · {8/9}', '„Din” înseamnă înmulțire.'], ['3 cu 9: ==1== și ==3==; 4 cu 8: ==1== și ==2==', 'Simplificăm înainte.'], ['{1 · 2/1 · 3} = {2/3}', 'Rezultatul este {2/3}.']], ok: Math.abs(3 / 4 * 8 / 9 - 2 / 3) < 1e-12 },
      { q: 'Calculează {2/5} din {15/16}.', tip: 'frac', r: '3/8', z: '17/21', e: SIMPLU, w: {
        '17/21': 'Ai adunat sus cu sus și jos cu jos. „Din” înseamnă **înmulțire**: {2/5} · {15/16}.',
        '32/75': 'Ai împărțit fracțiile. „Din” înseamnă **înmulțire**: {2/5} · {15/16}.' },
        s: [['{2/5} din {15/16} = {2/5} · {15/16}', '„Din” înseamnă înmulțire.'], ['2 cu 16: ==1== și ==8==; 5 cu 15: ==1== și ==3==', 'Simplificăm înainte.'], ['{1 · 3/1 · 8} = {3/8}', 'Rezultatul este {3/8}.']], ok: Math.abs(2 / 5 * 15 / 16 - 3 / 8) < 1e-12 }] },
    { n: 'Drumul invers', h: 'Știi partea și cauți întregul: află întâi cât valorează o singură parte, apoi înmulțește cu numitorul. Vezi exercițiul rezolvat 5.', v: [
      { q: '{3/5} dintr-un număr înseamnă 27. Care este numărul?', tip: 'num', fr: true, r: '45', z: '81/5', w: {
        '81/5': 'Ai calculat {3/5} din 27. Aici 27 e **partea**: trei cincimi din număr fac 27, iar tu cauți numărul întreg.',
        '9': 'Ai aflat o cincime: 27 : 3 = 9. Numărul întreg are **cinci** cincimi.' },
        s: [['27 : 3 = ==9==', 'Trei cincimi fac 27, deci o cincime face 9.'], ['9 · 5 = 45', 'Numărul întreg are cinci cincimi.'], ['Verificare: {3/5} din 45 = 45 : 5 · 3 = 27', 'Se potrivește.']], ok: 45 / 5 * 3 === 27 },
      { q: '{2/7} dintr-un număr înseamnă 12. Care este numărul?', tip: 'num', fr: true, r: '42', z: '24/7', w: {
        '24/7': 'Ai calculat {2/7} din 12. Aici 12 e **partea**: două șeptimi din număr fac 12, iar tu cauți numărul întreg.',
        '6': 'Ai aflat o șeptime: 12 : 2 = 6. Numărul întreg are **șapte** șeptimi.' },
        s: [['12 : 2 = ==6==', 'Două șeptimi fac 12, deci o șeptime face 6.'], ['6 · 7 = 42', 'Numărul întreg are șapte șeptimi.'], ['Verificare: {2/7} din 42 = 42 : 7 · 2 = 12', 'Se potrivește.']], ok: 42 / 7 * 2 === 12 }] }
  ]
};
