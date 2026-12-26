// Lecția 32, fără clip (video: false). Teoria și capcana vin din caiet (cap4.mjs, lecția 5); aici stau exercițiile.
// Formatul: vezi lectii/20–31. Literele sunt desenate din linii (nu cu fontul paginii), ca simetria să nu depindă de font.
// Activitatea: „Îndoaie foaia” (simetricul unei figuri pe caroiaj, fără numere). Răspunsurile nu apar în caiet sau în rezolvate.
import { svg, T, fig, RED, BLUE, GREY } from '../../../../fise/caiet-clasa-5/motor.mjs';
const ln = (d, c = '#15171c', w = 2.6) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ax = d => `<path d="${d}" stroke="${RED}" stroke-width="2" stroke-dasharray="7 5" fill="none"/>`;
// Literele de tipar, din linii, într-o căsuță de 40 × 50
const LIT = { V: 'M0 0L20 50L40 0', N: 'M0 50V0L40 50V0', Z: 'M0 0H40L0 50H40', L: 'M0 0V50H34', W: 'M0 0L10 50L20 18L30 50L40 0', F: 'M34 0H0V50M0 24H26', U: 'M0 0V36Q0 50 20 50Q40 50 40 36V0', X: 'M0 0L40 50M40 0L0 50' };
const litere = s => svg(s.length * 70 + 10, 80, [...s].map((c, i) => `<g transform="translate(${20 + i * 70} 12)">${ln(LIT[c], '#15171c', 5)}</g>`).join(''), s.length * 16);
// Caroiaj 12 × 6 cu axa verticală la mijloc; P pe un nod, la k pătrățele în stânga axei
const caroiaj = (k, cu) => { let s = ''; for (let i = 0; i <= 12; i++) s += `<path d="M${i * 26} 0V156" stroke="#c4d2e6"/>`; for (let j = 0; j <= 6; j++) s += `<path d="M0 ${j * 26}H312" stroke="#c4d2e6"/>`;
  s += ax('M156 0V156') + `<circle cx="${156 - k * 26}" cy="78" r="6" fill="${BLUE}"/>` + T(156 - k * 26, 66, 'P', `fill="${BLUE}" font-weight="800"`);
  if (cu) s += `<circle cx="${156 + k * 26}" cy="78" r="6" fill="${RED}"/>` + T(156 + k * 26, 66, 'P′', `fill="${RED}" font-weight="800"`);
  return svg(312, 156, s, 80); };
