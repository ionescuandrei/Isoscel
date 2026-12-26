// Lecția 29, fără clip (video: false). Teoria și capcana vin din caiet (cap4.mjs, lecția 2); aici stau exercițiile.
// Formatul: vezi lectii/20–28. La 'num', răspunsul se scrie cu virgulă (r cu punct: '8.5'). Activitatea: „Pe riglă” (A la 0–3 cm, B la 6, 8 sau 10 cm).
// Numerele exercițiilor nu apar în caiet (cap4, lecția 2), în activitate sau în rezolvate.
import { svg, T, fig, RED, BLUE, GREY } from '../../../../fise/caiet-clasa-5/motor.mjs';
const eq = (a, b) => Math.abs(a - b) < 1e-9;
const pt = (x, y, l, dx = 0, dy = -12, c = '#15171c') => `<circle cx="${x}" cy="${y}" r="4.5" fill="${c}"/>` + T(x + dx, y + dy, l, `fill="${c}"`);
const ln = (d, c = '#15171c', w = 2.6) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
// Rigla de la 0 la 12 cm, cu un segment desenat între gradațiile a și b
const rigla = (a, b) => { const X = v => 16 + v * 30; let s = '<rect x="6" y="50" width="384" height="44" rx="4" fill="#fffbe3" stroke="#15171c" stroke-width="2"/>';
  for (let k = 0; k <= 24; k++) s += ln(`M${X(k / 2)} 50v${k % 2 ? 9 : 16}`, '#15171c', k % 2 ? 1.2 : 2) + (k % 2 ? '' : T(X(k / 2), 86, k / 2, 'font-size="13"'));
  return svg(400, 100, s + ln(`M${X(a)} 28H${X(b)}`, BLUE, 4) + pt(X(a), 28, 'A') + pt(X(b), 28, 'B') + ln(`M${X(a)} 32V50M${X(b)} 32V50`, GREY, 1.5), 100); };
