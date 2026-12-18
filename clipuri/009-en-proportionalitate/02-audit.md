# Audit matematic: 6 caiete costă 42 de lei. Cât costă 2? (versiunea scriptului: runda 1, 17.12.2026)
VERDICT: APROBAT

## Calcule verificate
Comanda (o singură rulare, toate rezultatele de mai jos):
```
node -e "
console.log('main',42/6,42/6*2,42/3,42*2,42*3,new Set([7,14,84,126]).size,[7,14,84,126].filter(v=>v===42/6*2).length);
console.log('mirror',35/5,35/5*3,35*3,7*2,7*(5-3),new Set([7,14,105,21]).size,[7,14,105,21].filter(v=>v===35/5*3).length,5%3,35%3);
console.log('bunsimt',[7,14,84,126].map(v=>v<42),[7,14,105,21].map(v=>v<35));
/* + bugetul: cele 9 texte rostite (numerele în litere) și cele 9 texte cu cifre, .length și split(/\s+/) */"
```
Ieșire: `main 7 14 14 84 126 4 1` / `mirror 7 21 105 14 14 4 1 2 2` / `bunsimt [true,true,false,false] [true,true,false,true]` / caractere `58 57 85 62 57 54 61 53 97` = 584 (+8 = 592) / cuvinte `9 8 17 9 10 11 9 8 15` = 96 / timpi cumulativi `5.71 9.86 16.00 20.50 24.64 28.57 33.00 36.86 43.79`.

Itemul principal (6 caiete, 42 de lei, 2 caiete):
- 42 : 6 = 7 lei un caiet; 7 · 2 = 14 lei ✔. Verificare pe altă cale: 6 : 2 = 3, 42 : 3 = 14 ✔. Corect: **B) 14 lei**, singura variantă egală cu 14.
- Capcana C) 84 lei = 42 · 2 ✔ (înmulțește cu noua cantitate fără să împartă la 6).
- A) 7 lei = 42 : 6, prețul unui caiet, oprit după pasul 1 ✔.
- D) 126 lei = 42 · 3, raportul 3 aplicat invers (înmulțit în loc de împărțit) ✔.
- Variantele 7, 14, 84, 126: distincte ✔, exact una corectă ✔.

Itemul oglindă (5 pixuri, 35 de lei, 3 pixuri):
- 35 : 5 = 7; 7 · 3 = 21 ✔. Corect: **D) 21 lei**, singura variantă egală cu 21; literă diferită de B ✔.
- Capcana C) 105 lei = 35 · 3 ✔ (aceeași greșeală ca în clip).
- A) 7 lei = prețul unui pix ✔. B) 14 lei = 7 · 2 ✔ (proveniență plauzibilă: prețul celor 5 − 3 = 2 pixuri rămase, sau „· 2” copiat din exemplul din clip).
- Variantele 7, 14, 105, 21: distincte ✔. Toate valorile intermediare naturale (7, 21, 105, 14) ✔. 5 nu se împarte la 3 (rest 2), deci scurtătura „de câte ori mai puține” nu merge; trebuie trecut prin prețul unei bucăți, metoda din clip ✔.

Bugetul: 584 de caractere + 8 = **592** (scriptul spune 593; scena 9 are 97 de caractere, nu 98). Diferență de 1 caracter, fără efect: tot în 560–600. Cuvinte: **96** ✔. Ultimul timp cumulativ 43,79 s (scriptul: 43,86 s), restul identici ✔. Total ~44,8 s cu finalul, sub 55 s ✔.

## Condiții și cazuri particulare
- „De același fel” din enunț asigură prețul pe bucată constant, deci prețul e direct proporțional cu numărul de caiete. Fără această precizare itemul n-ar avea răspuns unic; e prezentă la ambii itemi ✔.
- Scena 3, „Mai puține caiete costă mai puțin de 42 de lei. C și D nu pot fi.”: adevărată (preț pe bucată constant și pozitiv ⇒ 2 caiete costă 2/6 din 42 < 42). 84 > 42 și 126 > 42, deci ambele cad; A și B rămân, corect lăsate în joc ✔. Verificarea de bun-simț e suficientă pentru a elimina C și D, nu pentru a alege între A și B, iar clipul nu pretinde mai mult ✔.
- Scena 7, „2 caiete, mai scumpe decât 6?”: întrebare retorică, corectă (84 > 42 ar însemna ca 2 caiete să coste mai mult decât 6) ✔.
- Toate împărțirile sunt exacte (42 : 6, 35 : 5); nicio valoare fracționară sau negativă ✔.
- Programa: mărimi direct proporționale, regula de trei simplă, clasa a VI-a, în programa EN (V–VIII) ✔.
- Termenul „proporționalitate directă”: corect și folosit în manualele românești alături de „mărimi direct proporționale” (titlul obișnuit al lecției). Proporționalitatea inversă nu e pomenită, deci nu există confuzie ✔.
- Regula de pe ecran, „Întâi prețul unei bucăți, apoi înmulțești”: metoda reducerii la unitate, corectă pentru orice item preț/cantitate cu preț pe bucată constant ✔.
- Notația: în tot ce apare pe ecran doar „·” și „:”; niciun „×”, „÷”, „*” sau „/” (singurul „/” din fișier e „car./s”, în notele de buget, nu pe ecran) ✔. „lei” la fiecare variantă, formularea „Dacă …, atunci … costă:” ✔.
- Rostirea: „șapte ori doi”, „patruzeci și doi ori doi” (numere abstracte, masculin), „două caiete”, „Cât costă două?”, „Cât costă trei?”: corecte ✔.
- Despre examen: vocea nu spune nimic; pe ecran doar eticheta „Tip EN · Subiectul I.2” și „Exersează și pe itemul 2 din Subiectul I, din modelul oficial”. Nicio dată, punctaj, „vine sigur” sau cifră despre câți elevi greșesc ✔. Nu apare „mulți aleg” ✔.
- Răspunsul la itemul oglindă nu se dă: nicio variantă marcată, tăiată sau conturată, niciun pas de calcul, niciun subgrup de pixuri evidențiat ✔.
- Întrebările de final ale clipurilor 001–008: niciuna nu e atinsă sau sugerată. Nu apar triunghiuri, unghiuri, romb/pătrat, procente, puteri sau numere negative. Calculul corect e afișat pe două rânduri separate („42 : 6 = 7”, „7 · 2 = 14”), nu ca lanț „a : b · c”, deci nu dă indicii pentru 12 : 3 · 2 (004) ✔.

