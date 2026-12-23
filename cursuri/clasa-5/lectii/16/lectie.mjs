// Lecția 16. Teoria și capcana vin din caiet (cap2.mjs, lecția 3); aici stau doar exercițiile interactive.
// Formatul exercițiilor: vezi lectii/14/lectie.mjs și lectii/15/lectie.mjs. Tip nou: 'mixt' (r = 'întreg numărător/numitor').
// La 'mixt', un răspuns cu aceeași valoare primește automat „mai poți scoate întregi” (dacă restul ≥ numitorul) sau mesajul e.
// teorie: ce paragrafe din caiet merg în „Ideea” (intro) și care e regula; restul vin sub ele, în ordine.
// pregatire și rezolvate: ca la lecția 15 (pașii apar unul câte unul). Ordinea rezolvatelor e cea din manual: compararea, axa, apoi întregii.
import { axis, bar, fig, RED, BLUE } from '../../../../fise/caiet-clasa-5/motor.mjs';
const lab5 = (v, i) => i % 5 ? '' : v, lab4 = (v, i) => i % 4 ? '' : v;
export default {
  nr: 16, cap: 1, idx: 2, activ: 'axa', teorie: { intro: [0, 1], regula: 5 },
  pregatire: { t: 'Ce trebuie să știi deja: împărțirea cu rest', lectie: 4, p: [
    'La împărțirea cu rest, 17 : 5 dă câtul 3 și restul 2, pentru că [[17 = 5 · 3 + 2]]. **Câtul** arată de câte ori încape 5 în 17, iar **restul** e ce rămâne.',
    'Restul e întotdeauna **mai mic** decât împărțitorul. Dacă ar rămâne cel puțin 5, ar mai încăpea o dată 5.'],
    q: [['Cât fac 23 : 4?', 'Câtul 5 și restul 3, pentru că [[23 = 4 · 5 + 3]].'], ['Cât fac 30 : 7?', 'Câtul 4 și restul 2, pentru că [[30 = 7 · 4 + 2]].'], ['Poate fi restul 6 la o împărțire la 6?', 'Nu. Restul e mai mic decât 6: dacă rămân 6, mai încape o dată 6.']],
    ok: 23 === 4 * 5 + 3 && 30 === 7 * 4 + 2 && 17 === 5 * 3 + 2 },
  rezolvate: [
    { t: 'Același numitor', q: 'Compară fracțiile {5/9} și {7/9}.', f: fig(bar(9, 5, BLUE, 270, 'cinci noimi'), bar(9, 7, RED, 270, 'șapte noimi')), s: [
      ['Numitorii sunt egali: 9', 'Ambele bare sunt tăiate în 9 părți la fel de mari.'],
      ['5 părți < 7 părți', 'Luăm 5 bucăți dintr-o parte și 7 bucăți din cealaltă, toate de aceeași mărime.'],
      ['{5/9} < {7/9}', 'Cu același numitor, e mai mare fracția cu numărătorul mai mare.']], ok: 5 / 9 < 7 / 9 },
    { t: 'Același numărător', q: 'Compară fracțiile {2/3} și {2/5}.', f: fig(bar(3, 2, BLUE, 270, 'două treimi'), bar(5, 2, RED, 270, 'două cincimi')), s: [
      ['Numărătorii sunt egali: 2', 'Luăm de fiecare dată câte 2 părți.'],
      ['O treime > o cincime', 'Întregul tăiat în 3 părți are bucăți mai mari decât întregul tăiat în 5 părți.'],
      ['{2/3} > {2/5}', 'Două bucăți mari sunt mai mult decât două bucăți mici. Cu același numărător nenul, e mai mare fracția cu numitorul mai **mic**.']], ok: 2 / 3 > 2 / 5 },
    { t: 'O fracție pe axă', q: 'Unde se află pe axă fracția {5/3}?', f: fig(axis(0, 2, 1 / 3, [[5 / 3, 'A', RED]], (v, i) => i % 3 ? '' : String(i / 3), 340)), s: [
      ['Numitorul 3', 'Împărțim fiecare unitate a axei în 3 părți egale: distanța dintre două liniuțe vecine este o treime.'],
      ['Numărăm 5 părți de la 0', 'După 3 părți ajungem la 1. Mai numărăm 2 părți și ajungem în punctul A.'],
      ['1 < {5/3} < 2', 'Punctul A e între 1 și 2, mai aproape de 2. {5/3} este mai mare decât un întreg.']], ok: 5 / 3 > 1 && 5 / 3 < 2 && 2 - 5 / 3 < 5 / 3 - 1 },
    { t: 'Scoaterea întregilor', q: 'Scoate întregii din fracția {19/4}.', s: [
      ['19 : 4 = 4 rest 3', 'Împărțim numărătorul la numitor: 4 încape de 4 ori în 19 și rămân 3.'],
      ['Verificare: 4 · 4 + 3 = 19', 'Restul 3 e mai mic decât 4, deci împărțirea e corectă.'],
      ['{19/4} = {4 3/4}', 'Câtul 4 dă întregii, restul 3 rămâne numărător, iar numitorul 4 nu se schimbă.'],
      ['Între 4 și 5', 'Pe axă, {19/4} este între 4 și 5: patru întregi și încă trei pătrimi.']], ok: 4 * 4 + 3 === 19 && 3 < 4 },
    { t: 'Introducerea întregilor', q: 'Introdu întregii în fracție: {3 2/7}.', s: [
      ['Un întreg = {7/7}', 'Un întreg tăiat în 7 părți are 7 șeptimi.'],
      ['3 = {21/7}', 'Trei întregi au 3 · 7 = 21 de șeptimi.'],
      ['{21/7} + {2/7} = {23/7}', 'Adunăm și cele 2 șeptimi de după întregi.'],
      ['Pe scurt: 3 · 7 + 2 = 23', 'Înmulțim întregii cu numitorul și adunăm numărătorul: {3 2/7} = {23/7}.']], ok: 3 * 7 + 2 === 23 }],
  ex: [
    { n: 'Scoaterea întregilor', h: 'Împarte numărătorul la numitor: câtul arată întregii, iar restul rămâne numărător. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Scoate întregii din fracție: {23/6}.', tip: 'mixt', r: '3 5/6', z: '5 3/6', e: 'Valoarea e bună, dar păstrează numitorul 6.', w: {
        '5 3/6': 'Ai inversat câtul și restul. Câtul arată câți întregi sunt, iar restul rămâne sus.',
        '3 5/23': 'Numitorul nu se schimbă: părțile au rămas tot șesimi.',
        '4 1/6': 'Verifică: 4 · 6 = 24, mai mult decât 23. Ia câtul cel mai mare pentru care nu depășești 23.' },
        s: [['23 = ==6 · 3== + 5', 'Împărțim 23 la 6: câtul este 3, restul este 5.'], ['==3== întregi', 'Câtul arată întregii.'], ['{23/6} = {3 5/6}', 'Restul 5 rămâne numărător, iar numitorul rămâne 6.']], ok: 6 * 3 + 5 === 23 },
      { q: 'Scoate întregii din fracție: {22/5}.', tip: 'mixt', r: '4 2/5', z: '2 4/5', e: 'Valoarea e bună, dar păstrează numitorul 5.', w: {
        '2 4/5': 'Ai inversat câtul și restul. Câtul arată câți întregi sunt, iar restul rămâne sus.',
        '4 2/22': 'Numitorul nu se schimbă: părțile au rămas tot cincimi.',
        '5 3/5': 'Verifică: 5 · 5 = 25, mai mult decât 22. Ia câtul cel mai mare pentru care nu depășești 22.' },
        s: [['22 = ==5 · 4== + 2', 'Împărțim 22 la 5: câtul este 4, restul este 2.'], ['==4== întregi', 'Câtul arată întregii.'], ['{22/5} = {4 2/5}', 'Restul 2 rămâne numărător, iar numitorul rămâne 5.']], ok: 5 * 4 + 2 === 22 }] },
    { n: 'Introducerea întregilor', h: 'Transformă întâi întregii într-o fracție cu același numitor, apoi adună fracția de după ei. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Introdu întregii în fracție: {4 3/7}.', tip: 'frac', r: '31/7', z: '12/7', e: 'Valoarea e bună, dar păstrează numitorul 7.', w: {
        '12/7': 'Ai înmulțit întregul cu numărătorul. Întregul se înmulțește cu **numitorul**: câte șeptimi are un întreg?',
        '7/7': 'Ai adunat întregul cu numărătorul. Fiecare întreg are 7 șeptimi, deci 4 întregi au mai multe.',
        '28/7': 'Ai transformat bine întregii, dar ai uitat cele 3 șeptimi de după ei.' },
        s: [['4 = ==({28/7})==', 'Întâi transformăm întregii: un întreg are 7 șeptimi, deci 4 întregi au 4 · 7 = 28 de șeptimi.'], ['{28/7} + {3/7} = ==({31/7})==', 'Apoi adunăm cele 3 șeptimi de după întregi.'], ['{4 3/7} = {31/7}', 'Numitorul rămâne 7.']], ok: 4 * 7 + 3 === 31 },
      { q: 'Introdu întregii în fracție: {2 5/9}.', tip: 'frac', r: '23/9', z: '10/9', e: 'Valoarea e bună, dar păstrează numitorul 9.', w: {
        '10/9': 'Ai înmulțit întregul cu numărătorul. Întregul se înmulțește cu **numitorul**: câte noimi are un întreg?',
        '7/9': 'Ai adunat întregul cu numărătorul. Fiecare întreg are 9 noimi, deci 2 întregi au mai multe.',
        '18/9': 'Ai transformat bine întregii, dar ai uitat cele 5 noimi de după ei.' },
        s: [['2 = ==({18/9})==', 'Întâi transformăm întregii: un întreg are 9 noimi, deci 2 întregi au 2 · 9 = 18 noimi.'], ['{18/9} + {5/9} = ==({23/9})==', 'Apoi adunăm cele 5 noimi de după întregi.'], ['{2 5/9} = {23/9}', 'Numitorul rămâne 9.']], ok: 2 * 9 + 5 === 23 }] },
    { n: 'Același numărător', h: 'Numărătorii sunt egali: compară mărimea părților. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Care fracție este mai mare: {4/9} sau {4/11}?', tip: 'alege', o: ['4/9', '4/11', 'sunt egale'], r: '4/9', z: '4/11', w: {
        '4/11': 'Numitorul mai mare înseamnă părți mai **mici**. Unsprezecimile sunt mai mici decât noimile.',
        'sunt egale': 'Au același numărător, dar părțile nu sunt la fel de mari. Uită-te la numitori.' },
        s: [['4 = 4', 'Numărătorii sunt egali: avem câte 4 părți.'], ['==9 < 11==', 'O noime e mai mare decât o unsprezecime.'], ['{4/9} > {4/11}', '4 părți mari înseamnă mai mult decât 4 părți mici.']], ok: 4 / 9 > 4 / 11 },
      { q: 'Care fracție este mai mare: {5/8} sau {5/6}?', tip: 'alege', o: ['5/8', '5/6', 'sunt egale'], r: '5/6', z: '5/8', w: {
        '5/8': 'Numitorul mai mare înseamnă părți mai **mici**. Optimile sunt mai mici decât șesimile.',
        'sunt egale': 'Au același numărător, dar părțile nu sunt la fel de mari. Uită-te la numitori.' },
        s: [['5 = 5', 'Numărătorii sunt egali: avem câte 5 părți.'], ['==6 < 8==', 'O șesime e mai mare decât o optime.'], ['{5/6} > {5/8}', '5 părți mari înseamnă mai mult decât 5 părți mici.']], ok: 5 / 6 > 5 / 8 }] },
    { n: 'Fracția de pe axă', h: 'Numără în câte părți egale e împărțită o unitate și câte părți sunt de la 0 până la punct. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Ce fracție corespunde punctului M?', f: axis(0, 2, 0.2, [[1.4, 'M', RED]], lab5, 460), tip: 'frac', r: '7/5', z: '2/5', e: 'Valoarea e bună. Scrie-o însă cu numitorul 5, câte părți are o unitate pe axă.', w: {
        '2/5': 'Ai numărat doar de la 1 până la M. Fracția se citește de la 0: numără și părțile dintre 0 și 1.',
        '7/10': 'Ai pus jos toate părțile de pe axă. Numitorul arată în câte părți e împărțită **o singură** unitate.',
        '5/7': 'Ai numerele bune, dar în ordine inversă. Jos stă numărul de părți dintr-o unitate.' },
        s: [['de la 0 la 1: ==5== părți', 'O unitate e împărțită în 5 părți egale: lucrăm în cincimi.'], ['de la 0 la M: ==7== părți', '5 părți până la 1, apoi încă 2.'], ['M = {7/5} = {1 2/5}', 'Șapte cincimi.']], ok: Math.abs(1.4 - 7 / 5) < 1e-9 },
      { q: 'Ce fracție corespunde punctului M?', f: axis(0, 2, 0.25, [[1.25, 'M', RED]], lab4, 460), tip: 'frac', r: '5/4', z: '1/4', e: 'Valoarea e bună. Scrie-o însă cu numitorul 4, câte părți are o unitate pe axă.', w: {
        '1/4': 'Ai numărat doar de la 1 până la M. Fracția se citește de la 0: numără și părțile dintre 0 și 1.',
        '5/8': 'Ai pus jos toate părțile de pe axă. Numitorul arată în câte părți e împărțită **o singură** unitate.',
        '4/5': 'Ai numerele bune, dar în ordine inversă. Jos stă numărul de părți dintr-o unitate.' },
        s: [['de la 0 la 1: ==4== părți', 'O unitate e împărțită în 4 părți egale: lucrăm în pătrimi.'], ['de la 0 la M: ==5== părți', '4 părți până la 1, apoi încă 1.'], ['M = {5/4} = {1 1/4}', 'Cinci pătrimi.']], ok: Math.abs(1.25 - 5 / 4) < 1e-9 }] },
    { n: 'Între două fracții', h: 'Cu același numitor, compari doar numărătorii. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Câte numere naturale x verifică {3/7} < {x/7} < 1?', tip: 'num', r: '3', z: '4', w: {
        '4': 'Verifică marginile: pentru x = 7 obții {7/7} = 1, care nu e mai mic decât 1.',
        '5': 'Ai numărat și marginile. Semnul < nu permite egalitatea: x nu poate fi 3 și nici 7.',
        '6': 'Ai numărat numerele de la 1 la 6. Dar x trebuie să fie și mai mare decât 3.' },
        s: [['1 = ==({7/7})==', 'Scriem 1 cu numitorul 7.'], ['3 < x < 7', 'Cu același numitor, compari numărătorii.'], ['x = 4, 5 sau 6', 'Sunt ==3== numere.']], ok: [...Array(20).keys()].filter(x => 3 / 7 < x / 7 && x / 7 < 1).length === 3 },
      { q: 'Câte numere naturale x verifică {2/9} < {x/9} < 1?', tip: 'num', r: '6', z: '7', w: {
        '7': 'Verifică marginile: pentru x = 9 obții {9/9} = 1, care nu e mai mic decât 1.',
        '8': 'Ai numărat 8 numere: fie ai pus și marginile 2 și 9, fie ai numărat de la 1 la 8. x trebuie să fie mai mare decât 2 și mai mic decât 9.' },
        s: [['1 = ==({9/9})==', 'Scriem 1 cu numitorul 9.'], ['2 < x < 9', 'Cu același numitor, compari numărătorii.'], ['x = 3, 4, 5, 6, 7 sau 8', 'Sunt ==6== numere.']], ok: [...Array(20).keys()].filter(x => 2 / 9 < x / 9 && x / 9 < 1).length === 6 }] }
  ]
};
