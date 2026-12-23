// Lecția 4, fără clip (video: false). Teoria și capcana vin din caiet (cap1.mjs, lecția 4); aici stau exercițiile.
// Activitatea: împărțirea în grupe egale, cu restul la vedere.
export default {
  nr: 4, cap: 0, idx: 3, activ: 'grupe', video: false, teorie: { intro: [0], regula: 1 },
  pregatire: { t: 'Ce trebuie să știi deja: tabla înmulțirii', lectie: 3, p: [
    'Împărțirea e înmulțirea „pe dos”: dacă 6 · 7 = 42, atunci 42 : 6 = 7 și 42 : 7 = 6.',
    'Ca să împarți, cauți în tabla înmulțirii: „de câte ori încape 6 în 42?”'],
    q: [['Cât face 8 · 6?', '48.'], ['Cât face 63 : 9?', '7, pentru că 9 · 7 = 63.'], ['Care este cel mai mare număr din tabla lui 7 mai mic decât 30?', '28 = 7 · 4, pentru că 7 · 5 = 35 trece de 30.']],
    ok: 8 * 6 === 48 && 63 / 9 === 7 && 7 * 4 === 28 && 7 * 5 > 30 },
  rezolvate: [
    { t: 'Împărțirea cu rest', q: 'Află câtul și restul împărțirii 29 : 6.', s: [
      ['6 · 4 = 24, 6 · 5 = 30', '30 trece de 29, deci 6 încape de 4 ori.'],
      ['29 − 24 = 5', 'Restul este 5, mai mic decât 6.'],
      ['Câtul 4, restul 5', 'Proba: 6 · 4 + 5 = 29.']], ok: 6 * 4 + 5 === 29 && 5 < 6 },
    { t: 'Zeroul din cât', q: 'Calculează 749 : 7.', s: [
      ['7 : 7 = 1, rest 0', 'Începem cu prima cifră.'],
      ['Coborâm 4: 7 nu încape în 4, deci scriem 0 la cât', 'Nu sărim peste zero: el ține locul zecilor.'],
      ['Coborâm 9: 49 : 7 = 7, rest 0', 'Câtul este 107, împărțirea e exactă. Proba: 7 · 107 = 749.']], ok: 749 / 7 === 107 },
    { t: 'O împărțire mai lungă, cu rest', q: 'Află câtul și restul împărțirii 1 000 : 7.', s: [
      ['10 : 7 = 1, rest 3', '7 nu încape în 1, deci luăm primele două cifre.'],
      ['30 : 7 = 4, rest 2; 20 : 7 = 2, rest 6', 'Coborâm pe rând câte un 0.'],
      ['Câtul 142, restul 6', 'Proba: 7 · 142 + 6 = 994 + 6 = 1 000.']], ok: 7 * 142 + 6 === 1000 && 6 < 7 },
    { t: 'Aflăm deîmpărțitul', q: 'Împărțind un număr la 8, obții câtul 12 și restul 5. Care este numărul?', s: [
      ['D = Î · C + R', 'Teorema împărțirii cu rest.'],
      ['D = 8 · 12 + 5', 'Înlocuim împărțitorul, câtul și restul.'],
      ['D = 96 + 5 = 101', 'Proba: 101 : 8 = 12, rest 5.']], ok: 8 * 12 + 5 === 101 && 101 % 8 === 5 },
    { t: 'Când restul cere încă o grupă', q: 'La o serbare vin 75 de copii și stau câte 6 la o masă. De câte mese e nevoie?', s: [
      ['75 : 6 = 12, rest 3', '6 · 12 = 72, iar 75 − 72 = 3.'],
      ['12 mese pline și 3 copii în plus', 'Și cei 3 copii au nevoie de un loc.'],
      ['12 + 1 = 13 mese', 'Când restul nu e 0, mai trebuie o masă.']], ok: 6 * 12 + 3 === 75 }],
  ex: [
    { n: 'Restul', h: 'Restul este ce rămâne după cea mai mare grupă completă și e mereu mai mic decât împărțitorul. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Care este restul împărțirii 47 : 6?', tip: 'num', r: '5', z: '7', w: {
        '7': 'Acesta este câtul. Restul este ce rămâne: 47 − 6 · 7 = 5.',
        '11': 'Restul 11 e mai mare decât 6: mai încape un 6. Cu câtul 7, restul este 47 − 42 = 5.' },
        s: [['6 · 7 = 42, 6 · 8 = 48', '48 trece de 47, deci câtul este 7.'], ['47 − 42 = 5', 'Restul este 5.'], ['Proba: 6 · 7 + 5 = 47', 'Și 5 < 6.']], ok: 47 % 6 === 5 },
      { q: 'Care este restul împărțirii 58 : 9?', tip: 'num', r: '4', z: '6', w: {
        '6': 'Acesta este câtul. Restul este ce rămâne: 58 − 9 · 6 = 4.',
        '13': 'Restul 13 e mai mare decât 9: mai încape un 9. Cu câtul 6, restul este 58 − 54 = 4.' },
        s: [['9 · 6 = 54, 9 · 7 = 63', '63 trece de 58, deci câtul este 6.'], ['58 − 54 = 4', 'Restul este 4.'], ['Proba: 9 · 6 + 4 = 58', 'Și 4 < 9.']], ok: 58 % 9 === 4 }] },
    { n: 'Zeroul din cât', h: 'Dacă după ce cobori o cifră împărțitorul nu încape, scrii 0 la cât și cobori următoarea cifră. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Calculează 624 : 6.', tip: 'num', r: '104', z: '14', w: {
        '14': 'Ai sărit peste zero. După ce cobori 2, 6 nu încape în 2: scrii 0 la cât, apoi cobori 4.' },
        s: [['6 : 6 = 1', 'Prima cifră.'], ['Coborâm 2: 6 nu încape în 2, deci scriem 0', 'Zeroul din cât.'], ['Coborâm 4: 24 : 6 = 4', 'Câtul este 104. Proba: 6 · 104 = 624.']], ok: 624 / 6 === 104 },
      { q: 'Calculează 816 : 8.', tip: 'num', r: '102', z: '12', w: {
        '12': 'Ai sărit peste zero. După ce cobori 1, 8 nu încape în 1: scrii 0 la cât, apoi cobori 6.' },
        s: [['8 : 8 = 1', 'Prima cifră.'], ['Coborâm 1: 8 nu încape în 1, deci scriem 0', 'Zeroul din cât.'], ['Coborâm 6: 16 : 8 = 2', 'Câtul este 102. Proba: 8 · 102 = 816.']], ok: 816 / 8 === 102 }] },
    { n: 'Deîmpărțitul', h: 'Folosește teorema împărțirii cu rest: D = Î · C + R. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Împărțind un număr la 7, obții câtul 13 și restul 4. Care este numărul?', tip: 'num', r: '95', z: '91', w: {
        '91': 'Ai uitat restul: D = 7 · 13 + 4.',
        '24': 'Ai adunat toate numerele. Împărțitorul și câtul se **înmulțesc**: 7 · 13, apoi aduni restul.' },
        s: [['D = 7 · 13 + 4', 'Teorema împărțirii cu rest.'], ['91 + 4 = 95', 'Calculul.'], ['Proba: 95 : 7 = 13, rest 4', 'Se potrivește.']], ok: 7 * 13 + 4 === 95 },
      { q: 'Împărțind un număr la 11, obții câtul 9 și restul 6. Care este numărul?', tip: 'num', r: '105', z: '99', w: {
        '99': 'Ai uitat restul: D = 11 · 9 + 6.',
        '26': 'Ai adunat toate numerele. Împărțitorul și câtul se **înmulțesc**: 11 · 9, apoi aduni restul.' },
        s: [['D = 11 · 9 + 6', 'Teorema împărțirii cu rest.'], ['99 + 6 = 105', 'Calculul.'], ['Proba: 105 : 11 = 9, rest 6', 'Se potrivește.']], ok: 11 * 9 + 6 === 105 }] },
    { n: 'Resturile posibile', h: 'Restul este mereu mai mic decât împărțitorul.', v: [
      { q: 'Care dintre numere poate fi restul unei împărțiri la 5?', tip: 'alege', o: ['3', '5', '6', '8'], r: '3', z: '5', w: {
        '5': 'Dacă rămân 5, mai încape o dată 5. Restul trebuie să fie mai mic decât 5.',
        '6': '6 e mai mare decât împărțitorul 5: din el mai încape un 5.',
        '8': '8 e mai mare decât împărțitorul 5: din el mai încape un 5.' },
        s: [['La împărțirea la 5, resturile sunt 0, 1, 2, 3, 4', 'Mai mici decât 5.'], ['3', 'Singurul din listă.']], ok: 3 < 5 },
      { q: 'Care dintre numere poate fi restul unei împărțiri la 8?', tip: 'alege', o: ['7', '8', '9', '12'], r: '7', z: '8', w: {
        '8': 'Dacă rămân 8, mai încape o dată 8. Restul trebuie să fie mai mic decât 8.',
        '9': '9 e mai mare decât împărțitorul 8: din el mai încape un 8.',
        '12': '12 e mai mare decât împărțitorul 8: din el mai încape un 8.' },
        s: [['La împărțirea la 8, resturile sunt 0, 1, 2, …, 7', 'Mai mici decât 8.'], ['7', 'Singurul din listă.']], ok: 7 < 8 }] },
    { n: 'Încă o grupă pentru rest', h: 'Dacă rămân câțiva după grupele pline, și ei au nevoie de loc. Vezi exercițiul rezolvat 5.', v: [
      { q: '92 de turiști urcă în bărci de câte 8 locuri. De câte bărci e nevoie?', tip: 'num', u: 'bărci', r: '12', z: '11', w: {
        '11': 'Cu 11 bărci pleacă 88 de turiști, iar 4 rămân pe mal. Mai trebuie o barcă.',
        '4': 'Acesta este restul: turiștii care nu încap în bărcile pline. Întrebarea cere numărul de bărci.' },
        s: [['92 : 8 = 11, rest 4', '8 · 11 = 88, iar 92 − 88 = 4.'], ['11 bărci pline și 4 turiști în plus', 'Și ei au nevoie de loc.'], ['11 + 1 = 12 bărci', 'Răspunsul.']], ok: 8 * 11 + 4 === 92 },
      { q: '150 de ouă se pun în cofraje de câte 12. De câte cofraje e nevoie, ca să încapă toate?', tip: 'num', u: 'cofraje', r: '13', z: '12', w: {
        '12': 'În 12 cofraje încap 144 de ouă, iar 6 rămân pe dinafară. Mai trebuie un cofraj.',
        '6': 'Acesta este restul: ouăle care nu încap în cofrajele pline. Întrebarea cere numărul de cofraje.' },
        s: [['150 : 12 = 12, rest 6', '12 · 12 = 144, iar 150 − 144 = 6.'], ['12 cofraje pline și 6 ouă în plus', 'Și ele au nevoie de loc.'], ['12 + 1 = 13 cofraje', 'Răspunsul.']], ok: 12 * 12 + 6 === 150 }] }
  ]
};
