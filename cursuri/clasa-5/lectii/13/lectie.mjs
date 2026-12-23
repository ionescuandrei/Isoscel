// Lecția 13, fără clip (video: false). Teoria și capcana vin din caiet (cap1.mjs, lecția 13); aici stau exercițiile.
// Formatul: vezi lectii/12 și 14–19. Activitatea: ciurul lui Eratostene până la 60.
const prim = n => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every(d => n % d !== 0);
const sc = n => String(n).split('').reduce((a, c) => a + +c, 0);
export default {
  nr: 13, cap: 0, idx: 12, activ: 'ciur', video: false, teorie: { intro: [0, 1], regula: 2 },
  pregatire: { t: 'Ce trebuie să știi deja: divizorii', lectie: 12, p: [
    'Divizorii unui număr îi găsim în perechi. Pentru 15: [[1 · 15]] și [[3 · 5]], deci divizorii lui 15 sunt 1, 3, 5 și 15.',
    '**Suma cifrelor** unui număr: pentru 2 046 adunăm 2 + 0 + 4 + 6 = 12.'],
    q: [['Care sunt divizorii lui 10?', '1, 2, 5 și 10.'], ['Câți divizori are 7?', 'Doi: 1 și 7.'], ['Care este suma cifrelor lui 315?', '3 + 1 + 5 = 9.']],
    ok: [1, 2, 5, 10].every(d => 10 % d === 0) && prim(7) && sc(315) === 9 && sc(2046) === 12 },
  rezolvate: [
    { t: 'Divizibilitatea cu 2, 5 și 10', q: 'Este 460 divizibil cu 2? Dar cu 5 și cu 10? Dar 435?', s: [
      ['460: ultima cifră 0', 'Ultima cifră 0 arată că 460 se împarte exact și la 2, și la 5, și la 10.'],
      ['435: ultima cifră 5', 'Se împarte exact la 5, dar nu la 2 (nu e par) și nici la 10 (nu se termină în 0).'],
      ['Pentru 2, 5 și 10 contează doar ultima cifră', 'Celelalte cifre nu schimbă nimic.']], ok: 460 % 2 === 0 && 460 % 5 === 0 && 460 % 10 === 0 && 435 % 5 === 0 && 435 % 2 === 1 },
    { t: 'Divizibilitatea cu 3 și 9', q: 'Este 4 518 divizibil cu 3? Dar cu 9?', s: [
      ['4 + 5 + 1 + 8 = 18', 'Pentru 3 și 9 adunăm toate cifrele.'],
      ['18 se împarte la 3 și la 9', 'Deci 4 518 este divizibil și cu 3, și cu 9.'],
      ['Verificare: 4 518 : 9 = 502', 'Împărțirea e exactă.']], ok: sc(4518) === 18 && 4518 % 9 === 0 && 4518 / 9 === 502 },
    { t: 'Cifra care lipsește', q: 'Numărul 6x5 are trei cifre, iar x este cifra din mijloc. Ce cifră x face numărul divizibil cu 9?', s: [
      ['6 + x + 5 = 11 + x', 'Suma cifrelor trebuie să se împartă la 9.'],
      ['11 + x = 18, deci x = 7', 'x e o cifră (de la 0 la 9), deci 11 + x e între 11 și 20. Singurul multiplu al lui 9 de acolo este 18.'],
      ['675', 'Verificare: 6 + 7 + 5 = 18 și 675 : 9 = 75.']], ok: [...Array(10).keys()].filter(x => (605 + 10 * x) % 9 === 0).join() === '7' && 675 / 9 === 75 },
    { t: 'Prim sau compus?', q: 'Este 69 prim sau compus?', s: [
      ['6 + 9 = 15', '15 se împarte la 3, deci și 69 se împarte la 3.'],
      ['[[69 = 3 · 23]]', '69 are și alți divizori în afară de 1 și 69.'],
      ['69 este compus', 'Un număr prim are exact doi divizori: 1 și el însuși.']], ok: 3 * 23 === 69 && !prim(69) },
    { t: 'Cum verificăm că un număr e prim', q: 'Este 89 prim?', s: [
      ['2? nu: 89 e impar', 'Încercăm pe rând numerele prime.'],
      ['3? nu: 8 + 9 = 17. 5? nu: nu se termină în 0 sau 5', 'Folosim criteriile.'],
      ['7? nu: [[7 · 12 = 84]], rest 5', 'Aici facem împărțirea.'],
      ['[[11 · 11 = 121]] trece de 89', 'Următorul număr prim de încercat ar fi 11. Dar dacă 89 ar fi produsul a două numere mai mari decât 1, cel mai mic dintre ele ar fi mai mic decât 11, iar pe acestea le-am verificat deja prin 2, 3, 5 și 7.'],
      ['89 este prim', 'Are doar divizorii 1 și 89.']], ok: prim(89) && 89 % 7 === 5 && 11 * 11 > 89 }],
  ex: [
    { n: 'Divizibil cu 5 sau cu 10', h: 'Pentru 2, 5 și 10 te uiți doar la ultima cifră. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Care dintre numere este divizibil cu 5?', tip: 'alege', o: ['352', '505', '551', '806'], r: '505', z: '551', w: {
        '352': 'Ultima cifră este 2: numărul e divizibil cu 2, dar nu cu 5.',
        '551': 'Pentru 5 contează doar **ultima** cifră: 1 nu este 0 sau 5. Prima cifră nu ajută.',
        '806': 'Ultima cifră este 6: numărul e divizibil cu 2, dar nu cu 5.' },
        s: [['505: ultima cifră 5', 'Un număr se împarte la 5 dacă ultima cifră este 0 sau 5.'], ['505 : 5 = 101', 'Verificare.']], ok: 505 % 5 === 0 && [352, 551, 806].every(n => n % 5 !== 0) },
      { q: 'Care dintre numere este divizibil cu 10?', tip: 'alege', o: ['505', '370', '703', '228'], r: '370', z: '505', w: {
        '505': 'Se termină în 5: e divizibil cu 5, dar pentru 10 ultima cifră trebuie să fie 0.',
        '703': 'Are un 0 la mijloc, dar pentru 10 contează doar **ultima** cifră.',
        '228': 'Ultima cifră este 8, nu 0.' },
        s: [['370: ultima cifră 0', 'Un număr se împarte la 10 dacă se termină în 0.'], ['370 : 10 = 37', 'Verificare.']], ok: 370 % 10 === 0 && [505, 703, 228].every(n => n % 10 !== 0) }] },
    { n: 'Divizibil cu 3 sau cu 9', h: 'Pentru 3 și 9 aduni toate cifrele; ultima cifră nu ajută. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Care dintre numere este divizibil cu 3?', tip: 'alege', o: ['133', '243', '413', '523'], r: '243', z: '133', w: {
        '133': 'Se termină în 3, dar pentru 3 aduni cifrele: 1 + 3 + 3 = 7, care nu se împarte la 3.',
        '413': '4 + 1 + 3 = 8, care nu se împarte la 3.',
        '523': '5 + 2 + 3 = 10, care nu se împarte la 3. Ultima cifră 3 nu ajută.' },
        s: [['2 + 4 + 3 = 9', 'Adunăm cifrele lui 243.'], ['9 se împarte la 3', 'Deci 243 este divizibil cu 3: 243 : 3 = 81.']], ok: 243 % 3 === 0 && [133, 413, 523].every(n => n % 3 !== 0) },
      { q: 'Care dintre numere este divizibil cu 9?', tip: 'alege', o: ['559', '576', '579', '969'], r: '576', z: '559', w: {
        '559': '5 + 5 + 9 = 19, care nu se împarte la 9. Ultima cifră 9 nu ajută.',
        '579': '5 + 7 + 9 = 21: se împarte la 3, dar nu la 9.',
        '969': '9 + 6 + 9 = 24: se împarte la 3, dar nu la 9.' },
        s: [['5 + 7 + 6 = 18', 'Adunăm cifrele lui 576.'], ['18 se împarte la 9', 'Deci 576 este divizibil cu 9: 576 : 9 = 64.']], ok: 576 % 9 === 0 && [559, 579, 969].every(n => n % 9 !== 0) }] },
    { n: 'Cifra care lipsește', h: 'Scrie suma cifrelor cu x și caută valorile lui x de la 0 la 9 pentru care suma se împarte. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Numărul 4x2 are trei cifre, iar x este cifra din mijloc. Care este cea mai mare cifră x pentru care numărul este divizibil cu 3?', tip: 'num', r: '9', z: '6', w: {
        '6': '4 + 6 + 2 = 12 se împarte la 3, deci 6 merge, dar există o cifră mai mare care merge.',
        '3': '4 + 3 + 2 = 9 se împarte la 3, deci 3 merge, dar cerem cea mai mare cifră.',
        '7': '4 + 7 + 2 = 13, care nu se împarte la 3.' },
        s: [['4 + x + 2 = 6 + x', 'Suma cifrelor.'], ['6 + x se împarte la 3 pentru x = 0, 3, 6, 9', 'Încercăm cifrele de la 0 la 9.'], ['x = 9: 492', 'Cea mai mare. Verificare: 4 + 9 + 2 = 15.']], ok: [...Array(10).keys()].filter(x => (402 + 10 * x) % 3 === 0).join() === '0,3,6,9' },
      { q: 'Numărul 5x1 are trei cifre, iar x este cifra din mijloc. Ce cifră x face numărul divizibil cu 9?', tip: 'num', r: '3', z: '6', w: {
        '6': '5 + 6 + 1 = 12: se împarte la 3, dar nu la 9.',
        '8': '5 + 8 + 1 = 14, care nu se împarte la 9.',
        '0': '5 + 0 + 1 = 6, care nu se împarte la 9.' },
        s: [['5 + x + 1 = 6 + x', 'Suma cifrelor.'], ['6 + x = 9, deci x = 3', '6 + x e între 6 și 15; singurul multiplu al lui 9 de acolo este 9.'], ['531', 'Verificare: 531 : 9 = 59.']], ok: [...Array(10).keys()].filter(x => (501 + 10 * x) % 9 === 0).join() === '3' && 531 / 9 === 59 }] },
    { n: 'Numărul prim', h: 'Un număr prim are exact doi divizori: 1 și el însuși. Încearcă împărțirea la 2, 3, 5, 7. Vezi exercițiile rezolvate 4 și 5.', v: [
      { q: 'Care dintre numere este prim?', tip: 'alege', o: ['63', '71', '81', '91'], r: '71', z: '63', w: {
        '63': '6 + 3 = 9 se împarte la 3 și la 9: [[63 = 7 · 9]].',
        '81': '8 + 1 = 9: [[81 = 9 · 9]].',
        '91': '[[91 = 7 · 13]]. Pare prim, dar nu e.' },
        s: [['71: nu se împarte la 2, 3, 5 sau 7', 'Impar; 7 + 1 = 8; nu se termină în 0 sau 5; [[7 · 10 = 70]], rest 1.'], ['[[11 · 11 = 121]] trece de 71', 'Ne putem opri: 71 este prim.']], ok: prim(71) && [63, 81, 91].every(n => !prim(n)) },
      { q: 'Care dintre numere este prim?', tip: 'alege', o: ['65', '73', '77', '95'], r: '73', z: '77', w: {
        '65': 'Se termină în 5: [[65 = 5 · 13]].',
        '77': '[[77 = 7 · 11]]. Pare prim, dar nu e.',
        '95': 'Se termină în 5: [[95 = 5 · 19]].' },
        s: [['73: nu se împarte la 2, 3, 5 sau 7', 'Impar; 7 + 3 = 10; nu se termină în 0 sau 5; [[7 · 10 = 70]], rest 3.'], ['[[11 · 11 = 121]] trece de 73', 'Ne putem opri: 73 este prim.']], ok: prim(73) && [65, 77, 95].every(n => !prim(n)) }] },
    { n: 'Căutăm un număr prim', h: 'Ia pe rând numerele și verifică-le cu criteriile: par? suma cifrelor? ultima cifră 0 sau 5? Vezi exercițiul rezolvat 5.', v: [
      { q: 'Care este cel mai mic număr prim mai mare decât 80?', tip: 'num', r: '83', z: '81', w: {
        '81': '8 + 1 = 9: [[81 = 9 · 9]].',
        '82': '82 este par, deci se împarte la 2.',
        '85': '85 se termină în 5, deci se împarte la 5.' },
        s: [['81 = 9 · 9; 82 e par', 'Nu sunt prime.'], ['83: nu se împarte la 2, 3, 5 sau 7', '8 + 3 = 11; [[7 · 11 = 77]], rest 6; iar [[11 · 11 = 121]] trece de 83.'], ['83', 'Cel mai mic număr prim mai mare decât 80.']], ok: prim(83) && !prim(81) && !prim(82) },
      { q: 'Care este cel mai mare număr prim mai mic decât 80?', tip: 'num', r: '79', z: '77', w: {
        '77': '[[77 = 7 · 11]]. Pare prim, dar nu e.',
        '78': '78 este par, deci se împarte la 2.',
        '75': '75 se termină în 5, deci se împarte la 5.' },
        s: [['78 e par', 'Nu e prim.'], ['79: nu se împarte la 2, 3, 5 sau 7', '7 + 9 = 16; [[7 · 11 = 77]], rest 2; iar [[11 · 11 = 121]] trece de 79.'], ['79', 'Cel mai mare număr prim mai mic decât 80.']], ok: prim(79) && !prim(78) }] }
  ]
};
