# Audit matematic: Lecția 20, Scrierea fracțiilor zecimale, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av-`): `node av-len.mjs 14 … 27` (suma coloanei Voce, fără bare și spații de margine; 14–19: 758, 863, 848, 804, 890, 869) și `node av-calc.mjs` (toate calculele de mai jos).
- Sc. 1–3: {7/100} = 0,07, nu 0,7; 0,7 lei = 70 de bani, {7/100} lei = 7 bani ✔ (`7/100` → 0.07). Capcana e cea din caiet (cap3, lecția 1) și e corectată explicit în sc. 2–3 ✔.
- Sc. 4: 46,317 = 46 + 3 zecimi + 1 sutime + 7 miimi ✔; „o sutime”, „trei zecimi”, „șapte miimi” ✔.
- Sc. 5: {49/1000} = 0,049 ✔ (`49/1000` → 0.049); „patruzeci și nouă de miimi” ✔.
- Sc. 6: 0,15 = {15/100}, simplificat cu 5 = {3/20} ✔ (cmmdc(15, 100) = 5, deci {3/20} e ireductibilă).
- Sc. 7: 0,4 = 0,40 ✔; 0,04 · 10 = 0,4, deci „de zece ori mai mic” ✔.
- Sc. 8: {31/1000} = 0,031 ✔.

## Video: lungimea vocii
- 885 de caractere (71, 117, 133, 130, 104, 125, 146, 59): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Numerele rostite = numerele afișate în fiecare scenă ✔. Genul: „treizeci și una de miimi”, „o sutime”, „două zerouri”, „două zecimale” ✔.
- Regula din sc. 3 („numeri zerourile numitorului”) e spusă pentru numitorul 100 și 1 000, ca în caiet; completarea cu zerouri în față e spusă explicit ✔.
- Suprapuneri: 52,709; 437/100; 9/1000; 0,24; 3/25; 0,5/0,50/0,05 (rezolvate), 61,483; 207,365; 3/100; 207/1000; 8,04; 3,015; 0,8; 0,65; 11/20; 7/25 (exerciții): niciunul nu e în video ✔. Întrebările deschise ale clipurilor: 0 apariții ✔.

## Video: ambiguități și riscuri în comentarii
- „Zero virgulă patru e tot una cu zero virgulă patruzeci.” → colocvial, dar corect; ecranul arată 0,4 = 0,40.

## Video: răspunsul la întrebarea de final
{31/1000} = 0,031: 1 000 are trei zerouri, 31 are două cifre, deci un zero în față. Răspuns unic; nu apare pe ecran sau în voce.

## Video: observații (nu blochează)
1. Sc. 6: 0,15 → {3/20} este drumul invers al exemplului din caseta `pregatire` («5)»{3/20} = {15/100}). Nu e exercițiu sau rezolvat; acceptabil.
2. Sc. 1–3: {7/100} = 0,07 este capcana caietului și, totodată, primul item din testul `teste/zecimale` (răspuns 0,07). Teoria lecției o arată deja; nu blochează.
3. Antetul spune „885 de caractere (estimat)”: numărătoarea exactă dă 885; după generarea vocii, de trecut durata reală.

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 20, Scrierea fracțiilor zecimale (runda 2, 2026-12-23)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
- Runda 1: APROBAT, cu 3 observații.
- Runda 2: observația 3 e preluată: mesajele `e` de la ex. 4 (v1 și v2) sunt acum generice („Valoarea e bună, dar se mai poate simplifica.”), deci sunt corecte pentru orice fracție echivalentă tastată. Verificarea automată (`chk.mjs`) dă tot `20 OK`, iar `genereaza.mjs 20` iese cu codul 0. Verdictul rămâne APROBAT. Observațiile 1 și 2 rămân deschise (nu blochează).

## Calcule verificate
- Caseta `pregatire`: 3/20 amplificat cu 5 = 15/100; 40/100 simplificat cu 20 = 2/5; 1/4 amplificat cu 25 = 25/100; 3/5 amplificat cu 2 = 6/10; 50/100 simplificat cu 50 = 1/2 ✔. Câmpul `ok` verifică exact aceste înmulțiri și împărțiri ✔. Trimiterea „lecția 15” e la „Fracții echivalente. Simplificare” (cap. 2, idx 1) ✔.
- Rezolvatele: `node -e "console.log(52+7/10+9/1000, 437/100, 9/1000, 24/4,100/4, 3/25)"` → `52.709 4.37 0.009 6 25 0.12` ✔. 6/25 e ireductibilă (cmmdc(6, 25) = 1) ✔. Rezolvatul 5: 0,5 = 5/10 = 50/100, 0,05 = 5/100 ≠ 0,5 ✔. Toate câmpurile `ok` sunt adevărate și verifică pașii scriși ✔.
- Exercițiile: `node -e "console.log(61483%100, 3/100, 207/1000, 8+4/100, 3+15/1000, 11/20, 7/25, 4/5, 13/20)"` → `83 0.03 0.207 8.04 3.015 0.55 0.28 0.8 0.65` ✔ (61,483: sutimile = 8; 207,365: zecimile = 3, zecile = 0). 4/5 și 13/20 sunt ireductibile ✔.
- Verificare automată (`chk.mjs` din scratchpad: importă lectie.mjs și testează fiecare variantă): toate `ok` sunt adevărate, `z` e cheie în `w`, `r` nu e cheie în `w`, la `num` toate cheile sunt scrise canonic (String(Number(k)) === k, deci se potrivesc cu ce produce `verifica` după `replace(',', '.')` și `Number`), la `frac` nicio cheie din `w` nu e echivalentă cu `r` → `20 OK` ✔.
- Pagina: `node cursuri/clasa-5/genereaza.mjs 20` iese cu codul 0 („5 exerciții × 2 variante, verificate”), iar fișierul generat e identic cu `pagini/20.html` (`cmp`) ✔.

