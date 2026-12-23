// Lecția 17. Teoria și capcana vin din caiet (cap2.mjs, lecția 4); aici stau doar exercițiile interactive.
// Formatul exercițiilor: vezi lectii/14–16. Întrebarea deschisă din clipul 012 (1/2 + 1/4) nu apare nicăieri aici:
// de aceea lecția are un dialog propriu (dialog), în locul celui din caiet, care folosește chiar 1/4 + 1/2.
// pregatire și rezolvate: ca la lecția 15. Notația «3)» = amplificăm cu 3, «(5» = simplificăm cu 5. Fără 1/2 + 1/4 și fără 4/5 − 1/2 (întrebarea clipului 012 și a video-ului).
import { bar, fig, RED } from '../../../../fise/caiet-clasa-5/motor.mjs';
const SIMPLU = 'Valoarea e bună, dar se mai poate simplifica. Folosește cel mai mic numitor comun.';
export default {
  nr: 17, cap: 1, idx: 3, activ: 'suma', teorie: { intro: [1, 2], regula: 0 },
  pregatire: { t: 'Ce trebuie să știi deja: multiplii', lectie: 12, p: [
    '**Multiplii** unui număr se obțin înmulțindu-l cu 0, 1, 2, 3… Multiplii nenuli ai lui 6 sunt 6, 12, 18, 24, 30…, iar ai lui 10 sunt 10, 20, 30…',
    'Un **multiplu comun** apare în ambele liste. Cel mai mic multiplu comun nenul al lui 6 și 10 este 30: **c.m.m.m.c.** Se scrie c.m.m.m.c.(6, 10) = 30 sau [6, 10] = 30.'],
    q: [['Care sunt primii patru multipli nenuli ai lui 5?', '5, 10, 15 și 20.'], ['Cât este [4, 10]?', '20. Multiplii lui 10 sunt 10, 20…; 10 nu se împarte la 4, dar 20 da.'], ['Cât este [2, 7]?', '14. Când două numere au ca divizor comun doar pe 1, c.m.m.m.c. este produsul lor: 2 · 7 = 14.']],
    ok: 20 % 4 === 0 && 10 % 4 !== 0 && 30 % 6 === 0 && 30 % 10 === 0 && [10, 20].every(n => n % 6 !== 0) && 14 % 2 === 0 && 14 % 7 === 0 },
  rezolvate: [
    { t: 'Același numitor, pe desen', q: 'Calculează {2/9} + {5/9}. Ce parte rămâne din întreg?', f: fig(bar(9, 7, RED, 270, 'șapte noimi')), s: [
      ['Numitorii sunt egali: noimi', 'Toate bucățile sunt la fel de mari: noimi.'],
      ['2 + 5 = 7', 'Adunăm doar numărătorii, adică numărăm bucățile.'],
      ['{2/9} + {5/9} = {7/9}', 'Numitorul rămâne 9: e **numele** bucăților și nu se adună.'],
      ['1 − {7/9} = {9/9} − {7/9} = {2/9}', 'Întregul are 9 noimi. Din întreg rămân 2 noimi.']], ok: 2 + 5 === 7 && 9 - 7 === 2 },
    { t: 'Numitorul comun', q: 'Află cel mai mic multiplu comun al lui 6 și 8.', s: [
      ['Pornim de la numărul mai mare: 8', 'Scriem pe rând multiplii lui 8 și ne oprim la primul care se împarte la 6.'],
      ['8? 16? 24!', '8 și 16 nu se împart la 6, dar 24 da: [[24 = 6 · 4]].'],
      ['[6, 8] = 24', 'Acesta va fi numitorul comun al unor fracții cu numitorii 6 și 8.']], ok: 8 % 6 !== 0 && 16 % 6 !== 0 && 24 % 6 === 0 && 24 % 8 === 0 },
    { t: 'Numitori diferiți', q: 'Calculează {1/6} + {3/8}.', s: [
      ['Numitorul comun: [6, 8] = 24', 'Vezi exercițiul rezolvat 2.'],
      ['«4)»{1/6} = {4/24}', '24 : 6 = 4, deci amplificăm prima fracție cu 4.'],
      ['«3)»{3/8} = {9/24}', '24 : 8 = 3, deci amplificăm a doua fracție cu 3.'],
      ['{4/24} + {9/24} = {13/24}', 'Acum bucățile au același nume, iar 13 și 24 au ca divizor comun doar pe 1: rezultatul e ireductibil.']], ok: 24 / 6 === 4 && 24 / 8 === 3 && 4 + 9 === 13 && Math.abs(1 / 6 + 3 / 8 - 13 / 24) < 1e-12 },
    { t: 'Scăderea, cu simplificare la final', q: 'Calculează {7/10} − {1/5}.', s: [
      ['Numitorul comun: 10', '10 este multiplu al lui 5, deci [5, 10] = 10.'],
      ['«2)»{1/5} = {2/10}', 'Amplificăm doar a doua fracție, cu 2.'],
      ['{7/10} − {2/10} = {5/10}', 'Scădem numărătorii.'],
      ['{5/10}«(5» = {1/2}', 'La final simplificăm: 5 și 10 se împart la 5.']], ok: 10 % 5 === 0 && 7 - 2 === 5 && Math.abs(7 / 10 - 1 / 5 - 1 / 2) < 1e-12 },
    { t: 'O problemă: ce a rămas?', q: 'Dan a vopsit {1/3} din gard sâmbătă și {1/2} duminică. Ce parte din gard mai are de vopsit?', s: [
      ['{1/3} + {1/2} = {2/6} + {3/6} = {5/6}', 'Întâi partea vopsită în cele două zile, cu numitorul comun 6.'],
      ['Tot gardul = 1 = {6/6}', 'Întregul îl scriem cu același numitor.'],
      ['{6/6} − {5/6} = {1/6}', 'Mai are de vopsit o șesime din gard.']], ok: Math.abs(1 - 1 / 3 - 1 / 2 - 1 / 6) < 1e-12 }],
  dialog: [['z', 'Am o treime de pizza și o șesime. Adun: 1 + 1 sus, 3 + 6 jos, deci {2/9}!'], ['i', '{2/9} e mai puțin decât treimea pe care o aveai deja.'], ['z', 'Cine mi-a mâncat din pizza?!']],
  ex: [
    { n: 'Același numitor', h: 'Numitorii sunt egali: aduni doar numărătorii, iar numitorul rămâne. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Calculează: {5/11} + {3/11}.', tip: 'frac', r: '8/11', z: '8/22', e: 'Valoarea e bună, dar păstrează numitorul 11.', w: {
        '8/22': 'Ai adunat și numitorii. Numitorul e numele părților: unsprezecimi. Cinci unsprezecimi plus trei unsprezecimi fac tot unsprezecimi.',
        '15/11': 'Ai înmulțit numărătorii. La adunare, numărătorii se **adună**.' },
        s: [['{5/11} + {3/11}', 'Numitorii sunt egali: lucrăm în unsprezecimi.'], ['==5 + 3== = 8', 'Adunăm numărătorii.'], ['{5/11} + {3/11} = {8/11}', 'Numitorul rămâne 11.']], ok: 5 + 3 === 8 },
      { q: 'Calculează: {2/7} + {4/7}.', tip: 'frac', r: '6/7', z: '6/14', e: 'Valoarea e bună, dar păstrează numitorul 7.', w: {
        '6/14': 'Ai adunat și numitorii. Numitorul e numele părților: șeptimi. Două șeptimi plus patru șeptimi fac tot șeptimi.',
        '8/7': 'Ai înmulțit numărătorii. La adunare, numărătorii se **adună**.' },
        s: [['{2/7} + {4/7}', 'Numitorii sunt egali: lucrăm în șeptimi.'], ['==2 + 4== = 6', 'Adunăm numărătorii.'], ['{2/7} + {4/7} = {6/7}', 'Numitorul rămâne 7.']], ok: 2 + 4 === 6 }] },
    { n: 'Scăderea cu același numitor', h: 'Numitorii sunt egali: scazi doar numărătorii, iar numitorul rămâne. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Calculează: {7/8} − {2/8}.', tip: 'frac', r: '5/8', z: '9/8', e: 'Valoarea e bună, dar păstrează numitorul 8.', w: {
        '9/8': 'Ai adunat numărătorii. Aici e o **scădere**: din 7 optimi iei 2 optimi.',
        '5/16': 'Ai adunat numitorii. Numitorul rămâne 8: lucrăm tot în optimi.' },
        s: [['{7/8} − {2/8}', 'Numitorii sunt egali: lucrăm în optimi.'], ['==7 − 2== = 5', 'Scădem numărătorii.'], ['{7/8} − {2/8} = {5/8}', 'Numitorul rămâne 8.']], ok: 7 - 2 === 5 },
      { q: 'Calculează: {11/12} − {4/12}.', tip: 'frac', r: '7/12', z: '15/12', e: 'Valoarea e bună, dar păstrează numitorul 12.', w: {
        '15/12': 'Ai adunat numărătorii. Aici e o **scădere**: din 11 doisprezecimi iei 4 doisprezecimi.',
        '7/24': 'Ai adunat numitorii. Numitorul rămâne 12: lucrăm tot în doisprezecimi.' },
        s: [['{11/12} − {4/12}', 'Numitorii sunt egali: lucrăm în doisprezecimi.'], ['==11 − 4== = 7', 'Scădem numărătorii.'], ['{11/12} − {4/12} = {7/12}', 'Numitorul rămâne 12.']], ok: 11 - 4 === 7 }] },
    { n: 'Numitori diferiți', h: 'Adu întâi fracțiile la același numitor: cel mai mic multiplu comun al numitorilor. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Calculează: {1/3} + {1/5}.', tip: 'frac', r: '8/15', z: '2/8', e: SIMPLU, w: {
        '2/8': 'Ai adunat sus cu sus și jos cu jos. Treimile și cincimile sunt părți diferite: adu-le întâi la același numitor.',
        '2/15': 'Numitorul comun 15 e bun, dar n-ai amplificat numărătorii: o treime înseamnă 5 cincisprezecimi, nu una.' },
        s: [['c.m.m.m.c.(3, 5) = ==15==', 'Numitorul comun este 15.'], ['{1/3} = {5/15}, {1/5} = {3/15}', 'Amplificăm cu 5 și cu 3.'], ['{5/15} + {3/15} = {8/15}', 'Acum adunăm numărătorii.']], ok: 5 + 3 === 8 && Math.abs(1 / 3 + 1 / 5 - 8 / 15) < 1e-12 },
      { q: 'Calculează: {2/3} + {1/4}.', tip: 'frac', r: '11/12', z: '3/7', e: SIMPLU, w: {
        '3/7': 'Ai adunat sus cu sus și jos cu jos. Treimile și pătrimile sunt părți diferite: adu-le întâi la același numitor.',
        '3/12': 'Numitorul comun 12 e bun, dar n-ai amplificat numărătorii: două treimi înseamnă 8 doisprezecimi, nu două.' },
        s: [['c.m.m.m.c.(3, 4) = ==12==', 'Numitorul comun este 12.'], ['{2/3} = {8/12}, {1/4} = {3/12}', 'Amplificăm cu 4 și cu 3.'], ['{8/12} + {3/12} = {11/12}', 'Acum adunăm numărătorii.']], ok: 8 + 3 === 11 && Math.abs(2 / 3 + 1 / 4 - 11 / 12) < 1e-12 }] },
    { n: 'Scăderea cu numitori diferiți', h: 'Ca la adunare: întâi același numitor, apoi scazi numărătorii. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Calculează: {5/6} − {2/9}.', tip: 'frac', r: '11/18', z: '3/3', e: SIMPLU, w: {
        '3/3': 'Ai scăzut sus cu sus și jos cu jos (9 − 6). Șesimile și noimile sunt părți diferite: adu-le întâi la același numitor.',
        '3/18': 'Numitorul comun 18 e bun, dar n-ai amplificat numărătorii: {5/6} = {15/18}, nu {5/18}.' },
        s: [['c.m.m.m.c.(6, 9) = ==18==', 'Numitorul comun este 18.'], ['{5/6} = {15/18}, {2/9} = {4/18}', 'Amplificăm cu 3 și cu 2.'], ['{15/18} − {4/18} = {11/18}', 'Acum scădem numărătorii.']], ok: 15 - 4 === 11 && Math.abs(5 / 6 - 2 / 9 - 11 / 18) < 1e-12 },
      { q: 'Calculează: {7/9} − {5/12}.', tip: 'frac', r: '13/36', z: '2/3', e: SIMPLU, w: {
        '2/3': 'Ai scăzut sus cu sus și jos cu jos (12 − 9). Noimile și doisprezecimile sunt părți diferite: adu-le întâi la același numitor.',
        '2/36': 'Numitorul comun 36 e bun, dar n-ai amplificat numărătorii: {7/9} = {28/36}, nu {7/36}.' },
        s: [['c.m.m.m.c.(9, 12) = ==36==', 'Numitorul comun este 36.'], ['{7/9} = {28/36}, {5/12} = {15/36}', 'Amplificăm cu 4 și cu 3.'], ['{28/36} − {15/36} = {13/36}', 'Acum scădem numărătorii.']], ok: 28 - 15 === 13 && Math.abs(7 / 9 - 5 / 12 - 13 / 36) < 1e-12 }] },
    { n: 'O problemă', h: 'Întregul (toată cartea, toată pizza) este 1. Scrie-l cu același numitor ca fracțiile. Vezi exercițiul rezolvat 5.', v: [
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
