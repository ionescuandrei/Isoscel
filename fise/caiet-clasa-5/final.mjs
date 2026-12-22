import { eq, prim } from './motor.mjs';
export default { s: 'Un pic din fiecare capitol. Zero a pregătit gustările.', ex: [
 [1, 'Calculează: [[250 - 5 · (18 + 4 · 3)]].', '250 - 5 · 30 = 100', 250 - 5 * (18 + 4 * 3) === 100],
 [1, 'Află câtul și restul: [[347 : 15]].', 'câtul 23, restul 2', 15 * 23 + 2 === 347],
 [1, 'Calculează: [[2^9 : 2^6 + 7^0]].', '8 + 1 = 9', 512 / 64 + 1 === 9],
 [2, 'Calculează cu factor comun: [[42 · 73 + 42 · 27]].', '42 · 100 = 4 200', 42 * 73 + 42 * 27 === 4200],
 [2, 'Scrie toate numerele de forma 73x (cu cifra unităților x) divizibile cu 3.', '732, 735, 738', [...Array(10).keys()].map(x => 730 + x).filter(n => n % 3 === 0).join() === '732,735,738'],
 [2, 'În curte sunt găini și iepuri: 15 capete și 44 de picioare. Câți iepuri sunt?', '(44 - 30) : 2 = 7 iepuri', 7 * 4 + 8 * 2 === 44],
 [3, 'Mă gândesc la un număr, îi adun 9, împart rezultatul la 4, scad 3 și obțin 5. Care este numărul?', '(5 + 3) · 4 - 9 = 23', (23 + 9) / 4 - 3 === 5],
 [3, 'Scrie numărul 30 ca sumă de două numere prime, în toate modurile posibile.', '7 + 23; 11 + 19; 13 + 17', [...Array(16).keys()].filter(a => prim(a) && prim(30 - a)).join() === '7,11,13'],
 [1, 'Calculează: {5/8} + {1/6}.', '{15/24} + {4/24} = {19/24}', eq(5 / 8 + 1 / 6, 19 / 24)],
 [1, 'Calculează: 3,6 · 1,5 și 8,4 : 0,7.', '5,4 și 12', eq(3.6 * 1.5, 5.4) && eq(8.4 / .7, 12)],
 [2, 'Un ghiozdan de 160 de lei are reducere 35%. Cât costă acum?', '35% din 160 = 56; 160 - 56 = 104 lei', 160 * 35 / 100 === 56 && 160 - 56 === 104],
 [2, 'Calculează: 0,(4) · {9/8} + 0,3.', '{4/9} · {9/8} + {3/10} = {1/2} + {3/10} = {5/10} + {3/10} = {8/10} = {4/5}', eq(4 / 9 * 9 / 8 + .3, 4 / 5)],
 [2, 'Calculează: 100° - 38°25′. Ce fel de unghi este rezultatul?', '99°60′ - 38°25′ = 61°35′, unghi ascuțit', 6000 - 38 * 60 - 25 === 61 * 60 + 35],
 [2, 'Un dreptunghi are lungimea de 14 cm, iar lățimea este jumătate din lungime. Calculează perimetrul și aria.', 'l = 7 cm; P = 42 cm; A = 98 cm²', 2 * 21 === 42 && 14 * 7 === 98],
 [3, 'M este mijlocul segmentului AB, iar C este pe segmentul MB, cu MC = 2,5 cm și CB = 4 cm. Cât este AB?', 'MB = 6,5 cm, deci AB = 13 cm', eq((2.5 + 4) * 2, 13)],
 [3, 'Un vas cubic cu muchia de 20 cm este plin cu apă. Turnăm apa într-un vas gol, cu baza de 25 cm pe 16 cm. Până la ce înălțime ajunge apa, dacă încape toată?', '8 000 cm³ : 400 cm² = 20 cm', 20 ** 3 / (25 * 16) === 20]
] };