## Ambiguități și riscuri în comentarii
- „84 nu e înmulțire în loc de împărțire, e doar o împărțire uitată (42 · 2 : 6 = 14).” → Adevărat: în regula de trei, 84 este 42 · 2 fără împărțirea la 6. „Înmulțește în loc să împartă” descrie același lucru: elevul înmulțește direct, deși trecerea la mai puține caiete cere întâi o împărțire. Formularea nu e falsă. Răspunsul pentru comentarii: „Corect, 42 · 2 e jumătate din drum. Trebuia împărțit și la 6.”
- „D) 126 = 42 · 3 e mai exact «înmulțit în loc de împărțit».” → Da, și D cade tot la verificarea de bun-simț. Clipul leagă fraza din scena 6 explicit de C, prin „42 · 2 = 84” pe ecran, deci nu e ambiguu.
- „Proporționalitate directă: mai puțin → mai ieftin” nu e definiția (și un preț cu taxă fixă scade când scade cantitatea, fără să fie proporțional). → E o consecință a proporționalității directe, nu definiția ei, iar caseta nu pretinde că e definiție. Vezi observațiile.
- „Dacă iau la ofertă, 6 caiete pot fi mai ieftine pe bucată.” → Enunțul spune „de același fel” și e un item de examen cu preț pe bucată constant; vezi „Condiții”.
- „De unde știți că itemul I.2 din model e de proporționalitate?” → Eticheta vine din tabelul de episoade al seriei (`serii/en-clasa-8.md`, rândul 3: „I.2 Proporționalitate directă (preț/cantitate)”, „fiecare tip vine dintr-un item al modelului oficial”), nu din lista „Faptele verificate”. Am aplicat același criteriu ca la 007 (I.1) și 008 (II.3), unde eticheta a fost acceptată. Trimiterea „Exersează și pe itemul 2 din Subiectul I” nu descrie conținutul itemului, deci e corectă oricum.

## Observații (nu sunt motive de respingere)
1. **Scena 8, caseta „Proporționalitate directă: mai puțin → mai ieftin.”** E adevărată ca efect, dar eliptică („mai puțin” ce?) și ar putea fi luată drept definiție. O variantă mai precisă, tot scurtă: „Mărimi direct proporționale: de 3 ori mai puține bucăți → de 3 ori mai puțini lei.” sau „mai puține bucăți → preț mai mic”. Decizia rămâne la scenarist.
2. **Scena 9, pentru designer:** varianta B) 14 lei din oglindă are aceeași literă și aceeași valoare ca răspunsul corect din itemul principal, iar 7 lei apare din nou la A. E acceptabil ca distractor (chiar util: pedepsește copierea literei), dar cercul roșu de pe „B) 14 lei”, „2 caiete = 14 lei” roșu și markerul galben pe „14” din scenele 5–7 trebuie să dispară complet înainte de scena 9. Altfel ecranul pare să marcheze B la itemul oglindă.
3. Bugetul de caractere: 592, nu 593 (scena 9 are 97 de caractere); ultimul timp 43,79 s, nu 43,86 s. Neglijabil; timpii finali îi stabilește Agentul 8 după voce.
4. Hook-ul se termină la ~4,2 s, nu în primele ~2 s cerute de brief. Scriptul o spune deschis; e chestiune de format, nu de matematică.
5. Eticheta „Tip EN · Subiectul I.2” folosește „·” ca separator, același semn ca înmulțirea din calcul (aceeași observație ca la 007).

## Răspunsul la întrebarea de final
**D) 21 lei.** 35 : 5 = 7 lei un pix; 7 · 3 = 21 lei. Unicitate: 7, 14 și 105 sunt diferite de 21 și între ele. Capcana: C) 105 lei = 35 · 3 (înmulțire fără împărțirea la 5), eliminabilă și prin bunul-simț din clip (105 > 35). A) 7 lei se oprește la prețul unui pix; B) 14 lei = 7 · 2. Răspunsul nu apare în clip.

## Corecturi obligatorii (doar dacă e RESPINS)
Niciuna.
