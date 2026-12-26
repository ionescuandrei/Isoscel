# Audit matematic: Lecția 12, Divizori și multipli, video.md (runda 2 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 2: calcule verificate
Comenzi (scratchpad, prefix `av9-`): `node av9-check.mjs` (calculele de mai jos și valorile afișate de activitate în toate stările) și `node av1-len.mjs 7 9 10 11 12` (suma coloanei Voce, aceeași numărătoare ca în runda 1). Căutarea răspunsurilor: `grep` în coloanele Voce și Ce se vede (fără nota „răspunsul (…) nu apare”), în `lectie.mjs` (pregătirea, rezolvatele, exercițiile și diagnosticele lor) și în teoria lecției din `fise/caiet-clasa-5/cap1.mjs`.
- Sc. 7 (nou): multiplii nenuli ai lui 22 sunt 22, 44, 66. Resturile la împărțirea cu 6 sunt 4, 2, 0, iar 66 = 6 · 11, deci [6, 22] = 6 · 22 : (6, 22) = 132 : 2 = 66 ✔. „Nenul” e spus ✔. Voce = ecran: „douăzeci și doi … Șaizeci și șase” ↔ „22, 44, 66 … [6, 22] = 66” ✔.
- Sc. 8 (nou): 100 = 1 · 100 = 2 · 50 = 4 · 25 = 5 · 20 = 10 · 10. Divizorii sunt 1, 2, 4, 5, 10, 20, 25, 50, 100, deci 9 ✔. Voce = ecran („o sută” ↔ „Divizorii lui 100”) ✔.
- Sc. 1–6 sunt neschimbate (aceleași lungimi ca în runda 1: 62, 74, 111, 132, 136, 112) și corecte ✔.

## Video: lungimea vocii
- 838 de caractere (62, 74, 111, 132, 136, 112, 169, 42), ca în antet, în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Problemele din runda 1 sunt rezolvate: 42 a dispărut din video (ex. 2 v1 nu mai e dat gata), iar răspunsul final nu mai e 6, răspunsul ex. 1 ✔.
- 66 și 100 nu apar în `lectie.mjs` sau în teoria caietului ✔. 22 și 44 nici ele ✔.
- Activitatea `multipli`: grila 1–60 conține mereu celulele 9, 22 și 44, iar 9 e și buton. Nicio stare nu afișează 66, 100 sau „9 divizori”. Cele mai mari valori [a, b] afișate peste 60 vin din numerele 2, 3, 4, 5, 6, 8, 9, 10, care nu au 11 ca factor, deci 66 nu poate apărea ✔.
- 9 nu apare în video (nici „nouă”) ✔. În `lectie.mjs`, 9 e doar dată ([9, 12] și altele), nu numărul de divizori al vreunui număr ✔.

## Video: ambiguități și riscuri în comentarii
- 10 · 10 dă un singur divizor. Cine numără „doi din fiecare pereche” spune 10. Răspunsul pregătit: „Divizorii lui 100 sunt 1, 2, 4, 5, 10, 20, 25, 50, 100: nouă, pentru că perechea 10 · 10 îl are pe 10 de două ori.”

## Video: răspunsul la întrebarea de final
9 divizori. Răspunsul e unic.

## Corecturi obligatorii
Niciuna.

## Video: observații (nu blochează)
1. Caietul PDF (`cap1.mjs`, exercițiile lecției 12) are „Câți divizori are 36” cu răspunsul 9. E alt număr și nu apare pe pagină. Răspunsul 9 la 100 nu e dat gata, dar e aceeași capcană (pătratul perfect).

## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av8-`): `node av8-len.mjs 8 9 10 11 12 13 20 21` (suma coloanei Voce, fără bare și spații de margine; martor: 20 → 885, 21 → 899, ca în auditurile lor), `node av8-calc.mjs` (toate calculele de mai jos și căutarea întrebărilor deschise ale clipurilor în coloanele Voce și Ce se vede), `node av8-act.mjs` (valorile afișate de activități în toate stările), `node av8-cand.mjs` (numerele din `lectie.mjs`, din teoria caietului și de pe ecranul video-ului) și `node av8-nou.mjs` (lungimile după corecturi).
- Sc. 1–2: divizorii lui 6 sunt 1, 2, 3, 6 ✔. Greșeala lui Zero (îi numește multipli) e capcana din caiet (acolo cu 5), corectată explicit ✔.
- Sc. 3: 20 = 4 · 5, deci 4 | 20 și 20 ⋮ 4 ✔ (notațiile caietului).
- Sc. 4: 6 · 0, 6 · 1, 6 · 2, 6 · 3 = 0, 6, 12, 18 ✔; 0 e inclus, ca în caiet ✔. „Lista nu se termină” e adevărat pentru 6 (nenul) ✔.
- Sc. 5: 30 = 1 · 30 = 2 · 15 = 3 · 10 = 5 · 6; 8 divizori ✔.
- Sc. 6: divizorii comuni ai lui 14 și 21: 1, 7; (14, 21) = 7 ✔.
- Sc. 7: multiplii nenuli ai lui 14: 14, 28 (nu se împart la 6), 42 = 6 · 7 ✔; [6, 14] = 42 ✔. „Nenul” e spus ✔. După corectura 2: 22, 44 (resturile 4 și 2 la 6), 66 = 6 · 11, deci [6, 22] = 66 ✔ (`node av8-l12.mjs`).
- Sc. 8 (actual): divizorii lui 50: 1, 2, 5, 10, 25, 50, deci 6 ✔ matematic.

