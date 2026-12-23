// Lecția 20, fără clip (video: false). Teoria și capcana vin din caiet (cap3.mjs, lecția 1); aici stau exercițiile.
// Formatul: vezi lectii/10–19. La 'num', răspunsul se scrie cu virgulă și se compară după valoare (0,50 = 0,5). Activitatea: pătratul cu 100 de căsuțe.
const eq = (a, b) => Math.abs(a - b) < 1e-9;
export default {
  nr: 20, cap: 2, idx: 0, activ: 'sutimi', video: false, teorie: { intro: [0, 1, 2], regula: 3 },
  pregatire: { t: 'Ce trebuie să știi deja: amplificarea și simplificarea', lectie: 15, p: [
    'Amplificăm o fracție înmulțind numărătorul și numitorul cu același număr nenul: «5)»{3/20} = {15/100}. Valoarea nu se schimbă.',
    'Simplificăm împărțind numărătorul și numitorul la același divizor comun: {40/100}«(20» = {2/5}.'],
    q: [['Amplifică {1/4} ca să aibă numitorul 100.', '«25)»{1/4} = {25/100}.'], ['Cu cât amplifici {3/5} ca să aibă numitorul 10?', 'Cu 2: «2)»{3/5} = {6/10}.'], ['Simplifică {50/100}.', '{50/100}«(50» = {1/2}.']],
    ok: 3 * 5 === 15 && 20 * 5 === 100 && 40 / 20 === 2 && 100 / 20 === 5 && 25 * 4 === 100 && 3 * 2 === 6 && 5 * 2 === 10 && 50 / 50 === 1 && 100 / 50 === 2 },
  rezolvate: [
    { t: 'Locul fiecărei cifre', q: 'Ce arată fiecare cifră de după virgulă în numărul 52,709?', s: [
      ['52 | 709', 'În stânga virgulei e partea întreagă (52), în dreapta sunt zecimalele.'],
      ['7 zecimi, 0 sutimi, 9 miimi', 'Prima cifră după virgulă arată zecimile, a doua sutimile, a treia miimile.'],
      ['52,709 = 52 + {7/10} + {9/1000}', 'Zeroul de pe locul sutimilor ține locul: fără el am avea 52,79, alt număr.']], ok: eq(52 + 7 / 10 + 9 / 1000, 52.709) && 52.79 !== 52.709 },
    { t: 'Din fracție în zecimală', q: 'Scrie cu virgulă: {437/100} și {9/1000}.', s: [
      ['100 are două zerouri: două zecimale', 'Numărăm zerourile numitorului.'],
      ['{437/100} = 4,37', 'Numărăm două cifre de la dreapta și punem virgula.'],
      ['{9/1000} = 0,009', '1 000 are trei zerouri, dar 9 are o singură cifră: completăm cu zerouri în față, până avem trei zecimale.']], ok: eq(437 / 100, 4.37) && eq(9 / 1000, 0.009) },
    { t: 'Din zecimală în fracție', q: 'Scrie 0,24 ca fracție ireductibilă.', s: [
      ['0,24 = {24/100}', 'Două zecimale: la numitor punem 100.'],
      ['{24/100}«(4» = {6/25}', '24 și 100 se împart la 4.'],
      ['{6/25} este ireductibilă', '6 și 25 au ca divizor comun doar pe 1.']], ok: 24 / 4 === 6 && 100 / 4 === 25 && eq(6 / 25, 0.24) },
    { t: 'Când numitorul nu este 10, 100, 1 000', q: 'Scrie {3/25} cu virgulă.', s: [
      ['25 · 4 = 100', 'Căutăm cu ce înmulțim numitorul ca să ajungem la 10, 100 sau 1 000.'],
      ['«4)»{3/25} = {12/100}', 'Amplificăm cu 4, sus și jos.'],
      ['{12/100} = 0,12', 'Numitorul are două zerouri: două zecimale.']], ok: 25 * 4 === 100 && 3 * 4 === 12 && eq(3 / 25, 0.12) },
    { t: 'Zerourile care contează', q: 'Sunt egale numerele 0,5; 0,50 și 0,05?', s: [
      ['0,5 = {5/10}; 0,50 = {50/100}', 'Scriem fiecare număr ca fracție.'],
      ['{50/100}«(10» = {5/10}', 'Deci 0,5 = 0,50: zeroul de la coadă nu schimbă valoarea.'],
      ['0,05 = {5/100}', 'Cinci sutimi sunt de zece ori mai puțin decât cinci zecimi: 0,05 ≠ 0,5.']], ok: eq(5 / 10, 50 / 100) && eq(5 / 100 * 10, 5 / 10) && 5 / 100 !== 5 / 10 }],
  ex: [
    { n: 'Cifra de pe un loc', h: 'După virgulă: primul loc este al zecimilor, al doilea al sutimilor, al treilea al miimilor. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Ce cifră este pe locul sutimilor în numărul 61,483?', tip: 'num', r: '8', z: '4', w: {
        '4': '4 stă imediat după virgulă: este cifra zecimilor. Sutimile sunt pe locul al doilea după virgulă.',
        '3': '3 este pe locul al treilea după virgulă: miimile. Sutimile sunt pe locul al doilea.',
        '1': '1 este cifra unităților, în stânga virgulei. Sutimile sunt după virgulă, pe locul al doilea.' },
        s: [['61,483: 4 zecimi, 8 sutimi, 3 miimi', 'Locurile de după virgulă, de la stânga la dreapta.'], ['Cifra sutimilor: 8', 'A doua cifră după virgulă.']], ok: Math.floor(61483 / 10) % 10 === 8 },
      { q: 'Ce cifră este pe locul zecimilor în numărul 207,365?', tip: 'num', r: '3', z: '0', w: {
        '0': '0 este cifra **zecilor**, în stânga virgulei. Zecimile sunt imediat după virgulă.',
        '6': '6 este pe locul al doilea după virgulă: sutimile. Zecimile sunt pe primul loc.',
        '5': '5 este pe locul al treilea după virgulă: miimile. Zecimile sunt pe primul loc.' },
        s: [['207,365: 3 zecimi, 6 sutimi, 5 miimi', 'Locurile de după virgulă.'], ['Cifra zecimilor: 3', 'Prima cifră după virgulă. Nu confunda zecimile (după virgulă) cu zecile (în stânga ei).']], ok: Math.floor(207365 / 100) % 10 === 3 && Math.floor(207 / 10) % 10 === 0 }] },
    { n: 'Din fracție în zecimală', h: 'Numără zerourile numitorului: atâtea zecimale scrii. Dacă nu ajung cifrele, pui zerouri în față. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Scrie cu virgulă: {3/100}.', tip: 'num', r: '0.03', z: '0.3', w: {
        '0.3': '0,3 înseamnă {3/10}. Numitorul 100 are două zerouri, deci trebuie două zecimale: 0,03.',
        '0.003': 'Ai scris trei zecimale, dar 100 are doar două zerouri: 0,03.',
        '3': 'Acesta este numărătorul. {3/100} înseamnă 3 sutimi, mai puțin decât un întreg: 0,03.' },
        s: [['100 are două zerouri', 'Deci rezultatul are două zecimale.'], ['3 are o singură cifră: 03', 'Completăm cu un zero în față.'], ['{3/100} = 0,03', 'Trei sutimi.']], ok: eq(3 / 100, 0.03) },
      { q: 'Scrie cu virgulă: {207/1000}.', tip: 'num', r: '0.207', z: '2.07', w: {
        '2.07': '2,07 înseamnă {207/100}. Numitorul 1 000 are trei zerouri, deci trei zecimale: 0,207.',
        '20.7': '20,7 înseamnă {207/10}. Numitorul 1 000 are trei zerouri, deci trei zecimale: 0,207.',
        '207': 'Acesta este numărătorul. {207/1000} e mai puțin decât un întreg: 0,207.' },
        s: [['1 000 are trei zerouri', 'Deci rezultatul are trei zecimale.'], ['{207/1000} = 0,207', 'Trei cifre după virgulă; în stânga ei rămâne 0.']], ok: eq(207 / 1000, 0.207) }] },
    { n: 'Scriem cu cifre', h: 'Scrie întâi partea întreagă, apoi virgula. Sutimile ocupă al doilea loc după virgulă, miimile al treilea: pune 0 pe locurile goale. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Scrie cu cifre: opt întregi și patru sutimi.', tip: 'num', r: '8.04', z: '8.4', w: {
        '8.4': '8,4 înseamnă opt întregi și patru **zecimi**. Sutimile stau pe locul al doilea: 8,04.',
        '8.004': '8,004 înseamnă patru **miimi**. Sutimile stau pe locul al doilea după virgulă: 8,04.' },
        s: [['Partea întreagă: 8', 'Scriem 8 și virgula.'], ['Zecimi: 0; sutimi: 4', 'Nu avem zecimi, deci pe primul loc punem 0.'], ['8,04', 'Opt întregi și patru sutimi.']], ok: eq(8 + 4 / 100, 8.04) },
      { q: 'Scrie cu cifre: trei întregi și cincisprezece miimi.', tip: 'num', r: '3.015', z: '3.15', w: {
        '3.15': '3,15 înseamnă 15 **sutimi**. Miimile ocupă trei locuri: 15 miimi = 0,015, deci 3,015.',
        '3.0015': 'Ai scris patru zecimale. Miimile ocupă trei locuri: 15 miimi = 0,015, deci 3,015.' },
        s: [['15 miimi = {15/1000} = 0,015', 'Miimile au trei locuri după virgulă: completăm cu un zero în față.'], ['3 + 0,015 = 3,015', 'Adăugăm partea întreagă.']], ok: eq(3 + 15 / 1000, 3.015) }] },
    { n: 'Din zecimală în fracție', h: 'La numitor pui 1 urmat de atâtea zerouri câte zecimale sunt, apoi simplifici cât se poate. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Scrie 0,8 ca fracție ireductibilă.', tip: 'frac', r: '4/5', z: '8/100', e: 'Valoarea e bună, dar se mai poate simplifica.', w: {
        '8/100': '{8/100} este 0,08. O singură zecimală înseamnă numitorul 10: {8/10}, apoi simplifici.',
        '2/25': '{2/25} este 0,08. O singură zecimală înseamnă numitorul 10: {8/10}, apoi simplifici cu 2.' },
        s: [['0,8 = {8/10}', 'O zecimală: numitorul 10.'], ['{8/10}«(2» = {4/5}', '8 și 10 se împart la 2; 4 și 5 nu mai au divizori comuni.']], ok: eq(4 / 5, 0.8) && 8 / 2 === 4 && 10 / 2 === 5 },
      { q: 'Scrie 0,65 ca fracție ireductibilă.', tip: 'frac', r: '13/20', z: '65/10', e: 'Valoarea e bună, dar se mai poate simplifica.', w: {
        '65/10': '{65/10} este 6,5. Două zecimale înseamnă numitorul 100: {65/100}, apoi simplifici cu 5.',
        '13/2': '{13/2} este 6,5. Două zecimale înseamnă numitorul 100: {65/100}, apoi simplifici cu 5.' },
        s: [['0,65 = {65/100}', 'Două zecimale: numitorul 100.'], ['{65/100}«(5» = {13/20}', '65 și 100 se împart la 5; 13 și 20 nu mai au divizori comuni.']], ok: eq(13 / 20, 0.65) && 65 / 5 === 13 && 100 / 5 === 20 }] },
    { n: 'Amplificăm până la 100', h: 'Caută cu ce înmulțești numitorul ca să ajungi la 10, 100 sau 1 000, amplifică, apoi scrie cu virgulă. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Scrie {11/20} cu virgulă.', tip: 'num', r: '0.55', z: '11.2', w: {
        '11.2': 'Linia de fracție nu este virgulă: {11/20} înseamnă 11 împărțit la 20, mai puțin decât 1. Amplifică cu 5: {55/100} = 0,55.',
        '0.11': 'Ai scris numărătorul ca sutimi, dar numitorul este 20, nu 100. Amplifică întâi cu 5: {55/100}.' },
        s: [['20 · 5 = 100', 'Cu 5 ajungem la 100.'], ['«5)»{11/20} = {55/100}', 'Amplificăm sus și jos.'], ['{55/100} = 0,55', 'Două zerouri, două zecimale.']], ok: 20 * 5 === 100 && 11 * 5 === 55 && eq(11 / 20, 0.55) },
      { q: 'Scrie {7/25} cu virgulă.', tip: 'num', r: '0.28', z: '7.25', w: {
        '7.25': 'Linia de fracție nu este virgulă: {7/25} înseamnă 7 împărțit la 25, mai puțin decât 1. Amplifică cu 4: {28/100} = 0,28.',
        '0.07': 'Ai scris numărătorul ca sutimi, dar numitorul este 25, nu 100. Amplifică întâi cu 4: {28/100}.' },
        s: [['25 · 4 = 100', 'Cu 4 ajungem la 100.'], ['«4)»{7/25} = {28/100}', 'Amplificăm sus și jos.'], ['{28/100} = 0,28', 'Două zerouri, două zecimale.']], ok: 25 * 4 === 100 && 7 * 4 === 28 && eq(7 / 25, 0.28) }] }
  ]
};
