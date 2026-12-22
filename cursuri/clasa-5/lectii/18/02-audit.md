# Audit matematic: Lecția 18, Înmulțirea și împărțirea fracțiilor (runda 3, 2026-12-22)
VERDICT: APROBAT

În runda 3 am verificat `pagini/lectie.js` (diff-ul față de commit: `NUM`, `onsubmit`, `verifica`) și am refăcut simularea motorului pe lecțiile 14–18. Orchestratorul spune că restul lecției 18 (`lectie.mjs`, `video.md`, `18.html`) nu s-a schimbat față de runda 2. Verificările de atunci rămân valabile și sunt păstrate mai jos.

Simularea: `node a18r3.mjs` (în scratchpad). Scriptul reproduce exact `onsubmit` și `verifica` din codul nou pentru câmpurile 'num', inclusiv condiția `x.fr`. Pentru fiecare variantă testează:
- r, r/1, 2r/2, fiecare cheie din w (cu punct și cu virgulă), r/0, 1/2, 0,5, 10,0;
- la L14, în plus: 9/100, 7/100, 0,09, 0,07, 9, 7;
- la L18, în plus: 16/10, 1,6, 1/10, 0,1, 4/32, 1/8, 0,125, 1,125, 18/16, 20/2, 80/8, 40/5, 24/3, 8/1, 5/2 și cheile celeilalte variante.

## Istoric
- **Runda 1: RESPINS.**
  - (1) La ex. 1, „nu au divizori comuni” era fals: 1 e divizor comun.
  - (2) La ex. 5, greșelile tipice dau fracții (8/5, 2/20, 9/8, 3/24). Cheile erau însă zecimale, iar câmpul 'num' respingea „8/5” cu „Scrie un număr”.
  - Observații: „c ≠ 0” la scena 6; simplificarea înainte la scena 7; coincidența cu 5/6 la ex. 4.1; mesajul SIMPLU la ex. 1; indiciul de la ex. 3.
- **Runda 2: RESPINS.** Corecturile și observațiile din runda 1 erau rezolvate. Motorul nou introducea însă o regresie în L14 ex. 3: 9/100 (și 7/100) era potrivit după valoare cu cheia '0.09' ('0.07'). Elevul primea mesajul fals „Ai folosit scrierea cu virgulă…”, iar încercarea se număra ca greșeală.
- **Runda 3: APROBAT.** S-a aplicat varianta (a): acceptarea fracției în 'num', potrivirea după valoare și mesajul „Valoarea e bună…” se aplică doar când `x.fr`. Doar L18 ex. 5.1 și 5.2 au `fr: true` (verificat cu grep pe `lectii/*/lectie.mjs`).

## Verificarea corecturii din runda 2
- **Codul.**
  - În `onsubmit`, ramura de fracție are condiția `x.fr && /^\d+\/\d+$/`.
  - În `verifica`, `k = x.w[q] ? q : x.fr ? <după valoare> : null`, iar „Valoarea e bună…” are condiția `x.fr`.
  - Pentru câmpurile fără `fr`, `x.w[k]` e identic cu vechiul `x.w[q]`. Comportarea e deci cea din commit ✔.
- **L14 ex. 3.1 și 3.2.**
  - `9/100` și `7/100` → „Scrie un număr, apoi apasă Verifică.”, fără ca încercarea să se numere, ca înainte de lecția 18. Mesajul despre virgulă nu mai apare ✔.
  - `0,09` și `0,07` → diagnosticul de la '0.09' și '0.07' (potrivire exactă), care aici e adevărat ✔.
  - 9 și 7 → CORECT ✔.
- **L14 ex. 5, L15 ex. 3 și 5, L16 ex. 5.**
  - Răspunsul corect → CORECT; fiecare cheie → mesajul ei.
  - Orice „a/b” (inclusiv r/1, 2r/2, r/0) → „Scrie un număr”, fără să se numere, ca înainte ✔.
  - L17 nu are câmpuri 'num'.
- **L18 ex. 5.1 (r = 10).** Rezultatele sunt identice cu runda 2 ✔:
  - 8/5, 16/10, 1,6 → diagnosticul '8/5';
  - 2/20, 1/10, 0,1 → diagnosticul '2/20';
  - 10/1, 20/2, 80/8 → „Valoarea e bună…”, fără să se numere;
  - 10,0 → CORECT; 10/0 → mesajul despre numitor.
- **L18 ex. 5.2 (r = 8)** ✔:
  - 9/8, 18/16, 1,125 → diagnosticul '9/8';
  - 3/24, 4/32, 1/8, 0,125 → diagnosticul '3/24';
  - 8/1, 16/2, 24/3, 40/5 → „Valoarea e bună…”;
  - 8/0 → mesajul despre numitor.
  - Cheile variantei 5.1 (8/5, 2/20) primesc aici indiciul general `h`, ceea ce e corect.
