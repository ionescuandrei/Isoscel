# Audit matematic: 0,3 · 0,2 = 0,6. De ce e greșit? (versiunea scriptului: runda 1, 21.12.2026)
VERDICT: APROBAT

## Calcule verificate
Verificate cu `node -e`: produs de fracții simplificat cu c.m.m.d.c. și numărarea pătrățelelor pe o grilă 10 x 10.
- 0,3 · 0,2 = 3/10 · 2/10 = 6/100 = 0,06 ✔ (produs de fracții)
- 0,6 = 6/10 = 60/100, adică 60 de pătrățele din 100 ✔ (6 · 100 : 10)
- Un pătrățel: 0,1 · 0,1 = 0,01, adică o sutime din pătratul cu aria 1 ✔ (100 · 0,01 = 1)
- Dreptunghiul de 3 pe 2 are exact 6 pătrățele ✔ (numărate pe grilă)
- Cele 6 rânduri de jos au 60 de pătrățele și includ toate cele 6 colorate ✔ (numărate pe grilă; dreptunghiul pornește din stânga jos)
- 60 : 6 = 10, deci 0,6 e de 10 ori mai mare decât 0,06 ✔
- 0,5 · 0,2 = 5/10 · 2/10 = 10/100 = 1/10 = 0,1 ✔ (doar pentru audit)
- Caractere rostite: 393 cu spații și punctuație ✔ (script node; toate cele 8 subtotaluri coincid). Textul în litere e identic cu vocea din tabel. Cele 66 de cuvinte sunt numărate cu cifre; în litere sunt 71.
- Timpii scenelor corespund ritmului de 14 caractere pe secundă ✔ (sfârșitul vocii: 28,07 s)

## Condiții și cazuri particulare
- Modelul de arie e corect: factorii sunt între 0 și 1, deci dreptunghiul încape în pătratul cu latura 1, iar aria lui este produsul laturilor.
- „Zecimi ori zecimi dau sutimi” e corect ca unități: 1/10 · 1/10 = 1/100. Rămâne valabil și la 0,5 · 0,2: 10 sutimi = o zecime. Scriptul nu spune că rezultatul are mereu două zecimale.
- Scriptul nu generalizează că „înmulțirea micșorează”.
- Notația: virgulă zecimală și „·” peste tot; nu apar punct zecimal, „×” sau „*” în voce ori pe ecran.
- Clasa a 5-a: înmulțirea fracțiilor zecimale finite și aria pătratului și a dreptunghiului țin de clasa a 5-a. Confirmat din cunoștințe generale, fără consultarea textului programei.
- Nu există afirmații despre câți elevi greșesc.

## Ambiguități și riscuri în comentarii
- „3 ori 2 fac 6, corect” → se referă numai la 3 · 2 = 6. Bifa trebuie să stea doar lângă acest calcul, cum cere scriptul.
- „Virgula e problema” → cifra 6 e bună, locul virgulei nu.
- „Are 100 de pătrățele” → un pătrat cu latura 1 nu are pătrățele de la sine. Răspuns: grila 10 x 10 apare chiar atunci pe ecran.
- „Luăm 3 zecimi pe o latură și 2 zecimi pe cealaltă” → pătratul are patru laturi. Răspuns: desenul arată două laturi alăturate, din același colț.
- „De ce arată pătrățelele produsul?” → aria dreptunghiului este lungimea ori lățimea, adică 0,3 · 0,2. Vocea nu o spune, dar etichetele de pe laturi o arată.
- „6 zecimi ar fi 60 de pătrățele” → sunt zecimi din același pătrat; eticheta „0,6 = 60 din 100” clarifică.

## Observații neobligatorii
1. Scena 3: „Îl împărțim în 100 de pătrățele” ar fi mai exact decât „Are 100 de pătrățele”.
2. Scena 5: o etichetă scurtă, „aria = 0,3 · 0,2”, ar lega explicit desenul de produs, fără text rostit în plus.
3. Scena 5, rostire: „dintr-o sută” e mai firesc decât „din o sută”. Ar da 396 de caractere, tot în buget.
4. Animația trebuie să păstreze „0,06” ascuns până la concluzie și linia roșie doar peste „0,6”.

## Răspunsul la întrebarea de final
0,5 · 0,2 = 10/100 = 0,10 = 0,1. Răspuns unic (0,10 și 0,1 sunt același număr). Greșeli plauzibile: 1 și 0,01. Valoarea nu apare în voce sau în „Ce se vede”; e doar în notele interne din brief, din script și din acest audit.