## Video: lungimea vocii
- 830 de caractere (62, 74, 111, 132, 136, 112, 158, 45): în 750–920 ✔. După corecturi: 838 (sc. 7: 158 → 169; sc. 8: 45 → 42) ✔.

## Video: condiții, terminologie, suprapuneri
- Numerele rostite = cele afișate ✔. „Divizor”, „multiplu”, „cel mai mare divizor comun”, „cel mai mic multiplu comun nenul” ✔; notațiile (14, 21) și [6, 14] ca în lecție ✔.
- Definiția din sc. 2 („numerele la care șase se împarte exact”) e corectă (0 nu poate fi împărțitor) ✔.
- Suprapuneri cu rezolvatele (4 | 28; divizorii lui 24; multiplii lui 5 sub 40; (12, 21) = 3; [6, 15] = 30), exercițiile (45; 28; multiplii lui 6 și 8; (18, 30); (20, 32); [9, 12]; [8, 12]; 4 și 6 zile; 10 și 15 minute) și teoria caietului (12 și 18): nicio pereche identică ✔. Activitatea `multipli` (tabla 1–60 a două numere din 2, 3, 4, 5, 6, 8, 9, 10) arată [6, 10] = 30 și alte perechi, dar nu și [6, 14], pentru că 14 nu e printre butoane ✔. Clipurile: 0 apariții ✔.
- **Problema:** întrebarea finală („câți divizori are …?”) e tipul exercițiului 1 de pe pagină, iar ambele variante de acolo au răspunsul 6 („6 divizori”, pentru 45 și 28). Elevul care tocmai a lucrat exercițiul ghicește 6 fără să caute divizorii lui 50. În plus, 6 apare în video în sc. 1–7. Corectura 1.
- **Problema:** sc. 7 arată „42 = 6 · 7” ca multiplu al lui 6, adică răspunsul exercițiului 2 v1 („Care dintre numere este multiplu al lui 6? 3, 16, 42, 62”) scris gata. Runda 1 a lecției a cerut, la fel, scoaterea lui 42 din rezolvatul 3. Corectura 2. Noul exemplu, [6, 22] = 66: 22, 44 și 66 nu apar în `lectie.mjs` sau în teoria caietului, iar 22 nu e buton în activitate ✔.

## Video: ambiguități și riscuri în comentarii
- După corectură, 100 = 10 · 10: perechea 10 · 10 dă un singur divizor, deci cine numără „câte doi din fiecare pereche” spune 10. Răspunsul pregătit pentru comentarii: „Divizorii lui 100 sunt 1, 2, 4, 5, 10, 20, 25, 50, 100: nouă, pentru că 10 · 10 îl are pe 10 de două ori.” E o capcană bună, nu o ambiguitate: răspunsul e unic.

## Video: răspunsul la întrebarea de final
După corectură: 100 = 1 · 100 = 2 · 50 = 4 · 25 = 5 · 20 = 10 · 10, deci divizorii sunt 1, 2, 4, 5, 10, 20, 25, 50, 100: **9 divizori** ✔ (`av8-calc.mjs`). Răspuns unic. 9 nu apare în video; pe pagină nu e numărul de divizori al vreunui număr (rezolvatul 2: 8; ex. 1: 6) ✔. 100 nu apare în video sau în `lectie.mjs` ✔.

## Corecturi obligatorii
1. Sc. 8 → răspunsul 6 este răspunsul ambelor variante ale exercițiului 1 („Câți divizori are numărul 45/28?”) și apare peste tot în video → alt număr:
   - Voce: „Acum tu: câți divizori are numărul cincizeci?” → „Acum tu: câți divizori are numărul o sută?” (42 de caractere).
   - Ce se vede: „Divizorii lui 50: ? pe galben; răspunsul (6) nu apare” → „Divizorii lui 100: ? pe galben; răspunsul (9) nu apare”.
