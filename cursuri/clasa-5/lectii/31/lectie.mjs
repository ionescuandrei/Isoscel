// Lecția 31, fără clip (video: false). Teoria și capcana vin din caiet (cap4.mjs, lecția 4); aici stau exercițiile.
// Formatul: vezi lectii/20–30. Rezultatele în grade și minute sunt de tip 'alege' (câmpul 'num' nu primește „°” și „′”).
// Activitatea: „Schimbul de minute” (70′, 95′, 125′, 150′, 185′). Numerele exercițiilor nu apar în caiet, în activitate sau în rezolvate.
// gm(g, m) = minutele totale; verificările se fac în minute.
const gm = (g, m) => g * 60 + m;
export default {
  nr: 31, cap: 3, idx: 3, activ: 'minute', video: false, teorie: { intro: [0], regula: 1 },
  pregatire: { t: 'Ce trebuie să știi deja: unghiurile', lectie: 30, p: [
    'Măsura unui unghi se scrie în grade: ∢AOB = 45°. Unghiul drept are 90°, iar cel alungit 180°.',
    'Dacă semidreapta OC este în interiorul unghiului AOB, atunci ∢AOB = ∢AOC + ∢COB.'],
    q: [['Câte grade are un unghi drept?', '90°.'], ['∢AOC = 30° și ∢COB = 25°, cu OC în interiorul ∢AOB. Cât este ∢AOB?', '30° + 25° = 55°.'], ['Ce fel de unghi are 100°?', 'Obtuz: între 90° și 180°.']], ok: 30 + 25 === 55 && 100 > 90 },
  rezolvate: [
    { t: 'Gradele în minute', q: 'Câte minute are un unghi de 4°?', s: [
      ['1° = 60′', 'Un grad are 60 de minute, ca o oră.'],
      ['4 · 60′ = 240′', 'Patru grade, de câte 60 de minute.'],
      ['4° = 240′', 'Nu 400′: gradul nu are 100 de minute.']], ok: 4 * 60 === 240 },
    { t: 'Minutele în grade', q: 'Scrie 165′ în grade și minute.', s: [
      ['165 = 2 · 60 + 45', 'Câte grupe de 60 încap în 165? Două, și mai rămân 45.'],
      ['2 · 60′ = 2°', 'Fiecare grupă de 60′ face un grad.'],
      ['165′ = 2°45′', 'Restul, 45′, e mai mic decât 60, deci rămân minute.']], ok: gm(2, 45) === 165 },
    { t: 'Adunarea cu transport', q: 'Calculează 27°48′ + 15°35′.', s: [
      ['27° + 15° = 42°; 48′ + 35′ = 83′', 'Adunăm separat gradele și minutele.'],
      ['83′ = 60′ + 23′ = 1°23′', 'Minutele au trecut de 60: facem din 60′ un grad.'],
      ['42°83′ = 43°23′', 'Rezultatul: 43°23′.']], ok: gm(27, 48) + gm(15, 35) === gm(43, 23) },
    { t: 'Scăderea cu împrumut', q: 'Calculează 60° − 23°40′.', s: [
      ['60° = 59°60′', 'Nu avem minute din care să scădem 40′, așa că împrumutăm un grad: 1° = 60′.'],
      ['59°60′ − 23°40′', 'Scădem separat: 59° − 23° = 36°; 60′ − 40′ = 20′.'],
      ['= 36°20′', 'Proba: 36°20′ + 23°40′ = 59°60′ = 60°.']], ok: gm(60, 0) - gm(23, 40) === gm(36, 20) },
    { t: 'Împărțirea', q: 'Calculează 25° : 2.', s: [
      ['25 : 2 = 12, rest 1', 'Împărțim întâi gradele.'],
      ['1° = 60′', 'Gradul rămas îl transformăm în minute.'],
      ['60′ : 2 = 30′; 25° : 2 = 12°30′', 'Nu 12°50′: jumătate de grad înseamnă 30 de minute, nu 50.']], ok: gm(25, 0) / 2 === gm(12, 30) }],
  ex: [
    { n: 'Gradele în minute', h: 'Un grad are 60 de minute: înmulțești gradele cu 60, apoi aduni minutele care mai sunt. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Câte minute are un unghi de 5°?', tip: 'num', u: '′', r: '300', z: '500', w: {
        '500': 'Ai socotit 1° = 100′. Gradul are 60 de minute: 5 · 60′ = 300′.',
        '65': 'Ai adunat 5 cu 60. Fiecare dintre cele 5 grade are 60 de minute: 5 · 60′ = 300′.' },
        s: [['1° = 60′', 'Un grad, 60 de minute.'], ['5 · 60′ = 300′', 'Cinci grade.']], ok: 5 * 60 === 300 },
      { q: 'Câte minute are un unghi de 4°10′?', tip: 'num', u: '′', r: '250', z: '410', w: {
        '410': 'Ai lipit cifrele, ca și cum 1° ar avea 100′. Gradul are 60 de minute: 4 · 60′ + 10′ = 250′.',
        '74': 'Ai adunat 4 + 60 + 10. Fiecare dintre cele 4 grade are 60 de minute: 4 · 60′ = 240′, plus 10′, adică 250′.' },
        s: [['4° = 4 · 60′ = 240′', 'Gradele în minute.'], ['240′ + 10′ = 250′', 'Adăugăm minutele.']], ok: gm(4, 10) === 250 }] },
    { n: 'Minutele în grade', h: 'Câte grupe de 60 încap? Atâtea grade. Ce rămâne, mai puțin de 60, sunt minute. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Cât face 190′ în grade și minute?', tip: 'alege', o: ['1°90′', '19°0′', '3°10′', '2°70′'], r: '3°10′', z: '1°90′', w: {
        '1°90′': 'Ai socotit 1° = 100′. În 190 încap trei grupe de 60 (180) și rămân 10: 190′ = 3°10′.',
        '19°0′': 'Ai împărțit la 10. Gradul are 60 de minute: 190 = 3 · 60 + 10, deci 3°10′.',
        '2°70′': 'Ai scos doar două grade, dar din 70′ se mai face unul: 70′ = 1°10′. Rezultatul: 3°10′.' },
        s: [['190 = 3 · 60 + 10', 'Trei grupe de 60 și încă 10.'], ['190′ = 3°10′', 'Minutele rămase sunt sub 60.']], ok: gm(3, 10) === 190 },
      { q: 'Cât face 255′ în grade și minute?', tip: 'alege', o: ['3°75′', '4°15′', '25°5′', '2°55′'], r: '4°15′', z: '2°55′', w: {
        '2°55′': 'Ai socotit 1° = 100′. În 255 încap patru grupe de 60 (240) și rămân 15: 255′ = 4°15′.',
        '25°5′': 'Ai împărțit la 10. Gradul are 60 de minute: 255 = 4 · 60 + 15, deci 4°15′.',
        '3°75′': 'Ai scos doar trei grade, dar din 75′ se mai face unul: 75′ = 1°15′. Rezultatul: 4°15′.' },
        s: [['255 = 4 · 60 + 15', 'Patru grupe de 60 și încă 15.'], ['255′ = 4°15′', 'Minutele rămase sunt sub 60.']], ok: gm(4, 15) === 255 }] },
    { n: 'Adunarea', h: 'Aduni separat gradele și minutele. Dacă minutele trec de 60, din 60′ faci un grad, iar restul rămân minute. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Cât face 38°27′ + 24°51′?', tip: 'alege', o: ['62°78′', '63°', '62°18′', '63°18′'], r: '63°18′', z: '63°', w: {
        '63°': 'Din 78′ ai făcut un grad întreg, dar un grad are doar 60′. 78′ = 1°18′, deci rezultatul este 63°18′.',
        '62°78′': 'Valoarea e bună, dar nu e scrisă corect: 78′ trec de 60. 78′ = 1°18′, deci 63°18′.',
        '62°18′': 'Ai scos 60′ din minute, dar n-ai adăugat gradul. 62°78′ = 63°18′.' },
        s: [['38° + 24° = 62°; 27′ + 51′ = 78′', 'Separat, gradele și minutele.'], ['78′ = 1°18′', 'Din 60′ facem un grad.'], ['62°78′ = 63°18′', 'Rezultatul.']], ok: gm(38, 27) + gm(24, 51) === gm(63, 18) },
      { q: 'Cât face 46°35′ + 17°42′?', tip: 'alege', o: ['64°', '64°17′', '63°17′', '63°77′'], r: '64°17′', z: '64°', w: {
        '64°': 'Din 77′ ai făcut un grad întreg, dar un grad are doar 60′. 77′ = 1°17′, deci rezultatul este 64°17′.',
        '63°77′': 'Valoarea e bună, dar nu e scrisă corect: 77′ trec de 60. 77′ = 1°17′, deci 64°17′.',
        '63°17′': 'Ai scos 60′ din minute, dar n-ai adăugat gradul. 63°77′ = 64°17′.' },
        s: [['46° + 17° = 63°; 35′ + 42′ = 77′', 'Separat, gradele și minutele.'], ['77′ = 1°17′', 'Din 60′ facem un grad.'], ['63°77′ = 64°17′', 'Rezultatul.']], ok: gm(46, 35) + gm(17, 42) === gm(64, 17) }] },
    { n: 'Scăderea', h: 'Dacă nu ai destule minute, împrumuți un grad: 1° = 60′, nu 100′. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Cât face 90° − 34°25′?', tip: 'alege', o: ['56°25′', '55°75′', '55°35′', '56°35′'], r: '55°35′', z: '56°25′', w: {
        '56°25′': 'Ai scăzut minutele invers (25′ − 0′). Nu ai minute din care să scazi 25′: împrumuți un grad. 90° = 89°60′, iar 89°60′ − 34°25′ = 55°35′.',
        '56°35′': 'Ai luat 60′ cu împrumut, dar n-ai scăzut gradul împrumutat. 90° = 89°60′, deci 89°60′ − 34°25′ = 55°35′.',
        '55°75′': 'Ai împrumutat 100′. Un grad are 60′: 90° = 89°60′, iar 60′ − 25′ = 35′. Rezultatul: 55°35′.' },
        s: [['90° = 89°60′', 'Împrumutăm un grad.'], ['89° − 34° = 55°; 60′ − 25′ = 35′', 'Scădem separat.'], ['= 55°35′', 'Proba: 55°35′ + 34°25′ = 89°60′ = 90°.']], ok: gm(90, 0) - gm(34, 25) === gm(55, 35) },
      { q: 'Cât face 70°15′ − 28°40′?', tip: 'alege', o: ['42°35′', '41°75′', '42°25′', '41°35′'], r: '41°35′', z: '42°25′', w: {
        '42°25′': 'Ai scăzut minutele invers (40′ − 15′). Din 15′ nu poți scădea 40′: împrumuți un grad. 70°15′ = 69°75′, iar 69°75′ − 28°40′ = 41°35′.',
        '42°35′': 'Ai adăugat 60′ la minute, dar n-ai scăzut gradul împrumutat. 70°15′ = 69°75′, deci rezultatul este 41°35′.',
        '41°75′': 'Ai împrumutat 100′. Un grad are 60′: 15′ + 60′ = 75′, iar 75′ − 40′ = 35′. Rezultatul: 41°35′.' },
        s: [['70°15′ = 69°75′', 'Împrumutăm un grad: 15′ + 60′ = 75′.'], ['69° − 28° = 41°; 75′ − 40′ = 35′', 'Scădem separat.'], ['= 41°35′', 'Proba: 41°35′ + 28°40′ = 69°75′ = 70°15′.']], ok: gm(70, 15) - gm(28, 40) === gm(41, 35) }] },
    { n: 'Împărțirea', h: 'Împarți întâi gradele. Gradele rămase le transformi în minute (1° = 60′) și le împarți și pe ele. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Cât face 47° : 2?', tip: 'alege', o: ['23°50′', '23°30′', '24°', '23°1′'], r: '23°30′', z: '23°50′', w: {
        '23°50′': 'Ai scris 23,5 ca 23°50′. Jumătate de grad nu înseamnă 50′: 1° = 60′, iar 60′ : 2 = 30′. Rezultatul: 23°30′.',
        '23°1′': 'Ai scris restul (1) ca minute. Restul e de 1 grad, adică 60′, iar 60′ : 2 = 30′. Rezultatul: 23°30′.',
        '24°': 'Ai rotunjit. Împărțirea continuă: 47 : 2 = 23, rest 1°; 1° = 60′, iar 60′ : 2 = 30′. Rezultatul: 23°30′.' },
        s: [['47 : 2 = 23, rest 1', 'Împărțim gradele.'], ['1° = 60′; 60′ : 2 = 30′', 'Restul trece în minute.'], ['47° : 2 = 23°30′', 'Proba: 23°30′ · 2 = 46°60′ = 47°.']], ok: gm(47, 0) / 2 === gm(23, 30) },
      { q: 'Cât face 43° : 4?', tip: 'alege', o: ['10°75′', '10°3′', '11°', '10°45′'], r: '10°45′', z: '10°75′', w: {
        '10°75′': 'Ai scris 10,75 ca 10°75′. Gradele rămase sunt 3° = 180′, iar 180′ : 4 = 45′. Rezultatul: 10°45′.',
        '10°3′': 'Ai scris restul (3) ca minute. Restul e de 3 grade, adică 180′, iar 180′ : 4 = 45′. Rezultatul: 10°45′.',
        '11°': 'Ai rotunjit. 43 : 4 = 10, rest 3°; 3° = 180′, iar 180′ : 4 = 45′. Rezultatul: 10°45′.' },
        s: [['43 : 4 = 10, rest 3', 'Împărțim gradele.'], ['3° = 180′; 180′ : 4 = 45′', 'Restul trece în minute.'], ['43° : 4 = 10°45′', 'Proba: 10°45′ · 4 = 40°180′ = 43°.']], ok: gm(43, 0) / 4 === gm(10, 45) }] }
  ]
};
