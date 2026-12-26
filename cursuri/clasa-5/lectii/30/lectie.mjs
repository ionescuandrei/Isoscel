// Lecția 30, fără clip (video: false). Teoria și capcana vin din caiet (cap4.mjs, lecția 3); aici stau exercițiile.
// Formatul: vezi lectii/20–29. Activitatea: „Raportorul” (20°, 50°, 90°, 120°, 160°, 180°).
// Numerele exercițiilor nu apar în caiet (cap4, lecția 3), în activitate sau în rezolvate.
import { svg, T, fig, angle, RED, BLUE, GREY } from '../../../../fise/caiet-clasa-5/motor.mjs';
const pt = (x, y, l, dx = 0, dy = -12, c = '#15171c') => `<circle cx="${x}" cy="${y}" r="4.5" fill="${c}"/>` + T(x + dx, y + dy, l, `fill="${c}"`);
const ln = (d, c = '#15171c', w = 2.6) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
// Un unghi cu vârful V și laturile spre punctele P1, P2 (literele lângă capete)
const ung = (v, a, b) => svg(300, 140, ln('M40 110L270 110M40 110L210 22') + pt(40, 110, v, -14, 6) + pt(250, 110, a, 0, 22) + pt(190, 32, b, -12, -6) + `<path d="M76 110A36 36 0 0 0 72 93" fill="none" stroke="${RED}" stroke-width="3"/>`, 80);
// Unghiul AOB tăiat de semidreapta interioară OC, la scară: OC la a°, OB la (a + b)° față de OA
const taiat = (a, b, x, y) => { const P = (g, r) => [160 + r * Math.cos(g * Math.PI / 180), 140 - r * Math.sin(g * Math.PI / 180)].map(v => +v.toFixed(1));
  const [cx, cy] = P(a, 112), [bx, by] = P(a + b, 112), lit = (g, l) => { const [u, v] = P(g, 126); return T(u, v + 6, l); }, mas = (g, t, c) => { const [u, v] = P(g, 72); return T(u, v + 6, t, `fill="${c}"`); };
  return svg(320, 160, ln(`M160 140H272M160 140L${cx} ${cy}M160 140L${bx} ${by}`) + pt(160, 140, 'O', 0, 18) + lit(0, 'A') + lit(a, 'C') + lit(a + b, 'B') + mas(a / 2, x, BLUE) + mas(a + b / 2, y, RED), 85); };
