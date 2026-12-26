// Lecția 35, fără clip (video: false). Teoria și capcana vin din caiet (cap4.mjs, lecția 8); aici stau exercițiile.
// Formatul: vezi lectii/20–34. Activitatea: „Cuburi pe straturi” (L = 2–4, l = 2–3, h = 1–3: volumul strat cu strat).
// Numerele exercițiilor nu apar în caiet (cap4, lecția 8), în activitate sau în rezolvate.
export default {
  nr: 35, cap: 3, idx: 7, activ: 'straturi', video: false, teorie: { intro: [0, 1], regula: 2 },
  pregatire: { t: 'Ce trebuie să știi deja: aria dreptunghiului', lectie: 34, p: [
    'Aria dreptunghiului numără pătrățelele: A = L · l. Un dreptunghi de 4 cm pe 3 cm are 12 cm².',
    'Volumul face același lucru cu cuburi: un strat are atâtea cuburi câte pătrățele are baza.'],
    q: [['Aria unui dreptunghi de 5 cm pe 2 cm?', '5 · 2 = 10 cm².'], ['Aria unui pătrat cu latura de 3 cm?', '3 · 3 = 9 cm².'], ['Câte cuburi de 1 cm³ are un strat pe o bază de 5 cm pe 2 cm?', '10 cuburi, câte un cub pe fiecare pătrățel.']], ok: 4 * 3 === 12 && 5 * 2 === 10 && 3 * 3 === 9 },
  rezolvate: [
    { t: 'Volumul paralelipipedului dreptunghic', q: 'O cutie are 6 cm lungime, 4 cm lățime și 3 cm înălțime. Câte cuburi de 1 cm³ încap în ea?', s: [
      ['Un strat: 6 · 4 = 24 de cuburi', 'Atâtea cuburi acoperă fundul cutiei.'],
      ['3 straturi: 24 · 3 = 72', 'Câte un strat pe fiecare centimetru de înălțime.'],
      ['V = L · l · h = 72 cm³', 'Volumul se măsoară în unități cubice: cm³.']], ok: 6 * 4 * 3 === 72 },
    { t: 'Volumul cubului', q: 'Un cub are muchia de 6 dm. Cât este volumul lui?', s: [
      ['V = l · l · l = l³', 'La cub, toate cele trei dimensiuni sunt egale.'],
      ['6 · 6 · 6 = 216', 'Nu 6 · 3 = 18 și nici 6 · 6 = 36: 36 e aria unei fețe.'],
      ['V = 216 dm³', 'Decimetri cubi.']], ok: 6 * 6 * 6 === 216 && 6 * 6 === 36 },
    { t: 'Decimetrul cub și litrul', q: 'Câți litri și câți mililitri sunt 2,5 dm³?', s: [
      ['1 dm³ = 1 l', 'Un cub cu muchia de 10 cm ține exact un litru.'],
      ['2,5 dm³ = 2,5 l', 'Același număr.'],
      ['2,5 l = 2 500 ml', 'Pentru că 1 l = 1 000 ml.']], ok: 2.5 * 1000 === 2500 },
    { t: 'De la metri cubi la litri', q: 'Un bazin are 3 m pe 2 m și adâncimea de 1,5 m. Câți litri de apă încap?', s: [
      ['V = 3 · 2 · 1,5 = 9 m³', 'Întâi volumul, în metri cubi.'],
      ['1 m³ = 1 000 dm³ = 1 000 l', 'Un metru cub are 10 · 10 · 10 decimetri cubi.'],
      ['9 m³ = 9 000 l', '9 · 1 000.']], ok: 3 * 2 * 1.5 === 9 && 10 * 10 * 10 === 1000 },
    { t: 'Înălțimea din volum', q: 'O cutie are volumul de 240 cm³, lungimea 8 cm și lățimea 5 cm. Cât este înălțimea?', s: [
      ['Un strat: 8 · 5 = 40 cm³', 'Câte cuburi are fundul cutiei.'],
      ['240 : 40 = 6', 'Câte straturi încap.'],
      ['h = 6 cm', 'Verificare: 8 · 5 · 6 = 240.']], ok: 240 / (8 * 5) === 6 }],
  ex: [
    { n: 'Volumul paralelipipedului dreptunghic', h: 'Volumul numără cuburile: V = L · l · h. Înmulțește toate cele trei dimensiuni, nu le aduna. Vezi exercițiul rezolvat 1.', v: [
      { q: 'O cutie are 7 cm lungime, 5 cm lățime și 4 cm înălțime. Cât este volumul ei?', tip: 'num', u: 'cm³', r: '140', z: '16', w: {
        '16': 'Ai adunat dimensiunile, 7 + 5 + 4. Volumul numără cuburile: un strat are 7 · 5 = 35, iar 4 straturi au 35 · 4 = 140 cm³.',
        '35': 'Acesta e un singur strat, 7 · 5. Cutia are 4 straturi: 35 · 4 = 140 cm³.' },
        s: [['Un strat: 7 · 5 = 35', 'Fundul cutiei.'], ['35 · 4 = 140', 'V = 140 cm³.']], ok: 7 * 5 * 4 === 140 && 7 + 5 + 4 === 16 },
      { q: 'O cutie are 9 cm lungime, 6 cm lățime și 2 cm înălțime. Cât este volumul ei?', tip: 'num', u: 'cm³', r: '108', z: '17', w: {
        '17': 'Ai adunat dimensiunile, 9 + 6 + 2. Volumul numără cuburile: un strat are 9 · 6 = 54, iar 2 straturi au 54 · 2 = 108 cm³.',
        '54': 'Acesta e un singur strat, 9 · 6. Cutia are 2 straturi: 54 · 2 = 108 cm³.' },
        s: [['Un strat: 9 · 6 = 54', 'Fundul cutiei.'], ['54 · 2 = 108', 'V = 108 cm³.']], ok: 9 * 6 * 2 === 108 && 9 + 6 + 2 === 17 }] },
    { n: 'Volumul cubului', h: 'La cub, V = l · l · l: muchia apare de trei ori ca factor. Nu muchia · 3. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Un cub are muchia de 7 cm. Cât este volumul lui?', tip: 'num', u: 'cm³', r: '343', z: '21', w: {
        '21': 'Ai calculat 7 · 3. Volumul cubului este 7 · 7 · 7: un strat de 49 de cuburi, de 7 ori, adică 343 cm³.',
        '49': 'Aceasta e aria unei fețe, 7 · 7. Mai înmulțește o dată cu 7: 49 · 7 = 343 cm³.' },
        s: [['Un strat: 7 · 7 = 49', 'O față a cubului.'], ['49 · 7 = 343', 'V = 343 cm³.']], ok: 7 * 7 * 7 === 343 },
      { q: 'Un cub are muchia de 9 cm. Cât este volumul lui?', tip: 'num', u: 'cm³', r: '729', z: '27', w: {
        '27': 'Ai calculat 9 · 3. Volumul cubului este 9 · 9 · 9: un strat de 81 de cuburi, de 9 ori, adică 729 cm³.',
        '81': 'Aceasta e aria unei fețe, 9 · 9. Mai înmulțește o dată cu 9: 81 · 9 = 729 cm³.' },
        s: [['Un strat: 9 · 9 = 81', 'O față a cubului.'], ['81 · 9 = 729', 'V = 729 cm³.']], ok: 9 * 9 * 9 === 729 }] },
    { n: 'Câți litri încap', h: '1 l = 1 dm³ = 1 000 cm³. Calculează volumul în cm³, apoi împarte la 1 000. Vezi exercițiile rezolvate 1 și 3.', v: [
      { q: 'Un acvariu are 30 cm lungime, 25 cm lățime și 10 cm înălțime. Câți litri de apă încap în el?', tip: 'num', u: 'l', r: '7.5', z: '7500', w: {
        '7500': 'Acesta e volumul în cm³. Un litru are 1 000 cm³: 7 500 : 1 000 = 7,5 l.',
        '75': 'Ai împărțit la 100. Un litru are 1 000 cm³ (un cub de 10 · 10 · 10 cm): 7 500 : 1 000 = 7,5 l.' },
        s: [['V = 30 · 25 · 10 = 7 500 cm³', 'Volumul în centimetri cubi.'], ['7 500 : 1 000 = 7,5', 'Încap 7,5 l.']], ok: 30 * 25 * 10 === 7500 && 7500 / 1000 === 7.5 },
      { q: 'Un acvariu are 40 cm lungime, 25 cm lățime și 20 cm înălțime. Câți litri de apă încap în el?', tip: 'num', u: 'l', r: '20', z: '20000', w: {
        '20000': 'Acesta e volumul în cm³. Un litru are 1 000 cm³: 20 000 : 1 000 = 20 l.',
        '200': 'Ai împărțit la 100. Un litru are 1 000 cm³ (un cub de 10 · 10 · 10 cm): 20 000 : 1 000 = 20 l.' },
        s: [['V = 40 · 25 · 20 = 20 000 cm³', 'Volumul în centimetri cubi.'], ['20 000 : 1 000 = 20', 'Încap 20 l.']], ok: 40 * 25 * 20 === 20000 }] },
    { n: 'Metri cubi în litri', h: '1 m³ = 1 000 dm³ = 1 000 l. La volume, fiecare treaptă înseamnă de 1 000 de ori. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Câți litri sunt 3 m³?', tip: 'num', u: 'l', r: '3000', z: '300', w: {
        '300': 'Ai înmulțit cu 100, ca la arii. Un metru cub are 10 · 10 · 10 = 1 000 de decimetri cubi, deci 3 m³ = 3 000 l.',
        '30': 'Ai înmulțit cu 10, ca la lungimi. La volume, o treaptă înseamnă de 1 000 de ori: 3 m³ = 3 000 l.' },
        s: [['1 m³ = 1 000 dm³ = 1 000 l', '10 · 10 · 10.'], ['3 · 1 000 = 3 000', '3 m³ = 3 000 l.']], ok: 3 * 1000 === 3000 },
      { q: 'Câți litri sunt 0,7 m³?', tip: 'num', u: 'l', r: '700', z: '70', w: {
        '70': 'Ai înmulțit cu 100, ca la arii. Un metru cub are 10 · 10 · 10 = 1 000 de decimetri cubi, deci 0,7 m³ = 700 l.',
        '7': 'Ai înmulțit cu 10, ca la lungimi. La volume, o treaptă înseamnă de 1 000 de ori: 0,7 m³ = 700 l.' },
        s: [['1 m³ = 1 000 l', '10 · 10 · 10 decimetri cubi.'], ['0,7 · 1 000 = 700', '0,7 m³ = 700 l.']], ok: Math.round(0.7 * 1000) === 700 }] },
    { n: 'Înălțimea din volum', h: 'Întâi un strat: L · l. Apoi împarte volumul la el: câte straturi încap. Vezi exercițiul rezolvat 5.', v: [
      { q: 'O cutie are volumul de 315 cm³, lungimea 9 cm și lățimea 7 cm. Cât este înălțimea ei?', tip: 'num', u: 'cm', r: '5', z: '35', w: {
        '35': 'Ai împărțit volumul doar la lungime, 315 : 9. Un strat are 9 · 7 = 63 de cuburi: 315 : 63 = 5 cm.',
        '45': 'Ai împărțit volumul doar la lățime, 315 : 7. Un strat are 9 · 7 = 63 de cuburi: 315 : 63 = 5 cm.' },
        s: [['Un strat: 9 · 7 = 63', 'Fundul cutiei.'], ['315 : 63 = 5', 'h = 5 cm. Verificare: 9 · 7 · 5 = 315.']], ok: 315 / (9 * 7) === 5 && 315 / 9 === 35 && 315 / 7 === 45 },
      { q: 'O cutie are volumul de 560 cm³, lungimea 10 cm și lățimea 8 cm. Cât este înălțimea ei?', tip: 'num', u: 'cm', r: '7', z: '56', w: {
        '56': 'Ai împărțit volumul doar la lungime, 560 : 10. Un strat are 10 · 8 = 80 de cuburi: 560 : 80 = 7 cm.',
        '70': 'Ai împărțit volumul doar la lățime, 560 : 8. Un strat are 10 · 8 = 80 de cuburi: 560 : 80 = 7 cm.' },
        s: [['Un strat: 10 · 8 = 80', 'Fundul cutiei.'], ['560 : 80 = 7', 'h = 7 cm. Verificare: 10 · 8 · 7 = 560.']], ok: 560 / (10 * 8) === 7 && 560 / 10 === 56 && 560 / 8 === 70 }] }
  ]
};
