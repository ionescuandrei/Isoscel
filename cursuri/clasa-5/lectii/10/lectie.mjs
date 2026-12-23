// Lecția 10, fără clip (video: false). Teoria și capcana vin din caiet (cap1.mjs, lecția 10); aici stau exercițiile.
// Formatul: vezi lectii/12–19. Activitatea: suma și diferența pe segmente.
import { seg, fig } from '../../../../fise/caiet-clasa-5/motor.mjs';
export default {
  nr: 10, cap: 0, idx: 9, activ: 'segmente', video: false, teorie: { intro: [0, 4], regula: 6 },
  pregatire: { t: 'Ce trebuie să știi deja: operațiile inverse', lectie: 2, p: [
    'Fiecare operație are o operație care o **desface**: adunarea se desface prin scădere, iar înmulțirea, prin împărțire.',
    'Dacă 15 + x = 22, atunci x = 22 − 15 = 7. Dacă 4 · x = 28, atunci x = 28 : 4 = 7.'],
    q: [['Dacă x + 9 = 20, cât este x?', '11, pentru că 20 − 9 = 11.'], ['Dacă 6 · x = 42, cât este x?', '7, pentru că 42 : 6 = 7.'], ['Ce operație desface împărțirea la 3?', 'Înmulțirea cu 3.']],
    ok: 20 - 9 === 11 && 42 / 6 === 7 && 22 - 15 === 7 && 28 / 4 === 7 },
  rezolvate: [
    { t: 'Suma și „de câte ori”', q: 'Suma a două numere este 36, iar unul este de 3 ori mai mare decât celălalt. Află numerele.', f: fig(seg([['mic', 1, '', ''], ['mare', 3, '', '']], 400, 70, '')), s: [
      ['Mic: 1 segment; mare: 3 segmente', 'Desenăm numărul mic ca un segment; cel mare are 3 segmente la fel.'],
      ['1 + 3 = 4 segmente egale', 'Împreună, cele două numere au 4 segmente egale.'],
      ['36 : 4 = 9', 'Un segment valorează 9: numărul mic este 9.'],
      ['9 · 3 = 27', 'Numărul mare. Proba: 9 + 27 = 36.']], ok: 36 / 4 === 9 && 9 + 27 === 36 && 27 === 3 * 9 },
    { t: 'Suma și diferența', q: 'Suma a două numere este 30, iar diferența lor este 6. Află numerele.', f: fig(seg([['mic', 1, '', ''], ['mare', 1, '6', '']], 400, 110, '')), s: [
      ['Mare = mic + 6', 'Numărul mare are un segment ca cel mic și încă 6 (roșu).'],
      ['30 − 6 = 24', 'Dăm la o parte bucata în plus: rămân 2 segmente egale.'],
      ['24 : 2 = 12', 'Numărul mic este 12.'],
      ['12 + 6 = 18', 'Numărul mare. Proba: 12 + 18 = 30 și 18 − 12 = 6.']], ok: (30 - 6) / 2 === 12 && 12 + 18 === 30 && 18 - 12 === 6 },
    { t: 'Trei numere consecutive', q: 'Suma a trei numere naturale consecutive este 39. Care sunt numerele?', s: [
      ['Al doilea = primul + 1; al treilea = primul + 2', 'Numerele consecutive cresc din 1 în 1.'],
      ['39 − 1 − 2 = 36', 'Dăm la o parte bucățile în plus: rămân 3 segmente egale.'],
      ['36 : 3 = 12', 'Primul număr este 12.'],
      ['12, 13, 14', 'Proba: 12 + 13 + 14 = 39.']], ok: 39 - 3 === 36 && 36 / 3 === 12 && 12 + 13 + 14 === 39 },
    { t: 'Mersul invers', q: 'Mă gândesc la un număr. Îl înmulțesc cu 2, adun 7 și obțin 31. La ce număr m-am gândit?', s: [
      ['Drumul: · 2, apoi + 7, rezultat 31', 'Scriem operațiile în ordinea în care s-au făcut.'],
      ['31 − 7 = 24', 'Ne întoarcem: ultima operație (+ 7) se desface prima, prin scădere.'],
      ['24 : 2 = 12', 'Apoi desfacem înmulțirea cu 2, prin împărțire.'],
      ['Proba: 12 · 2 + 7 = 31', 'M-am gândit la 12.']], ok: (31 - 7) / 2 === 12 && 12 * 2 + 7 === 31 },
    { t: 'Mersul invers, cu scădere', q: 'Mă gândesc la un număr. Scad 4, înmulțesc rezultatul cu 5 și obțin 35. La ce număr m-am gândit?', s: [
      ['Drumul: − 4, apoi · 5, rezultat 35', 'Operațiile, în ordinea în care s-au făcut.'],
      ['35 : 5 = 7', 'Ultima operație a fost înmulțirea cu 5: o desfacem prima, prin împărțire.'],
      ['7 + 4 = 11', 'Apoi desfacem scăderea lui 4, prin adunare.'],
      ['Proba: (11 − 4) · 5 = 35', 'M-am gândit la 11.']], ok: 35 / 5 + 4 === 11 && (11 - 4) * 5 === 35 }],
  ex: [
    { n: 'Suma și „de câte ori”', h: 'Desenează numărul mic ca un segment, iar pe cel mare ca mai multe segmente la fel. Numără segmentele și împarte suma la ele. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Suma a două numere este 45, iar unul este de 2 ori mai mare decât celălalt. Care este numărul mai mic?', tip: 'num', r: '15', z: '30', w: {
        '30': 'Acesta este numărul mai **mare**. Întrebarea cere numărul mai mic.',
        '9': 'Ai împărțit la 5. „De 2 ori mai mare” înseamnă 2 segmente, iar numărul mic mai are unul: în total 3 segmente egale.' },
        s: [['Mic: 1 segment; mare: 2 segmente', 'În total 3 segmente egale.'], ['45 : 3 = 15', 'Numărul mic.'], ['Proba: 15 + 30 = 45', 'Numărul mare este 15 · 2 = 30.']], ok: 45 / 3 === 15 && 15 + 30 === 45 },
      { q: 'Suma a două numere este 56, iar unul este de 3 ori mai mare decât celălalt. Care este numărul mai mic?', tip: 'num', r: '14', z: '42', w: {
        '42': 'Acesta este numărul mai **mare**. Întrebarea cere numărul mai mic.',
        '28': 'Ai împărțit la 2, ca și cum numerele ar fi egale. Numărul mic are 1 segment, cel mare 3: în total 4 segmente egale.' },
        s: [['Mic: 1 segment; mare: 3 segmente', 'În total 4 segmente egale.'], ['56 : 4 = 14', 'Numărul mic.'], ['Proba: 14 + 42 = 56', 'Numărul mare este 14 · 3 = 42.']], ok: 56 / 4 === 14 && 14 + 42 === 56 }] },
    { n: 'Suma și diferența', h: 'Scade întâi diferența din sumă: rămân două segmente egale. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Suma a două numere este 46, iar diferența lor este 8. Care este numărul mai mic?', tip: 'num', r: '19', z: '23', w: {
        '23': 'Ai împărțit suma la 2, ca și cum numerele ar fi egale. Scade întâi diferența: 46 − 8.',
        '27': 'Acesta este numărul mai **mare**. Întrebarea cere numărul mai mic.',
        '38': 'Ai scăzut diferența: 46 − 8 = 38. Acum rămân 2 segmente egale: mai împarte la 2.' },
        s: [['46 − 8 = 38', 'Dăm la o parte diferența.'], ['38 : 2 = 19', 'Rămân 2 segmente egale: numărul mic este 19.'], ['Proba: 19 + 27 = 46 și 27 − 19 = 8', 'Numărul mare este 27.']], ok: (46 - 8) / 2 === 19 && 19 + 27 === 46 },
      { q: 'Suma a două numere este 70, iar diferența lor este 12. Care este numărul mai mic?', tip: 'num', r: '29', z: '35', w: {
        '35': 'Ai împărțit suma la 2, ca și cum numerele ar fi egale. Scade întâi diferența: 70 − 12.',
        '41': 'Acesta este numărul mai **mare**. Întrebarea cere numărul mai mic.',
        '58': 'Ai scăzut diferența: 70 − 12 = 58. Acum rămân 2 segmente egale: mai împarte la 2.' },
        s: [['70 − 12 = 58', 'Dăm la o parte diferența.'], ['58 : 2 = 29', 'Rămân 2 segmente egale: numărul mic este 29.'], ['Proba: 29 + 41 = 70 și 41 − 29 = 12', 'Numărul mare este 41.']], ok: (70 - 12) / 2 === 29 && 29 + 41 === 70 }] },
    { n: 'Mersul invers', h: 'Pornește de la rezultat și desfă operațiile în ordine inversă: ultima făcută se desface prima. Vezi exercițiile rezolvate 4 și 5.', v: [
      { q: 'Mă gândesc la un număr. Îl înmulțesc cu 3, scad 6 și obțin 30. La ce număr m-am gândit?', tip: 'num', r: '12', z: '16', w: {
        '16': 'Ai desfăcut operațiile în ordinea în care s-au făcut. Ultima a fost − 6: o desfaci prima, 30 + 6, apoi împarți la 3.',
        '8': 'Ai scăzut 6 în loc să aduni. Scăderea lui 6 se desface prin **adunare**: 30 + 6 = 36.' },
        s: [['30 + 6 = 36', 'Desfacem ultima operație, − 6, prin adunare.'], ['36 : 3 = 12', 'Desfacem înmulțirea cu 3, prin împărțire.'], ['Proba: 12 · 3 − 6 = 30', 'Numărul este 12.']], ok: (30 + 6) / 3 === 12 && 12 * 3 - 6 === 30 },
      { q: 'Mă gândesc la un număr. Îl împart la 2, adun 5 și obțin 17. La ce număr m-am gândit?', tip: 'num', r: '24', z: '29', w: {
        '29': 'Ai desfăcut operațiile în ordinea în care s-au făcut. Ultima a fost + 5: o desfaci prima, 17 − 5, apoi înmulțești cu 2.',
        '44': 'Ai adunat 5 în loc să scazi. Adunarea lui 5 se desface prin **scădere**: 17 − 5 = 12.' },
        s: [['17 − 5 = 12', 'Desfacem ultima operație, + 5, prin scădere.'], ['12 · 2 = 24', 'Desfacem împărțirea la 2, prin înmulțire.'], ['Proba: 24 : 2 + 5 = 17', 'Numărul este 24.']], ok: (17 - 5) * 2 === 24 && 24 / 2 + 5 === 17 }] },
    { n: 'Banii, de la coadă', h: 'Scrie ce s-a întâmplat cu banii, pas cu pas, apoi întoarce-te de la suma de la final. Vezi exercițiile rezolvate 4 și 5.', v: [
      { q: 'Ana cheltuiește 12 lei, apoi jumătate din banii rămași, și mai are 15 lei. Câți lei a avut la început?', tip: 'num', u: 'lei', r: '42', z: '54', w: {
        '54': 'Ai desfăcut pașii în ordinea în care s-au făcut. Ultimul pas a fost „jumătate”: îl desfaci primul, 15 · 2, apoi aduni cei 12 lei.',
        '30': 'Ai desfăcut doar „jumătatea”: 15 · 2 = 30. Mai adună cei 12 lei cheltuiți la început.' },
        s: [['15 · 2 = 30', 'Înainte să cheltuiască jumătate, Ana avea dublul: 30 de lei.'], ['30 + 12 = 42', 'Înainte să cheltuiască 12 lei, avea 42.'], ['Proba: 42 − 12 = 30; 30 : 2 = 15', 'Ana a avut 42 de lei.']], ok: (42 - 12) / 2 === 15 },
      { q: 'Dan primește 8 lei, apoi cheltuiește jumătate din toți banii pe care îi are, și rămâne cu 20 de lei. Câți lei a avut la început?', tip: 'num', u: 'lei', r: '32', z: '24', w: {
        '24': 'Ai desfăcut pașii în ordinea în care s-au făcut. Ultimul pas a fost „jumătate”: îl desfaci primul, 20 · 2, apoi scazi cei 8 lei primiți.',
        '48': 'Ai adunat cei 8 lei. Dan i-a **primit**, deci la mersul invers îi scazi: 40 − 8.' },
        s: [['20 · 2 = 40', 'Înainte să cheltuiască jumătate, Dan avea 40 de lei.'], ['40 − 8 = 32', 'Înainte să primească 8 lei, avea 32.'], ['Proba: (32 + 8) : 2 = 20', 'Dan a avut 32 de lei.']], ok: (32 + 8) / 2 === 20 }] },
    { n: 'Vârstele', h: 'Diferența de vârstă rămâne aceeași în fiecare an. Desenează vârstele de atunci: diferența ocupă câteva segmente. Vezi exercițiile rezolvate 1 și 2.', v: [
      { q: 'Tata are 42 de ani, iar fiul 10. Peste câți ani va avea tata de 3 ori vârsta fiului?', tip: 'num', u: 'ani', r: '6', z: '16', w: {
        '16': 'Aceasta este vârsta fiului atunci. Întrebarea este **peste câți ani**: 16 − 10.',
        '32': 'Aceasta este diferența de vârstă, care nu se schimbă. Ea ocupă 2 segmente: 32 : 2 = 16, vârsta fiului atunci.' },
        s: [['42 − 10 = 32', 'Diferența de vârstă rămâne 32 de ani.'], ['Tata: 3 segmente; fiul: 1 segment. Diferența: 2 segmente', '32 : 2 = 16: atunci fiul va avea 16 ani.'], ['16 − 10 = 6', 'Peste 6 ani. Proba: tata va avea 48 = 3 · 16.']], ok: (42 - 10) / 2 === 16 && 42 + 6 === 3 * 16 },
      { q: 'Mama are 35 de ani, iar fiica 5. Peste câți ani va avea mama de 4 ori vârsta fiicei?', tip: 'num', u: 'ani', r: '5', z: '10', w: {
        '10': 'Aceasta este vârsta fiicei atunci. Întrebarea este **peste câți ani**: 10 − 5.',
        '30': 'Aceasta este diferența de vârstă, care nu se schimbă. Ea ocupă 3 segmente: 30 : 3 = 10, vârsta fiicei atunci.' },
        s: [['35 − 5 = 30', 'Diferența de vârstă rămâne 30 de ani.'], ['Mama: 4 segmente; fiica: 1 segment. Diferența: 3 segmente', '30 : 3 = 10: atunci fiica va avea 10 ani.'], ['10 − 5 = 5', 'Peste 5 ani. Proba: mama va avea 40 = 4 · 10.']], ok: (35 - 5) / 3 === 10 && 35 + 5 === 4 * 10 }] }
  ]
};
