# Audit matematic: Lecția 13, Criterii de divizibilitate și numere prime, video.md (runda 1 a video-ului, 2026-12-26)
VERDICT: APROBAT

Verdictul de pe linia 2 privește doar `video.md`. Lecția însăși (`lectie.mjs`, pagina) rămâne APROBATĂ din rundele anterioare, păstrate sub „## Istoric”.

## Video, runda 1: calcule verificate
Comenzi (scratchpad, prefix `av8-`): `node av8-len.mjs 8 9 10 11 12 13 20 21` (suma coloanei Voce, fără bare și spații de margine; martor: 20 → 885, 21 → 899, ca în auditurile lor), `node av8-calc.mjs` (toate calculele de mai jos și căutarea întrebărilor deschise ale clipurilor în coloanele Voce și Ce se vede), `node av8-act.mjs` (valorile afișate de activități în toate stările), `node av8-cand.mjs` (numerele din `lectie.mjs`, din teoria caietului și de pe ecranul video-ului) și `node av8-nou.mjs` (lungimile după corecturi).
- Sc. 1–2: 233: 2 + 3 + 3 = 8, nu se împarte la 3 (233 : 3 = 77 rest 2) ✔. Greșeala lui Zero („se termină în 3”) e capcana din caiet (acolo cu 43), corectată explicit ✔.
- Sc. 3: criteriile cu 2 (ultima cifră pară: 0, 2, 4, 6, 8), 5 (0 sau 5), 10 (0) ✔.
- Sc. 4: criteriile cu 3 și 9 prin suma cifrelor ✔; 720: 7 + 2 + 0 = 9, 720 = 3 · 240 = 9 · 80 ✔.
- Sc. 5: „prim = exact doi divizori: 1 și el însuși”; „0 și 1 nu sunt nici prime, nici compuse” ✔ (definiția caietului; 1 are un singur divizor, 0 are o infinitate).
- Sc. 6: 2 e singurul prim par ✔. „Orice alt număr par se împarte și la doi, deci are mai mult de doi divizori” e adevărat și pentru 0 (divizibil cu orice număr nenul), deci nu e o generalizare falsă ✔; pentru n par > 2: 1, 2, n sunt trei divizori diferiți ✔.
- Sc. 7: 101 : 2, 3, 5, 7 dau resturile 1, 2, 1, 3; 11 · 11 = 121 > 101, deci 101 e prim ✔. Regula de oprire e cea din caiet ✔.
- Sc. 8: 111: 1 + 1 + 1 = 3, deci 111 = 3 · 37, compus ✔.

## Video: lungimea vocii
- 908 caractere (90, 138, 109, 157, 108, 110, 148, 48): în 750–920 ✔.

## Video: condiții, terminologie, suprapuneri
- Numerele rostite = cele afișate; „două sute treizeci și trei”, „șapte sute douăzeci”, „o sută unu”, „o sută unsprezece” ✔. Terminologia caietului: „prim”, „compus”, „suma cifrelor” ✔.
- Suprapuneri cu rezolvatele (460, 435; 4 518; 6x5; 69; 89), exercițiile (352, 551, 806, 505; 370, 703, 228; 413, 133, 243, 523; 576, 559, 969, 579; 4x2; 5x1; 91, 63, 81, 71; 73, 65, 95, 77; primul prim după 80 și ultimul înainte de 80), activitatea `ciur` (1–60) și teoria caietului (318, 745, 4 700, 174, 585, 91, 97): niciun număr din video nu e acolo ✔ (101 apare doar ca rezultat al verificării 505 : 5 = 101, la ex. 1 v1, nu ca număr prim). Clipurile: 0 apariții ✔.
- 111 nu apare în `lectie.mjs`, în teoria caietului sau în ciur (care se oprește la 60) ✔.

## Video: ambiguități și riscuri în comentarii
- Sc. 2: „Ultima cifră ajută doar la doi, cinci și zece” e spus dintre criteriile lecției (ca în caiet); la 4 și 25 ar conta ultimele două cifre, care nu sunt în lecție. Acceptabil.
- Sc. 3–4: „dacă” e folosit ca „exact atunci când”, ca în tabelul caietului; tabelul de pe ecran o arată. Acceptabil.

## Video: răspunsul la întrebarea de final
111 este compus: suma cifrelor este 3, deci 3 | 111, iar 111 = 3 · 37 (are cel puțin divizorii 1, 3, 37, 111). Răspuns unic; nu apare pe ecran sau în voce. Capcana pentru comentarii: „111 nu se termină în 0, 2, 4, 5, 6, 8, deci e prim” → criteriul cu 3 îl prinde.

## Video: observații (nu blochează)
1. Capcana din sc. 1 (233) seamănă cu diagnosticul de la ex. 2 v1 (133, „Se termină în 3, dar…”). Alt număr, aceeași idee, care e chiar capcana lecției. Nu blochează.

