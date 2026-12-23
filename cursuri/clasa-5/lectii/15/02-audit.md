# Audit matematic: Lecția 15, Fracții echivalente. Simplificare (runda 4, 2026-12-23: caseta „Ce trebuie să știi deja”, 5 exerciții rezolvate, trimiterile din indicii)
VERDICT: APROBAT

## Istoric
- Runda 1: RESPINS (5 probleme: mesajul '12/1', acordurile din video.md, scena 6, mesajele `e`).
- Runda 2 (2026-12-22): APROBAT. Lecția, animația, activitatea „bare” și exercițiile interactive. Nu le-am reauditat, rămân aprobate.
- Runda 3 (2026-12-23): RESPINS, cu 2 corecturi. (1) Rezolvatul 3 folosea „3 · ? = 15”, deși „?” din enunț înseamnă 10. (2) Caseta trimitea la lecția 13 din caiet în loc de 12.
- Runda 4 (acum): am verificat cele 2 corecturi și opționalele preluate în `lectie.mjs`, `genereaza.mjs` și `pagini/15.html`.

## Calcule verificate
`node -e "console.log(15/3,2*5,2*15===3*10,2*5,7*5,2*35,7*10,24/12,36/12,12*2,12*3)"` → `5 10 true 10 35 70 70 2 3 24 36`
- Rezolvatul 3: 3 · 5 = 15 ✔, 15 : 3 = 5 ✔, 5)2/3 = (2·5)/(3·5) = 10/15 ✔ (2·15 = 30 = 3·10). Pașii nu mai conțin „?” (0 apariții ale lui „3 · ?” în pagină) ✔. Ordinea e logică: întâi factorul de pe numitor, apoi aceeași amplificare pe numărător, apoi rezultatul.
- Rezolvatul 2 (nou): 5)2/7, 2·5 = 10, 7·5 = 35, 2/7 = 10/35 ✔. Testul rapid, cu a=2, b=7, c=10, d=35: a·d = 2·35 = 70 și b·c = 7·10 = 70 ✔.
- Rezolvatul 1: testul rapid cu a=1, b=2, c=3, d=6: a·d = 1·6 = 6 și b·c = 2·3 = 6 ✔. Ordinea e aceeași ca formula a·d = b·c din teorie (cap2.mjs, linia 29).
- Rezolvatul 5: 24 = 12·2 și 36 = 12·3 ✔. Așa se vede că 12 e divizor comun, iar 24/36(12 = 2/3 ✔.
- Rezolvatul 4 și caseta: neschimbate față de runda 3, unde au fost verificate ✔.

## Condiții și cazuri particulare
- Trimiterea din casetă: în `genereaza.mjs`, linia 20, numărul vine acum din `${L.pregatire.lectie}`, iar `lectie: 12` în date. În pagină apare „Mai multe, în lecția 12 din caietul PDF” ✔. Lecția 12 din caiet (a 12-a din cap1) este „Divizori și multipli” ✔ (11 = Metoda falsei ipoteze, 13 = Criterii de divizibilitate).
- „Testul rapid de mai sus”: în pagină, testul rapid din teorie (poziția 7605) apare înaintea rezolvatelor (9788), deci „de mai sus” e adevărat ✔.
- Suprapuneri: 2/7 cu 5 nu repetă exemplul din teorie (3/5 cu 4) și niciun exercițiu interactiv (4/7·3, 5/6·4, 20/35:5, 18/27:9, 2/3=?/18, 3/4=?/20, 48/60, 36/48, x/12=15/20, x/15=8/10). Exercițiul interactiv 20/35 are tot numitorul 35, dar e altă fracție și altă operație (simplificare cu 5, rezultatul 4/7), deci nu dă răspunsul. În caiet, 2/7 apare doar la înmulțirea fracțiilor (cap2.mjs, liniile 94 și 117), nu la amplificare. 10/35 nu apare nicăieri ✔.
- Trimiterile din indicii (ex. 1 → 2, 2 → 4, 3 → 3, 4 → 5) rămân valabile și după schimbarea rezolvatului 2, care e tot o amplificare prin calcul ✔.
- Câmpurile `ok` actualizate (`2*5===10 && 7*5===35 && 2*35===7*10`, `15/3===5 && 2*5===10`) sunt `true` ✔.

## Ambiguități și riscuri în comentarii
- „De ce la rezolvatul 3 nu se folosește testul rapid?” → Nu e nevoie: proba e implicită (2·15 = 30 = 3·10). Metoda e cea cerută în indiciul ex. 3.
- „10/35 se mai simplifică.” → Da, cu 5, și se ajunge înapoi la 2/7. Asta arată că simplificarea e inversul amplificării. Cerința este doar să amplifici.

## Răspunsul la întrebarea de final
Neschimbat: 6/9 = 2/3 (c.m.m.d.c.(6, 9) = 3). Răspunsul e unic.

## Observații (nu blochează)
- Rămân din runda 3: soluțiile exercițiilor interactive nu folosesc notația 3) și (2. Definiția din casetă („un număr la care 12 se împarte exact”) e informală, dar corectă pentru numere nenule.