export default {
  nr: 29, cap: 3, idx: 1, activ: 'rigla', video: false, teorie: { intro: [0, 1], regula: 2 },
  pregatire: { t: 'Ce trebuie să știi deja: segmentul', lectie: 28, p: [
    'Segmentul AB are două capete, A și B. Spre deosebire de dreaptă, el se oprește: de aceea îi putem măsura lungimea.',
    'Dacă A, B, C sunt pe o dreaptă, în această ordine, segmentul AC este format din AB și BC, puse cap la cap.'],
    q: [['Câte capete are un segment?', 'Două.'], ['A, B, C sunt pe o dreaptă, în această ordine. Ce segmente formează împreună segmentul AC?', 'AB și BC.'], ['Se poate măsura lungimea unei semidrepte?', 'Nu: semidreapta continuă la nesfârșit. Doar segmentul are lungime.']], ok: true },
  rezolvate: [
    { t: 'Măsurăm cu rigla', q: 'Un segment AB începe la gradația 1 cm și se termină la gradația 10,5 cm. Ce lungime are?', f: fig(rigla(1, 10.5)), s: [
      ['A nu e la 0', 'Dacă am citi doar unde se termină, am spune greșit 10,5 cm.'],
      ['10,5 − 1 = 9,5', 'Scădem gradațiile: lungimea este diferența lor.'],
      ['AB = 9,5 cm', 'Verificare: de la 1 la 10,5 sunt 9 centimetri întregi și încă o jumătate.']], ok: eq(10.5 - 1, 9.5) },
    { t: 'Mijlocul unui segment', q: 'M este mijlocul segmentului AB, iar AB = 27 cm. Cât este AM?', s: [
      ['AM = MB', 'Mijlocul împarte segmentul în două segmente congruente.'],
      ['AM = 27 : 2 = 13,5', 'Fiecare are jumătate din AB.'],
      ['AM = 13,5 cm', 'Verificare: 13,5 + 13,5 = 27.']], ok: eq(27 / 2, 13.5) },
    { t: 'Simetricul unui punct', q: 'B este simetricul lui A față de punctul O, iar OA = 4 cm. Cât este AB?', f: fig(svg(360, 70, ln('M30 36H330') + pt(30, 36, 'A') + pt(180, 36, 'O', 0, -12, RED) + pt(330, 36, 'B') + T(105, 62, '4 cm', `fill="${GREY}"`) + T(255, 62, 'OB = ?', `fill="${GREY}"`), 90)), s: [
      ['O este mijlocul lui AB', 'Așa se definește simetricul: mergi de la A la O, apoi încă pe atât.'],
      ['OB = OA = 4 cm', 'Cele două jumătăți sunt congruente.'],
      ['AB = 4 + 4 = 8 cm', 'AB este dublul lui OA.']], ok: 4 * 2 === 8 },
    { t: 'Mijloacele a două segmente', q: 'A, B, C sunt pe o dreaptă, în această ordine, cu AB = 5 cm și BC = 7 cm. M este mijlocul lui AB, iar N este mijlocul lui BC. Cât este MN?',
      f: fig(svg(400, 74, ln('M20 36H380') + pt(20, 36, 'A') + pt(170, 36, 'B') + pt(380, 36, 'C') + pt(95, 36, 'M', 0, -12, RED) + pt(275, 36, 'N', 0, -12, RED) + T(95, 64, '5 cm', `fill="${GREY}"`) + T(275, 64, '7 cm', `fill="${GREY}"`), 100)), s: [
      ['MB = 5 : 2 = 2,5 cm', 'M împarte AB în două jumătăți.'],
      ['BN = 7 : 2 = 3,5 cm', 'N împarte BC în două jumătăți.'],
      ['MN = MB + BN = 2,5 + 3,5 = 6 cm', 'Între M și N se află B, deci adunăm cele două jumătăți. Nu adunăm AB și BC întregi.']], ok: eq(5 / 2 + 7 / 2, 6) },
    { t: 'La aceeași distanță, dar nu mijlocul', q: 'Punctul P este la 5 cm de A și la 5 cm de B, iar AB = 6 cm. Este P mijlocul segmentului AB?',
      f: fig(svg(300, 140, ln('M75 112H225') + pt(75, 112, 'A', -12, 4) + pt(225, 112, 'B', 12, 4) + ln('M75 112L150 12M225 112L150 12', GREY, 1.8) + pt(150, 12, 'P', 14, 6) + T(92, 58, '5 cm', `fill="${GREY}"`) + T(208, 58, '5 cm', `fill="${GREY}"`) + T(150, 134, '6 cm', `fill="${GREY}"`), 80)), s: [
      ['PA = PB, dar…', 'Mijlocul trebuie să fie și pe segment.'],
      ['5 + 5 = 10, nu 6', 'Dacă P ar fi pe segmentul AB, am avea PA + PB = AB. Aici 10 ≠ 6, deci P nu e pe segment.'],
      ['Nu, P nu este mijlocul', 'Mijlocul M e pe segment, cu AM = MB = 6 : 2 = 3 cm.']], ok: 5 + 5 !== 6 && 6 / 2 === 3 }],
  ex: [
    { n: 'Mijlocul', h: 'Mijlocul împarte segmentul în două jumătăți congruente: AM = AB : 2. Vezi exercițiul rezolvat 2.', v: [
      { q: 'M este mijlocul segmentului AB, iar AB = 17 cm. Cât este AM?', tip: 'num', u: 'cm', r: '8.5', z: '17', w: {
        '17': 'Ai scris lungimea întregului segment. M îl împarte în două părți egale: AM = 17 : 2 = 8,5 cm.',
        '34': 'Ai înmulțit cu 2 în loc să împarți. AM este jumătate din AB: 17 : 2 = 8,5 cm.',
        '8': 'Împărțirea nu se oprește la 8: rămâne 1 cm, iar 1 : 2 = 0,5. Deci 17 : 2 = 8,5 cm.' },
        s: [['AM = AB : 2', 'Mijlocul împarte segmentul în două.'], ['17 : 2 = 8,5', 'AM = 8,5 cm.']], ok: eq(17 / 2, 8.5) },
      { q: 'M este mijlocul segmentului AB, iar AB = 23 cm. Cât este AM?', tip: 'num', u: 'cm', r: '11.5', z: '23', w: {
        '23': 'Ai scris lungimea întregului segment. M îl împarte în două părți egale: AM = 23 : 2 = 11,5 cm.',
        '46': 'Ai înmulțit cu 2 în loc să împarți. AM este jumătate din AB: 23 : 2 = 11,5 cm.',
        '11': 'Împărțirea nu se oprește la 11: rămâne 1 cm, iar 1 : 2 = 0,5. Deci 23 : 2 = 11,5 cm.' },
        s: [['AM = AB : 2', 'Mijlocul împarte segmentul în două.'], ['23 : 2 = 11,5', 'AM = 11,5 cm.']], ok: eq(23 / 2, 11.5) }] },
    { n: 'Din jumătate, întregul', h: 'Dacă știi jumătatea, segmentul întreg este de două ori mai lung: CD = 2 · CM. Vezi exercițiul rezolvat 2, invers.', v: [
      { q: 'M este mijlocul segmentului CD, iar CM = 9,5 cm. Cât este CD?', tip: 'num', u: 'cm', r: '19', z: '4.75', w: {
        '4.75': 'Ai împărțit la 2, dar CM este deja jumătatea. Segmentul întreg e de două ori mai lung: CD = 2 · 9,5 = 19 cm.',
        '9.5': 'Ai scris doar jumătatea. CD = CM + MD = 9,5 + 9,5 = 19 cm.' },
        s: [['CD = CM + MD', 'M e mijlocul, deci MD = CM = 9,5 cm.'], ['9,5 + 9,5 = 19', 'CD = 19 cm.']], ok: eq(9.5 * 2, 19) },
      { q: 'M este mijlocul segmentului CD, iar CM = 10,5 cm. Cât este CD?', tip: 'num', u: 'cm', r: '21', z: '5.25', w: {
        '5.25': 'Ai împărțit la 2, dar CM este deja jumătatea. Segmentul întreg e de două ori mai lung: CD = 2 · 10,5 = 21 cm.',
        '10.5': 'Ai scris doar jumătatea. CD = CM + MD = 10,5 + 10,5 = 21 cm.' },
        s: [['CD = CM + MD', 'M e mijlocul, deci MD = CM = 10,5 cm.'], ['10,5 + 10,5 = 21', 'CD = 21 cm.']], ok: eq(10.5 * 2, 21) }] },
    { n: 'Simetricul', h: 'B este simetricul lui A față de O când O este mijlocul lui AB: mergi de la A la O, apoi încă pe atât. Vezi exercițiul rezolvat 3.', v: [
      { q: 'B este simetricul punctului A față de punctul O, iar OA = 5,5 cm. Cât este AB?', tip: 'num', u: 'cm', r: '11', z: '5.5', w: {
        '5.5': 'Aceasta este doar distanța de la A la O. Simetricul B e de cealaltă parte a lui O, tot la 5,5 cm: AB = 5,5 + 5,5 = 11 cm.',
        '2.75': 'Ai împărțit la 2, ca și cum OA ar fi tot segmentul. OA este doar jumătatea lui AB, pentru că O este mijlocul lui AB: AB = 2 · 5,5 = 11 cm.' },
        s: [['OB = OA = 5,5 cm', 'O este mijlocul lui AB.'], ['AB = 5,5 + 5,5 = 11', 'AB = 11 cm.']], ok: eq(5.5 * 2, 11) },
      { q: 'B este simetricul punctului A față de punctul O, iar OA = 12,5 cm. Cât este AB?', tip: 'num', u: 'cm', r: '25', z: '12.5', w: {
        '12.5': 'Aceasta este doar distanța de la A la O. Simetricul B e de cealaltă parte a lui O, tot la 12,5 cm: AB = 12,5 + 12,5 = 25 cm.',
        '6.25': 'Ai împărțit la 2, ca și cum OA ar fi tot segmentul. OA este doar jumătatea lui AB, pentru că O este mijlocul lui AB: AB = 2 · 12,5 = 25 cm.' },
        s: [['OB = OA = 12,5 cm', 'O este mijlocul lui AB.'], ['AB = 12,5 + 12,5 = 25', 'AB = 25 cm.']], ok: eq(12.5 * 2, 25) }] },
    { n: 'Pe aceeași dreaptă', h: 'Când A, B, C sunt în această ordine, AC = AB + BC, deci BC = AC − AB. Aliniază virgulele la scădere.', v: [
      { q: 'Punctele A, B, C sunt pe o dreaptă, în această ordine. AC = 21 cm și AB = 8,4 cm. Cât este BC?', tip: 'num', u: 'cm', r: '12.6', z: '29.4', w: {
        '29.4': 'Ai adunat. AC este segmentul întreg, format din AB și BC: BC = AC − AB = 21 − 8,4 = 12,6 cm.',
        '13.4': 'La scădere, 21 se scrie 21,0: 21,0 − 8,4 = 12,6. Ai scăzut doar întregii (21 − 8 = 13) și ai lipit zecimala.' },
        s: [['AC = AB + BC', 'B este între A și C.'], ['BC = 21,0 − 8,4 = 12,6', 'BC = 12,6 cm. Proba: 8,4 + 12,6 = 21.']], ok: eq(21 - 8.4, 12.6) },
      { q: 'Punctele A, B, C sunt pe o dreaptă, în această ordine. AC = 18 cm și AB = 6,7 cm. Cât este BC?', tip: 'num', u: 'cm', r: '11.3', z: '24.7', w: {
        '24.7': 'Ai adunat. AC este segmentul întreg, format din AB și BC: BC = AC − AB = 18 − 6,7 = 11,3 cm.',
        '12.7': 'La scădere, 18 se scrie 18,0: 18,0 − 6,7 = 11,3. Ai scăzut doar întregii (18 − 6 = 12) și ai lipit zecimala.' },
        s: [['AC = AB + BC', 'B este între A și C.'], ['BC = 18,0 − 6,7 = 11,3', 'BC = 11,3 cm. Proba: 6,7 + 11,3 = 18.']], ok: eq(18 - 6.7, 11.3) }] },
    { n: 'Mijloacele a două segmente', h: 'Între M și N se află B: MN = MB + BN, adică jumătate din AB plus jumătate din BC. Vezi exercițiul rezolvat 4.', v: [
      { q: 'A, B, C sunt pe o dreaptă, în această ordine, cu AB = 10 cm și BC = 18 cm. M este mijlocul lui AB, iar N este mijlocul lui BC. Cât este MN?', tip: 'num', u: 'cm', r: '14', z: '28', w: {
        '28': 'Ai adunat AB și BC întregi: aceea este lungimea lui AC. M și N sunt mijloace, deci MN = 10 : 2 + 18 : 2 = 5 + 9 = 14 cm.',
        '4': 'Ai scăzut jumătățile (9 − 5). Între M și N se află B, deci le aduni: MN = 5 + 9 = 14 cm.',
        '8': 'Ai scăzut lungimile (18 − 10). Între M și N se află B: MN = MB + BN = 5 + 9 = 14 cm.' },
        s: [['MB = 10 : 2 = 5; BN = 18 : 2 = 9', 'Cele două jumătăți de lângă B.'], ['MN = 5 + 9 = 14', 'MN = 14 cm, adică jumătate din AC = 28 cm.']], ok: 10 / 2 + 18 / 2 === 14 && (10 + 18) / 2 === 14 },
      { q: 'A, B, C sunt pe o dreaptă, în această ordine, cu AB = 14 cm și BC = 20 cm. M este mijlocul lui AB, iar N este mijlocul lui BC. Cât este MN?', tip: 'num', u: 'cm', r: '17', z: '34', w: {
        '34': 'Ai adunat AB și BC întregi: aceea este lungimea lui AC. M și N sunt mijloace, deci MN = 14 : 2 + 20 : 2 = 7 + 10 = 17 cm.',
        '3': 'Ai scăzut jumătățile (10 − 7). Între M și N se află B, deci le aduni: MN = 7 + 10 = 17 cm.',
        '6': 'Ai scăzut lungimile (20 − 14). Între M și N se află B: MN = MB + BN = 7 + 10 = 17 cm.' },
        s: [['MB = 14 : 2 = 7; BN = 20 : 2 = 10', 'Cele două jumătăți de lângă B.'], ['MN = 7 + 10 = 17', 'MN = 17 cm, adică jumătate din AC = 34 cm.']], ok: 14 / 2 + 20 / 2 === 17 && (14 + 20) / 2 === 17 }] }
  ]
};
