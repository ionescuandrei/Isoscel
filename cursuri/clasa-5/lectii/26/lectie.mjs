// Lecția 26, fără clip (video: false). Teoria și capcana vin din caiet (cap3.mjs, lecția 7); aici stau exercițiile.
// Formatul: vezi lectii/20. La exercițiul 2 se poate scrie și o fracție (fr: true). Activitatea: minutele ca parte dintr-o oră.
const eq = (a, b) => Math.abs(a - b) < 1e-9;
export default {
  nr: 26, cap: 2, idx: 6, activ: 'ceas', video: false, teorie: { intro: [0], regula: 1 },
  pregatire: { t: 'Ce trebuie să știi deja: trecerea de la fracție la zecimală', lectie: 25, p: [
    'O fracție ordinară devine zecimală prin împărțire: {3/4} = 3 : 4 = 0,75.',
    'O zecimală finită devine fracție cu numitorul 10, 100…: 0,6 = {6/10} = {3/5}. O periodică simplă, cu numitorul din cifre de 9: 0,(3) = {3/9} = {1/3}.'],
    q: [['Scrie {1/2} cu virgulă.', '0,5, pentru că 1 : 2 = 0,5.'], ['Scrie 0,25 ca fracție ireductibilă.', '{25/100}«(25» = {1/4}.'], ['Scrie 0,(6) ca fracție ireductibilă.', '{6/9}«(3» = {2/3}.']],
    ok: eq(3 / 4, 0.75) && eq(6 / 10, 3 / 5) && eq(1 / 2, 0.5) && 25 / 25 === 1 && 100 / 25 === 4 && 6 / 3 === 2 && 9 / 3 === 3 },
  rezolvate: [
    { t: 'Ordinea operațiilor', q: 'Calculează 4,5 − 1,5 · 2,4.', s: [
      ['1,5 · 2,4 = 3,6', 'Întâi înmulțirea: 15 · 24 = 360, două zecimale.'],
      ['4,5 − 3,6 = 0,9', 'Apoi scăderea.'],
      ['Rezultatul: 0,9', 'Dacă făceai întâi scăderea, ieșea 3 · 2,4 = 7,2: alt rezultat, greșit.']], ok: 15 * 24 === 360 && eq(4.5 - 1.5 * 2.4, 0.9) && eq((4.5 - 1.5) * 2.4, 7.2) },
    { t: 'Fracție și zecimală', q: 'Calculează {2/5} + 0,35.', s: [
      ['{2/5} = {4/10} = 0,4', 'Le aducem la aceeași formă: amplificăm cu 2.'],
      ['0,40 + 0,35 = 0,75', 'Adunăm cu virgula sub virgulă.'],
      ['Rezultatul: 0,75 = {3/4}', 'Puteam lucra și cu fracții: {2/5} + {7/20} = {8/20} + {7/20} = {15/20} = {3/4}.']], ok: eq(2 / 5 + 0.35, 0.75) && eq(0.35, 7 / 20) && eq(15 / 20, 3 / 4) },
    { t: 'Cu o periodică', q: 'Calculează 0,(3) · 4,5.', s: [
      ['0,(3) = {3/9} = {1/3}', 'Periodica nu se oprește, deci o scriem ca fracție.'],
      ['{1/3} · 4,5 = 4,5 : 3', 'O treime dintr-un număr înseamnă împărțirea lui la 3.'],
      ['4,5 : 3 = 1,5', 'Rezultatul. Cu 0,33 în loc de 0,(3) ar fi ieșit 1,485, doar aproape.']], ok: eq(4.5 / 3, 1.5) && eq(0.33 * 4.5, 1.485) },
    { t: 'Paranteze', q: 'Calculează (3 − 0,6) : {4/5}.', s: [
      ['3 − 0,6 = 2,4', 'Întâi paranteza: 3,0 − 0,6.'],
      ['{4/5} = {8/10} = 0,8', 'Scriem fracția cu virgulă.'],
      ['2,4 : 0,8 = 24 : 8 = 3', 'Mutăm virgula un loc la dreapta la ambele numere.']], ok: eq((3 - 0.6) / (4 / 5), 3) },
    { t: 'Ore și minute', q: 'Un drum durează 2 h 15 min. Cât înseamnă asta în ore, cu virgulă?', s: [
      ['15 min = {15/60} h', 'O oră are 60 de minute, nu 100.'],
      ['{15/60}«(15» = {1/4} = 0,25', 'Simplificăm cu 15, apoi împărțim: 1 : 4 = 0,25.'],
      ['2 h 15 min = 2,25 h', 'Nu 2,15 h: aceea ar însemna 2 ore și 9 minute (0,15 · 60 = 9).']], ok: eq(15 / 60, 0.25) && eq(0.15 * 60, 9) }],
  ex: [
    { n: 'Ordinea operațiilor', h: 'Întâi înmulțirile și împărțirile, apoi adunările și scăderile. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Calculează: 1,8 + 0,4 · 3.', tip: 'num', r: '3', z: '6.6', w: {
        '6.6': 'Ai adunat întâi: (1,8 + 0,4) · 3. Înmulțirea are prioritate: 0,4 · 3 = 1,2, apoi 1,8 + 1,2 = 3.' },
        s: [['0,4 · 3 = 1,2', 'Întâi înmulțirea.'], ['1,8 + 1,2 = 3', 'Apoi adunarea.']], ok: eq(1.8 + 0.4 * 3, 3) && eq((1.8 + 0.4) * 3, 6.6) },
      { q: 'Calculează: 6 − 2,5 · 2.', tip: 'num', r: '1', z: '7', w: {
        '7': 'Ai scăzut întâi: (6 − 2,5) · 2. Înmulțirea are prioritate: 2,5 · 2 = 5, apoi 6 − 5 = 1.' },
        s: [['2,5 · 2 = 5', 'Întâi înmulțirea.'], ['6 − 5 = 1', 'Apoi scăderea.']], ok: eq(6 - 2.5 * 2, 1) && eq((6 - 2.5) * 2, 7) }] },
    { n: 'Fracție și zecimală', h: 'Scrie totul în același fel: fracția cu virgulă (prin împărțire) sau zecimala ca fracție. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Calculează: {1/4} + 0,5.', tip: 'num', fr: true, r: '0.75', z: '1.9', w: {
        '1.9': 'Linia de fracție nu este virgulă: {1/4} nu este 1,4, ci 1 : 4 = 0,25. Atunci 0,25 + 0,5 = 0,75.',
        '0.3': 'Ai adunat 0,25 cu 0,05. Aliniază virgulele: 0,25 + 0,50 = 0,75.' },
        s: [['{1/4} = 1 : 4 = 0,25', 'Scriem fracția cu virgulă.'], ['0,25 + 0,50 = 0,75', 'Virgula sub virgulă.']], ok: eq(1 / 4 + 0.5, 0.75) && eq(0.25 + 0.05, 0.3) },
      { q: 'Calculează: {3/5} + 1,25.', tip: 'num', fr: true, r: '1.85', z: '4.75', w: {
        '4.75': 'Linia de fracție nu este virgulă: {3/5} nu este 3,5, ci 3 : 5 = 0,6. Atunci 0,60 + 1,25 = 1,85.',
        '1.31': 'Ai adunat 0,06 în loc de 0,6. {3/5} = {6/10} = 0,6, iar 0,60 + 1,25 = 1,85.' },
        s: [['{3/5} = {6/10} = 0,6', 'Scriem fracția cu virgulă.'], ['0,60 + 1,25 = 1,85', 'Virgula sub virgulă.']], ok: eq(3 / 5 + 1.25, 1.85) && eq(3.5 + 1.25, 4.75) && eq(0.06 + 1.25, 1.31) }] },
    { n: 'Paranteze și împărțire', h: 'Calculează întâi paranteza, apoi scrie fracția cu virgulă și mută virgula la ambele numere. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Calculează: (2,1 + 0,6) : {9/10}.', tip: 'num', r: '3', z: '30', w: {
        '30': 'Ai mutat virgula doar la 2,7. Mut-o la amândouă: 2,7 : 0,9 = 27 : 9 = 3.',
        '0.3': 'Ai mutat virgula doar la 0,9: 2,7 : 9 = 0,3. Mut-o la amândouă: 27 : 9 = 3.' },
        s: [['2,1 + 0,6 = 2,7', 'Întâi paranteza.'], ['{9/10} = 0,9', 'Fracția cu virgulă.'], ['2,7 : 0,9 = 27 : 9 = 3', 'Mutăm virgula la ambele numere.']], ok: eq((2.1 + 0.6) / 0.9, 3) && eq(27 / 0.9, 30) && eq(2.7 / 9, 0.3) },
      { q: 'Calculează: (5 − 1,8) : {2/5}.', tip: 'num', r: '8', z: '0.8', w: {
        '0.8': 'Ai mutat virgula doar la 0,4: 3,2 : 4 = 0,8. Mut-o la amândouă: 32 : 4 = 8.',
        '80': 'Ai mutat virgula doar la 3,2: 32 : 0,4 = 80. Mut-o la amândouă: 32 : 4 = 8.' },
        s: [['5 − 1,8 = 3,2', 'Întâi paranteza: 5,0 − 1,8.'], ['{2/5} = {4/10} = 0,4', 'Fracția cu virgulă.'], ['3,2 : 0,4 = 32 : 4 = 8', 'Mutăm virgula la ambele numere.']], ok: eq((5 - 1.8) / (2 / 5), 8) && eq(3.2 / 4, 0.8) && eq(32 / 0.4, 80) }] },
    { n: 'Cu o periodică', h: 'O periodică o scrii ca fracție înainte să calculezi: 0,(3) = {1/3}, 0,(6) = {2/3}. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Calculează: 0,(6) · 3,3.', tip: 'num', r: '2.2', z: '1.98', w: {
        '1.98': 'Ai calculat cu 0,6, dar 0,(6) = 0,666… = {2/3}. Atunci {2/3} · 3,3 = 3,3 : 3 · 2 = 2,2.',
        '2.178': 'Ai rotunjit 0,(6) la 0,66 și a ieșit doar aproape. Cu fracția: {2/3} · 3,3 = 1,1 · 2 = 2,2.' },
        s: [['0,(6) = {6/9} = {2/3}', 'Periodica devine fracție.'], ['3,3 : 3 = 1,1', 'O treime din 3,3.'], ['1,1 · 2 = 2,2', 'Două treimi din 3,3.']], ok: eq(2 / 3 * 3.3, 2.2) && eq(0.6 * 3.3, 1.98) && eq(0.66 * 3.3, 2.178) && eq(3.3 / 3, 1.1) },
      { q: 'Calculează: 0,(3) · 7,2.', tip: 'num', r: '2.4', z: '2.16', w: {
        '2.16': 'Ai calculat cu 0,3, dar 0,(3) = 0,333… = {1/3}. O treime din 7,2 este 7,2 : 3 = 2,4.',
        '2.376': 'Ai rotunjit 0,(3) la 0,33 și a ieșit doar aproape. Cu fracția: {1/3} · 7,2 = 7,2 : 3 = 2,4.' },
        s: [['0,(3) = {3/9} = {1/3}', 'Periodica devine fracție.'], ['{1/3} · 7,2 = 7,2 : 3', 'O treime din 7,2.'], ['7,2 : 3 = 2,4', 'Rezultatul.']], ok: eq(7.2 / 3, 2.4) && eq(0.3 * 7.2, 2.16) && eq(0.33 * 7.2, 2.376) }] },
    { n: 'Ore și minute', h: 'O oră are 60 de minute, nu 100: minutele devin o fracție cu numitorul 60, pe care o simplifici și o scrii cu virgulă. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Scrie 2 h 24 min în ore, cu virgulă.', tip: 'num', u: 'h', r: '2.4', z: '2.24', w: {
        '2.24': 'Ora are 60 de minute, nu 100. 24 min = {24/60} h = {2/5} h = 0,4 h, deci 2,4 h.' },
        s: [['24 min = {24/60} h', 'Minutele dintr-o oră.'], ['{24/60}«(12» = {2/5} = 0,4', 'Simplificăm cu 12, apoi scriem cu virgulă.'], ['2 h 24 min = 2,4 h', 'Verificare: 0,4 · 60 = 24 de minute.']], ok: eq(24 / 60, 0.4) && 24 / 12 === 2 && 60 / 12 === 5 && eq(0.4 * 60, 24) },
      { q: 'Scrie 1 h 48 min în ore, cu virgulă.', tip: 'num', u: 'h', r: '1.8', z: '1.48', w: {
        '1.48': 'Ora are 60 de minute, nu 100. 48 min = {48/60} h = {4/5} h = 0,8 h, deci 1,8 h.' },
        s: [['48 min = {48/60} h', 'Minutele dintr-o oră.'], ['{48/60}«(12» = {4/5} = 0,8', 'Simplificăm cu 12, apoi scriem cu virgulă.'], ['1 h 48 min = 1,8 h', 'Verificare: 0,8 · 60 = 48 de minute.']], ok: eq(48 / 60, 0.8) && 48 / 12 === 4 && 60 / 12 === 5 && eq(0.8 * 60, 48) }] }
  ]
};
