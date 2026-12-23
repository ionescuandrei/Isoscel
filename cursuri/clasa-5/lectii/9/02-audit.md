# Audit matematic: Lecția 9, Reducerea la unitate și comparația (runda 2, 2026-12-23)
VERDICT: APROBAT

## Istoric
- Runda 1: RESPINS, cu 2 corecturi. (1) Întrebarea din casetă „Cât face 9 · 7?” (63) dădea ultimul pas și răspunsul de la ex. 1 v2. (2) Fraza „În problemele din lecție, împărțirea îți spune cât revine unei singure bucăți.” era falsă pentru problemele „pe dos”.
- Runda 2: ambele corecturi sunt aplicate. A fost preluată și observația 1 („22 de lei”, „30 de lei” în rezolvatul 4).

## Calcule verificate
- Caseta: `node -e "console.log(8*9, 48/6, 120/4)"` → `72 8 30` ✔. 72 nu e răspuns sau pas final în nicio problemă din lecție (rezolvatele: 56, 420, 6, 5/4, 4/5; exercițiile: 168, 63, 450, 75, 15, 12, 5, 6, 3, 4) și nici în caiet (1 500, 144, 400, 10, 8/25, 12/8, 3/5, 12) ✔. Câmpul `ok` e actualizat (`8 * 9 === 72`) ✔.
- Fraza „În multe probleme din lecție, împărțirea îți spune cât costă o singură bucată.” e adevărată: rezolvatul 1, ex. 1, ultimul pas al comparației. Nu mai pretinde că e o regulă generală ✔.
- Rezolvatul 4: „2 mere + 3 pere … 22 de lei; 2 mere + 5 pere … 30 de lei” ✔. Pașii 8 lei, 4 lei, 10 lei, 5 lei sunt scriși fără „de”, corect ✔. Proba: 2 · 5 + 3 · 4 = 22 și 2 · 5 + 5 · 4 = 30 ✔.
- Celelalte calcule și sistemele (soluții unice, căutate exhaustiv în runda 1) sunt neschimbate ✔.
- Pagina: `node genereaza.mjs 9` iese cu codul 0 și produce un fișier identic cu `pagini/9.html` (`cmp`, originalul pus la loc) ✔.

## Activitatea `unitate`, suprapuneri, condiții
- Sunt neschimbate față de runda 1: prețurile 8, 11, 13 lei; toate cele 30 de combinații sunt corecte gramatical; nicio combinație nu dă un exercițiu sau caietul ✔. Toate împărțirile sunt exacte, iar ipotezele de proporționalitate sunt spuse explicit ✔.

## Răspunsurile exercițiilor
Ex. 1: 168 de lei; 63 de lei. Ex. 2: 450 km; 75 km. Ex. 3: 15 zile; 12 ore. Ex. 4: 5 lei; 6 lei. Ex. 5: 3 lei; 4 lei. Toate sunt unice ✔.

## Observații (nu blochează, rămase din runda 1)
1. Caseta: răspunsul la „Cât face 48 : 6?” e chiar în paragraful de deasupra („48 : 6 = 8”).
2. La ex. 4 și ex. 5, adăugarea „la aceleași prețuri” ar închide orice obiecție pedantă.
3. Teoria: `regula: 3` evidențiază paragraful „Metoda comparației”. Dacă se voia caseta de regulă propriu-zisă, indicele ar fi 5.
