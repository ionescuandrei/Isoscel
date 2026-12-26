// Lecția 12, fără clip (video: false). Teoria și capcana vin din caiet (cap1.mjs, lecția 12); aici stau exercițiile.
// Formatul: vezi lectii/14–19. pregatire și rezolvate: ca la lecția 15 (pașii apar unul câte unul).
export default {
  nr: 12, cap: 0, idx: 11, activ: 'multipli', video: false, teorie: { intro: [], regula: 0 },
  pregatire: { t: 'Ce trebuie să știi deja: împărțirea exactă', lectie: 4, p: [
    'Dacă [[3 · 4 = 12]], atunci 12 : 3 = 4 și 12 : 4 = 3. Împărțirea e **exactă**: restul este 0.',
    'Dacă împărțirea are rest, nu e exactă: 14 : 3 = 4 rest 2.'],
    q: [['Cât face 6 · 9?', '54.'], ['Se împarte 35 exact la 5?', 'Da: 35 : 5 = 7, rest 0.'], ['Se împarte 20 exact la 6?', 'Nu: [[6 · 3 = 18]], iar restul este 2.']],
    ok: 6 * 9 === 54 && 35 % 5 === 0 && 20 % 6 === 2 && 14 % 3 === 2 },
  rezolvate: [
    { t: 'Divizor și multiplu', q: 'Este 4 divizor al lui 28?', s: [
      ['28 : 4 = 7, rest 0', 'Împărțirea e exactă.'],
      ['[[28 = 4 · 7]]', 'Deci 4 este divizor al lui 28. Scriem 4 | 28.'],
      ['28 este multiplu al lui 4', 'Aceeași relație, citită invers. Scriem și 28 ⋮ 4.']], ok: 28 % 4 === 0 && 4 * 7 === 28 },
    { t: 'Toți divizorii, în perechi', q: 'Scrie toți divizorii lui 24.', s: [
      ['[[1 · 24]], [[2 · 12]], [[3 · 8]], [[4 · 6]]', 'Căutăm perechi de numere al căror produs este 24, începând cu 1.'],
      ['5 nu merge, iar după 4 vine 6, deja găsit', 'Când perechile încep să se repete, ne oprim.'],
      ['1, 2, 3, 4, 6, 8, 12, 24', 'Opt divizori, scriși în ordine. 1 și numărul însuși sunt mereu divizori.']], ok: Array.from({ length: 24 }, (_, i) => i + 1).filter(d => 24 % d === 0).join() === '1,2,3,4,6,8,12,24' },
    { t: 'Multiplii', q: 'Scrie multiplii lui 5 mai mici decât 40.', s: [
      ['5 · 0, 5 · 1, 5 · 2…', 'Multiplii se obțin înmulțind 5 cu 0, 1, 2, 3…'],
      ['0, 5, 10, 15, 20, 25, 30, 35', '[[5 · 8 = 40]] nu mai e mai mic decât 40, deci ne oprim la 35.'],
      ['Și 0 este multiplu al lui 5', 'Pentru că [[5 · 0 = 0]].']], ok: [0, 1, 2, 3, 4, 5, 6, 7].map(k => 5 * k).join() === '0,5,10,15,20,25,30,35' && 5 * 8 === 40 },
    { t: 'Cel mai mare divizor comun', q: 'Află divizorii comuni ai lui 12 și 21, apoi cel mai mare dintre ei.', s: [
      ['12: 1, 2, 3, 4, 6, 12', 'Divizorii lui 12, din perechile [[1 · 12]], [[2 · 6]], [[3 · 4]].'],
      ['21: 1, 3, 7, 21', 'Divizorii lui 21, din perechile [[1 · 21]], [[3 · 7]].'],
      ['Comuni: 1, 3', 'Cei care apar în ambele liste.'],
      ['c.m.m.d.c.(12, 21) = 3', 'Cel mai mare dintre ei. Se scrie și (12, 21) = 3.']], ok: Array.from({ length: 12 }, (_, i) => i + 1).filter(d => 12 % d === 0 && 21 % d === 0).join() === '1,3' },
    { t: 'Cel mai mic multiplu comun', q: 'Află cel mai mic multiplu comun nenul al lui 6 și 15.', s: [
      ['Pornim de la numărul mai mare: 15', 'Scriem multiplii lui 15 și ne oprim la primul care se împarte la 6.'],
      ['15? nu. 30? da: [[30 = 6 · 5]]', '15 : 6 are rest, 30 : 6 = 5 exact.'],
      ['c.m.m.m.c.(6, 15) = 30', 'Se scrie și [6, 15] = 30.']], ok: 15 % 6 !== 0 && 30 % 6 === 0 && 30 % 15 === 0 }],
  ex: [
    { n: 'Câți divizori?', h: 'Caută divizorii în perechi, începând cu 1: 1 și numărul însuși sunt mereu divizori. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Câți divizori are numărul 45?', tip: 'num', r: '6', z: '4', w: {
        '4': 'Ai uitat probabil 1 și 45. Orice număr se împarte exact la 1 și la el însuși.',
        '5': 'Ți-a scăpat un divizor. Caută-i în perechi: [[1 · 45]], [[3 · 15]], [[5 · 9]].' },
        s: [['[[1 · 45]], [[3 · 15]], [[5 · 9]]', 'Perechile al căror produs este 45.'], ['1, 3, 5, 9, 15, 45', 'Toți divizorii, în ordine.'], ['6 divizori', 'Îi numărăm.']], ok: Array.from({ length: 45 }, (_, i) => i + 1).filter(d => 45 % d === 0).length === 6 },
      { q: 'Câți divizori are numărul 28?', tip: 'num', r: '6', z: '4', w: {
        '4': 'Ai uitat probabil 1 și 28. Orice număr se împarte exact la 1 și la el însuși.',
        '5': 'Ți-a scăpat un divizor. Caută-i în perechi: [[1 · 28]], [[2 · 14]], [[4 · 7]].' },
        s: [['[[1 · 28]], [[2 · 14]], [[4 · 7]]', 'Perechile al căror produs este 28.'], ['1, 2, 4, 7, 14, 28', 'Toți divizorii, în ordine.'], ['6 divizori', 'Îi numărăm.']], ok: Array.from({ length: 28 }, (_, i) => i + 1).filter(d => 28 % d === 0).length === 6 }] },
    { n: 'Multiplu sau divizor?', h: 'Un multiplu al lui 6 se împarte exact la 6: îl obții înmulțind 6 cu un număr natural. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Care dintre numere este multiplu al lui 6?', tip: 'alege', o: ['3', '16', '42', '62'], r: '42', z: '3', w: {
        '3': '3 este un **divizor** al lui 6, nu un multiplu. Multiplii lui 6 sunt 0, 6, 12, 18… (6 înmulțit cu ceva).',
        '16': '16 nu se împarte exact la 6: [[6 · 2 = 12]], [[6 · 3 = 18]].',
        '62': 'Se termină în 2, ca 12, dar 62 : 6 nu e exactă: [[6 · 10 = 60]], rest 2.' },
        s: [['42 : 6 = 7', 'Împărțirea e exactă.'], ['[[42 = 6 · 7]]', 'Deci 42 este multiplu al lui 6.']], ok: 42 % 6 === 0 && [3, 16, 62].every(n => n % 6 !== 0) },
      { q: 'Care dintre numere este multiplu al lui 8?', tip: 'alege', o: ['84', '18', '4', '56'], r: '56', z: '4', w: {
        '4': '4 este un **divizor** al lui 8, nu un multiplu. Multiplii lui 8 sunt 0, 8, 16, 24… (8 înmulțit cu ceva).',
        '18': '18 nu se împarte exact la 8: [[8 · 2 = 16]], [[8 · 3 = 24]].',
        '84': '84 : 8 nu e exactă: [[8 · 10 = 80]], rest 4.' },
        s: [['56 : 8 = 7', 'Împărțirea e exactă.'], ['[[56 = 8 · 7]]', 'Deci 56 este multiplu al lui 8.']], ok: 56 % 8 === 0 && [4, 18, 84].every(n => n % 8 !== 0) }] },
    { n: 'Cel mai mare divizor comun', h: 'Scrie divizorii fiecărui număr, păstrează-i pe cei comuni și alege-l pe cel mai mare. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Care este cel mai mare divizor comun al numerelor 18 și 30?', tip: 'num', r: '6', z: '3', w: {
        '3': '3 este un divizor comun, dar nu cel mai mare. Mai caută.',
        '2': '2 este un divizor comun, dar nu cel mai mare. Mai caută.',
        '90': 'Acesta este cel mai mic **multiplu** comun. Aici căutăm un **divizor**: un număr mai mic sau egal cu ambele.' },
        s: [['18: 1, 2, 3, 6, 9, 18', 'Divizorii lui 18.'], ['30: 1, 2, 3, 5, 6, 10, 15, 30', 'Divizorii lui 30.'], ['Comuni: 1, 2, 3, 6; cel mai mare: 6', '(18, 30) = 6.']], ok: 18 % 6 === 0 && 30 % 6 === 0 && 18 % 10 !== 0 && 30 % 9 !== 0 },
      { q: 'Care este cel mai mare divizor comun al numerelor 20 și 32?', tip: 'num', r: '4', z: '2', w: {
        '2': '2 este un divizor comun, dar nu cel mai mare. Mai caută.',
        '160': 'Acesta este cel mai mic **multiplu** comun. Aici căutăm un **divizor**: un număr mai mic sau egal cu ambele.' },
        s: [['20: 1, 2, 4, 5, 10, 20', 'Divizorii lui 20.'], ['32: 1, 2, 4, 8, 16, 32', 'Divizorii lui 32.'], ['Comuni: 1, 2, 4; cel mai mare: 4', '(20, 32) = 4.']], ok: 20 % 4 === 0 && 32 % 4 === 0 && 20 % 8 !== 0 }] },
    { n: 'Cel mai mic multiplu comun', h: 'Scrie multiplii numărului mai mare și oprește-te la primul care se împarte și la celălalt. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Care este cel mai mic multiplu comun nenul al numerelor 9 și 12?', tip: 'num', r: '36', z: '108', w: {
        '108': '108 = 9 · 12 este un multiplu comun, dar nu cel mai mic. Încearcă multiplii lui 12: 12, 24, 36…',
        '3': 'Acesta este cel mai mare **divizor** comun. Aici căutăm un **multiplu**: un număr mai mare sau egal cu ambele.',
        '0': '0 este multiplu al oricărui număr, de aceea cerem cel mai mic multiplu comun **nenul**.' },
        s: [['12? 24? 36!', 'Multiplii lui 12: 12 și 24 nu se împart la 9, dar 36 da.'], ['[[36 = 9 · 4]]', 'Verificăm.'], ['[9, 12] = 36', 'Cel mai mic multiplu comun nenul.']], ok: 12 % 9 !== 0 && 24 % 9 !== 0 && 36 % 9 === 0 },
      { q: 'Care este cel mai mic multiplu comun nenul al numerelor 8 și 12?', tip: 'num', r: '24', z: '96', w: {
        '96': '96 = 8 · 12 este un multiplu comun, dar nu cel mai mic. Încearcă multiplii lui 12: 12, 24…',
        '4': 'Acesta este cel mai mare **divizor** comun. Aici căutăm un **multiplu**: un număr mai mare sau egal cu ambele.',
        '0': '0 este multiplu al oricărui număr, de aceea cerem cel mai mic multiplu comun **nenul**.' },
        s: [['12? 24!', 'Multiplii lui 12: 12 nu se împarte la 8, dar 24 da.'], ['[[24 = 8 · 3]]', 'Verificăm.'], ['[8, 12] = 24', 'Cel mai mic multiplu comun nenul.']], ok: 12 % 8 !== 0 && 24 % 8 === 0 }] },
    { n: 'O problemă', h: 'Ce se repetă la intervale egale se întâlnește din nou la un multiplu comun: cel mai mic, nenul. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Ana merge la bazin o dată la 4 zile, iar Dan o dată la 6 zile. Azi au fost amândoi. Peste câte zile se întâlnesc din nou la bazin?', tip: 'num', u: 'zile', r: '12', z: '24', w: {
        '24': 'Peste 24 de zile se întâlnesc și ei, dar mai devreme? Caută cel mai **mic** multiplu comun al lui 4 și 6.',
        '10': 'Ai adunat 4 și 6. Zilele Anei sunt 4, 8, 12…, ale lui Dan 6, 12…: caută primul număr comun.',
        '2': 'Acesta este cel mai mare divizor comun. Aici căutăm când se repetă amândouă: un **multiplu** comun.' },
        s: [['Ana: 4, 8, 12, 16…', 'Zilele în care merge Ana.'], ['Dan: 6, 12, 18…', 'Zilele în care merge Dan.'], ['[4, 6] = 12', 'Se întâlnesc peste 12 zile.']], ok: 12 % 4 === 0 && 12 % 6 === 0 && 8 % 6 !== 0 },
      { q: 'Un autobuz pleacă din stație o dată la 10 minute, iar altul o dată la 15 minute. Au plecat împreună. Peste câte minute pleacă din nou împreună?', tip: 'num', u: 'minute', r: '30', z: '150', w: {
        '150': 'Peste 150 de minute pleacă și ele împreună, dar mai devreme? Caută cel mai **mic** multiplu comun al lui 10 și 15.',
        '25': 'Ai adunat 10 și 15. Primul pleacă la 10, 20, 30…, al doilea la 15, 30…: caută primul număr comun.',
        '5': 'Acesta este cel mai mare divizor comun. Aici căutăm când se repetă amândouă: un **multiplu** comun.' },
        s: [['Primul: 10, 20, 30…', 'Minutele în care pleacă primul autobuz.'], ['Al doilea: 15, 30…', 'Minutele în care pleacă al doilea.'], ['[10, 15] = 30', 'Pleacă din nou împreună peste 30 de minute.']], ok: 30 % 10 === 0 && 30 % 15 === 0 && 20 % 15 !== 0 }] }
  ]
};
