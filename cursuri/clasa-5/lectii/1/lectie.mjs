// Lecția 1, fără clip (video: false). Teoria și capcana vin din caiet (cap1.mjs, lecția 1); aici stau exercițiile.
// Prima lecție nu are casetă de pregătire. Activitatea: rotunjirea pe axă.
export default {
  nr: 1, cap: 0, idx: 0, activ: 'rotunjire', video: false, teorie: { intro: [0, 1], regula: 4 },
  rezolvate: [
    { t: 'Valoarea cifrei', q: 'Ce valoare are fiecare cifră 3 în numărul 3 735?', s: [
      ['3 735 = 3 mii, 7 sute, 3 zeci, 5 unități', 'Citim locurile de la dreapta: unități, zeci, sute, mii.'],
      ['Primul 3: 3 000', 'Stă pe locul miilor.'],
      ['Al doilea 3: 30', 'Stă pe locul zecilor. Aceeași cifră valorează altceva, după locul ei.']], ok: 3000 + 700 + 30 + 5 === 3735 },
    { t: 'Citim un număr mare', q: 'Citește numărul 2 506 040.', s: [
      ['2 | 506 | 040', 'Grupăm cifrele câte trei, de la dreapta la stânga.'],
      ['2 milioane, 506 mii, 40', 'Prima grupă din stânga sunt milioanele, a doua miile, a treia unitățile.'],
      ['„două milioane cinci sute șase mii patruzeci”', 'Citim fiecare grupă și numele ei.']], ok: 2 * 1e6 + 506 * 1000 + 40 === 2506040 },
    { t: 'Comparăm', q: 'Compară numerele 45 098 și 45 109.', s: [
      ['Ambele au 5 cifre', 'Când au la fel de multe cifre, comparăm de la stânga la dreapta.'],
      ['4 = 4, 5 = 5, 0 < 1', 'Prima diferență e pe locul sutelor.'],
      ['45 098 < 45 109', 'Nu contează că 98 pare mai mare decât 09: decide prima diferență.']], ok: 45098 < 45109 },
    { t: 'Rotunjim', q: 'Rotunjește 6 247 la zeci și la sute.', s: [
      ['La zeci: ne uităm la unități, 7', '7 ≥ 5, deci rotunjim în sus: 6 247 ≈ 6 250.'],
      ['La sute: ne uităm la zeci, 4', '4 < 5, deci rotunjim în jos: 6 247 ≈ 6 200.'],
      ['Cifrele din dreapta ordinului devin 0', 'La zeci rămâne un 0 la final, la sute rămân două.']], ok: Math.round(6247 / 10) * 10 === 6250 && Math.round(6247 / 100) * 100 === 6200 },
    { t: 'Rotunjirea care schimbă mai multe cifre', q: 'Rotunjește 3 962 la sute.', s: [
      ['Ne uităm la cifra zecilor: 6', '6 ≥ 5, deci rotunjim în sus.'],
      ['39 de sute devin 40 de sute', 'Sutele cresc cu 1: din 9 sute ajungem la 10 sute, adică o mie în plus.'],
      ['3 962 ≈ 4 000', 'Verificare: 3 962 e la distanța 38 de 4 000 și la distanța 62 de 3 900, deci e mai aproape de 4 000.']], ok: Math.round(3962 / 100) * 100 === 4000 }],
  ex: [
    { n: 'Valoarea cifrei', h: 'Numără locurile de la dreapta: unități, zeci, sute, mii, zeci de mii. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Ce valoare are cifra 7 în numărul 27 405?', tip: 'num', r: '7000', z: '7', w: {
        '7': 'Aceasta este cifra, nu valoarea ei. Cifra 7 stă pe locul miilor: 7 mii.',
        '700': 'Numără locurile de la dreapta: 5 unități, 0 zeci, 4 sute, 7 mii. Cifra 7 e pe locul miilor.' },
        s: [['27 405 = 2 zeci de mii, 7 mii, 4 sute, 0 zeci, 5 unități', 'Locurile, de la dreapta.'], ['7 mii = 7 000', 'Valoarea cifrei 7.']], ok: 20000 + 7000 + 400 + 5 === 27405 },
      { q: 'Ce valoare are cifra 4 în numărul 340 518?', tip: 'num', r: '40000', z: '4', w: {
        '4': 'Aceasta este cifra, nu valoarea ei. Cifra 4 stă pe locul zecilor de mii.',
        '4000': 'Numără locurile de la dreapta: 8 unități, 1 zece, 5 sute, 0 mii, 4 zeci de mii.' },
        s: [['340 518 = 3 sute de mii, 4 zeci de mii, 0 mii, 5 sute, 1 zece, 8 unități', 'Locurile, de la dreapta.'], ['4 zeci de mii = 40 000', 'Valoarea cifrei 4.']], ok: 300000 + 40000 + 500 + 10 + 8 === 340518 }] },
    { n: 'Scriem cu cifre', h: 'Scrie fiecare grupă de câte trei cifre: milioane | mii | unități. Fiecare grupă, în afară de prima din stânga, are exact trei cifre, chiar dacă începe cu 0. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Scrie cu cifre: două milioane trei sute de mii cincizeci.', tip: 'num', r: '2300050', z: '230050', w: {
        '230050': 'Lipsesc cifre: după milioane vin trei cifre pentru mii (300) și trei pentru unități (050): 2 | 300 | 050.',
        '2300500': 'Cincizeci este 50, deci ultima grupă este 050, nu 500.' },
        s: [['milioane: 2', 'Prima grupă.'], ['mii: 300; unități: 050', 'Fiecare grupă are trei cifre.'], ['2 300 050', 'Numărul scris cu cifre.']], ok: 2 * 1e6 + 300 * 1000 + 50 === 2300050 },
      { q: 'Scrie cu cifre: un milion patruzeci de mii opt.', tip: 'num', r: '1040008', z: '148', w: {
        '148': 'Lipsesc zerourile: grupa miilor are trei cifre (040), la fel și grupa unităților (008): 1 | 040 | 008.',
        '1400008': '„Patruzeci de mii” înseamnă 40 de mii, deci grupa miilor este 040, nu 400.',
        '1408': 'Lipsesc zerourile din ambele grupe: miile se scriu 040, iar unitățile 008: 1 | 040 | 008.',
        '140008': 'Grupa miilor are trei cifre: patruzeci de mii se scriu 040, nu 40. Așa: 1 | 040 | 008.' },
        s: [['milioane: 1', 'Prima grupă.'], ['mii: 040; unități: 008', 'Fiecare grupă are trei cifre.'], ['1 040 008', 'Numărul scris cu cifre.']], ok: 1e6 + 40 * 1000 + 8 === 1040008 }] },
    { n: 'Comparăm', h: 'Numără întâi cifrele. Dacă sunt la fel de multe, compară de la stânga la dreapta, până la prima diferență. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Compară: 60 395 … 60 539.', tip: 'alege', o: ['<', '=', '>'], r: '<', z: '>', w: {
        '>': 'Compară de la stânga: 6 = 6, 0 = 0, apoi 3 < 5. Prima diferență decide, nu cifrele de la final.',
        '=': 'Au aceleași cifre, dar în altă ordine: valoarea unei cifre depinde de locul ei.' },
        s: [['Ambele au 5 cifre', 'Comparăm de la stânga la dreapta.'], ['6 = 6, 0 = 0, 3 < 5', 'Prima diferență e pe locul sutelor.'], ['60 395 < 60 539', 'Rezultatul.']], ok: 60395 < 60539 },
      { q: 'Compară: 9 899 … 10 001.', tip: 'alege', o: ['<', '=', '>'], r: '<', z: '>', w: {
        '>': 'Are cifre mai mari, dar 9 899 are 4 cifre, iar 10 001 are 5. Numărul cu mai multe cifre e mai mare.',
        '=': 'Numerele sunt diferite: unul are 4 cifre, celălalt 5.' },
        s: [['9 899 are 4 cifre, 10 001 are 5', 'Numărăm întâi cifrele.'], ['9 899 < 10 001', 'Numărul cu mai multe cifre e mai mare.']], ok: 9899 < 10001 }] },
    { n: 'Rotunjim', h: 'Uită-te la cifra din dreapta ordinului cerut: 0–4 rotunjești în jos, 5–9 în sus. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Rotunjește 4 382 la sute.', tip: 'num', r: '4400', z: '4300', w: {
        '4300': 'După cifra sutelor (3) urmează 8. Cum 8 ≥ 5, rotunjim în sus: 4 400.',
        '4380': 'Aceasta este rotunjirea la zeci. La sute, ultimele două cifre devin 0.',
        '4000': 'Aceasta este rotunjirea la mii. La sute păstrăm miile și sutele.' },
        s: [['Cifra sutelor: 3; după ea: 8', 'Ne uităm la cifra din dreapta sutelor.'], ['8 ≥ 5: în sus', 'Sutele cresc cu 1: 3 devine 4.'], ['4 382 ≈ 4 400', 'Ultimele două cifre devin 0.']], ok: Math.round(4382 / 100) * 100 === 4400 },
      { q: 'Rotunjește 7 649 la zeci.', tip: 'num', r: '7650', z: '7640', w: {
        '7640': 'După cifra zecilor (4) urmează 9. Cum 9 ≥ 5, rotunjim în sus: 7 650.',
        '7600': 'Aceasta este rotunjirea la sute. La zeci, doar ultima cifră devine 0.' },
        s: [['Cifra zecilor: 4; după ea: 9', 'Ne uităm la cifra unităților.'], ['9 ≥ 5: în sus', 'Zecile cresc cu 1: 4 devine 5.'], ['7 649 ≈ 7 650', 'Ultima cifră devine 0.']], ok: Math.round(7649 / 10) * 10 === 7650 }] },
    { n: 'Rotunjirea care schimbă mai multe cifre', h: 'Dacă rotunjești în sus un 9, el devine 10 și mută o unitate în stânga. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Rotunjește 2 970 la sute.', tip: 'num', r: '3000', z: '2900', w: {
        '2900': 'După cifra sutelor (9) urmează 7. Cum 7 ≥ 5, rotunjim în sus: 29 de sute devin 30 de sute, adică 3 000.',
        '2000': 'La sute nu tăiem și sutele. 2 970 e mai aproape de 3 000 (30 distanță) decât de 2 900 (70 distanță).' },
        s: [['Cifra sutelor: 9; după ea: 7', 'Ne uităm la cifra zecilor.'], ['7 ≥ 5: în sus', '29 de sute devin 30 de sute.'], ['2 970 ≈ 3 000', 'Verificare: 3 000 − 2 970 = 30, iar 2 970 − 2 900 = 70.']], ok: Math.round(2970 / 100) * 100 === 3000 },
      { q: 'Rotunjește 59 960 la sute.', tip: 'num', r: '60000', z: '59900', w: {
        '59900': 'După cifra sutelor (9) urmează 6. Cum 6 ≥ 5, rotunjim în sus: 599 de sute devin 600 de sute, adică 60 000.',
        '59000': 'La sute nu tăiem și sutele. Rezultatul are două zerouri la final, iar 59 960 e mai aproape de 60 000 decât de 59 900.' },
        s: [['Cifra sutelor: 9; după ea: 6', 'Ne uităm la cifra zecilor.'], ['6 ≥ 5: în sus', '599 de sute devin 600 de sute.'], ['59 960 ≈ 60 000', 'Verificare: 60 000 − 59 960 = 40, iar 59 960 − 59 900 = 60.']], ok: Math.round(59960 / 100) * 100 === 60000 }] }
  ]
};