2. Sc. 7 → „42 = 6 · 7” dă răspunsul exercițiului 2 v1 → alt exemplu de c.m.m.m.c.:
   - Voce: „Cel mai mic multiplu comun nenul al lui șase și paisprezece: numeri din paisprezece în paisprezece până dai de unul care se împarte la șase. Patruzeci și doi.” → „Cel mai mic multiplu comun nenul al lui șase și douăzeci și doi: numeri din douăzeci și doi în douăzeci și doi până dai de unul care se împarte la șase. Șaizeci și șase.” (169 de caractere).
   - Ce se vede: „14, 28, 42; 14 și 28 tăiate cu roșu; 42 = 6 · 7 pe galben; [6, 14] = 42” → „22, 44, 66; 22 și 44 tăiate cu roșu; 66 = 6 · 11 pe galben; [6, 22] = 66”.
   - Vocea, cu ambele corecturi: 838 de caractere.

## Video: observații (nu blochează)
1. Antetul din `video.md` va trebui să spună „runda 2” și „Vocea: 838 de caractere”.
2. Sc. 5 arată divizorii lui 30, care apar și în rezolvarea ex. 3 v1 ((18, 30) = 6), ca pas intermediar; sc. 3 spune 4 | 20, iar ex. 3 v2 cere (20, 32) = 4. Niciunul nu dă răspunsul direct; nu blochează.

## Istoric
- Video, runda 1 (2026-12-26): RESPINS, cu 2 corecturi (sc. 8, 100 în loc de 50, pentru că „6 divizori” e răspunsul exercițiului 1; sc. 7, [6, 22] = 66 în loc de [6, 14] = 42, răspunsul ex. 2 v1).
- Lecția, fără video: „Audit matematic: Lecția 12, Divizori și multipli (runda 3, 2026-12-23: textul activității „multipli”)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
- Runda 1: RESPINS, 6 corecturi (activitatea fără multiplu comun până la 60, starea implicită [4, 6] = 12, rezolvatul 3 cu 42, rezolvatul 4 cu 20, ex. 1 v1 cu 18, caseta cu 7 · 8 = 56).
- Runda 2: RESPINS. Corecturile 2–6 au fost aplicate corect. La corectura 1, textul nou („Până la 60 nu e niciun multiplu comun.”) era fals, pentru că 0 este multiplu comun.
- Runda 3: corectura 1 e aplicată exact cum s-a cerut. APROBAT.

## Calcule verificate
- `pagini/lectie.js`, linia 122, ramura `c.length === 0`: „Până la 60 nu e niciun multiplu comun <strong>nenul</strong>. Primul nenul vine mai târziu: <strong>[a, b] = a · b / (a, b)</strong>.” ✔ Afirmația e adevărată: 0 e exclus explicit, ca în ramura vecină („Multiplii comuni nenuli până la 60”).
- Perechile care ajung pe ramura asta, cu N = [2, 3, 4, 5, 6, 8, 9, 10]: doar (8, 9) → 72 și (9, 10) → 90, amândouă > 60 ✔ (`node -e "const g=(a,b)=>b?g(b,a%b):a;const N=[2,3,4,5,6,8,9,10];for(const a of N)for(const b of N)if(a<b&&a*b/g(a,b)>60)console.log(a,b,a*b/g(a,b))"` → `8 9 72`, `9 10 90`).
- `pagini/12.html` încarcă `<script src="lectie.js">` și nu are o copie inline a textului vechi; `grep -rn "niciun multiplu comun"` în `pagini/` găsește doar linia nouă din `lectie.js` ✔.
- Restul lecției (caseta, rezolvatele 1–5, exercițiile 1–5, starea implicită [2, 3] = 6) a fost verificat în rundele 1–2 și nu s-a schimbat ✔.

## Condiții și cazuri particulare
- a = b: „toți multiplii lui sunt comuni” ✔.
- a | b: c[0] = b = [a, b] ✔.
- Ramura fără multipli comuni nenuli până la 60: textul nu mai neagă că 0 e multiplu comun ✔.

## Ambiguități și riscuri în comentarii
- Rezolvatul 1 (28 = 4 · 7) și ex. 1 v2 (divizorii lui 28): una dintre cele trei perechi e deja gata. Rămâne observație.
- Prin interacțiune, activitatea arată [4, 6] = 12 și [10, 15] = 30 (răspunsurile ex. 5), [6, 8] = 24 și Bim-Bam. E normal pentru o tablă a multiplilor, dar e bine de știut.

## Răspunsurile exercițiilor
Ex. 1: 6 și 6. Ex. 2: 42 și 56. Ex. 3: 6 și 4. Ex. 4: 36 și 24. Ex. 5: 12 zile și 30 de minute. Toate sunt unice ✔.

## Observații (nu blochează)
1. Ex. 3, diagnosticele 90/160: „mai mic sau egal cu ambele” ar fi mai clar ca „mai mic sau egal cu fiecare dintre ele”. La fel, la ex. 4: „mai mare sau egal cu fiecare”.
2. La a = b, textul activității poate adăuga „[a, a] = a”.
