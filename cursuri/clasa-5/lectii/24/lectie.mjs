// Lecția 24, fără clip (video: false). Teoria și capcana vin din caiet (cap3.mjs, lecția 5); aici stau exercițiile.
// Formatul: vezi lectii/20. Activitatea: media ca nivelare a barelor.
const eq = (a, b) => Math.abs(a - b) < 1e-9;
export default {
  nr: 24, cap: 2, idx: 4, activ: 'media', video: false, teorie: { intro: [0], regula: 1 },
  pregatire: { t: 'Ce trebuie să știi deja: împărțirea cu rest', lectie: 4, p: [
    'La împărțire, **deîmpărțitul = împărțitorul · câtul + restul**, iar restul e mai mic decât împărțitorul: 23 : 4 = 5, rest 3, pentru că 4 · 5 + 3 = 23.',
    'Când restul este 0, împărțirea se face exact.'],
    q: [['Cât este 30 : 4?', 'Câtul 7, restul 2: 4 · 7 + 2 = 30.'], ['Cât este 20 : 8?', 'Câtul 2, restul 4: 8 · 2 + 4 = 20.'], ['Ce împărțiri exacte poți scrie din 9 · 4 = 36?', '36 : 4 = 9 și 36 : 9 = 4.']],
    ok: 4 * 5 + 3 === 23 && 4 * 7 + 2 === 30 && 8 * 2 + 4 === 20 && 36 / 4 === 9 && 36 / 9 === 4 },
  rezolvate: [
    { t: 'Restul continuă după virgulă', q: 'Calculează 9 : 8.', s: [
      ['9 : 8 = 1, rest 1', 'Întâi întregii: 8 încape o dată în 9.'],
      ['10 : 8 = 1, rest 2', 'Punem virgula la cât și adăugăm un zero la rest: 1 întreg = 10 zecimi.'],
      ['20 : 8 = 2, rest 4; 40 : 8 = 5, rest 0', 'Continuăm până rămâne restul 0.'],
      ['9 : 8 = 1,125', 'Proba: 8 · 1,125 = 9.']], ok: eq(9 / 8, 1.125) && eq(8 * 1.125, 9) },
    { t: 'Zecimală la număr natural', q: 'Calculează 7,56 : 6.', s: [
      ['7 : 6 = 1, rest 1', 'Împărțim întâi întregii.'],
      ['Coborâm 5: 15 : 6 = 2, rest 3', 'Când coborâm prima zecimală, punem virgula la cât: 1,2…'],
      ['Coborâm 6: 36 : 6 = 6, rest 0', 'Ultima cifră.'],
      ['7,56 : 6 = 1,26', 'Proba: 1,26 · 6 = 7,56.']], ok: eq(7.56 / 6, 1.26) && 15 - 12 === 3 && 36 / 6 === 6 },
    { t: 'Împărțirea la o zecimală', q: 'Calculează 2,88 : 0,4.', s: [
      ['2,88 : 0,4 = 28,8 : 4', 'Mutăm virgula un loc la dreapta la ambele numere: le înmulțim pe amândouă cu 10, iar câtul nu se schimbă.'],
      ['28,8 : 4 = 7,2', '28 : 4 = 7; coborâm 8 și punem virgula: 8 : 4 = 2.'],
      ['Proba: 7,2 · 0,4 = 2,88', '72 · 4 = 288; două zecimale.']], ok: eq(2.88 / 0.4, 7.2) && 72 * 4 === 288 },
    { t: 'Media', q: 'Ana are notele 6, 9, 10 și 8. Care este media lor?', s: [
      ['6 + 9 + 10 + 8 = 33', 'Adunăm toate notele.'],
      ['33 : 4 = 8,25', 'Împărțim la **câte** note sunt: 4.'],
      ['Media este 8,25', 'Este între cea mai mică notă (6) și cea mai mare (10).']], ok: 6 + 9 + 10 + 8 === 33 && eq(33 / 4, 8.25) },
    { t: 'Numărul care lipsește', q: 'Media a patru numere este 6. Trei dintre ele sunt 4, 7 și 8,5. Care este al patrulea?', s: [
      ['6 · 4 = 24', 'Media ori câte numere sunt dă suma lor.'],
      ['4 + 7 + 8,5 = 19,5', 'Suma celor trei cunoscute.'],
      ['24 − 19,5 = 4,5', 'Al patrulea număr. Proba: (4 + 7 + 8,5 + 4,5) : 4 = 24 : 4 = 6.']], ok: eq(24 - (4 + 7 + 8.5), 4.5) && eq((4 + 7 + 8.5 + 4.5) / 4, 6) }],
  ex: [
    { n: 'Împărțirea cu rezultat zecimal', h: 'Când rămâne rest, pui virgula la cât, adaugi un zero la rest și continui. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Calculează: 13 : 4.', tip: 'num', r: '3.25', z: '3.1', w: {
        '3.1': 'Câtul 3 și restul 1 nu se scriu 3,1. Continuă după virgulă: 10 : 4 = 2, rest 2; 20 : 4 = 5. Deci 3,25.',
        '3': 'Te-ai oprit la rest. Continuă după virgulă: 10 : 4 = 2, rest 2; 20 : 4 = 5. Deci 3,25.' },
        s: [['13 : 4 = 3, rest 1', 'Întâi întregii.'], ['10 : 4 = 2, rest 2', 'Virgula la cât, un zero la rest.'], ['20 : 4 = 5, rest 0', 'Ultima cifră.'], ['13 : 4 = 3,25', 'Proba: 4 · 3,25 = 13.']], ok: eq(13 / 4, 3.25) },
      { q: 'Calculează: 11 : 8.', tip: 'num', r: '1.375', z: '1.3', w: {
        '1.3': 'Câtul 1 și restul 3 nu se scriu 1,3. Continuă: 30 : 8 = 3, rest 6; 60 : 8 = 7, rest 4; 40 : 8 = 5. Deci 1,375.',
        '1': 'Te-ai oprit la rest. Continuă după virgulă: 30 : 8 = 3, rest 6; 60 : 8 = 7, rest 4; 40 : 8 = 5.' },
        s: [['11 : 8 = 1, rest 3', 'Întâi întregii.'], ['30 : 8 = 3, rest 6; 60 : 8 = 7, rest 4', 'Virgula la cât, câte un zero la fiecare rest.'], ['40 : 8 = 5, rest 0', 'Ultima cifră.'], ['11 : 8 = 1,375', 'Proba: 8 · 1,375 = 11.']], ok: eq(11 / 8, 1.375) && 30 - 24 === 6 && 60 - 56 === 4 }] },
    { n: 'Împărțirea la 10, 100, 1 000', h: 'La împărțire, virgula se mută spre **stânga**, cu atâtea locuri câte zerouri sunt. Numărul se micșorează. Vezi ideea lecției.', v: [
      { q: 'Calculează: 46,5 : 100.', tip: 'num', r: '0.465', z: '4650', w: {
        '4650': 'Ai mutat virgula spre dreapta: aceea este înmulțirea cu 100. La împărțire numărul se micșorează: 0,465.',
        '4.65': 'Ai mutat virgula un singur loc. 100 are două zerouri: 0,465.' },
        s: [['100 are două zerouri', 'Virgula se mută două locuri la stânga.'], ['46,5 → 4,65 → 0,465', 'În fața lui 4 punem 0.'], ['46,5 : 100 = 0,465', 'Numărul a scăzut de 100 de ori.']], ok: eq(46.5 / 100, 0.465) },
      { q: 'Calculează: 3,2 : 1 000.', tip: 'num', r: '0.0032', z: '3200', w: {
        '3200': 'Ai mutat virgula spre dreapta: aceea este înmulțirea cu 1 000. La împărțire numărul se micșorează: 0,0032.',
        '0.032': 'Ai mutat virgula două locuri. 1 000 are trei zerouri: 0,0032.' },
        s: [['1 000 are trei zerouri', 'Virgula se mută trei locuri la stânga.'], ['3,2 → 0,32 → 0,032 → 0,0032', 'Când se termină cifrele, completăm cu zerouri.'], ['3,2 : 1 000 = 0,0032', 'Numărul a scăzut de 1 000 de ori.']], ok: eq(3.2 / 1000, 0.0032) }] },
    { n: 'Zecimală la număr natural', h: 'Împarți ca de obicei și pui virgula la cât exact când cobori prima zecimală. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Calculează: 9,36 : 4.', tip: 'num', r: '2.34', z: '23.4', w: {
        '23.4': 'Virgula e pusă prea târziu. 9 : 4 = 2, iar când cobori prima zecimală (3) pui virgula: câtul începe cu 2,… Deci 2,34.',
        '234': 'Ai uitat virgula. Când cobori prima zecimală, o pui la cât: 2,34.' },
        s: [['9 : 4 = 2, rest 1', 'Întâi întregii.'], ['Coborâm 3: 13 : 4 = 3, rest 1', 'Prima zecimală: punem virgula la cât, 2,3…'], ['Coborâm 6: 16 : 4 = 4', 'Ultima cifră.'], ['9,36 : 4 = 2,34', 'Proba: 2,34 · 4 = 9,36.']], ok: eq(9.36 / 4, 2.34) },
      { q: 'Calculează: 5,85 : 5.', tip: 'num', r: '1.17', z: '11.7', w: {
        '11.7': 'Virgula e pusă prea târziu. 5 : 5 = 1, iar când cobori prima zecimală (8) pui virgula: câtul începe cu 1,… Deci 1,17.',
        '117': 'Ai uitat virgula. Când cobori prima zecimală, o pui la cât: 1,17.' },
        s: [['5 : 5 = 1, rest 0', 'Întâi întregii.'], ['Coborâm 8: 8 : 5 = 1, rest 3', 'Prima zecimală: punem virgula la cât, 1,1…'], ['Coborâm 5: 35 : 5 = 7', 'Ultima cifră.'], ['5,85 : 5 = 1,17', 'Proba: 1,17 · 5 = 5,85.']], ok: eq(5.85 / 5, 1.17) }] },
    { n: 'Împărțirea la o zecimală', h: 'Mută virgula spre dreapta la **ambele** numere, cu același număr de locuri, până când împărțitorul devine natural. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Calculează: 4,2 : 0,6.', tip: 'num', r: '7', z: '0.7', w: {
        '0.7': 'Ai mutat virgula doar la împărțitor (4,2 : 6). Mut-o la amândouă: 42 : 6 = 7.',
        '70': 'Ai mutat virgula doar la deîmpărțit (42 : 0,6). Mut-o la amândouă: 42 : 6 = 7.' },
        s: [['4,2 : 0,6 = 42 : 6', 'Înmulțim ambele numere cu 10.'], ['42 : 6 = 7', 'Acum împărțim la un număr natural.'], ['Proba: 7 · 0,6 = 4,2', 'Câtul ori împărțitorul dă deîmpărțitul.']], ok: eq(4.2 / 0.6, 7) && eq(4.2 / 6, 0.7) && eq(42 / 0.6, 70) },
      { q: 'Calculează: 1,35 : 0,05.', tip: 'num', r: '27', z: '2.7', w: {
        '2.7': 'Ai mutat virgula un loc la un număr și două locuri la celălalt. 0,05 are două zecimale: mută virgula două locuri la ambele numere, 135 : 5 = 27.',
        '0.27': 'Ai mutat virgula doar la împărțitor (1,35 : 5). Mut-o la amândouă: 135 : 5 = 27.' },
        s: [['1,35 : 0,05 = 135 : 5', 'Înmulțim ambele numere cu 100: 0,05 are două zecimale.'], ['135 : 5 = 27', 'Acum împărțim la un număr natural.'], ['Proba: 27 · 0,05 = 1,35', 'Câtul ori împărțitorul dă deîmpărțitul.']], ok: eq(1.35 / 0.05, 27) && eq(13.5 / 5, 2.7) && eq(1.35 / 5, 0.27) }] },
    { n: 'Media', h: 'Aduni toate numerele și împarți la **câte** sunt. Media este între cel mai mic și cel mai mare număr. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Calculează media numerelor 6, 7 și 11.', tip: 'num', r: '8', z: '12', w: {
        '12': 'Ai împărțit la 2, dar sunt **trei** numere: 24 : 3 = 8. Media nu poate fi mai mare decât cel mai mare număr, 11.',
        '24': 'Aceasta este suma. Media este suma împărțită la câte numere sunt: 24 : 3 = 8.' },
        s: [['6 + 7 + 11 = 24', 'Adunăm numerele.'], ['24 : 3 = 8', 'Sunt trei numere.'], ['Media este 8', 'Este între 6 și 11, cum trebuie.']], ok: (6 + 7 + 11) / 3 === 8 },
      { q: 'Calculează media notelor 9, 7, 8 și 6.', tip: 'num', r: '7.5', z: '10', w: {
        '10': 'Ai împărțit la 3, dar sunt **patru** note: 30 : 4 = 7,5. Media nu poate fi mai mare decât cea mai mare notă, 9.',
        '15': 'Ai împărțit la 2, dar sunt **patru** note: 30 : 4 = 7,5.',
        '30': 'Aceasta este suma. Media este suma împărțită la câte note sunt: 30 : 4 = 7,5.' },
        s: [['9 + 7 + 8 + 6 = 30', 'Adunăm notele.'], ['30 : 4 = 7,5', 'Sunt patru note: 30 : 4 = 7, rest 2; 20 : 4 = 5.'], ['Media este 7,5', 'Este între 6 și 9, cum trebuie.']], ok: (9 + 7 + 8 + 6) / 4 === 7.5 && 30 / 3 === 10 && 30 / 2 === 15 }] }
  ]
};
