// Testul de final pentru „Fracții ordinare” (lecțiile 14–19), în formatul unei evaluări:
// Partea I: 5 itemi cu variante (1 p fiecare); Partea a II-a: 3 itemi cu răspuns scris (1 p); Partea a III-a: 2 probleme, a) și b) câte 0,5 p.
// Fiecare item are 3 variante de numere: încercarea k primește varianta (k − 1) mod 3, deci o reluare are alte numere.
// Câmpuri: q enunț; tip 'alege' (o: variantele, r: cea corectă) | 'frac' | 'mixt' | 'num' (r: răspunsul; o valoare egală, scrisă altfel, e tot corectă);
// la Partea a III-a, parti: [{ q, tip, r, u }]; s: rezolvarea pas cu pas [calcul, explicație]; ok: verificarea calculată (trebuie true).
// Nicăieri 1/2 + 1/4: e întrebarea deschisă din clipul 012.
const F = (a, b) => a / b, eq = (x, y) => Math.abs(x - y) < 1e-9;
export default {
  titlu: 'Testul de final: Fracții ordinare', capitol: 'fracții ordinare', slug: 'test-fractii', lectii: [14, 19],
  itemi: [
    { p: 1, n: 'Forma ireductibilă', v: [
      { q: 'Fracția {12/18}, adusă la forma ireductibilă, este:', tip: 'alege', o: ['{2/3}', '{6/9}', '{3/2}', '{4/6}'], r: '{2/3}',
        s: [['c.m.m.d.c.(12, 18) = 6', 'Cel mai mare divizor comun.'], ['{12/18} = {2/3}', 'Simplificăm cu 6. {6/9} și {4/6} se mai pot simplifica.']], ok: eq(F(12, 18), F(2, 3)) },
      { q: 'Fracția {15/25}, adusă la forma ireductibilă, este:', tip: 'alege', o: ['{3/5}', '{5/3}', '{6/10}', '{1/5}'], r: '{3/5}',
        s: [['c.m.m.d.c.(15, 25) = 5', 'Cel mai mare divizor comun.'], ['{15/25} = {3/5}', 'Simplificăm cu 5. {6/10} se mai poate simplifica.']], ok: eq(F(15, 25), F(3, 5)) },
      { q: 'Fracția {16/24}, adusă la forma ireductibilă, este:', tip: 'alege', o: ['{2/3}', '{8/12}', '{3/2}', '{4/6}'], r: '{2/3}',
        s: [['c.m.m.d.c.(16, 24) = 8', 'Cel mai mare divizor comun.'], ['{16/24} = {2/3}', 'Simplificăm cu 8. {8/12} și {4/6} se mai pot simplifica.']], ok: eq(F(16, 24), F(2, 3)) }] },
    { p: 1, n: 'Compararea', v: [
      { q: 'Cea mai mare dintre fracțiile {3/4}, {5/8}, {2/3} și {7/12} este:', tip: 'alege', o: ['{3/4}', '{5/8}', '{2/3}', '{7/12}'], r: '{3/4}',
        s: [['c.m.m.m.c.(4, 8, 3, 12) = 24', 'Aducem la același numitor.'], ['{18/24}, {15/24}, {16/24}, {14/24}', 'Cel mai mare numărător: 18.'], ['{3/4} este cea mai mare', '']], ok: 18 > 16 && eq(F(3, 4), F(18, 24)) && eq(F(5, 8), F(15, 24)) && eq(F(2, 3), F(16, 24)) && eq(F(7, 12), F(14, 24)) },
      { q: 'Cea mai mare dintre fracțiile {2/5}, {3/10}, {1/4} și {7/20} este:', tip: 'alege', o: ['{2/5}', '{3/10}', '{1/4}', '{7/20}'], r: '{2/5}',
        s: [['c.m.m.m.c.(5, 10, 4, 20) = 20', 'Aducem la același numitor.'], ['{8/20}, {6/20}, {5/20}, {7/20}', 'Cel mai mare numărător: 8.'], ['{2/5} este cea mai mare', '']], ok: eq(F(2, 5), F(8, 20)) && eq(F(3, 10), F(6, 20)) && eq(F(1, 4), F(5, 20)) },
      { q: 'Cea mai mare dintre fracțiile {5/6}, {7/9}, {3/4} și {11/18} este:', tip: 'alege', o: ['{5/6}', '{7/9}', '{3/4}', '{11/18}'], r: '{5/6}',
        s: [['c.m.m.m.c.(6, 9, 4, 18) = 36', 'Aducem la același numitor.'], ['{30/36}, {28/36}, {27/36}, {22/36}', 'Cel mai mare numărător: 30.'], ['{5/6} este cea mai mare', '']], ok: eq(F(5, 6), F(30, 36)) && eq(F(7, 9), F(28, 36)) && eq(F(3, 4), F(27, 36)) && eq(F(11, 18), F(22, 36)) }] },
    { p: 1, n: 'Adunarea și scăderea', v: [
      { q: 'Rezultatul calculului {1/3} + {1/6} este:', tip: 'alege', o: ['{1/2}', '{2/9}', '{1/9}', '{2/6}'], r: '{1/2}',
        s: [['{1/3} = {2/6}', 'Numitorul comun este 6.'], ['{2/6} + {1/6} = {3/6} = {1/2}', 'Adunăm numărătorii, apoi simplificăm. {2/9} vine din „sus cu sus, jos cu jos”.']], ok: eq(F(1, 3) + F(1, 6), F(1, 2)) },
      { q: 'Rezultatul calculului {2/5} + {1/10} este:', tip: 'alege', o: ['{1/2}', '{3/15}', '{3/10}', '{2/50}'], r: '{1/2}',
        s: [['{2/5} = {4/10}', 'Numitorul comun este 10.'], ['{4/10} + {1/10} = {5/10} = {1/2}', 'Adunăm numărătorii, apoi simplificăm.']], ok: eq(F(2, 5) + F(1, 10), F(1, 2)) },
      { q: 'Rezultatul calculului {3/4} − {1/6} este:', tip: 'alege', o: ['{7/12}', '{2/12}', '{1/3}', '{2/10}'], r: '{7/12}',
        s: [['{3/4} = {9/12}, {1/6} = {2/12}', 'Numitorul comun este 12.'], ['{9/12} − {2/12} = {7/12}', 'Scădem numărătorii.']], ok: eq(F(3, 4) - F(1, 6), F(7, 12)) }] },
    { p: 1, n: 'Înmulțirea și împărțirea', v: [
      { q: 'Rezultatul calculului {2/3} : {4/9} este:', tip: 'alege', o: ['{3/2}', '{8/27}', '{2/3}', '{10/9}'], r: '{3/2}',
        s: [['{2/3} : {4/9} = {2/3} · {9/4}', 'Înmulțim cu inversa celei de-a doua.'], ['{1 · 3/1 · 2} = {3/2}', 'Simplificăm 2 cu 4 și 3 cu 9.']], ok: eq(F(2, 3) / F(4, 9), F(3, 2)) },
      { q: 'Rezultatul calculului {3/5} · {10/9} este:', tip: 'alege', o: ['{2/3}', '{13/14}', '{27/50}', '{3/2}'], r: '{2/3}',
        s: [['{3/5} · {10/9}', 'Înmulțim sus cu sus și jos cu jos.'], ['{1 · 2/1 · 3} = {2/3}', 'Simplificăm 3 cu 9 și 5 cu 10.']], ok: eq(F(3, 5) * F(10, 9), F(2, 3)) },
      { q: 'Rezultatul calculului {5/8} : {5/6} este:', tip: 'alege', o: ['{3/4}', '{25/48}', '{4/3}', '1'], r: '{3/4}',
        s: [['{5/8} : {5/6} = {5/8} · {6/5}', 'Înmulțim cu inversa celei de-a doua.'], ['{1 · 3/4 · 1} = {3/4}', 'Simplificăm 5 cu 5 și 6 cu 8.']], ok: eq(F(5, 8) / F(5, 6), F(3, 4)) }] },
    { p: 1, n: 'Procentul', v: [
      { q: '25% din 80 este:', tip: 'alege', o: ['20', '55', '25', '60'], r: '20',
        s: [['25% = {1/4}', 'Douăzeci și cinci la sută înseamnă un sfert.'], ['80 : 4 = 20', '55 vine din 80 − 25: procentul nu se scade direct.']], ok: 80 * 25 / 100 === 20 },
      { q: '30% din 90 este:', tip: 'alege', o: ['27', '60', '3', '30'], r: '27',
        s: [['{30/100} · 90 = {2&nbsp;700/100}', 'Înmulțim cu 30, apoi împărțim la 100.'], ['= 27', '60 vine din 90 − 30.']], ok: 90 * 30 / 100 === 27 },
      { q: '15% din 200 este:', tip: 'alege', o: ['30', '185', '15', '170'], r: '30',
        s: [['{15/100} · 200 = {3&nbsp;000/100}', 'Înmulțim cu 15, apoi împărțim la 100.'], ['= 30', '185 vine din 200 − 15.']], ok: 200 * 15 / 100 === 30 }] },
    { p: 2, n: 'Numărul mixt', v: [
      { q: 'Scrie fracția {23/4} ca număr mixt.', tip: 'mixt', r: '5 3/4',
        s: [['23 = 4 · 5 + 3', 'Împărțim 23 la 4: câtul 5, restul 3.'], ['{23/4} = {5 3/4}', 'Câtul dă întregii, restul dă numărătorul.']], ok: 4 * 5 + 3 === 23 },
      { q: 'Scrie fracția {17/5} ca număr mixt.', tip: 'mixt', r: '3 2/5',
        s: [['17 = 5 · 3 + 2', 'Împărțim 17 la 5: câtul 3, restul 2.'], ['{17/5} = {3 2/5}', 'Câtul dă întregii, restul dă numărătorul.']], ok: 5 * 3 + 2 === 17 },
      { q: 'Scrie fracția {29/6} ca număr mixt.', tip: 'mixt', r: '4 5/6',
        s: [['29 = 6 · 4 + 5', 'Împărțim 29 la 6: câtul 4, restul 5.'], ['{29/6} = {4 5/6}', 'Câtul dă întregii, restul dă numărătorul.']], ok: 6 * 4 + 5 === 29 }] },
    { p: 2, n: 'Calcul cu numere mixte', v: [
      { q: 'Calculează {2 1/3} + {1 1/2}. Scrie rezultatul ca fracție.', tip: 'frac', r: '23/6',
        s: [['{2 1/3} = {7/3}, {1 1/2} = {3/2}', 'Introducem întregii în fracție.'], ['{14/6} + {9/6} = {23/6}', 'Numitorul comun este 6.']], ok: eq(F(7, 3) + F(3, 2), F(23, 6)) },
      { q: 'Calculează {3 1/4} − {1 2/3}. Scrie rezultatul ca fracție.', tip: 'frac', r: '19/12',
        s: [['{3 1/4} = {13/4}, {1 2/3} = {5/3}', 'Introducem întregii în fracție.'], ['{39/12} − {20/12} = {19/12}', 'Numitorul comun este 12.']], ok: eq(F(13, 4) - F(5, 3), F(19, 12)) },
      { q: 'Calculează {1 3/5} + {2 1/2}. Scrie rezultatul ca fracție.', tip: 'frac', r: '41/10',
        s: [['{1 3/5} = {8/5}, {2 1/2} = {5/2}', 'Introducem întregii în fracție.'], ['{16/10} + {25/10} = {41/10}', 'Numitorul comun este 10.']], ok: eq(F(8, 5) + F(5, 2), F(41, 10)) }] },
    { p: 2, n: 'O fracție dintr-un număr', v: [
      { q: 'Calculează {3/8} din 56.', tip: 'num', r: '21',
        s: [['56 : 8 = 7', 'O optime din 56.'], ['3 · 7 = 21', 'Trei optimi.']], ok: 56 / 8 * 3 === 21 },
      { q: 'Calculează {2/9} din 72.', tip: 'num', r: '16',
        s: [['72 : 9 = 8', 'O noime din 72.'], ['2 · 8 = 16', 'Două noimi.']], ok: 72 / 9 * 2 === 16 },
      { q: 'Calculează {4/7} din 63.', tip: 'num', r: '36',
        s: [['63 : 7 = 9', 'O șeptime din 63.'], ['4 · 9 = 36', 'Patru șeptimi.']], ok: 63 / 7 * 4 === 36 }] },
    { p: 3, n: 'Reducerea', v: [
      { q: 'Un hanorac costă 150 de lei. Prețul lui scade cu 20%.', parti: [{ q: 'a) Cu câți lei scade prețul?', tip: 'num', r: '30', u: 'lei' }, { q: 'b) Cât costă hanoracul după reducere?', tip: 'num', r: '120', u: 'lei' }],
        s: [['20% din 150 = {20/100} · 150 = 30', 'a) Reducerea este de 30 de lei.'], ['150 − 30 = 120', 'b) Hanoracul costă 120 de lei.']], ok: 150 * 20 / 100 === 30 && 150 - 30 === 120 },
      { q: 'O pereche de adidași costă 240 de lei. Prețul lor scade cu 25%.', parti: [{ q: 'a) Cu câți lei scade prețul?', tip: 'num', r: '60', u: 'lei' }, { q: 'b) Cât costă adidașii după reducere?', tip: 'num', r: '180', u: 'lei' }],
        s: [['25% din 240 = 240 : 4 = 60', 'a) Reducerea este de 60 de lei.'], ['240 − 60 = 180', 'b) Adidașii costă 180 de lei.']], ok: 240 * 25 / 100 === 60 && 240 - 60 === 180 },
      { q: 'Un joc de societate costă 180 de lei. Prețul lui scade cu 10%.', parti: [{ q: 'a) Cu câți lei scade prețul?', tip: 'num', r: '18', u: 'lei' }, { q: 'b) Cât costă jocul după reducere?', tip: 'num', r: '162', u: 'lei' }],
        s: [['10% din 180 = 180 : 10 = 18', 'a) Reducerea este de 18 lei.'], ['180 − 18 = 162', 'b) Jocul costă 162 de lei.']], ok: 180 * 10 / 100 === 18 && 180 - 18 === 162 }] },
    { p: 3, n: 'Cartea', v: [
      { q: 'Ana citește o carte. În prima zi citește {1/3} din carte, iar a doua zi {2/5} din carte. Au mai rămas 24 de pagini.', parti: [{ q: 'a) Ce fracție din carte a citit Ana în cele două zile?', tip: 'frac', r: '11/15' }, { q: 'b) Câte pagini are cartea?', tip: 'num', r: '90', u: 'pagini' }],
        s: [['{1/3} + {2/5} = {5/15} + {6/15} = {11/15}', 'a) Partea citită.'], ['{15/15} − {11/15} = {4/15}', 'Partea rămasă: patru cincisprezecimi, adică 24 de pagini.'], ['24 : 4 = 6; 6 · 15 = 90', 'b) O cincisprezecime are 6 pagini, deci cartea are 90.']], ok: eq(F(1, 3) + F(2, 5), F(11, 15)) && 90 * 4 / 15 === 24 },
      { q: 'Matei citește o carte. În prima zi citește {1/4} din carte, iar a doua zi {1/3} din carte. Au mai rămas 35 de pagini.', parti: [{ q: 'a) Ce fracție din carte a citit Matei în cele două zile?', tip: 'frac', r: '7/12' }, { q: 'b) Câte pagini are cartea?', tip: 'num', r: '84', u: 'pagini' }],
        s: [['{1/4} + {1/3} = {3/12} + {4/12} = {7/12}', 'a) Partea citită.'], ['{12/12} − {7/12} = {5/12}', 'Partea rămasă: cinci doisprezecimi, adică 35 de pagini.'], ['35 : 5 = 7; 7 · 12 = 84', 'b) O doisprezecime are 7 pagini, deci cartea are 84.']], ok: eq(F(1, 4) + F(1, 3), F(7, 12)) && 84 * 5 / 12 === 35 },
      { q: 'Irina citește o carte. În prima zi citește {2/7} din carte, iar a doua zi jumătate din carte. Au mai rămas 18 pagini.', parti: [{ q: 'a) Ce fracție din carte a citit Irina în cele două zile?', tip: 'frac', r: '11/14' }, { q: 'b) Câte pagini are cartea?', tip: 'num', r: '84', u: 'pagini' }],
        s: [['{2/7} + {1/2} = {4/14} + {7/14} = {11/14}', 'a) Partea citită.'], ['{14/14} − {11/14} = {3/14}', 'Partea rămasă: trei paisprezecimi, adică 18 pagini.'], ['18 : 3 = 6; 6 · 14 = 84', 'b) O paisprezecime are 6 pagini, deci cartea are 84.']], ok: eq(F(2, 7) + F(1, 2), F(11, 14)) && 84 * 3 / 14 === 18 }] }
  ]
};
