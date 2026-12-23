// Lecția 15. Teoria și capcana vin din caiet (cap2.mjs, lecția 2); aici stau doar exercițiile interactive.
// Formatul exercițiilor: vezi lectii/14/lectie.mjs. În plus, e = mesajul pentru o fracție echivalentă care nu e cea cerută.
const EXACT = n => `Fracția ta are aceeași valoare, dar cerința este să înmulțești exact cu ${n}.`;
const SIMPLU = n => `Fracția ta are aceeași valoare, dar cerința este să împarți exact la ${n}.`;
const MAI = 'Fracția ta are aceeași valoare, dar se mai poate simplifica. Caută un divizor comun mai mare decât 1.';
// pregatire: caseta „Ce trebuie să știi deja” (întrebări cu răspunsul ascuns); rezolvate: exercițiile rezolvate pas cu pas (q enunț, f desen, s pași, ok verificare).
// Notație ca în manual: «3)» înaintea fracției = amplificăm cu 3; «(2» după fracție = simplificăm cu 2.
import { bar, fig, RED } from '../../../../fise/caiet-clasa-5/motor.mjs';
export default {
  nr: 15, cap: 1, idx: 1, activ: 'bare', fig: true,
  pregatire: { t: 'Ce trebuie să știi deja: divizorii', lectie: 12, p: [
    'Un **divizor** al lui 12 este un număr la care 12 se împarte exact. Îi găsim în perechi: [[1 · 12]], [[2 · 6]], [[3 · 4]]. Deci divizorii lui 12 sunt 1, 2, 3, 4, 6 și 12.',
    'Un **divizor comun** al lui 12 și 18 este un număr la care se împart exact amândouă: 1, 2, 3 și 6. Cel mai mare dintre ei, 6, este **cel mai mare divizor comun**. Se scrie c.m.m.d.c.(12, 18) = 6 sau (12, 18) = 6.'],
    q: [['Care sunt divizorii lui 8?', '1, 2, 4 și 8, din perechile [[1 · 8]] și [[2 · 4]].'], ['Care sunt divizorii comuni ai lui 8 și 12?', '1, 2 și 4. Divizorii lui 12 sunt 1, 2, 3, 4, 6, 12; dintre ei, doar 1, 2 și 4 îl divid și pe 8.'], ['Cât este (8, 12)?', '4, cel mai mare dintre divizorii comuni.']],
    ok: [1, 2, 4, 8].every(d => 8 % d === 0) && [1, 2, 4].every(d => 8 % d === 0 && 12 % d === 0) && 8 % 3 !== 0 && 8 % 6 !== 0 },
  rezolvate: [
    { t: 'Amplificarea, pe desen', q: 'Amplifică fracția {1/2} cu 3.', f: fig(bar(2, 1, RED, 240, 'o doime'), bar(6, 3, RED, 240, 'trei șesimi')), s: [
      ['{1/2}', 'Bara e tăiată în 2 părți egale și luăm 1 parte.'],
      ['Tăiem fiecare parte în 3', 'Acum bara are 2 · 3 = 6 părți, iar partea colorată are 1 · 3 = 3 părți.'],
      ['«3)»{1/2} = {1 · 3/2 · 3} = {3/6}', 'Asta e amplificarea cu 3: înmulțim **și** numărătorul, **și** numitorul cu 3. Cifra mică 3) din stânga arată cu cât amplificăm.'],
      ['1 · 6 = 6 și 2 · 3 = 6', 'Verificare cu testul rapid de mai sus (a · d = b · c): produsele sunt egale, deci {1/2} = {3/6}. Partea colorată a rămas la fel de mare.']], ok: 1 * 3 === 3 && 2 * 3 === 6 && 1 * 6 === 2 * 3 },
    { t: 'Amplificarea, prin calcul', q: 'Amplifică fracția {2/7} cu 5.', s: [
      ['«5)»{2/7}', 'Scriem 5) în stânga fracției: amplificăm cu 5.'],
      ['2 · 5 = 10', 'Înmulțim numărătorul cu 5.'],
      ['7 · 5 = 35', 'Înmulțim și numitorul cu 5. Dacă uităm numitorul, fracția se schimbă.'],
      ['«5)»{2/7} = {10/35}', 'Verificare cu testul rapid de mai sus: 2 · 35 = 70 și 7 · 10 = 70.']], ok: 2 * 5 === 10 && 7 * 5 === 35 && 2 * 35 === 7 * 10 },
    { t: 'Numărul care lipsește', q: 'Ce număr lipsește? {2/3} = {?/15}', s: [
      ['3 · 5 = 15', 'Ne uităm întâi la numitori: din 3 ajungem la 15 înmulțind cu 5, pentru că 15 : 3 = 5.'],
      ['Amplificăm cu 5', 'Numitorul s-a înmulțit cu 5, deci și numărătorul trebuie înmulțit cu 5.'],
      ['«5)»{2/3} = {2 · 5/3 · 5} = {10/15}', 'Numărătorul se înmulțește cu același 5. Lipsește 10.']], ok: 15 / 3 === 5 && 2 * 5 === 10 },
    { t: 'Simplificarea, pe desen', q: 'Simplifică fracția {6/8} cu 2.', f: fig(bar(8, 6, RED, 240, 'șase optimi'), bar(4, 3, RED, 240, 'trei pătrimi')), s: [
      ['6 : 2 = 3 și 8 : 2 = 4', 'Simplificarea e drumul invers al amplificării: **împărțim** și numărătorul, și numitorul la 2.'],
      ['{6/8}«(2» = {3/4}', 'Cifra mică (2 din dreapta arată cu cât simplificăm.'],
      ['Pe bară: lipim părțile câte două', 'Din 8 părți rămân 4, iar din cele 6 părți colorate rămân 3. Partea colorată e la fel de mare.'],
      ['Putem simplifica doar cu un divizor comun', '2 îl divide și pe 6, și pe 8. Cu 3 n-am putea: 8 nu se împarte exact la 3.']], ok: 6 / 2 === 3 && 8 / 2 === 4 && 8 % 3 !== 0 },
    { t: 'Forma ireductibilă', q: 'Adu fracția {24/36} la forma ireductibilă.', s: [
      ['{24/36}«(2» = {12/18}', '24 și 36 sunt pare: simplificăm cu 2.'],
      ['{12/18}«(2» = {6/9}', '12 și 18 sunt tot pare: mai simplificăm o dată cu 2.'],
      ['{6/9}«(3» = {2/3}', '6 și 9 se împart la 3.'],
      ['{2/3} este ireductibilă', '2 și 3 au ca divizor comun doar pe 1: fracția nu se mai poate simplifica.'],
      ['Mai repede: (24, 36) = 12', 'Am simplificat cu 2, cu 2 și cu 3, iar 2 · 2 · 3 = 12. Verificare: 24 = 12 · 2 și 36 = 12 · 3. Dacă simplifici direct cu c.m.m.d.c., termini dintr-o mișcare: {24/36}«(12» = {2/3}.']], ok: 24 / 12 === 2 && 36 / 12 === 3 && 2 * 2 * 3 === 12 && [1, 2, 3, 4, 6, 12].every(d => 24 % d === 0 && 36 % d === 0) }],
  ex: [
    { n: 'Amplificarea', h: 'Amplificare înseamnă că înmulțești și numărătorul, și numitorul cu același număr. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Amplifică fracția {4/7} cu 3.', tip: 'frac', r: '12/21', z: '7/10', e: EXACT(3), w: {
        '7/10': 'Cred că ai adunat 3 sus și jos. La amplificare se **înmulțește**, nu se adună.',
        '12/7': 'Ai înmulțit doar numărătorul. Numitorul se înmulțește și el cu 3.',
        '4/21': 'Ai înmulțit doar numitorul. Numărătorul se înmulțește și el cu 3.' },
        s: [['==4 · 3== = 12', 'Înmulțim numărătorul cu 3.'], ['==7 · 3== = 21', 'Înmulțim și numitorul cu 3.'], ['{4/7} = {12/21}', 'Am obținut o fracție echivalentă.']], ok: 4 * 3 === 12 && 7 * 3 === 21 },
      { q: 'Amplifică fracția {5/6} cu 4.', tip: 'frac', r: '20/24', z: '9/10', e: EXACT(4), w: {
        '9/10': 'Cred că ai adunat 4 sus și jos. La amplificare se **înmulțește**, nu se adună.',
        '20/6': 'Ai înmulțit doar numărătorul. Numitorul se înmulțește și el cu 4.',
        '5/24': 'Ai înmulțit doar numitorul. Numărătorul se înmulțește și el cu 4.' },
        s: [['==5 · 4== = 20', 'Înmulțim numărătorul cu 4.'], ['==6 · 4== = 24', 'Înmulțim și numitorul cu 4.'], ['{5/6} = {20/24}', 'Am obținut o fracție echivalentă.']], ok: 5 * 4 === 20 && 6 * 4 === 24 }] },
    { n: 'Simplificarea', h: 'Simplificare înseamnă că împarți și numărătorul, și numitorul la același număr. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Simplifică fracția {20/35} cu 5.', tip: 'frac', r: '4/7', z: '15/30', e: SIMPLU(5), w: {
        '15/30': 'Cred că ai scăzut 5 sus și jos. La simplificare se **împarte**, nu se scade.',
        '4/35': 'Ai împărțit doar numărătorul. Numitorul se împarte și el la 5.',
        '20/7': 'Ai împărțit doar numitorul. Numărătorul se împarte și el la 5.' },
        s: [['==20 : 5== = 4', 'Împărțim numărătorul la 5.'], ['==35 : 5== = 7', 'Împărțim și numitorul la 5.'], ['{20/35} = {4/7}', 'Am obținut o fracție echivalentă, cu numere mai mici.']], ok: 20 / 5 === 4 && 35 / 5 === 7 },
      { q: 'Simplifică fracția {18/27} cu 9.', tip: 'frac', r: '2/3', z: '9/18', e: SIMPLU(9), w: {
        '9/18': 'Cred că ai scăzut 9 sus și jos. La simplificare se **împarte**, nu se scade.',
        '2/27': 'Ai împărțit doar numărătorul. Numitorul se împarte și el la 9.',
        '18/3': 'Ai împărțit doar numitorul. Numărătorul se împarte și el la 9.' },
        s: [['==18 : 9== = 2', 'Împărțim numărătorul la 9.'], ['==27 : 9== = 3', 'Împărțim și numitorul la 9.'], ['{18/27} = {2/3}', 'Am obținut o fracție echivalentă, cu numere mai mici.']], ok: 18 / 9 === 2 && 27 / 9 === 3 }] },
    { n: 'Numărătorul care lipsește', h: 'Află întâi cu cât s-a înmulțit numitorul. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Ce număr lipsește? {2/3} = {?/18}', tip: 'num', r: '12', z: '17', w: {
        '17': 'Cred că ai adunat 15, cât s-a adăugat la numitor. Numitorul nu a crescut cu 15, ci s-a **înmulțit**: cu cât?',
        '6': '6 arată de câte ori s-a mărit numitorul. Numărătorul trebuie înmulțit cu același număr.',
        '2': 'Numărătorul nu poate rămâne 2: dacă numitorul s-a schimbat, se schimbă și el.' },
        s: [['3 · ==6== = 18', 'Numitorul 3 s-a înmulțit cu 6.'], ['==2 · 6== = 12', 'Înmulțim și numărătorul cu 6.'], ['{2/3} = {12/18}', 'Proba: 2 · 18 = 36 și 3 · 12 = 36.']], ok: 2 * 18 === 3 * 12 },
      { q: 'Ce număr lipsește? {3/4} = {?/20}', tip: 'num', r: '15', z: '19', w: {
        '19': 'Cred că ai adunat 16, cât s-a adăugat la numitor. Numitorul nu a crescut cu 16, ci s-a **înmulțit**: cu cât?',
        '5': '5 arată de câte ori s-a mărit numitorul. Numărătorul trebuie înmulțit cu același număr.',
        '3': 'Numărătorul nu poate rămâne 3: dacă numitorul s-a schimbat, se schimbă și el.' },
        s: [['4 · ==5== = 20', 'Numitorul 4 s-a înmulțit cu 5.'], ['==3 · 5== = 15', 'Înmulțim și numărătorul cu 5.'], ['{3/4} = {15/20}', 'Proba: 3 · 20 = 60 și 4 · 15 = 60.']], ok: 3 * 20 === 4 * 15 }] },
    { n: 'Forma ireductibilă', h: 'Simplifică până când numărătorul și numitorul nu mai au niciun divizor comun în afară de 1. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Adu fracția {48/60} la forma ireductibilă.', tip: 'frac', r: '4/5', z: '5/4', e: MAI, w: {
        '5/4': 'Ai numerele bune, dar în ordine inversă. Ce era sus rămâne sus.',
        '12/1': 'Ai scris divizorul comun, nu fracția. Împarți la el și numărătorul, și numitorul.' },
        s: [['c.m.m.d.c.(48, 60) = ==12==', 'Cel mai mare divizor comun este 12.'], ['==48 : 12== = 4 și ==60 : 12== = 5', 'Împărțim amândoi termenii la 12.'], ['{48/60} = {4/5}', '4 și 5 au ca divizor comun doar pe 1: fracția este ireductibilă.']], ok: 48 / 12 === 4 && 60 / 12 === 5 },
      { q: 'Adu fracția {36/48} la forma ireductibilă.', tip: 'frac', r: '3/4', z: '4/3', e: MAI, w: {
        '4/3': 'Ai numerele bune, dar în ordine inversă. Ce era sus rămâne sus.',
        '12/1': 'Ai scris divizorul comun, nu fracția. Împarți la el și numărătorul, și numitorul.' },
        s: [['c.m.m.d.c.(36, 48) = ==12==', 'Cel mai mare divizor comun este 12.'], ['==36 : 12== = 3 și ==48 : 12== = 4', 'Împărțim amândoi termenii la 12.'], ['{36/48} = {3/4}', '3 și 4 au ca divizor comun doar pe 1: fracția este ireductibilă.']], ok: 36 / 12 === 3 && 48 / 12 === 4 }] },
    { n: 'Numărul necunoscut', h: 'Simplifică întâi fracția din dreapta. Apoi amplific-o, ca să aibă numitorul din stânga.', v: [
      { q: 'Află numărul natural x, dacă {x/12} = {15/20}.', tip: 'num', r: '9', z: '7', w: {
        '7': 'Cred că ai scăzut aceeași diferență: 20 - 12 = 8 și 15 - 8 = 7. Fracțiile echivalente nu se obțin prin scădere.',
        '3': 'Ai simplificat bine, {15/20} = {3/4}. Dar în stânga numitorul este 12, nu 4: mai ai un pas.' },
        s: [['{15/20} = ==({3/4})==', 'Simplificăm cu 5.'], ['{3/4} = {9/12}', 'Amplificăm cu 3, ca să ajungem la numitorul 12.'], ['x = ==9==', 'Proba: 9 · 20 = 180 și 12 · 15 = 180.']], ok: 9 * 20 === 12 * 15 },
      { q: 'Află numărul natural x, dacă {x/15} = {8/10}.', tip: 'num', r: '12', z: '13', w: {
        '13': 'Cred că ai adunat aceeași diferență: 15 - 10 = 5 și 8 + 5 = 13. Fracțiile echivalente nu se obțin prin adunare.',
        '4': 'Ai simplificat bine, {8/10} = {4/5}. Dar în stânga numitorul este 15, nu 5: mai ai un pas.' },
        s: [['{8/10} = ==({4/5})==', 'Simplificăm cu 2.'], ['{4/5} = {12/15}', 'Amplificăm cu 3, ca să ajungem la numitorul 15.'], ['x = ==12==', 'Proba: 12 · 10 = 120 și 15 · 8 = 120.']], ok: 12 * 10 === 15 * 8 }] }
  ]
};
