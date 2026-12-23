// Lecția 22, fără clip (video: false). Teoria și capcana vin din caiet (cap3.mjs, lecția 3); aici stau exercițiile.
// Formatul: vezi lectii/20. Activitatea: calculul în coloană, cu virgula sub virgulă.
const eq = (a, b) => Math.abs(a - b) < 1e-9;
export default {
  nr: 22, cap: 2, idx: 2, activ: 'coloana', video: false, teorie: { intro: [1], regula: 0 },
  pregatire: { t: 'Ce trebuie să știi deja: proba și împrumutul', lectie: 2, p: [
    'La scădere, **descăzutul = scăzătorul + diferența**. Așa faci proba: 52 − 18 = 34, pentru că 34 + 18 = 52.',
    'Când cifra de sus e mai mică decât cea de jos, **împrumuți** 1 de la cifra din stânga: 1 zece = 10 unități.'],
    q: [['Cât este 70 − 26?', '44. Proba: 44 + 26 = 70.'], ['Află x: x − 15 = 40.', 'x = 55, pentru că 40 + 15 = 55.'], ['Cu ce număr formează 10 fiecare dintre numerele 3 și 6?', '3 cu 7, iar 6 cu 4.']],
    ok: 52 - 18 === 34 && 34 + 18 === 52 && 70 - 26 === 44 && 40 + 15 === 55 && 3 + 7 === 10 && 6 + 4 === 10 },
  rezolvate: [
    { t: 'Virgula sub virgulă', q: 'Calculează 5,8 + 13,47.', s: [
      ['5,80 + 13,47', 'Completăm cu un zero, ca amândouă să aibă două zecimale.'],
      ['Virgula sub virgulă', 'Sutimile sub sutimi, zecimile sub zecimi, unitățile sub unități.'],
      ['580 + 1 347 = 1 927', 'Adunăm ca la numerele naturale.'],
      ['5,8 + 13,47 = 19,27', 'Virgula coboară dreaptă: două zecimale. Estimare: 6 + 13 = 19.']], ok: eq(5.8 + 13.47, 19.27) && 580 + 1347 === 1927 },
    { t: 'Scădem dintr-un număr natural', q: 'Calculează 10 − 3,64.', s: [
      ['10 = 10,00', 'Un număr natural are virgula ascunsă la coadă; adăugăm două zerouri.'],
      ['10,00 − 3,64 = 6,36', 'Scădem ca la naturale: 1 000 − 364 = 636.'],
      ['Proba: 6,36 + 3,64 = 10', 'Diferența plus scăzătorul dă descăzutul.']], ok: 1000 - 364 === 636 && eq(6.36 + 3.64, 10) },
    { t: 'Perechi care fac întregi', q: 'Calculează rapid: 1,35 + 2,9 + 0,65 + 3,1.', s: [
      ['(1,35 + 0,65) + (2,9 + 3,1)', 'Schimbăm ordinea și grupăm, ca la numerele naturale.'],
      ['2 + 6', '1,35 + 0,65 = 2 și 2,9 + 3,1 = 6.'],
      ['8', 'Rezultatul, fără calcule lungi.']], ok: eq(1.35 + 0.65, 2) && eq(2.9 + 3.1, 6) && eq(1.35 + 2.9 + 0.65 + 3.1, 8) },
    { t: 'Ecuația cu zecimale', q: 'Află x: x + 2,75 = 6,1.', s: [
      ['x = 6,1 − 2,75', 'Termenul necunoscut = suma − termenul cunoscut.'],
      ['6,10 − 2,75 = 3,35', 'Completăm cu un zero și scădem.'],
      ['Proba: 3,35 + 2,75 = 6,1', 'Verificăm în ecuație.']], ok: eq(6.1 - 2.75, 3.35) && eq(3.35 + 2.75, 6.1) },
    { t: 'Restul de la magazin', q: 'O carte costă 23,40 lei, iar un caiet 5,85 lei. Plătești cu 50 de lei. Cât primești rest?', s: [
      ['23,40 + 5,85 = 29,25', 'Întâi cât costă amândouă.'],
      ['50,00 − 29,25 = 20,75', 'Apoi scădem totalul din banii dați.'],
      ['Restul: 20,75 lei', 'Adică 20 de lei și 75 de bani. Estimare: 50 − 29 = 21, aproape.']], ok: eq(23.4 + 5.85, 29.25) && eq(50 - 29.25, 20.75) }],
  ex: [
    { n: 'Adunarea', h: 'Aliniază virgulele, nu ultimele cifre. Completează cu zerouri, ca să ai la fel de multe zecimale. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Calculează: 3,6 + 1,48.', tip: 'num', r: '5.08', z: '1.84', w: {
        '1.84': 'Ai aliniat ultimele cifre. Aliniază virgulele: 3,60 + 1,48 = 5,08. Suma nu poate fi mai mică decât 3,6.',
        '4.08': 'Ai uitat transportul: 6 zecimi + 4 zecimi = 10 zecimi, adică încă un întreg. Deci 5,08.',
        '4.108': 'Nu scrii 10 pe locul zecimilor: 10 zecimi fac un întreg. Scrii 0 și duci 1 la unități: 5,08.' },
        s: [['3,60 + 1,48', 'Completăm cu un zero, virgula sub virgulă.'], ['Sutimi: 0 + 8 = 8; zecimi: 6 + 4 = 10', 'Scriem 0 la zecimi și ducem 1 la unități.'], ['Unități: 3 + 1 + 1 = 5', 'Rezultatul: 5,08.']], ok: eq(3.6 + 1.48, 5.08) },
      { q: 'Calculează: 12,5 + 0,75.', tip: 'num', r: '13.25', z: '2', w: {
        '2': 'Ai aliniat ultimele cifre (125 + 75). Aliniază virgulele: 12,50 + 0,75 = 13,25. Suma nu poate fi mai mică decât 12,5.',
        '12.25': 'Ai uitat transportul: 5 zecimi + 7 zecimi = 12 zecimi, adică un întreg și 2 zecimi. Deci 13,25.' },
        s: [['12,50 + 0,75', 'Completăm cu un zero, virgula sub virgulă.'], ['Sutimi: 0 + 5 = 5; zecimi: 5 + 7 = 12', 'Scriem 2 la zecimi și ducem 1 la unități.'], ['Unități: 2 + 0 + 1 = 3; zeci: 1', 'Rezultatul: 13,25.']], ok: eq(12.5 + 0.75, 13.25) }] },
    { n: 'Scăderea dintr-un număr natural', h: 'Un număr natural are virgula la coadă: 9 = 9,00. Adaugă zerourile, apoi scade. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Calculează: 9 − 4,27.', tip: 'num', r: '4.73', z: '5.27', w: {
        '5.27': 'Ai scăzut doar întregii și ai copiat zecimalele. 9 = 9,00, deci scazi și cele 27 de sutimi: 9,00 − 4,27 = 4,73.',
        '5.73': 'Ai uitat împrumutul: ca să scazi zecimalele, iei un întreg din 9. Rămân 8 întregi, iar 8 − 4 = 4. Deci 4,73.' },
        s: [['9,00 − 4,27', 'Adăugăm două zerouri.'], ['900 − 427 = 473', 'Scădem ca la naturale.'], ['4,73', 'Două zecimale. Proba: 4,73 + 4,27 = 9.']], ok: 900 - 427 === 473 && eq(4.73 + 4.27, 9) },
      { q: 'Calculează: 20 − 7,4.', tip: 'num', r: '12.6', z: '13.4', w: {
        '13.4': 'Ai scăzut doar întregii și ai copiat zecimalele. 20 = 20,0: 20,0 − 7,4 = 12,6.',
        '13.6': 'Ai uitat împrumutul: ca să scazi 4 zecimi, iei un întreg din 20. Rămân 19 întregi, iar 19 − 7 = 12. Deci 12,6.' },
        s: [['20,0 − 7,4', 'Adăugăm un zero.'], ['200 − 74 = 126', 'Scădem ca la naturale.'], ['12,6', 'O zecimală. Proba: 12,6 + 7,4 = 20.']], ok: 200 - 74 === 126 && eq(12.6 + 7.4, 20) }] },
    { n: 'Perechi care fac întregi', h: 'Caută perechi de zecimale care fac un întreg (0,3 cu 0,7; 0,25 cu 0,75) și adună-le întâi. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Calculează: 2,6 + 5,85 + 1,4 + 0,15.', tip: 'num', r: '10', z: '9', w: {
        '9': 'Verifică perechile: 2,6 + 1,4 = 4 și 5,85 + 0,15 = 6 (85 de sutimi + 15 sutimi = 100 de sutimi, un întreg). Împreună, 4 + 6 = 10.' },
        s: [['(2,6 + 1,4) + (5,85 + 0,15)', 'Grupăm perechile.'], ['4 + 6', '0,6 + 0,4 = 1 și 0,85 + 0,15 = 1.'], ['10', 'Rezultatul.']], ok: eq(2.6 + 1.4, 4) && eq(5.85 + 0.15, 6) && eq(2.6 + 5.85 + 1.4 + 0.15, 10) },
      { q: 'Calculează: 0,45 + 3,7 + 1,55 + 2,3.', tip: 'num', r: '8', z: '7', w: {
        '7': 'Verifică perechile: 0,45 + 1,55 = 2 și 3,7 + 2,3 = 6 (7 zecimi + 3 zecimi = un întreg). Împreună, 2 + 6 = 8.' },
        s: [['(0,45 + 1,55) + (3,7 + 2,3)', 'Grupăm perechile.'], ['2 + 6', '0,45 + 0,55 = 1 și 0,7 + 0,3 = 1.'], ['8', 'Rezultatul.']], ok: eq(0.45 + 1.55, 2) && eq(3.7 + 2.3, 6) && eq(0.45 + 3.7 + 1.55 + 2.3, 8) }] },
    { n: 'Ecuația', h: 'Termenul necunoscut = suma − celălalt termen; descăzutul = diferența + scăzătorul. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Află x: x + 3,8 = 9,35.', tip: 'num', r: '5.55', z: '13.15', w: {
        '13.15': 'Ai adunat. Când x este termen al unei adunări, îl afli prin **scădere**: x = 9,35 − 3,80 = 5,55.',
        '6.55': 'Ai uitat împrumutul: 3 zecimi − 8 zecimi nu se poate, deci iei un întreg din 9. Rămân 8 întregi: 8 − 3 = 5. Deci 5,55.' },
        s: [['x = 9,35 − 3,8', 'Termenul necunoscut = suma − termenul cunoscut.'], ['9,35 − 3,80 = 5,55', 'Completăm cu un zero și scădem.'], ['Proba: 5,55 + 3,8 = 9,35', 'Verificăm în ecuație.']], ok: eq(9.35 - 3.8, 5.55) && eq(5.55 + 3.8, 9.35) && eq(9.35 + 3.8, 13.15) },
      { q: 'Află x: x − 4,6 = 2,75.', tip: 'num', r: '7.35', z: '1.85', w: {
        '1.85': 'Ai scăzut. x este descăzutul: îl afli prin **adunare**, x = 2,75 + 4,60 = 7,35.',
        '6.35': 'Ai uitat transportul: 7 zecimi + 6 zecimi = 13 zecimi, adică un întreg și 3 zecimi. Deci 7,35.' },
        s: [['x = 2,75 + 4,6', 'Descăzutul = diferența + scăzătorul.'], ['2,75 + 4,60 = 7,35', 'Virgula sub virgulă.'], ['Proba: 7,35 − 4,6 = 2,75', 'Verificăm în ecuație.']], ok: eq(2.75 + 4.6, 7.35) && eq(7.35 - 4.6, 2.75) }] },
    { n: 'Restul de la magazin', h: 'Adună întâi prețurile, apoi scade totalul din banii dați. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Un suc costă 4,35 lei, iar un covrig 2,80 lei. Plătești cu 10 lei. Cât primești rest?', tip: 'num', u: 'lei', r: '2.85', z: '7.15', w: {
        '7.15': 'Acesta este prețul celor două produse. Restul este cât rămâne din 10 lei: 10 − 7,15 = 2,85.',
        '5.65': 'Ai scăzut doar sucul. Adună întâi ambele prețuri: 4,35 + 2,80 = 7,15.' },
        s: [['4,35 + 2,80 = 7,15', 'Cât costă amândouă.'], ['10,00 − 7,15 = 2,85', 'Scădem totalul din 10 lei.'], ['Restul: 2,85 lei', 'Proba: 7,15 + 2,85 = 10.']], ok: eq(4.35 + 2.8, 7.15) && eq(10 - 7.15, 2.85) && eq(10 - 4.35, 5.65) },
      { q: 'Un pix costă 3,75 lei, iar o gumă 1,60 lei. Plătești cu 20 de lei. Cât primești rest?', tip: 'num', u: 'lei', r: '14.65', z: '5.35', w: {
        '5.35': 'Acesta este prețul celor două produse. Restul este cât rămâne din 20 de lei: 20 − 5,35 = 14,65.',
        '16.25': 'Ai scăzut doar pixul. Adună întâi ambele prețuri: 3,75 + 1,60 = 5,35.' },
        s: [['3,75 + 1,60 = 5,35', 'Cât costă amândouă.'], ['20,00 − 5,35 = 14,65', 'Scădem totalul din 20 de lei.'], ['Restul: 14,65 lei', 'Proba: 5,35 + 14,65 = 20.']], ok: eq(3.75 + 1.6, 5.35) && eq(20 - 5.35, 14.65) && eq(20 - 3.75, 16.25) }] }
  ]
};
