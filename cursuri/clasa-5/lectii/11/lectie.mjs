// Lecția 11, fără clip (video: false). Teoria și capcana vin din caiet (cap1.mjs, lecția 11); aici stau exercițiile.
// Formatul: vezi lectii/10, 12–19. Activitatea: ograda cu găini și iepuri.
export default {
  nr: 11, cap: 0, idx: 10, activ: 'ograda', video: false, teorie: { intro: [0], regula: 1 },
  pregatire: { t: 'Ce trebuie să știi deja: înmulțirea și împărțirea', lectie: 3, p: [
    'O găină are 2 picioare, deci 7 găini au [[7 · 2 = 14]] picioare. Un iepure are 4 picioare.',
    'La metoda falsei ipoteze facem întâi o înmulțire, apoi scăderi și o împărțire.'],
    q: [['Câte picioare au 6 iepuri?', '24, pentru că [[6 · 4 = 24]].'], ['Câte roți au 5 triciclete?', '15, pentru că [[5 · 3 = 15]].'], ['Cât face (30 − 18) : 3?', 'Întâi paranteza: 30 − 18 = 12, apoi 12 : 3 = 4.']],
    ok: 6 * 4 === 24 && 5 * 3 === 15 && (30 - 18) / 3 === 4 },
  rezolvate: [
    { t: 'Găini și iepuri', q: 'Într-o curte sunt găini și iepuri: 7 capete și 20 de picioare. Câte găini și câți iepuri sunt?', s: [
      ['Presupunem: toate sunt găini', '7 găini ar avea [[7 · 2 = 14]] picioare.'],
      ['20 − 14 = 6', 'Lipsesc 6 picioare.'],
      ['4 − 2 = 2', 'Un iepure pus în locul unei găini aduce 2 picioare în plus.'],
      ['6 : 2 = 3 iepuri; 7 − 3 = 4 găini', 'Împărțirea ne dă **celălalt** fel decât cel presupus: iepurii. Proba: [[3 · 4 + 4 · 2 = 12 + 8 = 20]].']], ok: (20 - 14) / 2 === 3 && 3 * 4 + 4 * 2 === 20 },
    { t: 'Biciclete și mașini', q: 'Într-o parcare sunt biciclete și mașini: 12 vehicule și 34 de roți. Câte sunt din fiecare?', s: [
      ['Presupunem: toate sunt biciclete', '12 biciclete ar avea [[12 · 2 = 24]] de roți.'],
      ['34 − 24 = 10', 'Lipsesc 10 roți.'],
      ['4 − 2 = 2', 'O mașină în locul unei biciclete aduce 2 roți în plus.'],
      ['10 : 2 = 5 mașini; 12 − 5 = 7 biciclete', 'Proba: [[5 · 4 + 7 · 2 = 20 + 14 = 34]].']], ok: (34 - 24) / 2 === 5 && 5 * 4 + 7 * 2 === 34 },
    { t: 'Bancnote', q: 'Am 10 bancnote de 5 lei și de 10 lei, în total 70 de lei. Câte sunt din fiecare?', s: [
      ['Presupunem: toate sunt de 5 lei', '10 bancnote de 5 lei fac [[10 · 5 = 50]] de lei.'],
      ['70 − 50 = 20', 'Lipsesc 20 de lei.'],
      ['10 − 5 = 5', 'O bancnotă de 10 lei în locul uneia de 5 aduce 5 lei în plus.'],
      ['20 : 5 = 4 de 10 lei; 10 − 4 = 6 de 5 lei', 'Proba: [[4 · 10 + 6 · 5 = 40 + 30 = 70]].']], ok: (70 - 50) / 5 === 4 && 4 * 10 + 6 * 5 === 70 },
    { t: 'Presupunerea cealaltă', q: 'Găini și iepuri: 9 capete și 26 de picioare. Rezolvă presupunând că toate sunt iepuri.', s: [
      ['Presupunem: toate sunt iepuri', '9 iepuri ar avea [[9 · 4 = 36]] de picioare.'],
      ['36 − 26 = 10', 'Sunt 10 picioare **în plus**.'],
      ['4 − 2 = 2', 'O găină pusă în locul unui iepure scade 2 picioare.'],
      ['10 : 2 = 5 găini; 9 − 5 = 4 iepuri', 'Acum împărțirea ne dă găinile: tot celălalt fel decât cel presupus. Proba: [[4 · 4 + 5 · 2 = 16 + 10 = 26]].']], ok: (36 - 26) / 2 === 5 && 4 * 4 + 5 * 2 === 26 },
    { t: 'Puncte câștigate și pierdute', q: 'La un concurs cu 12 întrebări primești 3 puncte pentru un răspuns corect și pierzi 1 punct pentru unul greșit. Mara a răspuns la toate și are 28 de puncte. Câte răspunsuri greșite are?', s: [
      ['Presupunem: toate sunt corecte', '[[12 · 3 = 36]] de puncte.'],
      ['36 − 28 = 8', 'Îi lipsesc 8 puncte.'],
      ['3 + 1 = 4', 'Un răspuns greșit în locul unuia corect costă 4 puncte: pierde cele 3 câștigate și încă 1.'],
      ['8 : 4 = 2 greșite; 12 − 2 = 10 corecte', 'Proba: [[10 · 3 − 2 · 1 = 30 − 2 = 28]].']], ok: (36 - 28) / 4 === 2 && 10 * 3 - 2 === 28 }],
  ex: [
    { n: 'Găini și iepuri', h: 'Presupune că toate sunt găini, vezi câte picioare lipsesc și împarte la 2: un iepure aduce 2 picioare în plus. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Într-o ogradă sunt găini și iepuri: 11 capete și 30 de picioare. Câți iepuri sunt?', tip: 'num', r: '4', z: '7', w: {
        '7': 'Acesta este numărul **găinilor**. Întrebarea cere iepurii: 11 − 7 = 4.',
        '8': 'Ai aflat câte picioare lipsesc: 30 − 22 = 8. Un iepure aduce 2 picioare în plus, deci mai împarte la 2.',
        '15': 'Ai împărțit toate picioarele la 2. Presupune întâi că toate sunt găini: 11 · 2 = 22 de picioare.' },
        s: [['11 · 2 = 22', 'Dacă toate ar fi găini.'], ['30 − 22 = 8', 'Lipsesc 8 picioare.'], ['8 : 2 = 4', '4 iepuri (și 7 găini). Proba: 16 + 14 = 30.']], ok: (30 - 22) / 2 === 4 && 4 * 4 + 7 * 2 === 30 },
      { q: 'Într-o ogradă sunt găini și iepuri: 13 capete și 40 de picioare. Câți iepuri sunt?', tip: 'num', r: '7', z: '6', w: {
        '6': 'Acesta este numărul **găinilor**. Întrebarea cere iepurii: 13 − 6 = 7.',
        '14': 'Ai aflat câte picioare lipsesc: 40 − 26 = 14. Un iepure aduce 2 picioare în plus, deci mai împarte la 2.',
        '20': 'Ai împărțit toate picioarele la 2. Presupune întâi că toate sunt găini: 13 · 2 = 26 de picioare.' },
        s: [['13 · 2 = 26', 'Dacă toate ar fi găini.'], ['40 − 26 = 14', 'Lipsesc 14 picioare.'], ['14 : 2 = 7', '7 iepuri (și 6 găini). Proba: 28 + 12 = 40.']], ok: (40 - 26) / 2 === 7 && 7 * 4 + 6 * 2 === 40 }] },
    { n: 'Biciclete și triciclete', h: 'O tricicletă în locul unei biciclete aduce o singură roată în plus. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Într-un parc sunt biciclete și triciclete: 10 vehicule și 26 de roți. Câte triciclete sunt?', tip: 'num', r: '6', z: '3', w: {
        '3': 'Ai împărțit la 2. O tricicletă în locul unei biciclete aduce doar **o** roată în plus: 3 − 2 = 1.',
        '4': 'Acesta este numărul **bicicletelor**. Întrebarea cere tricicletele: 10 − 4 = 6.' },
        s: [['10 · 2 = 20', 'Dacă toate ar fi biciclete.'], ['26 − 20 = 6', 'Lipsesc 6 roți.'], ['6 : 1 = 6', 'Fiecare tricicletă aduce o roată în plus: 6 triciclete (și 4 biciclete). Proba: 18 + 8 = 26.']], ok: 26 - 20 === 6 && 6 * 3 + 4 * 2 === 26 },
      { q: 'Într-un parc sunt biciclete și triciclete: 14 vehicule și 33 de roți. Câte triciclete sunt?', tip: 'num', r: '5', z: '9', w: {
        '9': 'Acesta este numărul **bicicletelor**. Întrebarea cere tricicletele: 14 − 9 = 5.',
        '11': 'Ai împărțit toate roțile la 3. Presupune întâi că toate sunt biciclete: 14 · 2 = 28 de roți.' },
        s: [['14 · 2 = 28', 'Dacă toate ar fi biciclete.'], ['33 − 28 = 5', 'Lipsesc 5 roți.'], ['5 : 1 = 5', 'Fiecare tricicletă aduce o roată în plus: 5 triciclete (și 9 biciclete). Proba: 15 + 18 = 33.']], ok: 33 - 28 === 5 && 5 * 3 + 9 * 2 === 33 }] },
    { n: 'Bancnote', h: 'Presupune că toate sunt bancnotele mai mici. Câți lei lipsesc? Cu câți lei crește suma la un singur schimb? Vezi exercițiul rezolvat 3.', v: [
      { q: 'Am 15 bancnote de 10 lei și de 50 de lei, în total 310 lei. Câte bancnote de 50 de lei am?', tip: 'num', r: '4', z: '11', w: {
        '11': 'Acesta este numărul bancnotelor de **10** lei. Întrebarea cere bancnotele de 50: 15 − 11 = 4.',
        '16': 'Ai împărțit cei 160 de lei care lipsesc la 10. O bancnotă de 50 în locul uneia de 10 aduce 50 − 10 = 40 de lei.' },
        s: [['15 · 10 = 150', 'Dacă toate ar fi de 10 lei.'], ['310 − 150 = 160', 'Lipsesc 160 de lei.'], ['160 : 40 = 4', 'O bancnotă de 50 în locul uneia de 10 aduce 40 de lei: 4 bancnote de 50 (și 11 de 10). Proba: 200 + 110 = 310.']], ok: (310 - 150) / 40 === 4 && 4 * 50 + 11 * 10 === 310 },
      { q: 'Am 12 bancnote de 5 lei și de 20 de lei, în total 135 de lei. Câte bancnote de 20 de lei am?', tip: 'num', r: '5', z: '7', w: {
        '7': 'Acesta este numărul bancnotelor de **5** lei. Întrebarea cere bancnotele de 20: 12 − 7 = 5.',
        '15': 'Ai împărțit cei 75 de lei care lipsesc la 5. O bancnotă de 20 în locul uneia de 5 aduce 20 − 5 = 15 lei.' },
        s: [['12 · 5 = 60', 'Dacă toate ar fi de 5 lei.'], ['135 − 60 = 75', 'Lipsesc 75 de lei.'], ['75 : 15 = 5', 'O bancnotă de 20 în locul uneia de 5 aduce 15 lei: 5 bancnote de 20 (și 7 de 5). Proba: 100 + 35 = 135.']], ok: (135 - 60) / 15 === 5 && 5 * 20 + 7 * 5 === 135 }] },
    { n: 'Bilete', h: 'Presupune că toate biletele sunt de copii. Cu cât e mai scump un bilet de adult? Vezi exercițiul rezolvat 3.', v: [
      { q: 'Un bilet de copil costă 10 lei, iar unul de adult 25 de lei. S-au vândut 20 de bilete, cu 290 de lei în total. Câte bilete de adult s-au vândut?', tip: 'num', r: '6', z: '14', w: {
        '14': 'Acesta este numărul biletelor de **copii**. Întrebarea cere biletele de adult: 20 − 14 = 6.',
        '9': 'Ai împărțit cei 90 de lei care lipsesc la 10. Un bilet de adult în locul unuia de copil aduce 25 − 10 = 15 lei.' },
        s: [['20 · 10 = 200', 'Dacă toate ar fi de copii.'], ['290 − 200 = 90', 'Lipsesc 90 de lei.'], ['90 : 15 = 6', 'Un bilet de adult aduce 15 lei în plus: 6 bilete de adult (și 14 de copii). Proba: 150 + 140 = 290.']], ok: (290 - 200) / 15 === 6 && 6 * 25 + 14 * 10 === 290 },
      { q: 'Un bilet de copil costă 5 lei, iar unul de adult 15 lei. S-au vândut 18 bilete, cu 170 de lei în total. Câte bilete de adult s-au vândut?', tip: 'num', r: '8', z: '10', w: {
        '10': 'Acesta este numărul biletelor de **copii**. Întrebarea cere biletele de adult: 18 − 10 = 8.',
        '16': 'Ai împărțit cei 80 de lei care lipsesc la 5. Un bilet de adult în locul unuia de copil aduce 15 − 5 = 10 lei.' },
        s: [['18 · 5 = 90', 'Dacă toate ar fi de copii.'], ['170 − 90 = 80', 'Lipsesc 80 de lei.'], ['80 : 10 = 8', 'Un bilet de adult aduce 10 lei în plus: 8 bilete de adult (și 10 de copii). Proba: 120 + 50 = 170.']], ok: (170 - 90) / 10 === 8 && 8 * 15 + 10 * 5 === 170 }] },
    { n: 'Puncte câștigate și pierdute', h: 'Presupune că toate răspunsurile sunt corecte. Un răspuns greșit costă punctele pe care nu le mai câștigi plus cele pe care le pierzi. Vezi exercițiul rezolvat 5.', v: [
      { q: 'La un test cu 15 întrebări primești 4 puncte pentru un răspuns corect și pierzi 1 punct pentru unul greșit. Ioana a răspuns la toate și are 45 de puncte. Câte răspunsuri greșite are?', tip: 'num', r: '3', z: '15', w: {
        '15': 'Ai aflat câte puncte lipsesc: 60 − 45 = 15. Un răspuns greșit costă 4 + 1 = 5 puncte, deci mai împarte la 5.',
        '12': 'Acesta este numărul răspunsurilor **corecte**. Întrebarea cere răspunsurile greșite: 15 − 12 = 3.' },
        s: [['15 · 4 = 60', 'Dacă toate ar fi corecte.'], ['60 − 45 = 15', 'Lipsesc 15 puncte.'], ['15 : 5 = 3', 'Un răspuns greșit costă 4 + 1 = 5 puncte: 3 greșite (și 12 corecte). Proba: 48 − 3 = 45.']], ok: (60 - 45) / 5 === 3 && 12 * 4 - 3 === 45 },
      { q: 'La un test cu 20 de întrebări primești 5 puncte pentru un răspuns corect și pierzi 3 puncte pentru unul greșit. Vlad a răspuns la toate și are 60 de puncte. Câte răspunsuri greșite are?', tip: 'num', r: '5', z: '15', w: {
        '15': 'Acesta este numărul răspunsurilor **corecte**. Întrebarea cere răspunsurile greșite: 20 − 15 = 5.',
        '40': 'Ai aflat câte puncte lipsesc: 100 − 60 = 40. Un răspuns greșit costă 5 + 3 = 8 puncte, deci mai împarte la 8.',
        '8': 'Ai împărțit la 5. Un răspuns greșit costă 5 + 3 = 8 puncte: cele 5 pe care nu le mai câștigi și cele 3 pe care le pierzi.' },
        s: [['20 · 5 = 100', 'Dacă toate ar fi corecte.'], ['100 − 60 = 40', 'Lipsesc 40 de puncte.'], ['40 : 8 = 5', 'Un răspuns greșit costă 5 + 3 = 8 puncte: 5 greșite (și 15 corecte). Proba: 75 − 15 = 60.']], ok: (100 - 60) / 8 === 5 && 15 * 5 - 5 * 3 === 60 }] }
  ]
};
