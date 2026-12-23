// Lecția 2, fără clip (video: false). Teoria și capcana vin din caiet (cap1.mjs, lecția 2); aici stau exercițiile.
// Activitatea: suma lui Gauss pe scări de pătrățele.
export default {
  nr: 2, cap: 0, idx: 1, activ: 'gauss', video: false, teorie: { intro: [0], regula: 1 },
  pregatire: { t: 'Ce trebuie să știi deja: unități, zeci, sute', lectie: 1, p: [
    'În numărul 2 815, cifra 5 e pe locul unităților, 1 pe locul zecilor, 8 pe locul sutelor și 2 pe locul miilor.',
    'La adunarea și scăderea în coloană, scriem unitățile sub unități, zecile sub zeci, sutele sub sute.'],
    q: [['Ce cifră e pe locul sutelor în 4 736?', '7.'], ['Câte zeci are numărul 340?', '34 de zeci, pentru că 340 = 34 · 10.'], ['10 unități fac…', 'o zece. De aceea, la adunare, când la unități ies 10 sau mai mult, ducem o zece mai departe.']],
    ok: 34 * 10 === 340 },
  rezolvate: [
    { t: 'Adunarea cu trecere peste ordin', q: 'Calculează 3 758 + 1 486.', s: [
      ['Unități: 8 + 6 = 14', 'Scriem 4 și ducem 1 zece mai departe.'],
      ['Zeci: 5 + 8 + 1 = 14', 'Scriem 4 și ducem 1 sută mai departe.'],
      ['Sute: 7 + 4 + 1 = 12', 'Scriem 2 și ducem 1 mie mai departe.'],
      ['Mii: 3 + 1 + 1 = 5', 'Rezultatul: 5 244.']], ok: 3758 + 1486 === 5244 },
    { t: 'Scăderea cu împrumut', q: 'Calculează 4 000 − 1 275.', s: [
      ['Sus avem 0 la unități, zeci și sute', 'Nu putem scădea 5 din 0: împrumutăm de la mii. 4 000 = 3 mii, 9 sute, 9 zeci și 10 unități.'],
      ['10 − 5 = 5; 9 − 7 = 2; 9 − 2 = 7; 3 − 1 = 2', 'Acum scădem pe fiecare loc.'],
      ['4 000 − 1 275 = 2 725', 'Proba: 2 725 + 1 275 = 4 000.']], ok: 4000 - 1275 === 2725 && 2725 + 1275 === 4000 },
    { t: 'Adunarea rapidă, cu perechi', q: 'Calculează rapid: 125 + 39 + 75 + 61.', s: [
      ['125 + 75 = 200', 'Căutăm perechi care dau un număr „rotund”.'],
      ['39 + 61 = 100', 'Încă o pereche.'],
      ['200 + 100 = 300', 'Am putut schimba ordinea și grupa termenii, pentru că adunarea e comutativă și asociativă.']], ok: 125 + 39 + 75 + 61 === 300 },
    { t: 'Numărul necunoscut', q: 'Află x: a) x + 156 = 400; b) x − 45 = 120.', s: [
      ['a) x = 400 − 156 = 244', 'Un termen necunoscut se află scăzând celălalt termen din sumă.'],
      ['Proba: 244 + 156 = 400', 'Se potrivește.'],
      ['b) x = 120 + 45 = 165', 'Descăzutul se află adunând diferența cu scăzătorul.'],
      ['Proba: 165 − 45 = 120', 'Se potrivește.']], ok: 400 - 156 === 244 && 120 + 45 === 165 },
    { t: 'Suma lui Gauss', q: 'Calculează 1 + 2 + 3 + … + 20.', s: [
      ['1 + 20 = 21, 2 + 19 = 21, 3 + 18 = 21…', 'Facem perechi: primul cu ultimul, al doilea cu penultimul.'],
      ['20 : 2 = 10 perechi', 'Fiecare pereche are suma 21.'],
      ['10 · 21 = 210', 'Sau, cu formula: 20 · 21 : 2 = 210.']], ok: Array.from({ length: 20 }, (_, i) => i + 1).reduce((a, b) => a + b) === 210 }],
  ex: [
    { n: 'Adunarea în coloană', h: 'Când pe un loc ies 10 sau mai mult, scrii doar ultima cifră și duci 1 pe locul din stânga. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Calculează 6 375 + 2 848.', tip: 'num', r: '9223', z: '8113', w: {
        '8113': 'Ai scris doar ultima cifră pe fiecare loc și ai uitat să duci 1 mai departe (transportul).' },
        s: [['5 + 8 = 13: scriem 3, ducem 1', 'Unitățile.'], ['7 + 4 + 1 = 12: scriem 2, ducem 1; 3 + 8 + 1 = 12: scriem 2, ducem 1', 'Zecile și sutele.'], ['6 + 2 + 1 = 9', 'Rezultatul: 9 223.']], ok: 6375 + 2848 === 9223 },
      { q: 'Calculează 4 567 + 3 685.', tip: 'num', r: '8252', z: '7142', w: {
        '7142': 'Ai scris doar ultima cifră pe fiecare loc și ai uitat să duci 1 mai departe (transportul).' },
        s: [['7 + 5 = 12: scriem 2, ducem 1', 'Unitățile.'], ['6 + 8 + 1 = 15: scriem 5, ducem 1; 5 + 6 + 1 = 12: scriem 2, ducem 1', 'Zecile și sutele.'], ['4 + 3 + 1 = 8', 'Rezultatul: 8 252.']], ok: 4567 + 3685 === 8252 }] },
    { n: 'Scăderea cu împrumut', h: 'Dacă sus e o cifră mai mică (sau 0), împrumuți 1 de la locul din stânga. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Calculează 7 000 − 2 368.', tip: 'num', r: '4632', z: '5368', w: {
        '5368': 'Ai scăzut cifra mică din cea mare pe fiecare loc. Când sus e 0, împrumuți de la locul din stânga: 7 000 = 6 mii, 9 sute, 9 zeci, 10 unități.' },
        s: [['7 000 = 6 mii, 9 sute, 9 zeci, 10 unități', 'Împrumutăm de la mii.'], ['10 − 8 = 2; 9 − 6 = 3; 9 − 3 = 6; 6 − 2 = 4', 'Scădem pe fiecare loc.'], ['4 632', 'Proba: 4 632 + 2 368 = 7 000.']], ok: 7000 - 2368 === 4632 },
      { q: 'Calculează 5 002 − 1 457.', tip: 'num', r: '3545', z: '4455', w: {
        '4455': 'Ai scăzut cifra mică din cea mare pe fiecare loc. Când sus e mai puțin, împrumuți de la locul din stânga.' },
        s: [['5 002 = 4 mii, 9 sute, 9 zeci, 12 unități', 'Împrumutăm de la mii.'], ['12 − 7 = 5; 9 − 5 = 4; 9 − 4 = 5; 4 − 1 = 3', 'Scădem pe fiecare loc.'], ['3 545', 'Proba: 3 545 + 1 457 = 5 002.']], ok: 5002 - 1457 === 3545 }] },
    { n: 'Termenul necunoscut', h: 'Un termen se află scăzând celălalt termen din sumă. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Află x: x + 247 = 600.', tip: 'num', r: '353', z: '847', w: {
        '847': 'Ai adunat. Termenul necunoscut se află prin **scădere**: 600 − 247.',
        '447': 'La scădere ai luat cifra mică din cea mare pe fiecare loc. 600 − 247: împrumuți, pentru că sus sunt zerouri.' },
        s: [['x = 600 − 247', 'Scădem termenul cunoscut din sumă.'], ['x = 353', 'Calculul.'], ['Proba: 353 + 247 = 600', 'Se potrivește.']], ok: 600 - 247 === 353 },
      { q: 'Află x: x + 385 = 902.', tip: 'num', r: '517', z: '1287', w: {
        '1287': 'Ai adunat. Termenul necunoscut se află prin **scădere**: 902 − 385.',
        '683': 'La scădere ai luat cifra mică din cea mare pe fiecare loc. 902 − 385: împrumuți, pentru că 2 < 5 și 0 < 8.' },
        s: [['x = 902 − 385', 'Scădem termenul cunoscut din sumă.'], ['x = 517', 'Calculul.'], ['Proba: 517 + 385 = 902', 'Se potrivește.']], ok: 902 - 385 === 517 }] },
    { n: 'Descăzutul necunoscut', h: 'Descăzutul se află adunând diferența cu scăzătorul. Vezi exercițiul rezolvat 4.', v: [
      { q: 'Află x: x − 168 = 257.', tip: 'num', r: '425', z: '89', w: {
        '89': 'Ai scăzut. Descăzutul se află prin **adunare**: diferența plus scăzătorul, 257 + 168.' },
        s: [['x = 257 + 168', 'Adunăm diferența cu scăzătorul.'], ['x = 425', 'Calculul.'], ['Proba: 425 − 168 = 257', 'Se potrivește.']], ok: 257 + 168 === 425 && 257 - 168 === 89 },
      { q: 'Află x: x − 279 = 321.', tip: 'num', r: '600', z: '42', w: {
        '42': 'Ai scăzut. Descăzutul se află prin **adunare**: diferența plus scăzătorul, 321 + 279.' },
        s: [['x = 321 + 279', 'Adunăm diferența cu scăzătorul.'], ['x = 600', 'Calculul.'], ['Proba: 600 − 279 = 321', 'Se potrivește.']], ok: 321 + 279 === 600 }] },
    { n: 'Scăzătorul necunoscut', h: 'Scăzătorul se află scăzând diferența din descăzut. Proba: descăzutul minus rezultatul tău trebuie să dea diferența.', v: [
      { q: 'Află x: 800 − x = 365.', tip: 'num', r: '435', z: '1165', w: {
        '1165': 'Ai adunat. Scăzătorul se află prin **scădere**: 800 − 365.' },
        s: [['x = 800 − 365', 'Scădem diferența din descăzut.'], ['x = 435', 'Calculul.'], ['Proba: 800 − 435 = 365', 'Se potrivește.']], ok: 800 - 365 === 435 },
      { q: 'Află x: 1 000 − x = 456.', tip: 'num', r: '544', z: '1456', w: {
        '1456': 'Ai adunat. Scăzătorul se află prin **scădere**: 1 000 − 456.' },
        s: [['x = 1 000 − 456', 'Scădem diferența din descăzut.'], ['x = 544', 'Calculul.'], ['Proba: 1 000 − 544 = 456', 'Se potrivește.']], ok: 1000 - 456 === 544 }] }
  ]
};