export default {
  nr: 30, cap: 3, idx: 2, activ: 'raportor', video: false, teorie: { intro: [0, 1, 2], regula: 3 },
  pregatire: { t: 'Ce trebuie să știi deja: semidreapta', lectie: 28, p: [
    'Semidreapta OM pornește din punctul O, numit **originea** ei, și trece prin M. În cealaltă parte continuă la nesfârșit.',
    'Două semidrepte pot avea aceeași origine: OA și OB pornesc amândouă din O.'],
    q: [['Care este originea semidreptei PQ?', 'Punctul P: prima literă arată de unde pornește.'], ['Câte capete are o semidreaptă?', 'Unul: originea.'], ['Semidreptele OA și OB au aceeași origine?', 'Da, punctul O.']], ok: true },
  rezolvate: [
    { t: 'Vârful și laturile', q: 'Care sunt vârful și laturile unghiului ∢ABC?', f: fig(ung('B', 'A', 'C')), s: [
      ['Vârful este B', 'Litera din mijloc arată vârful: punctul din care pornesc laturile.'],
      ['Laturile sunt BA și BC', 'Două semidrepte cu originea în vârf.'],
      ['∢ABC = ∢CBA', 'Le putem citi în ambele sensuri, dar vârful rămâne mereu la mijloc.']], ok: true },
    { t: 'Felul unghiurilor', q: 'Ce fel de unghiuri au măsurile 72°, 90°, 134° și 180°?', f: fig(angle(72, '72°'), angle(90, '90°'), angle(134, '134°'), angle(180, '180°')), s: [
      ['72° → ascuțit', 'Între 0° și 90°.'],
      ['90° → drept; 180° → alungit', 'Măsurile exacte de reper.'],
      ['134° → obtuz', 'Între 90° și 180°.']], ok: 72 < 90 && 134 > 90 && 134 < 180 },
    { t: 'Unghiul întreg', q: 'Semidreapta OC este în interiorul unghiului AOB. ∢AOC = 27° și ∢COB = 46°. Cât este ∢AOB? Ce fel de unghi este?', f: fig(taiat(27, 46, '27°', '46°')), s: [
      ['∢AOB = ∢AOC + ∢COB', 'OC e în interior, deci împarte unghiul în două bucăți.'],
      ['27° + 46° = 73°', 'Adunăm măsurile.'],
      ['73° < 90°: ascuțit', '∢AOB = 73°, unghi ascuțit.']], ok: 27 + 46 === 73 && 73 < 90 },
    { t: 'O bucată din unghi', q: 'Semidreapta OC este în interiorul unghiului AOB. ∢AOB = 125° și ∢AOC = 50°. Cât este ∢COB?', f: fig(taiat(50, 75, '50°', '?')), s: [
      ['∢AOC + ∢COB = ∢AOB', 'Cele două bucăți formează unghiul întreg.'],
      ['∢COB = 125° − 50° = 75°', 'Scădem bucata cunoscută din unghiul întreg.'],
      ['Verificare: 50° + 75° = 125°', '']], ok: 125 - 50 === 75 },
    { t: 'Laturile lungi nu fac unghiul mai mare', q: 'Unghiul din stânga are laturile mai lungi. Care unghi este mai mare?', f: fig(svg(420, 150, ln('M20 130H210M20 130L192 67') + `<path d="M60 130A40 40 0 0 0 57.6 116.3" fill="none" stroke="${RED}" stroke-width="3"/>` + T(110, 146, '20°', `fill="${GREY}"`) + ln('M270 130H360M270 130L308 49') + `<path d="M300 130A30 30 0 0 0 282.7 102.8" fill="none" stroke="${RED}" stroke-width="3"/>` + T(320, 146, '65°', `fill="${GREY}"`), 110)), s: [
      ['Măsura spune cât s-a deschis unghiul', 'Laturile sunt semidrepte: le putem desena oricât de lungi.'],
      ['20° < 65°', 'Măsurăm cu raportorul, nu cu rigla.'],
      ['Unghiul din dreapta este mai mare', 'Chiar dacă laturile lui sunt mai scurte pe desen.']], ok: 20 < 65 }],
  ex: [
    { n: 'Felul unghiului', h: 'Compară cu 90°: mai mic înseamnă ascuțit, exact 90° drept, între 90° și 180° obtuz, 180° alungit. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Un unghi are 98°. Ce fel de unghi este?', tip: 'alege', o: ['ascuțit', 'drept', 'obtuz', 'alungit'], r: 'obtuz', z: 'drept', w: {
        'drept': '98° e aproape de 90°, dar unghiul drept are exact 90°. 98° e mai mare decât 90° și mai mic decât 180°, deci unghiul este obtuz.',
        'ascuțit': 'Ascuțite sunt unghiurile mai mici de 90°. 98° e mai mare decât 90°, deci unghiul este obtuz.',
        'alungit': 'Alungit este doar unghiul de 180°. 98° e între 90° și 180°: unghi obtuz.' },
        s: [['98° > 90°', 'Mai mare decât unghiul drept.'], ['98° < 180°', 'Mai mic decât cel alungit: unghiul este obtuz.']], ok: 98 > 90 && 98 < 180 },
      { q: 'Un unghi are 87°. Ce fel de unghi este?', tip: 'alege', o: ['ascuțit', 'drept', 'obtuz', 'alungit'], r: 'ascuțit', z: 'drept', w: {
        'drept': '87° e aproape de 90°, dar unghiul drept are exact 90°. 87° e mai mic decât 90°, deci unghiul este ascuțit.',
        'obtuz': 'Obtuze sunt unghiurile mai mari de 90°. 87° e mai mic, deci unghiul este ascuțit.',
        'alungit': 'Alungit este doar unghiul de 180°. 87° e mai mic decât 90°: unghi ascuțit.' },
        s: [['87° < 90°', 'Mai mic decât unghiul drept.'], ['Ascuțit', 'Orice unghi între 0° și 90° este ascuțit.']], ok: 87 < 90 && 87 > 0 }] },
    { n: 'Vârful unghiului', h: 'Litera din mijloc este vârful: din el pornesc ambele laturi. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Care este vârful unghiului ∢PQR?', f: ung('Q', 'P', 'R'), tip: 'alege', o: ['P', 'Q', 'R', 'PR'], r: 'Q', z: 'P', w: {
        'P': 'P este prima literă, dar vârful se scrie la mijloc. Din Q pornesc ambele laturi, QP și QR: vârful este Q.',
        'R': 'R este pe o latură. Vârful se scrie la mijloc: Q.',
        'PR': 'Vârful este un singur punct, nu două. Litera din mijloc, Q, este vârful.' },
        s: [['∢PQR: litera din mijloc', 'Q.'], ['Vârful este Q', 'Laturile sunt QP și QR.']], ok: 'PQR'[1] === 'Q' },
      { q: 'Care este vârful unghiului ∢XYZ?', f: ung('Y', 'X', 'Z'), tip: 'alege', o: ['X', 'Y', 'Z', 'XZ'], r: 'Y', z: 'X', w: {
        'X': 'X este prima literă, dar vârful se scrie la mijloc. Din Y pornesc ambele laturi, YX și YZ: vârful este Y.',
        'Z': 'Z este pe o latură. Vârful se scrie la mijloc: Y.',
        'XZ': 'Vârful este un singur punct, nu două. Litera din mijloc, Y, este vârful.' },
        s: [['∢XYZ: litera din mijloc', 'Y.'], ['Vârful este Y', 'Laturile sunt YX și YZ.']], ok: 'XYZ'[1] === 'Y' }] },
    { n: 'Unghiul întreg', h: 'Dacă OC e în interiorul lui ∢AOB, cele două bucăți se adună: ∢AOB = ∢AOC + ∢COB. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Semidreapta OC este în interiorul unghiului AOB. ∢AOC = 34° și ∢COB = 57°. Cât este ∢AOB?', f: taiat(34, 57, '34°', '57°'), tip: 'num', u: '°', r: '91', z: '23', w: {
        '23': 'Ai scăzut. OC împarte unghiul în două bucăți, deci unghiul întreg este suma lor: 34° + 57° = 91°.',
        '81': 'Ai uitat transportul: 4 + 7 = 11, scrii 1 și duci 1 la zeci. 34° + 57° = 91°.' },
        s: [['∢AOB = ∢AOC + ∢COB', 'Unghiul întreg din două bucăți.'], ['34° + 57° = 91°', '∢AOB = 91°, chiar un unghi obtuz.']], ok: 34 + 57 === 91 },
      { q: 'Semidreapta OC este în interiorul unghiului AOB. ∢AOC = 46° și ∢COB = 38°. Cât este ∢AOB?', f: taiat(46, 38, '46°', '38°'), tip: 'num', u: '°', r: '84', z: '8', w: {
        '8': 'Ai scăzut. OC împarte unghiul în două bucăți, deci unghiul întreg este suma lor: 46° + 38° = 84°.',
        '74': 'Ai uitat transportul: 6 + 8 = 14, scrii 4 și duci 1 la zeci. 46° + 38° = 84°.' },
        s: [['∢AOB = ∢AOC + ∢COB', 'Unghiul întreg din două bucăți.'], ['46° + 38° = 84°', '∢AOB = 84°.']], ok: 46 + 38 === 84 }] },
    { n: 'O bucată din unghi', h: 'Unghiul întreg minus bucata cunoscută dă bucata care lipsește: ∢COB = ∢AOB − ∢AOC. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Semidreapta OC este în interiorul unghiului AOB. ∢AOB = 140° și ∢AOC = 58°. Cât este ∢COB?', f: taiat(58, 82, '58°', '?'), tip: 'num', u: '°', r: '82', z: '198', w: {
        '198': 'Ai adunat. 140° este unghiul întreg, iar 58° e o bucată din el: bucata rămasă este 140° − 58° = 82°.',
        '98': 'La unități, 0 − 8 nu se poate: împrumuți o zece. 140 − 58 = 82, nu 98 (nu scădea invers, 8 − 0).' },
        s: [['∢COB = ∢AOB − ∢AOC', 'Bucata care lipsește.'], ['140° − 58° = 82°', 'Proba: 58° + 82° = 140°.']], ok: 140 - 58 === 82 },
      { q: 'Semidreapta OC este în interiorul unghiului AOB. ∢AOB = 165° și ∢AOC = 79°. Cât este ∢COB?', f: taiat(79, 86, '79°', '?'), tip: 'num', u: '°', r: '86', z: '244', w: {
        '244': 'Ai adunat. 165° este unghiul întreg, iar 79° e o bucată din el: bucata rămasă este 165° − 79° = 86°.',
        '94': 'La unități, 5 − 9 nu se poate: împrumuți o zece. 165 − 79 = 86, nu 94 (nu scădea invers, 9 − 5).' },
        s: [['∢COB = ∢AOB − ∢AOC', 'Bucata care lipsește.'], ['165° − 79° = 86°', 'Proba: 79° + 86° = 165°.']], ok: 165 - 79 === 86 }] },
    { n: 'Unghiul alungit împărțit', h: 'Unghiul alungit are 180°. Dacă e împărțit în unghiuri congruente, împarți 180° la câte sunt.', v: [
      { q: 'Patru unghiuri congruente, așezate unul lângă altul, formează împreună un unghi alungit. Ce măsură are fiecare?', tip: 'num', u: '°', r: '45', z: '90', w: {
        '90': 'Ai împărțit 360° la 4. Unghiul alungit are 180°: 180° : 4 = 45°.',
        '22.5': 'Ai împărțit unghiul drept (90°). Alungitul are 180°: 180° : 4 = 45°.' },
        s: [['Unghiul alungit = 180°', 'Laturile lui sunt în prelungire.'], ['180° : 4 = 45°', 'Fiecare unghi are 45°.']], ok: 180 / 4 === 45 },
      { q: 'Cinci unghiuri congruente, așezate unul lângă altul, formează împreună un unghi alungit. Ce măsură are fiecare?', tip: 'num', u: '°', r: '36', z: '72', w: {
        '72': 'Ai împărțit 360° la 5. Unghiul alungit are 180°: 180° : 5 = 36°.',
        '18': 'Ai împărțit unghiul drept (90°). Alungitul are 180°: 180° : 5 = 36°.' },
        s: [['Unghiul alungit = 180°', 'Laturile lui sunt în prelungire.'], ['180° : 5 = 36°', 'Fiecare unghi are 36°.']], ok: 180 / 5 === 36 }] }
  ]
};
