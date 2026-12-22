# Audit matematic: Matematica lui Iso și Zero · clasa a V-a (versiunea: corectura din 22.12.2026, L16)
VERDICT: APROBAT

## Istoric
- Versiunea anterioară (21.12.2026): APROBAT integral. Lecțiile 1–19 în runda 3 (02-audit-A.md), lecțiile 20–35 și testul final în runda 2 (02-audit-B.md). PDF de 82 de pagini.
- Runda de acum (22.12.2026): reaudit după corectura cerută de utilizator în L16 „Întregi din fracții. Comparare” (cap2.mjs, pagina 34): paragraful „Introducem întregii în fracție”.

## Ce s-a schimbat (verificat cu git)
`git -C D:/Project/Isoscel diff HEAD -- fise/caiet-clasa-5/` arată exact trei fișiere:
- `cap2.mjs`: o singură linie (44), paragraful de mai jos;
- `fisa.html`: o singură linie, aceeași propoziție, regenerată (restul HTML-ului este identic, byte cu byte, cu versiunea aprobată);
- `stare.md`: o linie nouă de jurnal.
cap1.mjs, cap3.mjs, cap4.mjs și final.mjs sunt neschimbate. Restul caietului este identic cu versiunea aprobată.

Textul vechi: „Introducem întregii în fracție: 3 2/5 = (3 · 5 + 2)/5 = 17/5.”
Textul nou: „Introducem întregii în fracție pentru 3 2/5. Întâi transformăm întregii: un întreg are 5 cincimi, deci 3 întregi au 3 · 5 = 15 cincimi, adică 3 = 15/5. Apoi adunăm cele 2 cincimi de după întregi: 15/5 + 2/5 = 17/5. Deci 3 2/5 = 17/5.”

## Calcule verificate
- 3 · 5 = 15; 15 + 2 = 17 ✔ (`node -e "console.log(3*5, 3*5+2, 17/5===3+2/5, 15/5===3, (15+2)/5===17/5, 4*7+3)"` → `15 17 true true true 31`)
- 3 = 15/5 ✔ (15 : 5 = 3, același rezultat ca mai sus)
- 15/5 + 2/5 = 17/5 și 3 2/5 = 17/5 ✔ (aceeași comandă)
- Consecvența cu paragraful de deasupra: 17 = 5 · 3 + 2, deci 17/5 = 3 2/5. Drumul invers dă același număr ✔
- Exercițiul 2 din L16 (p. 35): 4 3/7 = 31/7 (4 · 7 + 3 = 31) se rezolvă exact cu metoda nouă: 4 = 28/7, apoi 28/7 + 3/7 = 31/7 ✔. Răspunsul de la final (31/7) rămâne corect.

## Ordinea pașilor și programa
- Ordinea cerută de utilizator este respectată: întâi întregul (3 = 15/5, justificat prin „un întreg are 5 cincimi”), apoi se adaugă partea fracționară, apoi concluzia. Fiecare pas decurge din cel dinainte.
- Adunarea fracțiilor se predă abia în L17. Aici apare semnul „+” între fracții cu același numitor, dar nu ca regulă nouă: textul spune explicit „15 cincimi” și „adunăm cele 2 cincimi”, adică numără bucăți de același fel (15 bucăți și încă 2 fac 17 bucăți). E corect matematic și ușor de înțeles fără L17. Nu se folosește nimic de la numitori diferiți. Nu se anticipează regula din caseta galbenă a L17 și nu se contrazice capcana lui Zero din L17, ci se pregătește: se adună cincimile, numitorul rămâne.
- Așa arată și manualele românești de clasa a V-a: numărul mixt a b/c înseamnă a întregi și b/c. Formula (a · c + b)/c este exact rezultatul acestui raționament.
- L18 (p. 87 în surse: „La numerele mixte, introduci întâi întregii”) trimite la metoda din L16 și rămâne consecventă cu ea.

## Notația
- În paragraful nou: „·” pentru înmulțire, „+”, „=”, fracții cu linie (componenta `.fr`), număr mixt cu spațiul obișnuit. Nu apar „×”, „*”, „/”, „^” în textul afișat (verificat în linia din diff, pe pagina 34).

## Așezare (previzualizări)
- Toate cele 82 de previzualizări și fisa.pdf sunt regenerate (22.12.2026, 11:46), iar fisa.html are tot 82 de secțiuni `page`. Numărul de pagini nu s-a schimbat.
- Pagina 34: paragraful nou ocupă două rânduri, fără nimic tăiat sau suprapus; fracțiile 15/5, 2/5 și 17/5 se văd întregi și nu ating rândul de deasupra. Axa cu A și B, caseta galbenă, exemplul, capcana lui Zero și jocul sunt întregi. Caseta „Notițele mele” s-a micșorat puțin și preia spațiul în plus; subsolul cu numărul 34 e la locul lui.
- Pagina 33 (exercițiile L15) și pagina 35 (exercițiile L16) sunt neschimbate și curate.
- Fiecare lecție are paginile ei, iar textul s-a schimbat doar pe pagina de teorie a L16. Așa că nicio altă pagină nu și-a putut schimba așezarea. Numerotarea paginilor de după 34 e aceeași, deci trimiterile „răspunsurile sunt la final” rămân valabile.

## Întrebările deschise din clipuri
Am citit întrebările de final din clipuri/001–011/00-brief.md: 90° la isoscel, 3-4-7, rombul, 12 : 3 · 2, −10% / +10%, −2⁴, itemul oglindă de proporționalitate, 8 : 1/4 și cel de la 011. Paragraful nou se ocupă doar de numere mixte și nu atinge, nu dezvăluie și nu sugerează niciunul dintre aceste răspunsuri.

## Ambiguități și riscuri în comentarii
- „Adunarea fracțiilor nu s-a predat încă.” → Paragraful adună bucăți de același fel (cincimi), spuse în cuvinte. Este cazul intuitiv pe care L17 îl transformă apoi în regulă. Nu se cere nimic de la numitori diferiți.
- „Unde e formula (a · c + b)/c?” → Nu mai e scrisă ca formulă, dar 3 · 5 + 2 se vede în cei doi pași. Observație opțională, nu motiv de respingere: o jumătate de propoziție de tipul „pe scurt: 3 · 5 + 2 = 17 cincimi” ar lega metoda de forma scurtă din manual. Utilizatorul a cerut explicit varianta cu pașii, deci decizia îi aparține.

## Răspunsul la întrebarea de final
Nu se aplică: caietul nu are o întrebare de final proprie. Răspunsurile exercițiilor afectate sunt verificate mai sus.

## Corecturi obligatorii
Niciuna.
