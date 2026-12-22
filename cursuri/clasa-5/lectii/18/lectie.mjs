// Lecția 18. Teoria și capcana vin din caiet (cap2.mjs, lecția 5); aici stau doar exercițiile interactive.
// Formatul exercițiilor: vezi lectii/14–17. La 'num', elevul poate scrie și o fracție a/b; cheile din w se potrivesc după valoare (2/20 = 1/10). Dialogul e cel din caiet (jumătate din jumătate).
const SIMPLU = 'Valoarea e bună, dar se mai poate simplifica. Simplifică înainte să înmulțești.';
export default {
  nr: 18, cap: 1, idx: 4, activ: 'produs', teorie: { intro: [1], regula: 0 },
  ex: [
    { n: 'Înmulțirea', h: 'La înmulțire nu cauți numitor comun: înmulțești numărătorii între ei și numitorii între ei.', v: [
      { q: 'Calculează: {3/4} · {5/7}.', tip: 'frac', r: '15/28', z: '8/11', e: 'Valoarea e bună, dar se mai poate simplifica.', w: {
        '8/11': 'Ai adunat sus cu sus și jos cu jos. Aici e o **înmulțire**: 3 · 5 sus și 4 · 7 jos.',
        '21/20': 'Ai înmulțit în cruce (3 · 7 și 4 · 5). La înmulțire, numărătorul merge cu numărătorul, numitorul cu numitorul.' },
        s: [['{3/4} · {5/7}', 'Nu ai ce simplifica: 3 și 7, ca și 5 și 4, au ca divizor comun doar pe 1.'], ['==3 · 5== = 15, ==4 · 7== = 28', 'Înmulțim sus cu sus și jos cu jos.'], ['{3/4} · {5/7} = {15/28}', 'Acesta e rezultatul.']], ok: 3 * 5 === 15 && 4 * 7 === 28 },
      { q: 'Calculează: {2/5} · {4/9}.', tip: 'frac', r: '8/45', z: '6/14', e: 'Valoarea e bună, dar se mai poate simplifica.', w: {
        '6/14': 'Ai adunat sus cu sus și jos cu jos. Aici e o **înmulțire**: 2 · 4 sus și 5 · 9 jos.',
        '18/20': 'Ai înmulțit în cruce (2 · 9 și 5 · 4). La înmulțire, numărătorul merge cu numărătorul, numitorul cu numitorul.' },
        s: [['{2/5} · {4/9}', 'Nu ai ce simplifica: 2 și 9, ca și 4 și 5, au ca divizor comun doar pe 1.'], ['==2 · 4== = 8, ==5 · 9== = 45', 'Înmulțim sus cu sus și jos cu jos.'], ['{2/5} · {4/9} = {8/45}', 'Acesta e rezultatul.']], ok: 2 * 4 === 8 && 5 * 9 === 45 }] },
    { n: 'Un număr natural ori o fracție', h: 'Scrie numărul natural ca fracție cu numitorul 1, apoi înmulțește.', v: [
      { q: 'Calculează: 6 · {2/5}.', tip: 'frac', r: '12/5', z: '12/30', e: 'Valoarea e bună, dar se poate scrie mai simplu: numitorul rămâne 5.', w: {
        '12/30': 'Ai înmulțit cu 6 și numitorul. Dar 6 = {6/1}: numitorul se înmulțește cu 1, deci rămâne 5.',
        '8/5': 'Ai adunat 6 cu 2. Aici e o **înmulțire**: 6 · 2 = 12.' },
        s: [['6 = {6/1}', 'Numărul natural are numitorul 1.'], ['{6/1} · {2/5} = {6 · 2/1 · 5}', 'Înmulțim sus cu sus și jos cu jos.'], ['6 · {2/5} = {12/5}', 'Adică 6 bucăți de câte două cincimi.']], ok: 6 * 2 === 12 && 1 * 5 === 5 },
      { q: 'Calculează: 4 · {3/7}.', tip: 'frac', r: '12/7', z: '12/28', e: 'Valoarea e bună, dar se poate scrie mai simplu: numitorul rămâne 7.', w: {
        '12/28': 'Ai înmulțit cu 4 și numitorul. Dar 4 = {4/1}: numitorul se înmulțește cu 1, deci rămâne 7.',
        '7/7': 'Ai adunat 4 cu 3. Aici e o **înmulțire**: 4 · 3 = 12.' },
        s: [['4 = {4/1}', 'Numărul natural are numitorul 1.'], ['{4/1} · {3/7} = {4 · 3/1 · 7}', 'Înmulțim sus cu sus și jos cu jos.'], ['4 · {3/7} = {12/7}', 'Adică 4 bucăți de câte trei șeptimi.']], ok: 4 * 3 === 12 && 1 * 7 === 7 }] },
    { n: 'Simplifică înainte', h: 'Caută un divizor comun mai mare decât 1 între un numărător și un numitor (chiar și de la fracții diferite) și simplifică înainte să înmulțești.', v: [
      { q: 'Calculează, simplificând înainte: {6/35} · {14/9}.', tip: 'frac', r: '4/15', z: '20/44', e: SIMPLU, w: {
        '20/44': 'Ai adunat sus cu sus și jos cu jos. Aici e o **înmulțire**.',
        '54/490': 'Ai înmulțit în cruce (6 · 9 și 35 · 14). La înmulțire, numărătorul merge cu numărătorul, numitorul cu numitorul.' },
        s: [['6 cu 9: ==2== și ==3==', 'Simplificăm 6 și 9 cu 3.'], ['14 cu 35: ==2== și ==5==', 'Simplificăm 14 și 35 cu 7.'], ['{2 · 2/5 · 3} = {4/15}', 'Acum înmulțim numerele mici.']], ok: Math.abs(6 / 35 * 14 / 9 - 4 / 15) < 1e-12 },
      { q: 'Calculează, simplificând înainte: {10/21} · {7/15}.', tip: 'frac', r: '2/9', z: '17/36', e: SIMPLU, w: {
        '17/36': 'Ai adunat sus cu sus și jos cu jos. Aici e o **înmulțire**.',
        '150/147': 'Ai înmulțit în cruce (10 · 15 și 21 · 7). La înmulțire, numărătorul merge cu numărătorul, numitorul cu numitorul.' },
        s: [['10 cu 15: ==2== și ==3==', 'Simplificăm 10 și 15 cu 5.'], ['7 cu 21: ==1== și ==3==', 'Simplificăm 7 și 21 cu 7.'], ['{2 · 1/3 · 3} = {2/9}', 'Acum înmulțim numerele mici.']], ok: Math.abs(10 / 21 * 7 / 15 - 2 / 9) < 1e-12 }] },
    { n: 'Împărțirea', h: 'Prima fracție rămâne pe loc; o înmulțești cu inversa celei de-a doua.', v: [
      { q: 'Calculează: {5/6} : {2/3}.', tip: 'frac', r: '5/4', z: '4/5', e: SIMPLU, w: {
        '4/5': 'Ai răsturnat **prima** fracție. Prima rămâne pe loc, a doua se răstoarnă: {5/6} · {3/2}.',
        '12/15': 'Ai răsturnat **prima** fracție. Prima rămâne pe loc, a doua se răstoarnă: {5/6} · {3/2}.',
        '10/18': 'Ai înmulțit fracțiile așa cum sunt. La împărțire, a doua fracție se răstoarnă întâi: {5/6} · {3/2}.',
        '5/9': 'Ai înmulțit fracțiile așa cum sunt. La împărțire, a doua fracție se răstoarnă întâi: {5/6} · {3/2}.' },
        s: [['{5/6} : {2/3} = {5/6} · ==({3/2})==', 'Înmulțim cu inversa lui {2/3}.'], ['3 cu 6: ==1== și ==2==', 'Simplificăm 3 și 6 cu 3.'], ['{5 · 1/2 · 2} = {5/4}', 'Rezultatul este {5/4}.']], ok: Math.abs(5 / 6 / (2 / 3) - 5 / 4) < 1e-12 },
      { q: 'Calculează: {2/5} : {4/7}.', tip: 'frac', r: '7/10', z: '10/7', e: SIMPLU, w: {
        '10/7': 'Ai răsturnat **prima** fracție. Prima rămâne pe loc, a doua se răstoarnă: {2/5} · {7/4}.',
        '20/14': 'Ai răsturnat **prima** fracție. Prima rămâne pe loc, a doua se răstoarnă: {2/5} · {7/4}.',
        '8/35': 'Ai înmulțit fracțiile așa cum sunt. La împărțire, a doua fracție se răstoarnă întâi: {2/5} · {7/4}.' },
        s: [['{2/5} : {4/7} = {2/5} · ==({7/4})==', 'Înmulțim cu inversa lui {4/7}.'], ['2 cu 4: ==1== și ==2==', 'Simplificăm 2 și 4 cu 2.'], ['{1 · 7/5 · 2} = {7/10}', 'Rezultatul este {7/10}.']], ok: Math.abs(2 / 5 / (4 / 7) - 7 / 10) < 1e-12 }] },
    { n: 'Câte încap?', h: '„Câte încap” înseamnă împărțire: împarți totalul la mărimea unei bucăți.', v: [
      { q: 'Mama are 4 kg de făină și o pune în pungi de {2/5} kg. Câte pungi umple?', tip: 'num', fr: true, u: 'pungi', r: '10', z: '8/5', w: {
        '8/5': 'Ai înmulțit 4 cu {2/5}. Întrebarea „câte pungi încap” cere o **împărțire**: 4 : {2/5}.',
        '2/20': 'Ai împărțit invers ({2/5} : 4). Împarți totalul la mărimea unei pungi: 4 : {2/5}.' },
        s: [['4 : {2/5}', 'Câte pungi de {2/5} kg încap în 4 kg?'], ['4 · ==({5/2})==', 'Înmulțim cu inversa lui {2/5}.'], ['{4 · 5/2} = {20/2} = 10', 'Mama umple 10 pungi.']], ok: Math.abs(4 / (2 / 5) - 10) < 1e-12 },
      { q: 'Bunicul are 3 kg de nuci și le pune în pungi de {3/8} kg. Câte pungi umple?', tip: 'num', fr: true, u: 'pungi', r: '8', z: '9/8', w: {
        '9/8': 'Ai înmulțit 3 cu {3/8}. Întrebarea „câte pungi încap” cere o **împărțire**: 3 : {3/8}.',
        '3/24': 'Ai împărțit invers ({3/8} : 3). Împarți totalul la mărimea unei pungi: 3 : {3/8}.' },
        s: [['3 : {3/8}', 'Câte pungi de {3/8} kg încap în 3 kg?'], ['3 · ==({8/3})==', 'Înmulțim cu inversa lui {3/8}.'], ['{3 · 8/3} = {24/3} = 8', 'Bunicul umple 8 pungi.']], ok: Math.abs(3 / (3 / 8) - 8) < 1e-12 }] }
  ]
};
