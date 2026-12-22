# Audit matematic: Lecția 19, Fracții și procente dintr-un număr (runda 2, 2026-12-22)
VERDICT: APROBAT

Fișiere verificate: `lectii/19/lectie.mjs` (după corecturi), `pagini/19.html` (regenerat, 15:17), `lectii/19/video.md` (neschimbat față de runda 1).

## Istoric
- **Runda 1: RESPINS**, cu 3 corecturi obligatorii:
  1. Ex. 2.1, `{3 000/100}` se randa ca număr mixt (3 întregi și 000/100).
  2. Ex. 2.2, `{2 100/100}`, același defect (2 întregi și 100/100).
  3. Indiciul ex. 2 („împarți numărul la 100, apoi înmulțești cu p”) trecea prin 1,5 și 0,7, adică prin zecimale pe care elevul nu le are încă.
- **Runda 2: toate trei sunt rezolvate.** S-au aplicat și observațiile opționale: formularea diagnosticelor '130' și '40', roșul din scena 5 și scena 6 fără „+” sau total.

## Corecturile din runda 1, verificate
1. **Ex. 2.1:** în sursă e `{3&nbsp;000/100}`. În `19.html` se randează ca o singură fracție, cu numărătorul `3&nbsp;000` și numitorul `100`, în `span.nb > span.fr`. Nu mai apare ca număr mixt ✔.
2. **Ex. 2.2:** `{2&nbsp;100/100}` se randează la fel, ca o singură fracție cu numărătorul `2&nbsp;100` ✔.
   - Am căutat în `19.html` marcajul de număr mixt (`\u003cspan>\u003c/span>\u003cspan class=\"fr\"`). Rezultat: 0 apariții ✔.
3. **Indiciul ex. 2:** acum e „p% înseamnă {p/100}: înmulțești numărul cu p, apoi împarți la 100.”, cu {p/100} randat ca fracție. Drumul indicat rămâne în numere naturale:
   - 150 · 20 = 3 000, 3 000 : 100 = 30;
   - 70 · 30 = 2 100, 2 100 : 100 = 21.
   
   Se potrivește cu pașii de verificare ✔.

## Calcule verificate
- `node -e "console.log(20*150, 3000/100, 30*70, 2100/100, 150*20/100, 70*30/100)"` → `3000 30 2100 21 30 21` ✔.
- **Câmpurile `ok`** au rămas neschimbate: `150 * 20 / 100 === 30` și `70 * 30 / 100 === 21` ✔.
- **Restul exercițiilor** (1, 3, 4, 5) și cheile lor nu s-au schimbat față de runda 1, unde au fost verificate integral (simularea `a19.mjs`, 10 variante, plus 36 de perechi în activitate) ✔.

## Condiții și cazuri particulare
- Sunt neschimbate față de runda 1:
  - numitorii sunt nenuli, iar „a/0” e tratat separat;
  - răspunsul corect scris ca fracție primește mesajul „scrie ca număr”;
  - prețurile după reducere sunt pozitive;
  - la ex. 5, numărul căutat e natural în ambele variante.
- Totul ✔.

## Ambiguități și riscuri în comentarii
- **Diagnosticele '130' și '40':** acum spun „20% nu înseamnă 20, ci 20 din fiecare 100: 20% din 150 înseamnă {20/100} · 150.” (la fel pentru 30% din 70). E aceeași formulare ca în caiet și în video. „Procentul nu e un număr de unități” nu mai apare în pagină ✔.
- **Scena 6** (indicație pentru designer): numai cele trei echivalențe, una sub alta, fără „+”, fără linie de total și fără 75% sau {3/4}. Așa nu se poate citi ca 1/2 + 1/4. Agentul 7 trebuie să verifice asta pe planșa QA.
- **Scena 5:** roșu pentru părțile luate, consecvent cu scena 3 și cu activitatea ✔.
- **Riscuri rămase, minore, deja semnalate în runda 1:**
  - 15 apare ca rezultat la {3/4} din 20, deși e și răspunsul întrebării finale. Nu dezvăluie răspunsul la 30% din 50.
  - „din” înseamnă înmulțire doar pentru fracții și procente; contextul lecției e clar.

## Răspunsul la întrebarea de final
30% din 50 = {30/100} · 50 = 1 500 : 100 = 15 (sau 10% din 50 = 5, apoi 3 · 5 = 15). Răspunsul e unic și nu apare pe ecranul scenei 8 sau în exercițiile lecției.

## Observații (nu blochează)
- Ex. 2.2, pasul „30% = 3 · 10%”: pentru simetrie cu ex. 2.1, se poate adăuga „{30/100} = {3/10}” (opțional, ca în runda 1).
