// Lecția 27, fără clip (video: false). Teoria și capcana vin din caiet (cap3.mjs, lecția 8); aici stau exercițiile.
// Formatul: vezi lectii/20. Graficele vin din motorul caietului (bars, linie). Activitatea: răspunsurile intră unul câte unul în bare.
import { bars, linie, fig } from '../../../../fise/caiet-clasa-5/motor.mjs';
const eq = (a, b) => Math.abs(a - b) < 1e-9;
const sum = v => v.reduce((a, b) => a + b, 0), fr = (v, x) => v.filter(d => d === x).length;
const R1 = [0, 1, 1, 2, 0, 1, 3, 1, 2, 0, 1, 1], G1 = [2, 0, 1, 2, 3, 2, 1, 0, 2], P1 = [36, 37, 36, 38, 37, 36, 35, 36, 37, 36];
export default {
  nr: 27, cap: 2, idx: 7, activ: 'frecventa', video: false, teorie: { intro: [0, 1], regula: 2 },
  pregatire: { t: 'Ce trebuie să știi deja: media aritmetică', lectie: 24, p: [
    'Media aritmetică a mai multor numere: le aduni și împarți suma la câte numere sunt. De exemplu, (4 + 6 + 8) : 3 = 18 : 3 = 6.',
    'Media poate ieși cu virgulă: (3 + 4) : 2 = 7 : 2 = 3,5.'],
    q: [['Care e media numerelor 5 și 9?', '(5 + 9) : 2 = 14 : 2 = 7.'], ['Care e media numerelor 2, 3, 4 și 7?', '(2 + 3 + 4 + 7) : 4 = 16 : 4 = 4.'], ['Care e media numerelor 6 și 9?', '(6 + 9) : 2 = 15 : 2 = 7,5.']],
    ok: (4 + 6 + 8) / 3 === 6 && eq(7 / 2, 3.5) && (5 + 9) / 2 === 7 && (2 + 3 + 4 + 7) / 4 === 4 && eq(15 / 2, 7.5) },
  rezolvate: [
    { t: 'Tabelul de frecvență', q: '12 elevi au spus câte animale au acasă: 0, 1, 1, 2, 0, 1, 3, 1, 2, 0, 1, 1. Fă tabelul de frecvență.', s: [
      ['Valorile: 0, 1, 2, 3', 'Întâi scriem, în ordine, ce răspunsuri diferite au apărut.'],
      ['0 → 3 elevi; 1 → 6 elevi; 2 → 2 elevi; 3 → 1 elev', 'Numărăm de câte ori apare fiecare valoare: aceasta e frecvența ei.'],
      ['Verificare: 3 + 6 + 2 + 1 = 12', 'Suma frecvențelor trebuie să dea numărul tuturor răspunsurilor.']],
      ok: R1.length === 12 && fr(R1, 0) === 3 && fr(R1, 1) === 6 && fr(R1, 2) === 2 && fr(R1, 3) === 1 },
    { t: 'Citim un grafic cu bare', q: 'Graficul arată fructul preferat al elevilor unei clase. Câți elevi au răspuns? Cu câți elevi mai mulți au ales strugurii decât perele?',
      f: fig(bars([['mere', 6], ['banane', 4], ['pere', 2], ['struguri', 8]], 8, 2, 400, 'elevi')), s: [
      ['mere 6, banane 4, pere 2, struguri 8', 'Citim înălțimea fiecărei bare pe axa din stânga.'],
      ['6 + 4 + 2 + 8 = 20 de elevi', 'Totalul este suma frecvențelor.'],
      ['8 − 2 = 6', 'Diferența a două bare: au ales strugurii cu 6 elevi mai mulți decât perele.']], ok: 6 + 4 + 2 + 8 === 20 && 8 - 2 === 6 },
    { t: 'Media cu frecvențe', q: 'La un test, 5 elevi au luat nota 7, 3 elevi nota 8 și 2 elevi nota 10. Care este media notelor?', s: [
      ['5 + 3 + 2 = 10 elevi', 'Câte note sunt în total.'],
      ['7 · 5 + 8 · 3 + 10 · 2 = 35 + 24 + 20 = 79', 'Fiecare notă se adună de atâtea ori câți elevi au luat-o.'],
      ['79 : 10 = 7,9', 'Media. Fără frecvențe ar fi ieșit (7 + 8 + 10) : 3 = 8,(3), greșit: cei 5 elevi cu nota 7 contează de 5 ori.']],
      ok: 7 * 5 + 8 * 3 + 10 * 2 === 79 && eq(79 / 10, 7.9) && eq(25 / 3, 8 + 1 / 3) },
    { t: 'Citim un grafic cu linii', q: 'Graficul arată temperatura dintr-o zi. Cu câte grade a crescut temperatura de la 6:00 la 12:00? Când a început să scadă?',
      f: fig(linie([['6:00', 4], ['9:00', 8], ['12:00', 12], ['15:00', 10], ['18:00', 6]], 0, 12, 2, 400, 'grade')), s: [
      ['La 6:00: 4 grade; la 12:00: 12 grade', 'Citim punctele de pe grafic.'],
      ['12 − 4 = 8 grade', 'Creșterea este diferența, nu valoarea de la 12:00.'],
      ['După 12:00', 'De la punctul cel mai înalt (12 grade, la 12:00), linia coboară: 10 grade la 15:00, 6 grade la 18:00.']], ok: 12 - 4 === 8 && 10 < 12 && 6 < 10 },
    { t: 'Nota care lipsește', q: 'Media a 4 note este 8. Trei dintre ele sunt 7, 9 și 7. Care este a patra notă?', s: [
      ['8 · 4 = 32', 'Dacă media a 4 note este 8, suma lor este 8 · 4.'],
      ['7 + 9 + 7 = 23', 'Suma notelor pe care le știm.'],
      ['32 − 23 = 9', 'A patra notă este 9. Verificare: (7 + 9 + 7 + 9) : 4 = 32 : 4 = 8.']], ok: 8 * 4 === 32 && 7 + 9 + 7 === 23 && (7 + 9 + 7 + 9) / 4 === 8 }],
  ex: [
    { n: 'Frecvența unei valori', h: 'Frecvența unei valori este numărul de câte ori apare ea în listă. Numără-le pe rând, tăindu-le. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Golurile date de o echipă în 9 meciuri: 2, 0, 1, 2, 3, 2, 1, 0, 2. Care este frecvența valorii 2?', tip: 'num', r: '4', z: '2', w: {
        '2': 'Ai scris valoarea, nu frecvența. Întrebarea este de câte ori apare 2 în listă: 2, 0, 1, 2, 3, 2, 1, 0, 2, adică de 4 ori.',
        '9': 'Ai numărat toate meciurile. Frecvența lui 2 numără doar meciurile cu 2 goluri: de 4 ori.',
        '3': 'Ți-a scăpat unul. Numără din nou: 2 apare pe locurile 1, 4, 6 și 9, adică de 4 ori.' },
        s: [['2, 0, 1, 2, 3, 2, 1, 0, 2', 'Căutăm valoarea 2 în listă.'], ['Locurile 1, 4, 6 și 9', 'De câte ori apare.'], ['Frecvența lui 2 este 4', 'Patru meciuri cu câte 2 goluri.']], ok: G1.length === 9 && fr(G1, 2) === 4 },
      { q: 'Mărimile de pantofi ale celor 10 elevi dintr-o echipă: 36, 37, 36, 38, 37, 36, 35, 36, 37, 36. Care este frecvența mărimii 36?', tip: 'num', r: '5', z: '36', w: {
        '36': 'Ai scris valoarea, nu frecvența. Întrebarea este de câte ori apare 36 în listă: de 5 ori.',
        '10': 'Ai numărat toți elevii. Frecvența lui 36 numără doar elevii cu mărimea 36: 5.',
        '4': 'Ți-a scăpat unul. Numără din nou: 36 apare pe locurile 1, 3, 6, 8 și 10, adică de 5 ori.' },
        s: [['36, 37, 36, 38, 37, 36, 35, 36, 37, 36', 'Căutăm valoarea 36.'], ['Locurile 1, 3, 6, 8 și 10', 'De câte ori apare.'], ['Frecvența lui 36 este 5', 'Cinci elevi poartă mărimea 36.']], ok: P1.length === 10 && fr(P1, 36) === 5 }] },
    { n: 'Câte răspunsuri sunt', h: 'Suma frecvențelor este numărul tuturor răspunsurilor. Adună toate frecvențele din tabel. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Culoarea preferată a elevilor: roșu, 7 elevi; albastru, 9 elevi; verde, 4 elevi; galben, 5 elevi. Câți elevi au răspuns?', tip: 'num', r: '25', z: '4', w: {
        '4': 'Ai numărat culorile, nu elevii. Fiecare culoare are frecvența ei: 7 + 9 + 4 + 5 = 25 de elevi.',
        '9': 'Ai luat doar frecvența cea mai mare. Au răspuns toți elevii din tabel: 7 + 9 + 4 + 5 = 25.' },
        s: [['7 + 9 + 4 + 5', 'Adunăm frecvențele.'], ['= 25', 'Au răspuns 25 de elevi.']], ok: 7 + 9 + 4 + 5 === 25 },
      { q: 'Animalul de companie al elevilor: pisică, 8 elevi; câine, 11 elevi; pește, 3 elevi; niciunul, 6 elevi. Câți elevi au răspuns?', tip: 'num', r: '28', z: '4', w: {
        '4': 'Ai numărat răspunsurile diferite, nu elevii. Fiecare are frecvența lui: 8 + 11 + 3 + 6 = 28 de elevi.',
        '22': 'Ai lăsat deoparte elevii fără animal. Și „niciunul” este un răspuns: 8 + 11 + 3 + 6 = 28.',
        '11': 'Ai luat doar frecvența cea mai mare. Au răspuns toți elevii din tabel: 8 + 11 + 3 + 6 = 28.' },
        s: [['8 + 11 + 3 + 6', 'Adunăm toate frecvențele, și pe cea a lui „niciunul”.'], ['= 28', 'Au răspuns 28 de elevi.']], ok: 8 + 11 + 3 + 6 === 28 && 8 + 11 + 3 === 22 }] },
    { n: 'Graficul cu bare', h: 'Citește înălțimea fiecărei bare pe axa din stânga, apoi fă calculul cerut: o diferență sau o sumă. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Graficul arată câte cărți a împrumutat biblioteca școlii în fiecare zi. Cu câte cărți s-au împrumutat mai multe miercuri decât marți?', f: bars([['luni', 12], ['marți', 4], ['mie.', 16], ['joi', 8]], 16, 4, 400, 'cărți'), tip: 'num', r: '12', z: '16', w: {
        '16': 'Ai citit doar bara de miercuri. Întrebarea cere diferența: miercuri 16, marți 4, deci 16 − 4 = 12.',
        '20': 'Ai adunat barele. „Cu câte mai multe” cere o diferență: 16 − 4 = 12.',
        '4': 'Ai citit doar bara de marți. Diferența este 16 − 4 = 12.' },
        s: [['miercuri 16, marți 4', 'Citim cele două bare.'], ['16 − 4 = 12', 'Miercuri s-au împrumutat cu 12 cărți mai multe.']], ok: 16 - 4 === 12 && 16 + 4 === 20 },
      { q: 'Graficul arată câte biciclete a vândut un magazin. Câte biciclete a vândut în total în cele trei luni?', f: bars([['ian.', 4], ['feb.', 8], ['mar.', 12]], 16, 4, 400, 'biciclete'), tip: 'num', r: '24', z: '12', w: {
        '12': 'Ai luat doar bara cea mai înaltă. Totalul înseamnă toate barele adunate: 4 + 8 + 12 = 24.',
        '3': 'Ai numărat lunile, nu bicicletele. Adună înălțimile barelor: 4 + 8 + 12 = 24.',
        '8': 'Ai făcut diferența dintre bara cea mai înaltă și cea mai joasă. Totalul este suma: 4 + 8 + 12 = 24.' },
        s: [['ian. 4, feb. 8, mar. 12', 'Citim cele trei bare.'], ['4 + 8 + 12 = 24', 'În total, 24 de biciclete.']], ok: 4 + 8 + 12 === 24 && 12 - 4 === 8 }] },
    { n: 'Media cu frecvențe', h: 'Fiecare valoare se adună de atâtea ori cât arată frecvența ei, apoi împarți la numărul tuturor răspunsurilor. Vezi exercițiul rezolvat 3.', v: [
      { q: 'La un concurs, 3 elevi au luat 5 puncte, 5 elevi au luat 7 puncte și 2 elevi au luat 9 puncte. Care este media punctelor?', tip: 'num', u: 'puncte', r: '6.8', z: '7', w: {
        '7': 'Ai făcut media valorilor (5 + 7 + 9) : 3, fără frecvențe. Cei 5 elevi cu 7 puncte contează de 5 ori: (5 · 3 + 7 · 5 + 9 · 2) : 10 = 68 : 10 = 6,8.',
        '68': 'Ai făcut suma, dar n-ai împărțit-o. Sunt 3 + 5 + 2 = 10 elevi: 68 : 10 = 6,8.',
        '6': 'Ai păstrat doar partea întreagă. Împărțirea continuă după virgulă: 68 : 10 = 6,8.' },
        s: [['3 + 5 + 2 = 10 elevi', 'Câte rezultate sunt.'], ['5 · 3 + 7 · 5 + 9 · 2 = 15 + 35 + 18 = 68', 'Fiecare punctaj de atâtea ori câți elevi l-au luat.'], ['68 : 10 = 6,8', 'Media punctelor.']],
        ok: 5 * 3 + 7 * 5 + 9 * 2 === 68 && eq(68 / 10, 6.8) && (5 + 7 + 9) / 3 === 7 },
      { q: 'Câte ore de sport fac pe săptămână elevii unei grupe: 2 elevi fac 1 oră, 5 elevi fac 2 ore și 3 elevi fac 3 ore. Care este media?', tip: 'num', u: 'ore', r: '2.1', z: '2', w: {
        '2': 'Ai făcut media valorilor (1 + 2 + 3) : 3, fără frecvențe, sau ai tăiat zecimalele. Cei 5 elevi cu 2 ore contează de 5 ori, iar împărțirea continuă după virgulă: (1 · 2 + 2 · 5 + 3 · 3) : 10 = 21 : 10 = 2,1.',
        '21': 'Ai făcut suma, dar n-ai împărțit-o. Sunt 2 + 5 + 3 = 10 elevi: 21 : 10 = 2,1.',
        '7': 'Ai împărțit la 3, câte valori diferite sunt. Împarte la numărul elevilor, 2 + 5 + 3 = 10: 21 : 10 = 2,1.' },
        s: [['2 + 5 + 3 = 10 elevi', 'Câte răspunsuri sunt.'], ['1 · 2 + 2 · 5 + 3 · 3 = 2 + 10 + 9 = 21', 'Fiecare valoare de atâtea ori câți elevi au dat-o.'], ['21 : 10 = 2,1', 'Media: 2,1 ore pe săptămână.']],
        ok: 1 * 2 + 2 * 5 + 3 * 3 === 21 && eq(21 / 10, 2.1) && (1 + 2 + 3) / 3 === 2 && 21 / 3 === 7 }] },
    { n: 'Graficul cu linii', h: 'Citește valorile celor două puncte de pe grafic. „Cu cât a crescut” înseamnă diferența lor, nu valoarea de la sfârșit. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Graficul arată temperatura dintr-o zi de primăvară. Cu câte grade a crescut temperatura de la 8:00 la 14:00?', f: linie([['8:00', 4], ['10:00', 6], ['12:00', 8], ['14:00', 10], ['16:00', 8]], 0, 12, 2, 400, 'grade'), tip: 'num', u: 'grade', r: '6', z: '10', w: {
        '10': 'Ai citit temperatura de la 14:00. Creșterea este diferența: 10 − 4 = 6 grade.',
        '14': 'Ai adunat cele două temperaturi. „Cu câte a crescut” cere o diferență: 10 − 4 = 6.',
        '4': 'Ai citit temperatura de la 8:00. Creșterea este diferența: 10 − 4 = 6 grade.' },
        s: [['La 8:00: 4 grade; la 14:00: 10 grade', 'Citim cele două puncte.'], ['10 − 4 = 6', 'A crescut cu 6 grade.']], ok: 10 - 4 === 6 && 10 + 4 === 14 },
      { q: 'Graficul arată înălțimea unei plante, săptămână de săptămână. Cu câți centimetri a crescut planta de la săptămâna 2 la săptămâna 4?', f: linie([['săpt. 1', 2], ['săpt. 2', 4], ['săpt. 3', 8], ['săpt. 4', 12]], 0, 12, 2, 400, 'cm'), tip: 'num', u: 'cm', r: '8', z: '12', w: {
        '12': 'Ai citit înălțimea din săptămâna 4. Creșterea este diferența: 12 − 4 = 8 cm.',
        '16': 'Ai adunat cele două înălțimi. „Cu câți a crescut” cere o diferență: 12 − 4 = 8.',
        '10': 'Ai pornit de la săptămâna 1 (2 cm). Întrebarea începe la săptămâna 2, cu 4 cm: 12 − 4 = 8.' },
        s: [['Săptămâna 2: 4 cm; săptămâna 4: 12 cm', 'Citim cele două puncte.'], ['12 − 4 = 8', 'A crescut cu 8 cm.']], ok: 12 - 4 === 8 && 12 + 4 === 16 && 12 - 2 === 10 }] }
  ]
};
