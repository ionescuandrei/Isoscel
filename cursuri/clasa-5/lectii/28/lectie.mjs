// Lecția 28, fără clip (video: false). Teoria și capcana vin din caiet (cap4.mjs, lecția 1); aici stau exercițiile.
// Formatul: vezi lectii/20–27. Desenele sunt SVG din motorul caietului (svg, T). Activitatea: „Câte drepte?” (n puncte, oricare trei necoliniare).
// Fără pregătire: e prima lecție de geometrie și nu cere nimic din lecțiile anterioare.
import { svg, T, fig, RED, BLUE, GREY } from '../../../../fise/caiet-clasa-5/motor.mjs';
const pt = (x, y, l, dx = 0, dy = -12, c = '#15171c') => `<circle cx="${x}" cy="${y}" r="4.5" fill="${c}"/>` + T(x + dx, y + dy, l);
const ln = (d, c = '#15171c') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;
const perechi = n => n * (n - 1) / 2;
// Toate segmentele cu capetele printre punctele date (fiecare pereche o dată)
const seg = P => P.flatMap((a, i) => P.slice(i + 1).map(b => a + b));
// Desenele exercițiilor: dreapta d cu un punct pe ea și unul în afara ei; două drepte desenate doar pe bucăți care nu se ating
const dreaptaSiPuncte = (d, pe, afara) => svg(360, 110, ln('M10 70H350', BLUE) + T(340, 96, d, `fill="${BLUE}"`) + pt(150, 70, pe, 0, 24) + pt(240, 22, afara));
const bucati = (a1, a2, b1, b2) => svg(360, 130, ln(`M${a1}`, BLUE) + ln(`M${b1}`, RED) + T(a2[0], a2[1], 'a', `fill="${BLUE}"`) + T(b2[0], b2[1], 'b', `fill="${RED}"`));
export default {
  nr: 28, cap: 3, idx: 0, activ: 'drepte', video: false, teorie: { intro: [0, 1], regula: 2 },
  rezolvate: [
    { t: 'Aparține sau nu aparține', q: 'Privește desenul. Scrie cu simboluri unde sunt punctele A și B față de dreapta d.',
      f: fig(svg(360, 110, ln('M10 70H350', BLUE) + T(340, 96, 'd', `fill="${BLUE}"`) + pt(120, 70, 'A', 0, 24) + pt(230, 24, 'B'), 90)), s: [
      ['A ∈ d', 'Punctul A este pe dreaptă: „A aparține dreptei d”.'],
      ['B ∉ d', 'Punctul B este în afara dreptei: „B nu aparține dreptei d”.'],
      ['Întâi punctul, apoi simbolul, apoi dreapta', 'Scriem A ∈ d, nu d ∈ A.']], ok: true },
    { t: 'Câte capete', q: 'Câte capete au o dreaptă, o semidreaptă și un segment?',
      f: fig(svg(400, 190, ln('M10 40H230', BLUE) + pt(80, 40, 'A') + pt(160, 40, 'B') + `<text x="250" y="46" fill="${GREY}">dreapta AB</text>`
        + ln('M40 100H230', RED) + pt(40, 100, 'O') + pt(130, 100, 'M') + `<text x="250" y="106" fill="${GREY}">semidreapta OM</text>`
        + ln('M40 160H210') + pt(40, 160, 'C') + pt(210, 160, 'D') + `<text x="250" y="166" fill="${GREY}">segmentul CD</text>`, 100)), s: [
      ['Dreapta: niciun capăt', 'Continuă la nesfârșit în ambele părți. Punctele A și B doar o numesc.'],
      ['Semidreapta: un capăt', 'Pornește din originea O și continuă la nesfârșit într-o singură parte.'],
      ['Segmentul: două capete', 'Se oprește în C și în D. Doar segmentul are o lungime pe care o putem măsura.']], ok: true },
    { t: 'Segmentele de pe o dreaptă', q: 'Punctele A, B, C, D sunt pe o dreaptă, în această ordine. Câte segmente au capetele printre aceste puncte?',
      f: fig(svg(400, 70, ln('M10 40H390') + pt(60, 40, 'A') + pt(160, 40, 'B') + pt(250, 40, 'C') + pt(340, 40, 'D'), 100)), s: [
      ['Din A: AB, AC, AD', 'Unim A cu fiecare dintre celelalte trei puncte.'],
      ['Din B: BC, BD; din C: CD', 'BA este același segment cu AB, așa că nu îl mai numărăm.'],
      ['3 + 2 + 1 = 6 segmente', 'Nu doar cele „vecine” (AB, BC, CD): și AC, AD, BD sunt segmente.']], ok: seg(['A', 'B', 'C', 'D']).length === 6 && 3 + 2 + 1 === 6 },
    { t: 'Câte drepte', q: 'Avem 4 puncte, oricare trei necoliniare. Câte drepte trec prin câte două dintre ele?', s: [
      ['Fiecare punct se unește cu celelalte 3', 'Prin două puncte distincte trece o singură dreaptă.'],
      ['4 · 3 = 12', 'Așa, fiecare dreaptă a fost numărată de două ori: AB și BA sunt aceeași dreaptă.'],
      ['12 : 2 = 6 drepte', 'Pentru n puncte: n · (n − 1) : 2. Iese tot cât la segmentele de pe o dreaptă, unde am adunat 3 + 2 + 1.']], ok: 4 * 3 === 12 && perechi(4) === 6 && seg(['A', 'B', 'C', 'D']).length === 6 },
    { t: 'Concurente sau paralele', q: 'Pe desen, bucățile din dreptele a și b nu se ating. Sunt dreptele a și b paralele?',
      f: fig(svg(360, 140, ln('M20 30L200 54', BLUE) + ln('M20 110L200 86', RED) + T(24, 20, 'a', `fill="${BLUE}"`) + T(24, 134, 'b', `fill="${RED}"`) + `<path d="M200 54L320 70M200 86L320 70" fill="none" stroke="${GREY}" stroke-width="2" stroke-dasharray="6 6"/>` + pt(320, 70, 'P', 0, -12, GREY), 90)), s: [
      ['Dreptele continuă dincolo de desen', 'Pe foaie vedem doar o bucată din fiecare dreaptă.'],
      ['Se apropie una de alta spre dreapta', 'Golul dintre ele se micșorează: la stânga e mare, la dreapta e mic.'],
      ['Concurente, nu paralele', 'Prelungite cu rigla (linia punctată), se întâlnesc într-un punct P. Paralelele rămân la aceeași distanță oricât le-am prelungi.']], ok: (110 - 30) > (86 - 54) }],
  ex: [
    { n: 'Simbolurile ∈ și ∉', h: 'Punctul de pe dreaptă „aparține” (∈); punctul din afara ei „nu aparține” (∉). Punctul se scrie primul, dreapta după simbol. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Privește desenul. Cum scrii corect unde este punctul B față de dreapta d?', f: dreaptaSiPuncte('d', 'A', 'B'), tip: 'alege', o: ['B ∈ d', 'B ∉ d', 'd ∉ B', 'B = d'], r: 'B ∉ d', z: 'B ∈ d', w: {
        'B ∈ d': 'B ∈ d ar însemna că B este pe dreaptă. Pe desen, B este deasupra ei, deci B ∉ d.',
        'd ∉ B': 'Ordinea e inversată: întâi punctul, apoi simbolul, apoi dreapta. Corect: B ∉ d.',
        'B = d': 'Un punct nu poate fi egal cu o dreaptă: dreapta are o infinitate de puncte. B este în afara ei: B ∉ d.' },
        s: [['B nu este pe dreapta d', 'Pe desen, B stă deasupra dreptei.'], ['B ∉ d', 'Citim: „B nu aparține dreptei d”.']], ok: true },
      { q: 'Privește desenul. Cum scrii corect unde este punctul M față de dreapta a?', f: dreaptaSiPuncte('a', 'M', 'N'), tip: 'alege', o: ['M ∉ a', 'M ∈ a', 'a ∈ M', 'M = a'], r: 'M ∈ a', z: 'M ∉ a', w: {
        'M ∉ a': 'M ∉ a ar însemna că M este în afara dreptei. Pe desen, M este chiar pe dreapta a, deci M ∈ a. Punctul din afara ei este N.',
        'a ∈ M': 'Ordinea e inversată: întâi punctul, apoi simbolul, apoi dreapta. Corect: M ∈ a.',
        'M = a': 'Un punct nu poate fi egal cu o dreaptă: dreapta are o infinitate de puncte. M este unul dintre ele: M ∈ a.' },
        s: [['M este pe dreapta a', 'Pe desen, M stă chiar pe dreaptă.'], ['M ∈ a', 'Citim: „M aparține dreptei a”.']], ok: true }] },
    { n: 'Câte capete', h: 'Dreapta nu are capete, semidreapta are un capăt (originea), segmentul are două. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Câte capete are o semidreaptă?', tip: 'num', r: '1', z: '2', w: {
        '2': 'Două capete are segmentul. Semidreapta pornește dintr-un punct, originea, și continuă la nesfârșit: are un singur capăt.',
        '0': 'Fără capete este dreapta. Semidreapta are un capăt: originea din care pornește.' },
        s: [['Semidreapta pornește din origine', 'Acesta este capătul ei.'], ['Un capăt', 'În cealaltă parte continuă la nesfârșit.']], ok: true },
      { q: 'Câte capete are o dreaptă?', tip: 'num', r: '0', z: '2', w: {
        '2': 'Punctele cu care numim dreapta (de exemplu A și B în „dreapta AB”) nu sunt capete. Dreapta continuă la nesfârșit în ambele părți: are 0 capete.',
        '1': 'Un capăt are semidreapta. Dreapta continuă la nesfârșit în ambele părți: are 0 capete.' },
        s: [['Dreapta continuă în ambele părți', 'Nu se oprește nicăieri.'], ['0 capete', 'Desenăm doar o bucată din ea, dar dreapta nu se termină.']], ok: true }] },
    { n: 'Segmentele de pe o dreaptă', h: 'Unește fiecare punct cu toate punctele de după el, nu doar cu vecinul lui. AB și BA sunt același segment. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Punctele M, N, P, Q, R, S, T sunt pe o dreaptă, în această ordine. Câte segmente au capetele printre aceste puncte?', tip: 'num', r: '21', z: '6', w: {
        '6': 'Ai numărat doar segmentele „vecine”: MN, NP, PQ, QR, RS, ST. Unește fiecare punct cu toate cele de după el: 6 + 5 + 4 + 3 + 2 + 1 = 21.',
        '42': 'Ai numărat fiecare segment de două ori: MN și NM sunt același segment. 42 : 2 = 21.',
        '7': 'Ai numărat punctele, nu segmentele. Din M pleacă 6 segmente, din N încă 5, din P 4, din Q 3, din R 2, din S 1: în total 21.' },
        s: [['Din M: 6 segmente; din N: 5; din P: 4', 'Fiecare punct se unește cu toate punctele de după el.'], ['Din Q: 3; din R: 2; din S: 1', 'Din T nu mai pleacă niciun segment nou.'], ['6 + 5 + 4 + 3 + 2 + 1 = 21', 'Douăzeci și unu de segmente.']], ok: seg([...'MNPQRST']).length === 21 && 6 + 5 + 4 + 3 + 2 + 1 === 21 && 7 * 6 === 42 },
      { q: 'Punctele A, B, C, D, E, F, G, H sunt pe o dreaptă, în această ordine. Câte segmente au capetele printre aceste puncte?', tip: 'num', r: '28', z: '7', w: {
        '7': 'Ai numărat doar segmentele „vecine”: AB, BC, …, GH. Unește fiecare punct cu toate cele de după el: 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28.',
        '56': 'Ai numărat fiecare segment de două ori: AB și BA sunt același segment. 56 : 2 = 28.',
        '8': 'Ai numărat punctele, nu segmentele. Din A pleacă 7 segmente, din B încă 6, și tot așa până la G, cu 1: în total 28.' },
        s: [['Din A: 7 segmente; din B: 6; din C: 5', 'Fiecare punct se unește cu toate punctele de după el.'], ['Din D: 4; din E: 3; din F: 2; din G: 1', 'Din H nu mai pleacă niciun segment nou.'], ['7 + 6 + 5 + 4 + 3 + 2 + 1 = 28', 'Douăzeci și opt de segmente.']], ok: seg([...'ABCDEFGH']).length === 28 && 7 + 6 + 5 + 4 + 3 + 2 + 1 === 28 && 8 * 7 === 56 }] },
    { n: 'Câte drepte', h: 'Fiecare punct se unește cu toate celelalte, dar așa fiecare dreaptă apare de două ori: împarte la 2. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Avem 9 puncte, oricare trei necoliniare. Câte drepte trec prin câte două dintre ele?', tip: 'num', r: '36', z: '72', w: {
        '72': 'Ai numărat fiecare dreaptă de două ori: AB și BA sunt aceeași dreaptă. 9 · 8 = 72, apoi 72 : 2 = 36.',
        '9': 'Ai numărat punctele, nu dreptele. Fiecare punct se unește cu celelalte 8: 9 · 8 : 2 = 36.',
        '8': 'Ai numărat doar dreptele care trec printr-un punct. Toate dreptele sunt 9 · 8 : 2 = 36.' },
        s: [['9 · 8 = 72', 'Fiecare dintre cele 9 puncte se unește cu celelalte 8.'], ['72 : 2 = 36', 'Fiecare dreaptă a fost numărată de două ori.']], ok: perechi(9) === 36 && 9 * 8 === 72 && seg([...'ABCDEFGHI']).length === 36 },
      { q: 'Avem 10 puncte, oricare trei necoliniare. Câte drepte trec prin câte două dintre ele?', tip: 'num', r: '45', z: '90', w: {
        '90': 'Ai numărat fiecare dreaptă de două ori: AB și BA sunt aceeași dreaptă. 10 · 9 = 90, apoi 90 : 2 = 45.',
        '10': 'Ai numărat punctele, nu dreptele. Fiecare punct se unește cu celelalte 9: 10 · 9 : 2 = 45.',
        '9': 'Ai numărat doar dreptele care trec printr-un punct. Toate dreptele sunt 10 · 9 : 2 = 45.' },
        s: [['10 · 9 = 90', 'Fiecare dintre cele 10 puncte se unește cu celelalte 9.'], ['90 : 2 = 45', 'Fiecare dreaptă a fost numărată de două ori.']], ok: perechi(10) === 45 && 10 * 9 === 90 && seg([...'ABCDEFGHIJ']).length === 45 }] },
    { n: 'Concurente sau paralele', h: 'Pe foaie vedem doar o bucată din fiecare dreaptă. Dacă se apropie una de alta, prelungite se întâlnesc. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Pe desen, bucățile din dreptele a și b nu se ating. Dreptele a și b sunt:', f: bucati('20 30L190 52', [204, 58], '20 116L190 86', [204, 92]), tip: 'alege', o: ['paralele', 'concurente', 'nu sunt drepte'], r: 'concurente', z: 'paralele', w: {
        'paralele': 'Pe foaie nu se ating, dar dreptele continuă. Se apropie spre dreapta, deci prelungite se întâlnesc: sunt concurente.',
        'nu sunt drepte': 'Sunt drepte: noi desenăm doar o bucată din fiecare. Se apropie spre dreapta, deci prelungite se întâlnesc: sunt concurente.' },
        s: [['Stânga: depărtate; dreapta: apropiate', 'Golul dintre ele se micșorează.'], ['Prelungite, se întâlnesc', 'Au un punct comun, deci sunt concurente.']], ok: (116 - 30) > (86 - 52) },
      { q: 'Pe desen, bucățile din dreptele a și b nu se ating. Dreptele a și b sunt:', f: bucati('150 50L340 22', [140, 46], '150 82L340 112', [140, 88]), tip: 'alege', o: ['concurente', 'paralele', 'nu sunt drepte'], r: 'concurente', z: 'paralele', w: {
        'paralele': 'Pe foaie nu se ating, dar dreptele continuă. Se apropie spre stânga, deci prelungite se întâlnesc: sunt concurente.',
        'nu sunt drepte': 'Sunt drepte: noi desenăm doar o bucată din fiecare. Se apropie spre stânga, deci prelungite se întâlnesc: sunt concurente.' },
        s: [['Dreapta: depărtate; stânga: apropiate', 'Golul dintre ele se micșorează spre stânga.'], ['Prelungite, se întâlnesc', 'Au un punct comun, deci sunt concurente.']], ok: (112 - 22) > (82 - 50) }] }
  ]
};
