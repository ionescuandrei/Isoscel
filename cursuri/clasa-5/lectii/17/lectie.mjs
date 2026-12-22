// Lecția 17. Teoria și capcana vin din caiet (cap2.mjs, lecția 4); aici stau doar exercițiile interactive.
// Formatul exercițiilor: vezi lectii/14–16. Întrebarea deschisă din clipul 012 (1/2 + 1/4) nu apare nicăieri aici:
// de aceea lecția are un dialog propriu (dialog), în locul celui din caiet, care folosește chiar 1/4 + 1/2.
const SIMPLU = 'Valoarea e bună, dar se mai poate simplifica. Folosește cel mai mic numitor comun.';
export default {
  nr: 17, cap: 1, idx: 3, activ: 'suma', teorie: { intro: [1, 2], regula: 0 },
  dialog: [['z', 'Am o treime de pizza și o șesime. Adun: 1 + 1 sus, 3 + 6 jos, deci {2/9}!'], ['i', '{2/9} e mai puțin decât treimea pe care o aveai deja.'], ['z', 'Cine mi-a mâncat din pizza?!']],
  ex: [
    { n: 'Același numitor', h: 'Numitorii sunt egali: aduni doar numărătorii, iar numitorul rămâne.', v: [
      { q: 'Calculează: {5/11} + {3/11}.', tip: 'frac', r: '8/11', z: '8/22', e: 'Valoarea e bună, dar păstrează numitorul 11.', w: {
        '8/22': 'Ai adunat și numitorii. Numitorul e numele părților: unsprezecimi. Cinci unsprezecimi plus trei unsprezecimi fac tot unsprezecimi.',
        '15/11': 'Ai înmulțit numărătorii. La adunare, numărătorii se **adună**.' },
        s: [['{5/11} + {3/11}', 'Numitorii sunt egali: lucrăm în unsprezecimi.'], ['==5 + 3== = 8', 'Adunăm numărătorii.'], ['{5/11} + {3/11} = {8/11}', 'Numitorul rămâne 11.']], ok: 5 + 3 === 8 },
      { q: 'Calculează: {2/7} + {4/7}.', tip: 'frac', r: '6/7', z: '6/14', e: 'Valoarea e bună, dar păstrează numitorul 7.', w: {
        '6/14': 'Ai adunat și numitorii. Numitorul e numele părților: șeptimi. Două șeptimi plus patru șeptimi fac tot șeptimi.',
        '8/7': 'Ai înmulțit numărătorii. La adunare, numărătorii se **adună**.' },
        s: [['{2/7} + {4/7}', 'Numitorii sunt egali: lucrăm în șeptimi.'], ['==2 + 4== = 6', 'Adunăm numărătorii.'], ['{2/7} + {4/7} = {6/7}', 'Numitorul rămâne 7.']], ok: 2 + 4 === 6 }] },
    { n: 'Scăderea cu același numitor', h: 'Numitorii sunt egali: scazi doar numărătorii, iar numitorul rămâne.', v: [
      { q: 'Calculează: {7/8} − {2/8}.', tip: 'frac', r: '5/8', z: '9/8', e: 'Valoarea e bună, dar păstrează numitorul 8.', w: {
        '9/8': 'Ai adunat numărătorii. Aici e o **scădere**: din 7 optimi iei 2 optimi.',
        '5/16': 'Ai adunat numitorii. Numitorul rămâne 8: lucrăm tot în optimi.' },
        s: [['{7/8} − {2/8}', 'Numitorii sunt egali: lucrăm în optimi.'], ['==7 − 2== = 5', 'Scădem numărătorii.'], ['{7/8} − {2/8} = {5/8}', 'Numitorul rămâne 8.']], ok: 7 - 2 === 5 },
      { q: 'Calculează: {11/12} − {4/12}.', tip: 'frac', r: '7/12', z: '15/12', e: 'Valoarea e bună, dar păstrează numitorul 12.', w: {
        '15/12': 'Ai adunat numărătorii. Aici e o **scădere**: din 11 doisprezecimi iei 4 doisprezecimi.',
        '7/24': 'Ai adunat numitorii. Numitorul rămâne 12: lucrăm tot în doisprezecimi.' },
        s: [['{11/12} − {4/12}', 'Numitorii sunt egali: lucrăm în doisprezecimi.'], ['==11 − 4== = 7', 'Scădem numărătorii.'], ['{11/12} − {4/12} = {7/12}', 'Numitorul rămâne 12.']], ok: 11 - 4 === 7 }] },
    { n: 'Numitori diferiți', h: 'Adu întâi fracțiile la același numitor: cel mai mic multiplu comun al numitorilor.', v: [
      { q: 'Calculează: {1/3} + {1/5}.', tip: 'frac', r: '8/15', z: '2/8', e: SIMPLU, w: {
        '2/8': 'Ai adunat sus cu sus și jos cu jos. Treimile și cincimile sunt părți diferite: adu-le întâi la același numitor.',
        '2/15': 'Numitorul comun 15 e bun, dar n-ai amplificat numărătorii: o treime înseamnă 5 cincisprezecimi, nu una.' },
        s: [['c.m.m.m.c.(3, 5) = ==15==', 'Numitorul comun este 15.'], ['{1/3} = {5/15}, {1/5} = {3/15}', 'Amplificăm cu 5 și cu 3.'], ['{5/15} + {3/15} = {8/15}', 'Acum adunăm numărătorii.']], ok: 5 + 3 === 8 && Math.abs(1 / 3 + 1 / 5 - 8 / 15) < 1e-12 },
      { q: 'Calculează: {2/3} + {1/4}.', tip: 'frac', r: '11/12', z: '3/7', e: SIMPLU, w: {
        '3/7': 'Ai adunat sus cu sus și jos cu jos. Treimile și pătrimile sunt părți diferite: adu-le întâi la același numitor.',
        '3/12': 'Numitorul comun 12 e bun, dar n-ai amplificat numărătorii: două treimi înseamnă 8 doisprezecimi, nu două.' },
        s: [['c.m.m.m.c.(3, 4) = ==12==', 'Numitorul comun este 12.'], ['{2/3} = {8/12}, {1/4} = {3/12}', 'Amplificăm cu 4 și cu 3.'], ['{8/12} + {3/12} = {11/12}', 'Acum adunăm numărătorii.']], ok: 8 + 3 === 11 && Math.abs(2 / 3 + 1 / 4 - 11 / 12) < 1e-12 }] },
    { n: 'Scăderea cu numitori diferiți', h: 'Ca la adunare: întâi același numitor, apoi scazi numărătorii.', v: [
      { q: 'Calculează: {5/6} − {2/9}.', tip: 'frac', r: '11/18', z: '3/3', e: SIMPLU, w: {
        '3/3': 'Ai scăzut sus cu sus și jos cu jos (9 − 6). Șesimile și noimile sunt părți diferite: adu-le întâi la același numitor.',
        '3/18': 'Numitorul comun 18 e bun, dar n-ai amplificat numărătorii: {5/6} = {15/18}, nu {5/18}.' },
        s: [['c.m.m.m.c.(6, 9) = ==18==', 'Numitorul comun este 18.'], ['{5/6} = {15/18}, {2/9} = {4/18}', 'Amplificăm cu 3 și cu 2.'], ['{15/18} − {4/18} = {11/18}', 'Acum scădem numărătorii.']], ok: 15 - 4 === 11 && Math.abs(5 / 6 - 2 / 9 - 11 / 18) < 1e-12 },
      { q: 'Calculează: {7/9} − {5/12}.', tip: 'frac', r: '13/36', z: '2/3', e: SIMPLU, w: {
        '2/3': 'Ai scăzut sus cu sus și jos cu jos (12 − 9). Noimile și doisprezecimile sunt părți diferite: adu-le întâi la același numitor.',
        '2/36': 'Numitorul comun 36 e bun, dar n-ai amplificat numărătorii: {7/9} = {28/36}, nu {7/36}.' },
        s: [['c.m.m.m.c.(9, 12) = ==36==', 'Numitorul comun este 36.'], ['{7/9} = {28/36}, {5/12} = {15/36}', 'Amplificăm cu 4 și cu 3.'], ['{28/36} − {15/36} = {13/36}', 'Acum scădem numărătorii.']], ok: 28 - 15 === 13 && Math.abs(7 / 9 - 5 / 12 - 13 / 36) < 1e-12 }] },
    { n: 'O problemă', h: 'Întregul (toată cartea, toată pizza) este 1. Scrie-l cu același numitor ca fracțiile.', v: [
      { q: 'Mara a citit {2/5} dintr-o carte luni și {1/3} marți. Ce fracție din carte mai are de citit?', tip: 'frac', r: '4/15', z: '11/15', e: SIMPLU, w: {
        '11/15': 'Aceasta e partea citită în cele două zile. Întrebarea este cât **mai are** de citit.',
        '5/8': 'Ai adunat sus cu sus și jos cu jos ({3/8}), apoi ai scăzut din 1. Adu întâi {2/5} și {1/3} la același numitor.' },
        s: [['{2/5} + {1/3} = {6/15} + {5/15} = ==({11/15})==', 'Partea citită, cu numitorul 15.'], ['1 = {15/15}', 'Toată cartea înseamnă 15 cincisprezecimi.'], ['{15/15} − {11/15} = {4/15}', 'Mai are de citit patru cincisprezecimi.']], ok: Math.abs(1 - 2 / 5 - 1 / 3 - 4 / 15) < 1e-12 },
      { q: 'Andrei a mâncat {1/4} dintr-o pizza, iar Ana {1/3}. Ce fracție din pizza a rămas?', tip: 'frac', r: '5/12', z: '7/12', e: SIMPLU, w: {
        '7/12': 'Aceasta e partea mâncată de amândoi. Întrebarea este cât **a rămas**.',
        '5/7': 'Ai adunat sus cu sus și jos cu jos ({2/7}), apoi ai scăzut din 1. Adu întâi {1/4} și {1/3} la același numitor.' },
        s: [['{1/4} + {1/3} = {3/12} + {4/12} = ==({7/12})==', 'Partea mâncată, cu numitorul 12.'], ['1 = {12/12}', 'Toată pizza înseamnă 12 doisprezecimi.'], ['{12/12} − {7/12} = {5/12}', 'Au rămas cinci doisprezecimi.']], ok: Math.abs(1 - 1 / 4 - 1 / 3 - 5 / 12) < 1e-12 }] }
  ]
};
