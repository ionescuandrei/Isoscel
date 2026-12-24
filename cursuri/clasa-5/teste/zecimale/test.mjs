// Testul de final pentru „Fracții zecimale și date” (lecțiile 20–27), în formatul unei evaluări, ca testul de fracții:
// Partea I: 5 itemi cu variante (1 p fiecare); Partea a II-a: 3 itemi cu răspuns scris (1 p); Partea a III-a: 2 probleme, a) și b) câte 0,5 p.
// Fiecare item are 3 variante de numere: încercarea k primește varianta (k − 1) mod 3, deci o reluare are alte numere.
// Câmpuri: vezi teste/fractii/test.mjs. La tip 'num' se acceptă și virgula („7,63”), și punctul („7.63”).
// Nu apar întrebările deschise din clipuri: 0,5 · 0,2 (011), 0,6 și 0,61 (013), 8 : 1/4 (010). Le verifică genereaza-test.mjs, prin `evita`.
const eq = (x, y) => Math.abs(x - y) < 1e-9;
export default {
  titlu: 'Testul de final: Fracții zecimale și date', capitol: 'fracții zecimale și date', slug: 'test-zecimale', lectii: [20, 27],
  evita: [/0,50* ?· ?0,20*(?!\d)|0,20* ?· ?0,50*(?!\d)/, /(?<![\d,])0,610*(?!\d)/, /(?<![\d,])8 ?: ?(\{1\/4\}|1\/4|0,250*(?!\d))/],
  itemi: [
    { p: 1, n: 'Scrierea cu virgulă', v: [
      { q: 'Fracția {7/100}, scrisă cu virgulă, este:', tip: 'alege', o: ['0,07', '0,7', '0,007', '7,100'], r: '0,07',
        s: [['100 are două zerouri', 'Deci sunt două zecimale.'], ['{7/100} = 0,07', 'Completăm cu un zero în față. 0,7 ar fi {7/10}.']], ok: eq(7 / 100, 0.07) },
      { q: 'Fracția {9/1000}, scrisă cu virgulă, este:', tip: 'alege', o: ['0,009', '0,9', '0,09', '9,1000'], r: '0,009',
        s: [['1 000 are trei zerouri', 'Deci sunt trei zecimale.'], ['{9/1000} = 0,009', 'Completăm cu două zerouri în față. 0,09 ar fi {9/100}.']], ok: eq(9 / 1000, 0.009) },
      { q: 'Fracția {43/1000}, scrisă cu virgulă, este:', tip: 'alege', o: ['0,043', '0,43', '4,3', '0,0043'], r: '0,043',
        s: [['1 000 are trei zerouri', 'Deci sunt trei zecimale.'], ['{43/1000} = 0,043', 'Avem doar două cifre, așa că punem un zero în față. 0,43 ar fi {43/100}.']], ok: eq(43 / 1000, 0.043) }] },
    { p: 1, n: 'Compararea', v: [
      { q: 'Cel mai mare dintre numerele 2,3; 2,28; 2,099 și 2,301 este:', tip: 'alege', o: ['2,301', '2,3', '2,28', '2,099'], r: '2,301',
        s: [['2,300; 2,280; 2,099; 2,301', 'Completăm cu zerouri, ca să aibă toate trei zecimale.'], ['2,301 este cel mai mare', 'Zecimile 3 și 3 sunt egale, sutimile 0 și 0 la fel, iar la miimi 1 > 0. 2,099 are tot trei zecimale, dar zecimile lui sunt 0, deci e cel mai mic.']], ok: Math.max(2.3, 2.28, 2.099, 2.301) === 2.301 },
      { q: 'Cel mai mare dintre numerele 0,7; 0,69; 0,701 și 0,071 este:', tip: 'alege', o: ['0,701', '0,7', '0,69', '0,071'], r: '0,701',
        s: [['0,700; 0,690; 0,701; 0,071', 'Completăm cu zerouri, ca să aibă toate trei zecimale.'], ['0,701 este cel mai mare', '0,700 și 0,701 diferă abia la miimi.']], ok: Math.max(0.7, 0.69, 0.701, 0.071) === 0.701 },
      { q: 'Cel mai mare dintre numerele 5,08; 5,8; 5,79 și 5,081 este:', tip: 'alege', o: ['5,8', '5,08', '5,79', '5,081'], r: '5,8',
        s: [['5,080; 5,800; 5,790; 5,081', 'Completăm cu zerouri, ca să aibă toate trei zecimale.'], ['5,8 este cel mai mare', 'La zecimi, 8 e cea mai mare cifră. 5,081 are mai multe cifre, dar zecimile lui sunt 0.']], ok: Math.max(5.08, 5.8, 5.79, 5.081) === 5.8 }] },
    { p: 1, n: 'Rotunjirea', v: [
      { q: 'Numărul 3,476, rotunjit la sutimi, este:', tip: 'alege', o: ['3,48', '3,47', '3,5', '3,4'], r: '3,48',
        s: [['3,47|6', 'Păstrăm două zecimale; prima cifră tăiată este 6.'], ['3,48', '6 ≥ 5, deci sutimile cresc cu 1.']], ok: Math.round(347.6) === 348 },
      { q: 'Numărul 8,249, rotunjit la zecimi, este:', tip: 'alege', o: ['8,2', '8,3', '8,25', '8,24'], r: '8,2',
        s: [['8,2|49', 'Păstrăm o zecimală; prima cifră tăiată este 4.'], ['8,2', '4 < 5, deci zecimile rămân 2. Nu rotunjim în doi pași (8,249 → 8,25 → 8,3): contează doar prima cifră tăiată.']], ok: Math.round(82.49) === 82 },
      { q: 'Numărul 0,5862, rotunjit la sutimi, este:', tip: 'alege', o: ['0,59', '0,58', '0,586', '0,6'], r: '0,59',
        s: [['0,58|62', 'Păstrăm două zecimale; prima cifră tăiată este 6.'], ['0,59', '6 ≥ 5, deci sutimile cresc cu 1.']], ok: Math.round(58.62) === 59 }] },
    { p: 1, n: 'Înmulțirea', v: [
      { q: 'Rezultatul calculului 0,4 · 0,6 este:', tip: 'alege', o: ['0,24', '2,4', '0,024', '1'], r: '0,24',
        s: [['4 · 6 = 24', 'Înmulțim fără virgulă.'], ['0,24', 'Factorii au 1 + 1 = 2 zecimale. 1 vine din adunare: 0,4 + 0,6.']], ok: eq(0.4 * 0.6, 0.24) },
      { q: 'Rezultatul calculului 1,5 · 0,3 este:', tip: 'alege', o: ['0,45', '4,5', '0,045', '1,8'], r: '0,45',
        s: [['15 · 3 = 45', 'Înmulțim fără virgulă.'], ['0,45', 'Factorii au 1 + 1 = 2 zecimale. 1,8 vine din adunare: 1,5 + 0,3.']], ok: eq(1.5 * 0.3, 0.45) },
      { q: 'Rezultatul calculului 1,5 · 0,6 este:', tip: 'alege', o: ['0,9', '9', '0,09', '2,1'], r: '0,9',
        s: [['15 · 6 = 90', 'Înmulțim fără virgulă.'], ['0,90 = 0,9', 'Factorii au 1 + 1 = 2 zecimale; zeroul de la coadă nu schimbă valoarea. 2,1 vine din adunare: 1,5 + 0,6.']], ok: eq(1.5 * 0.6, 0.9) }] },
    { p: 1, n: 'Fracțiile periodice', v: [
      { q: 'Fracția {5/9}, scrisă ca fracție zecimală, este:', tip: 'alege', o: ['0,(5)', '0,5', '0,56', '0,59'], r: '0,(5)',
        s: [['5 : 9 = 0,555…', 'La fiecare pas rămâne restul 5.'], ['{5/9} = 0,(5)', 'Cifra 5 se repetă la nesfârșit. 0,5 ar fi {5/10}.']], ok: eq(5 / 9, 0.5555555555555556) },
      { q: 'Numărul 0,(4), scris ca fracție ireductibilă, este:', tip: 'alege', o: ['{4/9}', '{2/5}', '{4/99}', '{1/4}'], r: '{4/9}',
        s: [['0,(4) = {4/9}', 'Perioada are o cifră, deci la numitor un singur 9.'], ['{4/9} nu se mai simplifică', '{2/5} = {4/10} = 0,4, care se oprește după o zecimală.']], ok: eq(4 / 9, 0.4444444444444444) },
      { q: 'Care dintre fracțiile următoare se scrie ca fracție zecimală periodică?', tip: 'alege', o: ['{7/12}', '{3/8}', '{9/20}', '{6/15}'], r: '{7/12}',
        s: [['12 = 2 · 2 · 3', '{7/12} e ireductibilă, iar numitorul are divizorul prim 3, deci e periodică: 0,58(3).'], ['8 = 2 · 2 · 2; 20 = 2 · 2 · 5; {6/15} = {2/5}', 'Aici numitorii au doar divizorii 2 și 5: 0,375; 0,45; 0,4.']], ok: eq(3 / 8, 0.375) && eq(9 / 20, 0.45) && eq(6 / 15, 0.4) && eq(7 / 12, 0.58 + 1 / 300) }] },
    { p: 2, n: 'Adunarea și scăderea', v: [
      { q: 'Calculează 12 − 4,37.', tip: 'num', r: '7,63',
        s: [['12 = 12,00', 'Completăm cu zerouri, virgula sub virgulă.'], ['12,00 − 4,37 = 7,63', 'Proba: 7,63 + 4,37 = 12.']], ok: eq(12 - 4.37, 7.63) },
      { q: 'Calculează 7,5 + 2,85.', tip: 'num', r: '10,35',
        s: [['7,5 = 7,50', 'Completăm cu un zero, virgula sub virgulă.'], ['7,50 + 2,85 = 10,35', 'Estimare: 7,5 + 2,85 e aproape 7,5 + 3 = 10,5.']], ok: eq(7.5 + 2.85, 10.35) },
      { q: 'Calculează 20 − 6,48.', tip: 'num', r: '13,52',
        s: [['20 = 20,00', 'Completăm cu zerouri, virgula sub virgulă.'], ['20,00 − 6,48 = 13,52', 'Proba: 13,52 + 6,48 = 20.']], ok: eq(20 - 6.48, 13.52) }] },
    { p: 2, n: 'Împărțirea', v: [
      { q: 'Calculează 6,3 : 0,7.', tip: 'num', r: '9',
        s: [['6,3 : 0,7 = 63 : 7', 'Mutăm virgula cu un loc la dreapta la ambele numere.'], ['63 : 7 = 9', 'Proba: 9 · 0,7 = 6,3.']], ok: eq(6.3 / 0.7, 9) },
      { q: 'Calculează 4,8 : 0,06.', tip: 'num', r: '80',
        s: [['4,8 : 0,06 = 480 : 6', 'Mutăm virgula cu două locuri la dreapta la ambele numere.'], ['480 : 6 = 80', 'Proba: 80 · 0,06 = 4,8.']], ok: eq(4.8 / 0.06, 80) },
      { q: 'Calculează 1,44 : 1,2.', tip: 'num', r: '1,2',
        s: [['1,44 : 1,2 = 14,4 : 12', 'Mutăm virgula cu un loc la dreapta la ambele numere.'], ['14,4 : 12 = 1,2', 'Proba: 1,2 · 1,2 = 1,44.']], ok: eq(1.44 / 1.2, 1.2) }] },
    { p: 2, n: 'Ordinea operațiilor', v: [
      { q: 'Calculează 3,6 + 0,4 · 2,5.', tip: 'num', r: '4,6',
        s: [['0,4 · 2,5 = 1', 'Întâi înmulțirea.'], ['3,6 + 1 = 4,6', 'Apoi adunarea. 10 ar ieși dacă am aduna întâi: 4 · 2,5.']], ok: eq(3.6 + 0.4 * 2.5, 4.6) },
      { q: 'Calculează (5 − 1,4) : 0,9.', tip: 'num', r: '4',
        s: [['5 − 1,4 = 3,6', 'Întâi paranteza.'], ['3,6 : 0,9 = 36 : 9 = 4', 'Mutăm virgula la ambele numere.']], ok: eq((5 - 1.4) / 0.9, 4) },
      { q: 'Calculează 0,25 · 8 + 1,5 : 3.', tip: 'num', r: '2,5',
        s: [['0,25 · 8 = 2; 1,5 : 3 = 0,5', 'Întâi înmulțirea și împărțirea.'], ['2 + 0,5 = 2,5', 'Apoi adunarea.']], ok: eq(0.25 * 8 + 1.5 / 3, 2.5) }] },
    { p: 3, n: 'Datele', v: [
      { q: 'Elevii unei clase au spus câți frați au: 6 elevi au 0 frați, 10 elevi au 1 frate, 3 elevi au 2 frați și un elev are 3 frați.', parti: [{ q: 'a) Câți elevi au răspuns?', tip: 'num', r: '20', u: 'elevi' }, { q: 'b) Care este media numărului de frați pe elev?', tip: 'num', r: '0,95' }],
        s: [['6 + 10 + 3 + 1 = 20', 'a) Adunăm frecvențele: 20 de elevi.'], ['0 · 6 + 1 · 10 + 2 · 3 + 3 · 1 = 19', 'Fiecare valoare se adună de atâtea ori cât arată frecvența.'], ['19 : 20 = 0,95', 'b) Media este 0,95 frați pe elev.']], ok: 6 + 10 + 3 + 1 === 20 && eq((0 * 6 + 1 * 10 + 2 * 3 + 3 * 1) / 20, 0.95) },
      { q: 'Elevii unei clase au spus câte cărți au citit în vacanță: 3 elevi câte o carte, 7 elevi câte 2 cărți, 6 elevi câte 3 cărți și 4 elevi câte 4 cărți.', parti: [{ q: 'a) Câți elevi au răspuns?', tip: 'num', r: '20', u: 'elevi' }, { q: 'b) Care este media numărului de cărți pe elev?', tip: 'num', r: '2,55' }],
        s: [['3 + 7 + 6 + 4 = 20', 'a) Adunăm frecvențele: 20 de elevi.'], ['1 · 3 + 2 · 7 + 3 · 6 + 4 · 4 = 51', 'Fiecare valoare se adună de atâtea ori cât arată frecvența.'], ['51 : 20 = 2,55', 'b) Media este 2,55 cărți pe elev.']], ok: 3 + 7 + 6 + 4 === 20 && eq((1 * 3 + 2 * 7 + 3 * 6 + 4 * 4) / 20, 2.55) },
      { q: 'O echipă de fotbal a marcat într-un sezon: 0 goluri în 5 meciuri, câte un gol în 8 meciuri, câte 2 goluri în 7 meciuri și câte 3 goluri în 5 meciuri.', parti: [{ q: 'a) Câte meciuri a jucat echipa?', tip: 'num', r: '25', u: 'meciuri' }, { q: 'b) Care este media golurilor pe meci?', tip: 'num', r: '1,48' }],
        s: [['5 + 8 + 7 + 5 = 25', 'a) Adunăm frecvențele: 25 de meciuri.'], ['0 · 5 + 1 · 8 + 2 · 7 + 3 · 5 = 37', 'Fiecare valoare se adună de atâtea ori cât arată frecvența.'], ['37 : 25 = 1,48', 'b) Media este 1,48 goluri pe meci.']], ok: 5 + 8 + 7 + 5 === 25 && eq((0 * 5 + 1 * 8 + 2 * 7 + 3 * 5) / 25, 1.48) }] },
    { p: 3, n: 'Cumpărăturile', v: [
      { q: 'Mama cumpără 2,5 kg de mere cu 6,40 lei kilogramul și o pâine de 4,75 lei. Plătește cu o bancnotă de 50 de lei.', parti: [{ q: 'a) Cât costă merele?', tip: 'num', r: '16', u: 'lei' }, { q: 'b) Cât primește rest?', tip: 'num', r: '29,25', u: 'lei' }],
        s: [['2,5 · 6,40 = 16', 'a) Merele costă 16 lei.'], ['16 + 4,75 = 20,75', 'Toate cumpărăturile.'], ['50 − 20,75 = 29,25', 'b) Restul este 29,25 lei.']], ok: eq(2.5 * 6.4, 16) && eq(50 - 16 - 4.75, 29.25) },
      { q: 'Tata cumpără 1,5 kg de struguri cu 12,60 lei kilogramul și un suc de 5,35 lei. Plătește cu o bancnotă de 50 de lei.', parti: [{ q: 'a) Cât costă strugurii?', tip: 'num', r: '18,9', u: 'lei' }, { q: 'b) Cât primește rest?', tip: 'num', r: '25,75', u: 'lei' }],
        s: [['1,5 · 12,60 = 18,90', 'a) Strugurii costă 18,90 lei.'], ['18,90 + 5,35 = 24,25', 'Toate cumpărăturile.'], ['50 − 24,25 = 25,75', 'b) Restul este 25,75 lei.']], ok: eq(1.5 * 12.6, 18.9) && eq(50 - 18.9 - 5.35, 25.75) },
      { q: 'Bunica cumpără 3 kg de cartofi cu 2,85 lei kilogramul și 0,5 kg de cașcaval cu 38 de lei kilogramul. Plătește cu o bancnotă de 50 de lei.', parti: [{ q: 'a) Cât costă cartofii?', tip: 'num', r: '8,55', u: 'lei' }, { q: 'b) Cât primește rest?', tip: 'num', r: '22,45', u: 'lei' }],
        s: [['3 · 2,85 = 8,55', 'a) Cartofii costă 8,55 lei.'], ['0,5 · 38 = 19; 8,55 + 19 = 27,55', 'Cașcavalul (jumătate din 38) și toate cumpărăturile.'], ['50 − 27,55 = 22,45', 'b) Restul este 22,45 lei.']], ok: eq(3 * 2.85, 8.55) && eq(50 - 8.55 - 19, 22.45) }] }
  ]
};