## Istoric
- Video, runda 1 (2026-12-26): APROBAT (mai sus).
- Lecția, fără video: „Audit matematic: Lecția 13, Criterii de divizibilitate și numere prime (runda 2, 2026-12-23: caseta, rezolvatele, exercițiile, activitatea „ciur”)”, VERDICT: APROBAT. Auditul ei urmează neschimbat; istoricul lui:
- Runda 1: RESPINS, 2 corecturi (rezolvatul 1 cu 370 dădea ex. 1 v2; ex. 5 v2 cu 97, scris gata în teoria din caiet) și 4 observații (ciurul dădea ex. 4 și 5; „Și oricum…” în diagnostice; trei forme ale regulii de oprire; pasul 4 din rezolvatul 5).
- Runda 2: ambele corecturi și toate cele patru observații sunt aplicate.

## Calcule verificate
`node --input-type=module -e "...import('./lectii/13/lectie.mjs')..."` → pregătirea `true`, rezolvatele `true,true,true,true,true`, exercițiile `true/true` la toate cinci; structura (r între variante, z cu diagnostic, r nu e cheie în w) trece ✔.
`node -e` (prim = exact doi divizori):
- Rezolvatul 1: 460 ⋮ 2, 5, 10; 435 ⋮ 5, impar, nu ⋮ 10 ✔. 460 și 435 nu apar în exerciții sau în caiet ✔.
- Ex. 4 v1: 63 = 7 · 9 (6 + 3 = 9), 81 = 9 · 9, 91 = 7 · 13 compuse; 71 prim; 71 = 7 · 10 + 1, 7 + 1 = 8 ✔. Ex. 4 v2: 65 = 5 · 13, 77 = 7 · 11, 95 = 5 · 19 compuse; 73 prim; 73 = 7 · 10 + 3, 7 + 3 = 10 ✔. Exact o variantă corectă la fiecare ✔.
- Ex. 5 v1: primul prim după 80 este 83 (81 = 9 · 9, 82 par); 8 + 3 = 11, 83 = 7 · 11 + 6 ✔. Ex. 5 v2: ultimul prim sub 80 este 79 (78 par); 7 + 9 = 16, 79 = 7 · 11 + 2 ✔. Diagnosticele (81, 82, 85; 77, 78, 75) corecte și fără „Și oricum…” ✔.
- Regula de oprire: peste tot „11 · 11 = 121 trece de …” (89, 71, 73, 83, 79 și 60 în ciur). Pentru n < 121 e suficient să încerci 2, 3, 5, 7 ✔; indiciul ex. 4 („încearcă 2, 3, 5, 7”) e deci complet ✔.
- Rezolvatul 5, pasul 4: dacă 89 = a · b cu 1 < a ≤ b, atunci a · a ≤ 89 < 121, deci a < 11; orice număr de la 2 la 10 are un divizor prim dintre 2, 3, 5, 7, care ar divide 89 ✔. Formularea nouă e corectă.
- Ciurul, textul final: „Ne-am oprit la 7: următorul număr prim este 11, iar 11 · 11 = 121 trece de 60.” Corect (regula ciurului: se taie cu primii p cu p · p ≤ 60; 7 · 7 = 49 ≤ 60) ✔. Cele 17 numere rămase sunt exact primele până la 60 ✔.
- Caseta, rezolvatele 2–4, ex. 1–3: neschimbate, reverificate ✔.
- `pagini/13.html` conține textele noi (460, 71/73, 83/79, „trece de …”), iar „8 · 8”, „Și oricum” și „mai mic decât 100” nu mai apar; 370 rămâne doar în ex. 1 v2, unde e răspunsul ✔.

## Suprapuneri
- Ciurul (1–60) și lista din caiet (până la 47, ciurul din caiet până la 50) nu mai conțin răspunsurile ex. 4 și 5 (71, 73, 83, 79) ✔.
- Teoria din caiet: 91 = 7 · 13 (distractor la ex. 4 v1, îl elimină, nu dă răspunsul) și 97 (nu mai e răspuns) ✔.
- Caietul (135, 240, 332, 705; 126, 214, 351, 500; 52x; 87; 108; 4x7y; 2 + 37) nu se suprapune cu exercițiile online ✔.

## Ambiguități și riscuri în comentarii
- „Ne putem opri” după 7, la 71/73/79/83: un elev poate întreba de ce nu încercăm 9 sau 10 → răspuns: sunt acoperite de 3 și 2/5 (explicat în rezolvatul 5) ✔.

## Răspunsurile exercițiilor
Ex. 1: 505 și 370. Ex. 2: 243 și 576. Ex. 3: 9 și 3. Ex. 4: 71 și 73. Ex. 5: 83 și 79. Unice ✔.

## Observații (nu blochează)
1. Ex. 5 v1: răspunsul greșit probabil 89 (prim, din rezolvatul 5) primește doar mesajul generic; la fel 71/73 la ex. 5 v2 (prime, din ex. 4). Un diagnostic de tipul „este prim, dar există unul mai mic/mai mare” ar ajuta.
2. Rezolvatul 5, pasul 4: „cel mai mic dintre ele ar fi mai mic decât 11” se poate justifica într-un cuvânt: „pentru că 11 · 11 = 121 e deja prea mare”.