- **Tastatura.** Câmpul cu `fr` are `inputmode="text"`, deci tastatura telefonului permite „/” ✔. Celelalte câmpuri rămân `decimal`.
- **Observație din runda 2, încă valabilă (nu blochează).** `replace(',', '.')` înlocuiește doar prima virgulă, iar „1,6/2” primește „Scrie un număr”. Cazul e marginal.

## Calcule verificate (din runda 2, neschimbate; toate ✔)
Verificate cu `node -e` și c.m.m.d.c. Rezultatul rulării: `4.1 5/4 prima rasturnata 4/5 fara 5/9 | sc7 5/6 sc8 2/1 | 5.1 10/1 8/5 1/10 5.2 8/1 9/8 1/8 | gcd 1 1 1 1`.

- **Ex. 1, pasul 1.** „3 și 7, ca și 5 și 4, au ca divizor comun doar pe 1” e adevărat: cmmdc(3,7) = cmmdc(5,4) = 1. La fel pentru 2 și 9, 4 și 5 ✔.
  - Mesajul `e`, „Valoarea e bună, dar se mai poate simplifica.”, e corect ✔.
- **Ex. 3, indiciul.** „un divizor comun mai mare decât 1” e consecvent cu lecția 15 ✔.
- **Ex. 4.1.** 5/6 : 2/3 = 5/6 · 3/2. Se simplifică 3 cu 6 (rămân 1 și 2), deci (5·1)/(2·2) = 5/4 ✔.
  - '12/15' = 6/5 · 2/3, iar '4/5' e forma ei simplificată: prima fracție e cea răsturnată ✔.
  - '10/18' = 5/6 · 2/3, iar '5/9' e forma ei simplificată: nicio fracție răsturnată ✔.
  - Niciuna nu e egală cu 5/4; z = '4/5' ∈ w; 15/12 primește SIMPLU ✔.
- **Ex. 5.1.** 4 : 2/5 = 20/2 = 10 ✔.
  - '8/5' = 4 · 2/5 ✔; '2/20' = 2/5 : 4 ✔.
- **Ex. 5.2.** 3 : 3/8 = 24/3 = 8 ✔.
  - '9/8' = 3 · 3/8 ✔; '3/24' = 3/8 : 3 ✔.
- **Cheile din w.** În nicio variantă 'num' din L14–L18 nu există o cheie egală ca valoare cu r. Nicio pereche de chei nu are aceeași valoare ✔.
- **Video, scena 7.** 2/3 · 5/4: se simplifică 2 cu 4 (rămân 1 și 2), deci (1·5)/(3·2) = 5/6. Vocea corespunde cu ecranul ✔.
- **Video, scena 6.** „c ≠ 0” apare pe ecran ✔.
- **Restul video-ului și activitatea** au fost verificate în runda 1 ✔.

## Condiții și cazuri particulare
- Numitorul 0 e respins și la 'num' cu `fr`, scris ca fracție ✔.
- Un numitor sau numărător zecimal (de exemplu „1,5/3”) nu trece de expresia regulată și primește „Scrie un număr”. E acceptabil la clasa a V-a.
- La ex. 5, răspunsurile sunt naturale și împărțirile se fac exact ✔.

## Suma 1/2 + 1/4 (întrebarea clipului 012)
Nu apare în `lectie.mjs`, în `18.html` și nici în vocea sau imaginea video-ului. Singura apariție e nota de producție din `video.md` („Fără 1/2 + 1/4”) ✔.

## Răspunsul la întrebarea de final
3/5 : 3/10 = 3/5 · 10/3. Se simplifică 3 cu 3 și 5 cu 10, deci (1·2)/(1·1) = **2**. Răspunsul e unic și nu apare pe ecran.

## Ambiguități și riscuri (observații, nu blochează)
- La ex. 4.1, răspunsul corect 5/4 apare în video ca fracția răsturnată (2/3 · 5/4). Un elev l-ar putea scrie din memorie și ar nimeri răspunsul corect. Nu e o eroare.
- Scena 6 („de aceea împărțirea devine înmulțire”) generalizează pornind de la un singur exemplu. Răspunsul pregătit: împărțirea e operația inversă înmulțirii, iar (a/b · d/c) · c/d = a/b.
- În L14–L16, o fracție scrisă în câmpul numeric primește „Scrie un număr” în loc de un diagnostic. Așa era și înainte de lecția 18, și nu e un mesaj fals.