const dr = (x, y, w, h, f = '#cfe0ff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="#15171c" stroke-width="2.6"/>`;
export default {
  nr: 32, cap: 3, idx: 4, activ: 'oglinda', video: false, teorie: { intro: [0, 1, 2], regula: 3 },
  pregatire: { t: 'Ce trebuie să știi deja: simetricul unui punct', lectie: 29, p: [
    'Simetricul lui A față de punctul O este punctul B pentru care O este mijlocul segmentului AB: mergi de la A la O, apoi încă pe atât.',
    'Așa, A și B sunt la aceeași distanță de O, de o parte și de alta a lui.'],
    q: [['A este la 3 cm de O. La ce distanță de O este simetricul lui A față de O?', 'Tot la 3 cm, de cealaltă parte a lui O.'], ['Cât este AB, dacă OA = 3 cm?', '3 + 3 = 6 cm.'], ['Ce punct este mijlocul segmentului dintre A și simetricul lui față de O?', 'Chiar O.']], ok: 3 + 3 === 6 },
  rezolvate: [
    { t: 'Figuri congruente', q: 'Un dreptunghi are 5 cm pe 3 cm. Altul are 3 cm pe 5 cm, desenat „în picioare”. Sunt congruente?', f: fig(svg(300, 162, dr(10, 40, 125, 75) + T(72, 140, '5 cm') + dr(190, 10, 75, 125, '#ffd9d4') + T(228, 158, '3 cm'), 80)), s: [
      ['Îl rotim pe al doilea', 'Un sfert de tură: latura de 5 cm ajunge orizontală.'],
      ['Se suprapun perfect', 'Au aceleași dimensiuni, doar așezate altfel.'],
      ['Da, sunt congruente', 'Putem muta, roti sau întoarce figura, dar nu o putem întinde.']], ok: 5 * 3 === 3 * 5 },
    { t: 'Axele dreptunghiului', q: 'Câte axe de simetrie are un dreptunghi care nu e pătrat? Este diagonala o axă de simetrie?', f: fig(svg(260, 150, dr(30, 25, 200, 100) + ax('M130 10V140M15 75H245') + ln('M30 25L230 125', GREY, 1.6), 70)), s: [
      ['Axele: prin mijloacele laturilor opuse', 'Una verticală și una orizontală (roșu).'],
      ['Diagonala (gri) nu e axă', 'Îndoind pe diagonală, colțurile nu se suprapun: ies două colțuri în afară.'],
      ['2 axe', 'Jumătățile tăiate de diagonală sunt congruente, dar nu se suprapun prin îndoire.']], ok: true },
    { t: 'Literele', q: 'Care dintre literele U, N și X au axe de simetrie, și câte?', f: fig(litere('UNX')), s: [
      ['U: o axă verticală', 'Partea stângă se îndoaie exact peste cea dreaptă.'],
      ['N: nicio axă', 'Rotit cu o jumătate de tură arată la fel, dar nicio îndoire nu suprapune părțile.'],
      ['X: două axe', 'Una verticală și una orizontală.']], ok: true },
    { t: 'Simetricul pe caroiaj', q: 'Punctul P este pe caroiaj, la 2 pătrățele în stânga axei roșii. Unde este simetricul lui față de axă?', f: fig(caroiaj(2, true)), s: [
      ['De cealaltă parte a axei', 'Trecem în dreapta ei, pe aceeași linie orizontală.'],
      ['La aceeași distanță: 2 pătrățele', 'Îndoind foaia pe axă, P cade exact peste P′.'],
      ['P′ e la 2 pătrățele în dreapta axei', 'Axa este la mijlocul drumului dintre P și P′.']], ok: 2 === 2 },
    { t: 'Același perimetru, nu aceeași figură', q: 'Un dreptunghi are 9 cm pe 3 cm, iar un pătrat are latura de 6 cm. Au același perimetru. Sunt congruente?', f: fig(svg(350, 152, dr(10, 30, 180, 60) + T(100, 116, '9 cm') + dr(220, 10, 120, 120, '#ffd9d4') + T(280, 148, '6 cm'), 85)), s: [
      ['2 · (9 + 3) = 24 cm; 4 · 6 = 24 cm', 'Perimetrele sunt egale.'],
      ['Dar laturile sunt diferite', 'Oricum l-am roti, dreptunghiul lung nu se suprapune peste pătrat.'],
      ['Nu sunt congruente', 'Perimetrul egal nu ajunge: congruente înseamnă că se suprapun perfect.']], ok: 2 * (9 + 3) === 24 && 4 * 6 === 24 }],
  ex: [
    { n: 'Literele cu axă', h: 'Gândește-te dacă poți îndoi litera astfel încât cele două părți să se suprapună. Rotirea nu contează: doar îndoirea. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Care dintre literele desenate are o axă de simetrie?', f: litere('NZVL'), tip: 'alege', o: ['N', 'Z', 'V', 'L'], r: 'V', z: 'N', w: {
        'N': 'N arată la fel dacă îl rotești cu o jumătate de tură, dar nicio îndoire nu îi suprapune părțile. V are o axă verticală.',
        'Z': 'Z arată la fel dacă îl rotești cu o jumătate de tură, dar nicio îndoire nu îi suprapune părțile. V are o axă verticală.',
        'L': 'L nu are axă: oricum l-ai îndoi, piciorul de jos nu se suprapune peste nimic. V are o axă verticală.' },
        s: [['V: îndoit pe verticală, prin vârf', 'Cele două brațe se suprapun.'], ['N, Z, L: nicio axă', 'N și Z au doar simetrie la rotire.']], ok: true },
      { q: 'Care dintre literele desenate are o axă de simetrie?', f: litere('NZFW'), tip: 'alege', o: ['N', 'Z', 'F', 'W'], r: 'W', z: 'Z', w: {
        'Z': 'Z arată la fel dacă îl rotești cu o jumătate de tură, dar nicio îndoire nu îi suprapune părțile. W are o axă verticală.',
        'N': 'N arată la fel dacă îl rotești cu o jumătate de tură, dar nicio îndoire nu îi suprapune părțile. W are o axă verticală.',
        'F': 'F nu are axă: barele lui merg doar spre dreapta. W are o axă verticală.' },
        s: [['W: îndoit pe verticală, prin mijloc', 'Cele două jumătăți se suprapun.'], ['N, Z, F: nicio axă', 'N și Z au doar simetrie la rotire.']], ok: true }] },
    { n: 'Câte axe', h: 'Caută toate liniile de îndoire: verticală, orizontală, oblice. Fiecare trebuie să suprapună exact cele două părți. Doar cercul are o infinitate.', v: [
      { q: 'Litera O este desenată ca un oval, mai înalt decât lat. Câte axe de simetrie are?', f: svg(120, 150, '<ellipse cx="60" cy="75" rx="36" ry="62" fill="none" stroke="#15171c" stroke-width="5"/>', 30), tip: 'alege', o: ['1', '2', '4', 'o infinitate'], r: '2', z: 'o infinitate', w: {
        'o infinitate': 'O infinitate de axe are cercul: orice dreaptă prin centru. Ovalul e mai înalt decât lat, deci are doar 2: cea verticală și cea orizontală.',
        '1': 'Ai găsit axa verticală. Mai este una orizontală: partea de sus se îndoaie exact peste cea de jos. În total 2.',
        '4': 'Liniile oblice nu sunt axe: ovalul e mai înalt decât lat, așa că îndoit oblic nu se suprapune. Are 2 axe.' },
        s: [['Axa verticală și axa orizontală', 'Ambele suprapun exact cele două jumătăți.'], ['Nu e cerc', 'Ovalul nu are axe oblice: 2 axe.']], ok: true },
      { q: 'Cifra 8 este desenată din două cercuri egale, unul peste altul, care se ating. Câte axe de simetrie are?', f: svg(120, 170, '<circle cx="60" cy="47" r="38" fill="none" stroke="#15171c" stroke-width="5"/><circle cx="60" cy="123" r="38" fill="none" stroke="#15171c" stroke-width="5"/>', 30), tip: 'alege', o: ['1', '2', '4', 'o infinitate'], r: '2', z: '1', w: {
        '1': 'Ai găsit axa verticală. Mai este una orizontală, prin punctul în care se ating cercurile: cercul de sus se îndoaie peste cel de jos. În total 2.',
        '4': 'Liniile oblice nu sunt axe: figura e mai înaltă decât lată. Are 2 axe: verticală și orizontală.',
        'o infinitate': 'Fiecare cerc singur are o infinitate de axe, dar cele două puse unul peste altul doar 2: verticală, prin centre, și orizontală, prin punctul în care se ating.' },
        s: [['Axa verticală', 'Prin centrele celor două cercuri.'], ['Axa orizontală', 'Prin punctul în care se ating: 2 axe.']], ok: true }] },
    { n: 'Simetricul pe caroiaj', h: 'Simetricul e de cealaltă parte a axei, la aceeași distanță de ea. Axa e la mijlocul drumului dintre punct și simetricul lui. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Punctul P este la 3 pătrățele în stânga axei roșii. La câte pătrățele de P este simetricul lui față de axă?', f: caroiaj(3, false), tip: 'num', r: '6', z: '3', w: {
        '3': 'Aceasta e distanța de la P la axă. Simetricul e încă 3 pătrățele dincolo de axă: de la P la el sunt 3 + 3 = 6.',
        '7': 'Ai numărat liniile caroiajului, nu pătrățelele dintre ele. De la P la axă sunt 3, de la axă la simetric încă 3: în total 6.' },
        s: [['P → axă: 3 pătrățele', 'Distanța lui P față de axă.'], ['Axă → P′: tot 3', 'Simetricul e la aceeași distanță.'], ['3 + 3 = 6', 'P și P′ sunt la 6 pătrățele unul de altul.']], ok: 3 + 3 === 6 },
      { q: 'Punctul P este la 5 pătrățele în stânga axei roșii. La câte pătrățele de P este simetricul lui față de axă?', f: caroiaj(5, false), tip: 'num', r: '10', z: '5', w: {
        '5': 'Aceasta e distanța de la P la axă. Simetricul e încă 5 pătrățele dincolo de axă: de la P la el sunt 5 + 5 = 10.',
        '11': 'Ai numărat liniile caroiajului, nu pătrățelele dintre ele. De la P la axă sunt 5, de la axă la simetric încă 5: în total 10.' },
        s: [['P → axă: 5 pătrățele', 'Distanța lui P față de axă.'], ['Axă → P′: tot 5', 'Simetricul e la aceeași distanță.'], ['5 + 5 = 10', 'P și P′ sunt la 10 pătrățele unul de altul.']], ok: 5 + 5 === 10 }] },
    { n: 'Pătrate congruente', h: 'Un pătrat e stabilit de latura lui: dacă știi perimetrul, află latura (P : 4) și compară. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Două pătrate au fiecare perimetrul de 32 cm. Sunt congruente?', tip: 'alege', o: ['Da', 'Nu', 'Nu se poate ști'], r: 'Da', z: 'Nu se poate ști', w: {
        'Nu se poate ști': 'La dreptunghiuri, perimetrul egal nu ajunge. Dar un pătrat are toate laturile egale: latura este 32 : 4 = 8 cm la amândouă, deci se suprapun perfect. Da.',
        'Nu': 'Ambele au latura 32 : 4 = 8 cm. Două pătrate cu aceeași latură se suprapun perfect: sunt congruente.' },
        s: [['Latura = 32 : 4 = 8 cm', 'La amândouă.'], ['Aceeași latură → congruente', 'Da.']], ok: 32 / 4 === 8 },
      { q: 'Un pătrat are perimetrul de 44 cm, iar alt pătrat are latura de 12 cm. Sunt congruente?', tip: 'alege', o: ['Da', 'Nu', 'Nu se poate ști'], r: 'Nu', z: 'Nu se poate ști', w: {
        'Nu se poate ști': 'Se poate afla: primul pătrat are latura 44 : 4 = 11 cm, iar al doilea are 12 cm. Laturile diferă, deci nu se suprapun: nu sunt congruente.',
        'Da': 'Primul pătrat are latura 44 : 4 = 11 cm, nu 12 cm. Pătrate cu laturi diferite nu se suprapun: nu sunt congruente.' },
        s: [['Latura primului = 44 : 4 = 11 cm', 'Al doilea are 12 cm.'], ['11 cm ≠ 12 cm → nu sunt congruente', 'Nu.']], ok: 44 / 4 === 11 && 11 !== 12 }] },
    { n: 'Triunghiul și axele', h: 'Triunghiul isoscel care nu e echilateral are o singură axă: cea prin vârful dintre laturile egale. Doar cel echilateral are trei.', v: [
      { q: 'Un triunghi are laturile de 5 cm, 5 cm și 8 cm. Câte axe de simetrie are?', tip: 'alege', o: ['0', '1', '2', '3'], r: '1', z: '2', w: {
        '2': 'Două laturi egale nu înseamnă două axe. Triunghiul isoscel are o singură axă: prin vârful dintre laturile de 5 cm, până la mijlocul laturii de 8 cm.',
        '0': 'Are două laturi egale, deci e isoscel: o axă trece prin vârful dintre ele și prin mijlocul celei de-a treia laturi.',
        '3': 'Trei axe are doar triunghiul echilateral, cu toate laturile egale. Aici 8 cm e diferit: o singură axă.' },
        s: [['5 cm = 5 cm ≠ 8 cm', 'Triunghi isoscel, nu echilateral.'], ['O axă', 'Prin vârful dintre laturile egale și mijlocul bazei.']], ok: 5 === 5 && 5 !== 8 },
      { q: 'Un triunghi are toate cele trei laturi de 7 cm. Câte axe de simetrie are?', tip: 'alege', o: ['0', '1', '2', '3'], r: '3', z: '1', w: {
        '1': 'Ai tratat triunghiul ca pe unul isoscel oarecare. Aici toate laturile sunt egale (triunghi echilateral): prin fiecare vârf trece câte o axă, până la mijlocul laturii opuse. În total 3.',
        '0': 'Are laturile egale, deci are axe: prin fiecare vârf și mijlocul laturii opuse trece câte una. Triunghiul echilateral are 3.',
        '2': 'Nu există triunghi cu exact două axe. Cel echilateral are câte o axă prin fiecare vârf: 3.' },
        s: [['7 cm = 7 cm = 7 cm', 'Triunghi echilateral.'], ['Trei axe', 'Câte una prin fiecare vârf și mijlocul laturii opuse.']], ok: 7 === 7 }] }
  ]
};
