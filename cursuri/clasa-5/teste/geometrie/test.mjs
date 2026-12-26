// Testul de final pentru „Elemente de geometrie și unități de măsură” (lecțiile 28–35), în formatul testelor de capitol:
// Partea I: 5 itemi cu variante (1 p fiecare); Partea a II-a: 3 itemi cu răspuns scris (2 p): unghiuri, puncte și drepte (lecția 28), arie; Partea a III-a: 2 probleme, a) și b) (3 p).
// Fiecare item are 3 variante de numere: încercarea k primește varianta (k − 1) mod 3, deci o reluare are alte numere.
// Câmpuri: vezi teste/fractii/test.mjs. Pagina amestecă singură variantele (test.js, amestec), deci r poate sta primul în o.
// Nu apar întrebările deschise din clipurile de geometrie: rombul (003) și triunghiul cu laturile 3, 4, 7 (002). Le verifică genereaza-test.mjs, prin `evita`.
const eq = (x, y) => Math.abs(x - y) < 1e-9;
export default {
  titlu: 'Testul de final: Geometrie și unități de măsură', capitol: 'elemente de geometrie și unități de măsură', slug: 'test-geometrie', lectii: [28, 35],
  evita: [/romb/i, /isoscel/i, /(?<![\d,])3(,0)?( ?cm)?, 4(,0)?( ?cm)? și 7(?![\d,])/],
  itemi: [
    { p: 1, n: 'Felul unghiului', v: [
      { q: 'Un unghi de 135° este:', tip: 'alege', o: ['obtuz', 'ascuțit', 'drept', 'alungit'], r: 'obtuz',
        s: [['90° < 135° < 180°', 'Mai mare decât unghiul drept, dar mai mic decât cel alungit.'], ['Unghi obtuz', 'Ascuțit ar fi sub 90°, alungit exact 180°.']], ok: 135 > 90 && 135 < 180 },
      { q: 'Un unghi de 88° este:', tip: 'alege', o: ['ascuțit', 'drept', 'obtuz', 'alungit'], r: 'ascuțit',
        s: [['0° < 88° < 90°', 'E aproape drept, dar nu exact 90°.'], ['Unghi ascuțit', 'Drept este doar unghiul de exact 90°.']], ok: 88 > 0 && 88 < 90 },
      { q: 'Un unghi de 96° este:', tip: 'alege', o: ['obtuz', 'drept', 'ascuțit', 'alungit'], r: 'obtuz',
        s: [['90° < 96° < 180°', 'Trece puțin de unghiul drept.'], ['Unghi obtuz', 'Drept ar fi exact 90°, alungit exact 180°.']], ok: 96 > 90 && 96 < 180 }] },
    { p: 1, n: 'Grade și minute', v: [
      { q: '2°35′ înseamnă, în minute:', tip: 'alege', o: ['155′', '235′', '95′', '55′'], r: '155′',
        s: [['2° = 2 · 60′ = 120′', 'Un grad are 60 de minute.'], ['120′ + 35′ = 155′', '235′ ar ieși dacă am lipi cifrele, ca și cum 1° ar avea 100′.']], ok: 2 * 60 + 35 === 155 },
      { q: '3°25′ înseamnă, în minute:', tip: 'alege', o: ['205′', '325′', '85′', '55′'], r: '205′',
        s: [['3° = 3 · 60′ = 180′', 'Un grad are 60 de minute.'], ['180′ + 25′ = 205′', '325′ ar ieși dacă am lipi cifrele, ca și cum 1° ar avea 100′.']], ok: 3 * 60 + 25 === 205 },
      { q: '1°45′ înseamnă, în minute:', tip: 'alege', o: ['105′', '145′', '55′', '45′'], r: '105′',
        s: [['1° = 60′', 'Un grad are 60 de minute.'], ['60′ + 45′ = 105′', '145′ ar ieși dacă am lipi cifrele, ca și cum 1° ar avea 100′.']], ok: 60 + 45 === 105 }] },
    { p: 1, n: 'Axele de simetrie', v: [
      { q: 'Un triunghi are toate laturile de 6 cm. Câte axe de simetrie are?', tip: 'alege', o: ['3', '1', '0', '6'], r: '3',
        s: [['Triunghi echilateral', 'Toate cele trei laturi sunt egale.'], ['3 axe', 'Câte una prin fiecare vârf și mijlocul laturii opuse.']], ok: true },
      { q: 'Câte axe de simetrie are un cerc?', tip: 'alege', o: ['o infinitate', '1', '2', '4'], r: 'o infinitate',
        s: [['Orice dreaptă prin centru', 'Îndoit pe ea, cercul se suprapune peste el însuși.'], ['O infinitate de axe', 'Prin centru trec oricâte drepte.']], ok: true },
      { q: 'Un triunghi are laturile de 4 cm, 4 cm și 6 cm. Câte axe de simetrie are?', tip: 'alege', o: ['1', '2', '3', '0'], r: '1',
        s: [['4 cm = 4 cm ≠ 6 cm', 'Două laturi egale, dar nu toate trei.'], ['O singură axă', 'Prin vârful dintre laturile egale și mijlocul laturii de 6 cm. Două laturi egale nu înseamnă două axe.']], ok: 4 + 4 > 6 && 4 !== 6 }] },
    { p: 1, n: 'Transformarea lungimilor', v: [
      { q: '5,8 dm, transformat în centimetri, înseamnă:', tip: 'alege', o: ['58 cm', '580 cm', '0,58 cm', '5,8 cm'], r: '58 cm',
        s: [['De la dm la cm: o treaptă în jos', 'Spre o unitate mai mică înmulțim cu 10.'], ['5,8 · 10 = 58 cm', 'Virgula se mută cu un loc la dreapta.']], ok: eq(5.8 * 10, 58) },
      { q: '0,35 km, transformat în metri, înseamnă:', tip: 'alege', o: ['350 m', '35 m', '3 500 m', '3,5 m'], r: '350 m',
        s: [['De la km la m: trei trepte în jos', 'Înmulțim cu 1 000.'], ['0,35 · 1 000 = 350 m', 'Virgula se mută cu trei locuri la dreapta.']], ok: eq(0.35 * 1000, 350) },
      { q: '1 250 mm, transformat în metri, înseamnă:', tip: 'alege', o: ['1,25 m', '12,5 m', '125 m', '0,125 m'], r: '1,25 m',
        s: [['De la mm la m: trei trepte în sus', 'Spre o unitate mai mare împărțim la 1 000.'], ['1 250 : 1 000 = 1,25 m', 'Virgula se mută cu trei locuri la stânga.']], ok: eq(1250 / 1000, 1.25) }] },
    { p: 1, n: 'Mijlocul și simetricul', v: [
      { q: 'M este mijlocul segmentului AB, iar AM = 7,5 cm. Lungimea segmentului AB este:', tip: 'alege', o: ['15 cm', '7,5 cm', '3,75 cm', '22,5 cm'], r: '15 cm',
        s: [['AM = MB = 7,5 cm', 'Mijlocul împarte segmentul în două segmente congruente.'], ['AB = 7,5 + 7,5 = 15 cm', 'AB e dublul lui AM.']], ok: eq(7.5 * 2, 15) },
      { q: 'B este simetricul punctului A față de punctul O, iar OA = 3,6 cm. Lungimea segmentului AB este:', tip: 'alege', o: ['7,2 cm', '3,6 cm', '1,8 cm', '10,8 cm'], r: '7,2 cm',
        s: [['O este mijlocul lui AB', 'Așa se definește simetricul față de un punct.'], ['AB = 3,6 + 3,6 = 7,2 cm', 'OB = OA = 3,6 cm.']], ok: eq(3.6 * 2, 7.2) },
      { q: 'Punctele A, B, C sunt pe o dreaptă, în această ordine, cu AB = 3 cm și BC = 9 cm. M este mijlocul segmentului AC. Lungimea segmentului AM este:', tip: 'alege', o: ['6 cm', '12 cm', '4,5 cm', '1,5 cm'], r: '6 cm',
        s: [['AC = 3 + 9 = 12 cm', 'B este între A și C.'], ['AM = 12 : 2 = 6 cm', 'M e mijlocul lui AC, nu al lui BC.']], ok: (3 + 9) / 2 === 6 }] },
    { p: 2, n: 'Unghiuri alăturate', v: [
      { q: 'Semidreapta OC este în interiorul unghiului AOB. ∢AOB = 128° și ∢AOC = 47°. Calculează ∢COB.', tip: 'num', r: '81', u: '°',
        s: [['∢AOC + ∢COB = ∢AOB', 'OC împarte unghiul în două bucăți.'], ['∢COB = 128° − 47° = 81°', 'Proba: 47° + 81° = 128°.']], ok: 128 - 47 === 81 },
      { q: 'Semidreapta OC este în interiorul unghiului AOB. ∢AOC = 38° și ∢COB = 64°. Calculează ∢AOB.', tip: 'num', r: '102', u: '°',
        s: [['∢AOB = ∢AOC + ∢COB', 'Unghiul întreg e suma bucăților.'], ['38° + 64° = 102°', 'Un unghi obtuz.']], ok: 38 + 64 === 102 },
      { q: 'Semidreapta OC este în interiorul unghiului drept AOB, iar ∢AOC = 33°. Calculează ∢COB.', tip: 'num', r: '57', u: '°',
        s: [['∢AOB = 90°', 'Unghiul drept.'], ['∢COB = 90° − 33° = 57°', 'Proba: 33° + 57° = 90°.']], ok: 90 - 33 === 57 }] },
    { p: 2, n: 'Puncte, segmente, drepte', v: [
      { q: 'Pe o dreaptă sunt 11 puncte distincte. Câte segmente au capetele în două dintre aceste puncte?', tip: 'num', r: '55',
        s: [['Din fiecare punct pleacă 10 segmente', '11 · 10 = 110, dar fiecare segment e numărat de două ori (AB și BA).'], ['110 : 2 = 55', 'Sau: 10 + 9 + … + 1 = 55.']], ok: 11 * 10 / 2 === 55 && 10 * 11 / 2 === 55 },
      { q: 'Se dau 14 puncte, oricare trei necoliniare. Câte drepte trec prin câte două dintre ele?', tip: 'num', r: '91',
        s: [['Din fiecare punct pleacă 13 drepte', '14 · 13 = 182, dar fiecare dreaptă e numărată de două ori.'], ['182 : 2 = 91', 'Oricare trei necoliniare: nicio dreaptă nu trece prin trei puncte.']], ok: 14 * 13 / 2 === 91 },
      { q: 'Se dau 12 puncte, oricare trei necoliniare. Câte drepte trec prin câte două dintre ele?', tip: 'num', r: '66',
        s: [['Din fiecare punct pleacă 11 drepte', '12 · 11 = 132, dar fiecare dreaptă e numărată de două ori.'], ['132 : 2 = 66', 'Oricare trei necoliniare: nicio dreaptă nu trece prin trei puncte.']], ok: 12 * 11 / 2 === 66 }] },
    { p: 2, n: 'Aria', v: [
      { q: 'O cameră dreptunghiulară are 7 m pe 4,5 m. Calculează aria podelei.', tip: 'num', r: '31,5', u: 'm²',
        s: [['A = L · l', 'Câte pătrate de 1 m² acoperă podeaua.'], ['7 · 4,5 = 31,5', 'A = 31,5 m².']], ok: eq(7 * 4.5, 31.5) },
      { q: 'Un pătrat are perimetrul de 64 cm. Calculează aria lui.', tip: 'num', r: '256', u: 'cm²',
        s: [['l = 64 : 4 = 16 cm', 'Patru laturi egale.'], ['A = 16 · 16 = 256', 'A = 256 cm².']], ok: 64 / 4 === 16 && 16 * 16 === 256 },
      { q: 'O placă dreptunghiulară are 3 m pe 50 cm. Calculează aria ei în decimetri pătrați.', tip: 'num', r: '150', u: 'dm²',
        s: [['3 m = 30 dm; 50 cm = 5 dm', 'Întâi aceeași unitate: decimetrul.'], ['30 · 5 = 150', 'A = 150 dm² (adică 1,5 m²).']], ok: 30 * 5 === 150 }] },
    { p: 3, n: 'Acvariul', v: [
      { q: 'Un acvariu în formă de paralelipiped dreptunghic are lungimea de 80 cm, lățimea de 30 cm și înălțimea de 40 cm.', parti: [{ q: 'a) Câți litri încap în acvariu, plin?', tip: 'num', r: '96', u: 'l' }, { q: 'b) Câți litri de apă sunt în acvariu, dacă apa ajunge la 35 cm înălțime?', tip: 'num', r: '84', u: 'l' }],
        s: [['80 cm = 8 dm; 30 cm = 3 dm; 40 cm = 4 dm', 'Lucrăm în decimetri, pentru că 1 dm³ = 1 l.'], ['8 · 3 · 4 = 96 dm³ = 96 l', 'a) Încap 96 l.'], ['35 cm = 3,5 dm; 8 · 3 · 3,5 = 84 dm³ = 84 l', 'b) Apa formează tot un paralelipiped, cu înălțimea de 3,5 dm: 84 l.']], ok: 8 * 3 * 4 === 96 && eq(8 * 3 * 3.5, 84) },
      { q: 'Un acvariu în formă de paralelipiped dreptunghic are lungimea de 50 cm, lățimea de 40 cm și înălțimea de 45 cm.', parti: [{ q: 'a) Câți litri încap în acvariu, plin?', tip: 'num', r: '90', u: 'l' }, { q: 'b) Câți litri de apă sunt în acvariu, dacă apa ajunge la 35 cm înălțime?', tip: 'num', r: '70', u: 'l' }],
        s: [['50 cm = 5 dm; 40 cm = 4 dm; 45 cm = 4,5 dm', 'Lucrăm în decimetri, pentru că 1 dm³ = 1 l.'], ['5 · 4 · 4,5 = 90 dm³ = 90 l', 'a) Încap 90 l.'], ['35 cm = 3,5 dm; 5 · 4 · 3,5 = 70 dm³ = 70 l', 'b) Apa formează tot un paralelipiped, cu înălțimea de 3,5 dm: 70 l.']], ok: eq(5 * 4 * 4.5, 90) && eq(5 * 4 * 3.5, 70) },
      { q: 'Un acvariu în formă de paralelipiped dreptunghic are lungimea de 1 m, lățimea de 40 cm și înălțimea de 50 cm.', parti: [{ q: 'a) Câți litri încap în acvariu, plin?', tip: 'num', r: '200', u: 'l' }, { q: 'b) Câți litri de apă sunt în acvariu, dacă apa ajunge la 45 cm înălțime?', tip: 'num', r: '180', u: 'l' }],
        s: [['1 m = 10 dm; 40 cm = 4 dm; 50 cm = 5 dm', 'Lucrăm în decimetri, pentru că 1 dm³ = 1 l.'], ['10 · 4 · 5 = 200 dm³ = 200 l', 'a) Încap 200 l.'], ['45 cm = 4,5 dm; 10 · 4 · 4,5 = 180 dm³ = 180 l', 'b) Apa formează tot un paralelipiped, cu înălțimea de 4,5 dm: 180 l.']], ok: 10 * 4 * 5 === 200 && eq(10 * 4 * 4.5, 180) }] },
    { p: 3, n: 'Grădina', v: [
      { q: 'O grădină dreptunghiulară are lungimea de 24 m și lățimea de 15 m.', parti: [{ q: 'a) Câți metri de gard trebuie pentru a o împrejmui?', tip: 'num', r: '78', u: 'm' }, { q: 'b) Care este aria grădinii?', tip: 'num', r: '360', u: 'm²' }],
        s: [['P = 2 · (24 + 15) = 78', 'a) Gardul merge pe margine: perimetrul, 78 m.'], ['A = 24 · 15 = 360', 'b) Aria: 360 m².']], ok: 2 * (24 + 15) === 78 && 24 * 15 === 360 },
      { q: 'O grădină dreptunghiulară are lungimea de 32 m și lățimea de 9,5 m.', parti: [{ q: 'a) Câți metri de gard trebuie pentru a o împrejmui?', tip: 'num', r: '83', u: 'm' }, { q: 'b) Care este aria grădinii?', tip: 'num', r: '304', u: 'm²' }],
        s: [['P = 2 · (32 + 9,5) = 83', 'a) Gardul merge pe margine: perimetrul, 83 m.'], ['A = 32 · 9,5 = 304', 'b) Aria: 304 m².']], ok: eq(2 * (32 + 9.5), 83) && eq(32 * 9.5, 304) },
      { q: 'O grădină dreptunghiulară are lungimea de 25 m și lățimea de 16 m.', parti: [{ q: 'a) Câți metri de gard trebuie pentru a o împrejmui?', tip: 'num', r: '82', u: 'm' }, { q: 'b) Care este aria grădinii?', tip: 'num', r: '400', u: 'm²' }],
        s: [['P = 2 · (25 + 16) = 82', 'a) Gardul merge pe margine: perimetrul, 82 m.'], ['A = 25 · 16 = 400', 'b) Aria: 400 m².']], ok: 2 * (25 + 16) === 82 && 25 * 16 === 400 }] }
  ]
};
