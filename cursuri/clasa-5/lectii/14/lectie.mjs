// Lecția 14. Teoria și capcana vin din caiet (cap2.mjs); aici stau doar exercițiile interactive.
// Exercițiu: n nume, h indiciu general, v [varianta, „unul la fel”].
// Variantă: q enunț, f desen, tip 'frac' | 'num' | 'alege', r răspuns, z răspunsul lui Zero,
//   w greșeli recunoscute {răspuns: explicație}, s pași [calcul, explicație], ok verificare calculată.
// pregatire și rezolvate: ca la lecția 15 (pașii apar unul câte unul).
import { bar, fig, BLUE, RED } from '../../../../fise/caiet-clasa-5/motor.mjs';
const FEL = ['subunitară', 'echiunitară', 'supraunitară'];
export default {
  nr: 14, cap: 1, idx: 0, activ: 'pizza',
  pregatire: { t: 'Ce trebuie să știi deja: împărțirea în părți egale', lectie: 4, p: [
    'A împărți înseamnă a face **grupe egale**. 12 : 4 = 3 înseamnă că 12 bomboane se împart la 4 copii și fiecare primește 3.',
    'La fracții, întregul se taie mereu în **părți egale**: toate bucățile au aceeași mărime.'],
    q: [['Cât face 20 : 5?', '4, pentru că [[5 · 4 = 20]].'], ['15 bomboane se împart în mod egal la 3 copii. Câte primește fiecare?', '5, pentru că 15 : 3 = 5.'], ['O pizza e tăiată într-o bucată mare și două mici. Sunt părți egale?', 'Nu. Părțile egale au toate aceeași mărime.']],
    ok: 20 / 5 === 4 && 15 / 3 === 5 },
  rezolvate: [
    { t: 'Fracția dintr-un desen', q: 'Ce fracție din bară este colorată?', f: fig(bar(5, 2, RED, 270)), s: [
      ['Bara are 5 părți egale', 'Numărăm **toate** părțile, și pe cele colorate, și pe cele albe. Acesta e numitorul.'],
      ['2 părți sunt colorate', 'Acesta e numărătorul.'],
      ['{2/5}', 'Se citește „două cincimi”: numărătorul sus, numitorul jos.']], ok: true },
    { t: 'Felul fracției', q: 'Ce fel de fracții sunt {2/9}, {4/4} și {7/5}?', s: [
      ['{2/9}: 2 < 9', 'Numărătorul e mai mic decât numitorul: fracția e **subunitară**, mai mică decât 1.'],
      ['{4/4}: 4 = 4', 'Numărătorul e egal cu numitorul: fracția e **echiunitară**, exact un întreg.'],
      ['{7/5}: 7 > 5', 'Numărătorul e mai mare decât numitorul: fracția e **supraunitară**, mai mare decât 1.']], ok: 2 < 9 && 7 > 5 },
    { t: 'Fracția dintr-o problemă', q: 'Într-un acvariu sunt 20 de pești: 9 sunt roșii, iar restul albaștri. Ce fracție din pești reprezintă cei albaștri?', s: [
      ['Întregul: 20 de pești', 'Toți peștii din acvariu formează întregul. 20 este numitorul.'],
      ['20 − 9 = 11', 'Câți sunt albaștri? Cei care nu sunt roșii.'],
      ['{11/20}', 'Numărătorul e partea despre care întreabă problema: peștii albaștri.']], ok: 20 - 9 === 11 },
    { t: 'De la fracție la procent', q: 'Scrie ca procent fracțiile {45/100} și {3/100}.', s: [
      ['Numitorul e 100', 'Procentul este o fracție cu numitorul 100.'],
      ['{45/100} = 45%', 'Numărătorul ne spune câte sutimi avem: 45 la sută.'],
      ['{3/100} = 3%', 'Trei sutimi înseamnă 3 la sută. Scriem doar numărătorul și semnul %.']], ok: true },
    { t: 'Numărul necunoscut', q: 'Care este cel mai mare număr natural n pentru care fracția {n + 1/5} este subunitară?', s: [
      ['n + 1 < 5', 'Subunitară înseamnă că numărătorul e mai mic decât numitorul.'],
      ['n + 1 poate fi 1, 2, 3 sau 4', 'Numerele naturale mai mici decât 5, care se pot obține ca n + 1.'],
      ['n + 1 = 4, deci n = 3', 'Cel mai mare n: verificare {3 + 1/5} = {4/5}, subunitară. Pentru n = 4 am avea {5/5} = 1, care nu mai e subunitară.']], ok: 3 + 1 < 5 && !(4 + 1 < 5) }],
  ex: [
    { n: 'Fracția dintr-un desen', h: 'Jos scrii în câte părți egale e împărțită toată bara, iar sus câte sunt colorate. Vezi exercițiul rezolvat 1.', v: [
      { q: 'Ce fracție din bară este colorată?', f: bar(7, 4, BLUE, 420), tip: 'frac', r: '4/7', z: '4/3', w: {
        '4/3': 'Cred că ai comparat părțile colorate cu cele albe. Numitorul numără **toate** părțile, și pe cele colorate.',
        '3/7': 'Aceasta este partea albă. Întrebarea este despre partea colorată.',
        '7/4': 'Ai numerele bune, dar în ordine inversă. Numărul tuturor părților stă jos.' },
        s: [['numitorul: ==7==', 'Bara are 7 părți egale cu totul.'], ['numărătorul: ==4==', 'Sunt colorate 4 dintre ele.'], ['==({4/7})==', 'Patru șeptimi din bară.']], ok: 4 + 3 === 7 },
      { q: 'Ce fracție din bară este colorată?', f: bar(9, 5, BLUE, 420), tip: 'frac', r: '5/9', z: '5/4', w: {
        '5/4': 'Cred că ai comparat părțile colorate cu cele albe. Numără toate părțile barei.',
        '4/9': 'Aceasta este partea albă. Întrebarea este despre partea colorată.',
        '9/5': 'Ai numerele bune, dar în ordine inversă. Numărul tuturor părților stă jos.' },
        s: [['numitorul: ==9==', 'Bara are 9 părți egale cu totul.'], ['numărătorul: ==5==', 'Sunt colorate 5 dintre ele.'], ['==({5/9})==', 'Cinci noimi din bară.']], ok: 5 + 4 === 9 }] },
    { n: 'Felul fracției', h: 'Compară numărătorul cu numitorul. Vezi exercițiul rezolvat 2.', v: [
      { q: 'Ce fel de fracție este {9/8}?', tip: 'alege', o: FEL, r: 'supraunitară', z: 'subunitară', w: {
        'subunitară': 'Subunitară înseamnă mai mică decât 1. Compară: 9 optimi sunt mai puține sau mai multe decât 8 optimi?',
        'echiunitară': 'Echiunitară înseamnă egală cu 1, deci numărătorul și numitorul ar fi egale.' },
        s: [['9 și 8', 'Un întreg are 8 optimi.'], ['==9 > 8==', 'Noi avem 9 optimi, deci mai mult decât un întreg.'], ['{9/8} > 1', 'Fracția este supraunitară.']], ok: 9 > 8 },
      { q: 'Ce fel de fracție este {6/11}?', tip: 'alege', o: FEL, r: 'subunitară', z: 'supraunitară', w: {
        'supraunitară': 'Supraunitară înseamnă mai mare decât 1. Compară: 6 unsprezecimi sunt mai puține sau mai multe decât 11 unsprezecimi?',
        'echiunitară': 'Echiunitară înseamnă egală cu 1, deci numărătorul și numitorul ar fi egale.' },
        s: [['6 și 11', 'Un întreg are 11 unsprezecimi.'], ['==6 < 11==', 'Noi avem doar 6, deci mai puțin decât un întreg.'], ['{6/11} < 1', 'Fracția este subunitară.']], ok: 6 < 11 }] },
    { n: 'De la fracție la procent', h: 'Procentul este o fracție cu numitorul 100. Câte sutimi ai aici? Vezi exercițiul rezolvat 4.', v: [
      { q: 'Scrie {9/100} ca procent.', tip: 'num', u: '%', r: '9', z: '90', w: {
        '90': '90% înseamnă 90 de sutimi. Uită-te din nou la numărător.',
        '91': 'Cred că ai calculat cât lipsește până la 100%. Întrebarea este despre {9/100}.',
        '0.09': 'Ai folosit scrierea cu virgulă. La procente, scrii doar câte sutimi sunt.' },
        s: [['{9/100}', 'Numitorul este deja 100, deci avem sutimi.'], ['==9== sutimi', 'Numărătorul arată câte sunt.'], ['{9/100} = 9%', 'Se citește „9 la sută”.']], ok: 9 / 100 === 0.09 },
      { q: 'Scrie {7/100} ca procent.', tip: 'num', u: '%', r: '7', z: '70', w: {
        '70': '70% înseamnă 70 de sutimi. Uită-te din nou la numărător.',
        '93': 'Cred că ai calculat cât lipsește până la 100%. Întrebarea este despre {7/100}.',
        '0.07': 'Ai folosit scrierea cu virgulă. La procente, scrii doar câte sutimi sunt.' },
        s: [['{7/100}', 'Numitorul este deja 100, deci avem sutimi.'], ['==7== sutimi', 'Numărătorul arată câte sunt.'], ['{7/100} = 7%', 'Se citește „7 la sută”.']], ok: 100 - 7 === 93 }] },
    { n: 'Fracția dintr-o problemă', h: 'Jos scrii întregul, adică totalul. Sus scrii partea despre care te întreabă. Vezi exercițiul rezolvat 3.', v: [
      { q: 'Clasa are 28 de elevi, dintre care 15 sunt fete. Ce fracție din clasă reprezintă băieții?', tip: 'frac', r: '13/28', z: '15/28', w: {
        '15/28': 'Aceasta este fracția fetelor. Întrebarea este despre băieți.',
        '13/15': 'Ai aflat câți băieți sunt, dar i-ai comparat cu fetele. Întregul este toată clasa.',
        '28/13': 'Ai numerele bune, dar în ordine inversă. Totalul stă jos.' },
        s: [['==28 - 15== = 13', 'Aflăm câți băieți sunt.'], ['întregul: ==28==', 'Întrebarea spune „din clasă”, deci numitorul este 28.'], ['==({13/28})==', 'Băieții sunt 13 din 28.']], ok: 28 - 15 === 13 },
      { q: 'Într-un coș sunt 25 de fructe: 11 mere, iar restul sunt pere. Ce fracție din fructe reprezintă perele?', tip: 'frac', r: '14/25', z: '11/25', w: {
        '11/25': 'Aceasta este fracția merelor. Întrebarea este despre pere.',
        '14/11': 'Ai aflat câte pere sunt, dar le-ai comparat cu merele. Întregul este tot coșul.',
        '25/14': 'Ai numerele bune, dar în ordine inversă. Totalul stă jos.' },
        s: [['==25 - 11== = 14', 'Aflăm câte pere sunt.'], ['întregul: ==25==', 'Numitorul este numărul tuturor fructelor.'], ['==({14/25})==', 'Perele sunt 14 din 25.']], ok: 25 - 11 === 14 }] },
    { n: 'Numărul necunoscut', h: 'O fracție este subunitară când numărătorul este mai mic decât numitorul. Vezi exercițiul rezolvat 5.', v: [
      { q: 'Care este cel mai mare număr natural n pentru care fracția {n + 2/6} este subunitară?', tip: 'num', r: '3', z: '4', w: {
        '0': 'Merge, dar nu este cel mai mare. Caută unul mai mare.',
        '1': 'Merge, dar nu este cel mai mare. Caută unul mai mare.',
        '2': 'Merge, dar nu este cel mai mare. Caută unul mai mare.',
        '4': 'Verifică: 4 + 2 = 6, iar {6/6} este echiunitară, nu subunitară.',
        '5': 'Cred că ai uitat de + 2. Numărătorul este n + 2, nu n.' },
        s: [['n + 2 ==<== 6', 'Numărătorul trebuie să fie mai mic decât 6.'], ['n + 2 = ==5==', 'Cel mai mare număr natural mai mic decât 6 este 5.'], ['n = 5 - 2 = ==3==', 'Proba: {5/6} este subunitară, iar pentru n = 4 am avea {6/6}.']], ok: Math.max(...[...Array(20).keys()].filter(n => n + 2 < 6)) === 3 },
      { q: 'Care este cel mai mare număr natural n pentru care fracția {n + 3/8} este subunitară?', tip: 'num', r: '4', z: '5', w: {
        '0': 'Merge, dar nu este cel mai mare. Caută unul mai mare.',
        '1': 'Merge, dar nu este cel mai mare. Caută unul mai mare.',
        '2': 'Merge, dar nu este cel mai mare. Caută unul mai mare.',
        '3': 'Merge, dar nu este cel mai mare. Caută unul mai mare.',
        '5': 'Verifică: 5 + 3 = 8, iar {8/8} este echiunitară, nu subunitară.',
        '7': 'Cred că ai uitat de + 3. Numărătorul este n + 3, nu n.' },
        s: [['n + 3 ==<== 8', 'Numărătorul trebuie să fie mai mic decât 8.'], ['n + 3 = ==7==', 'Cel mai mare număr natural mai mic decât 8 este 7.'], ['n = 7 - 3 = ==4==', 'Proba: {7/8} este subunitară, iar pentru n = 5 am avea {8/8}.']], ok: Math.max(...[...Array(20).keys()].filter(n => n + 3 < 8)) === 4 }] }
  ]
};