## Diagnosticele (cheie = rezultatul greșelii descrise)
- Ex. 1 v1 (61,483, sutimile): `4` zecimile, `3` miimile, `1` unitățile ✔. v2 (207,365, zecimile): `0` cifra zecilor (2 sute, 0 zeci, 7 unități), `6` sutimile, `5` miimile ✔.
- Ex. 2 v1 (3/100): `0.3` = 3/10, `0.003` = trei zecimale, `3` = numărătorul ✔. v2 (207/1000): `2.07` = 207/100, `20.7` = 207/10, `207` ✔.
- Ex. 3 v1 (8,04): `8.4` = patru zecimi, `8.004` = patru miimi ✔. v2 (3,015): `3.15` = 15 sutimi, `3.0015` = patru zecimale ✔.
- Ex. 4 v1 (0,8 = 4/5): `8/100` și `2/25` sunt 0,08 ✔; mesajul `e` pentru 8/10 ✔. v2 (0,65 = 13/20): `65/10` și `13/2` sunt 6,5 ✔; `e` pentru 65/100 ✔.
- Ex. 5 v1 (11/20 = 0,55): `11.2` (elevul scrie 11,20, valoarea 11,2) ✔, `0.11` ✔. v2 (7/25 = 0,28): `7.25`, `0.07` ✔.

## Activitatea `sutimi` (verificată exhaustiv, 100 de combinații)
- Am rulat blocul `if (tip === 'sutimi')` din `lectie.js` în node (`act.cjs` din scratchpad, cu `$`, `laClic`, `de`, `frc` copiate din fișier) pentru x, y = 0…9. Pentru fiecare: n = 10x + y, fracția n/100 și zecimala 0,xy sunt corecte ✔.
- Gramatica: „1 zecime”, „1 sutime” la singular; „de” apare exact de la 20 în sus („20 de sutimi” … „99 de sutimi”), iar până la 19 lipsește („19 sutimi”) ✔. (0, 0) → „Nicio căsuță colorată: 0.” ✔.
- Notele: la y = 0 apare „0,x0 = 0,x” (de exemplu 0,50 = 0,5) ✔. La x = 0 apare „0,0y nu este 0,y” ✔. Desenul: 10x căsuțe albastre (rânduri întregi), apoi y roșii ✔.

## Suprapuneri
- Cu caietul (cap3, lecția idx 0: 7/10, 23/100, 4 9/1000, 305,248, 358/100, 6/1000, 0,45, 2,7, 7/100; exercițiile 3/10, 19/100, 471/100, 38,274, 12,05, 0,6, 0,35, 8/1000, 52/1000, 4,3/4,30/4,03, 3/4, 1,125): niciun număr nu se repetă în exercițiile online ✔.
- Rezolvatele și exercițiile folosesc numere diferite ✔.
- Rezolvatul 5 (0,5; 0,50; 0,05) reia exemplul din paragraful de teorie al caietului („0,5 = 0,50 = 0,500 … 0,5 nu este 0,05”). Paragraful nu e afișat online (`intro: [0, 1, 2]`), iar rezolvatul nu e exercițiu: observație, nu blochează.

## Răspunsurile exercițiilor
Ex. 1: 8; 3. Ex. 2: 0,03; 0,207. Ex. 3: 8,04; 3,015. Ex. 4: 4/5; 13/20. Ex. 5: 0,55; 0,28. Toate sunt unice ✔.

## Observații (nu blochează)
1. Activitatea afișează, prin construcție, orice zecimală cu două cifre: cu 0 zecimi și 3 sutimi arată chiar „3/100 = 0,03”, răspunsul de la ex. 2 v1 (la fel 0,55 și 0,28 de la ex. 5, ca rezultat final). E inerent unui pătrat cu 100 de căsuțe; dacă se vrea evitat cazul direct, ex. 2 v1 poate deveni de exemplu {3/1000} → 0,003, dar v2 e deja cu 1 000.
2. Starea inițială a activității (3 zecimi, 5 sutimi → 35/100 = 0,35) e numărul din exercițiul 4 b al caietului (0,35 = 7/20). Se poate porni de la altă pereche, de exemplu x = 4, y = 7.
3. (Preluată în runda 2.) Mesajul `e` la ex. 4 v1 („8 și 10 se împart la 2”) presupune că elevul a scris 8/10. Dacă scrie 80/100 sau 16/20 (tot echivalente), cifrele din mesaj nu mai sunt ale lui. O formulare neutră: „Valoarea e bună, dar se mai poate simplifica: 0,8 = {8/10}, iar 8 și 10 se împart la 2.” La fel la v2 (65/100).
