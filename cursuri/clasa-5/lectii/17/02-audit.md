# Audit matematic: Lecția 17, Adunarea și scăderea fracțiilor (runda 3, 2026-12-22)
VERDICT: APROBAT

## Runda 3: verificarea corecturii din runda 2
Am verificat doar ce s-a schimbat de la runda 2. Restul raportului din runda 2, rezumat mai jos, rămâne valabil.

### Activitatea „Adună pe bandă” (`pagini/lectie.js`, blocul `suma`, r. 70–71)
- Codul: `g = cmmdc(S, L)`, iar dacă `g > 1 && S !== L`, textul adaugă „= (S/g)/(L/g)”. Fracția rezultată e ireductibilă, pentru că se împarte la c.m.m.d.c. ✔
- Am verificat toate cele 36 de perechi, reproducând logica din `lectie.js` cu `node -e "…"`: 11 perechi primesc simplificarea, iar 0 au probleme. Valoarea simplificată e egală cu a/b + c/d în toate cazurile, fracția finală e ireductibilă și nu apare niciodată un numitor 1 cu S ≠ L. Cazurile:
  - 1/2 + 1/6 = 4/6 = 2/3;
  - 1/3 + 1/6 = 3/6 = 1/2 (starea de pornire);
  - 1/6 + 1/6 = 2/6 = 1/3;
  - 1/2 + 5/6 = 8/6 = 4/3: mai mult decât un întreg;
  - 2/3 + 5/6 = 9/6 = 3/2: mai mult…;
  - 5/6 + 5/6 = 10/6 = 5/3: mai mult…;
  - 3/4 + 3/4 = 6/4 = 3/2: mai mult…;
  - perechile în ordine inversă ✔.
- Suma egală cu L nu primește o simplificare în plus și rămâne „2/2 = 1: un întreg”, „3/3 = 1”, „6/6 = 1” ✔. Sumele ireductibile (de exemplu 5/4, 7/6, 13/12, 19/12) rămân neschimbate ✔.
- Nicio pereche nu dă 1/2 + 1/4 sau suma 3/4 ✔. Opțiunile nu s-au schimbat.

### Animația, scena 7
- 2/6 din calcul are acum culoarea `C.soft` (gri), la fel ca cele 2 părți scoase de pe bandă ✔. Numerele nu s-au schimbat: 5/6 − 1/3 = 5/6 − 2/6, bara de 6 părți (3 rămân, 2 scoase), = 3/6 = 1/2 ✔. Textul `vo` e identic cu `video.md`.
- Planșa QA (`export/qa`) e încă cea veche. O reface Agentul 7 la randare; e o poartă separată, nu ține de audit.

## Rezumat runda 2 (rămâne valabil)
- Dialogul propriu (1/3 + 1/6, greșeala 2/9 < 1/3) e corect, iar dialogul din caiet (sfertul și jumătatea) nu mai apare în `pagini/17.html`.
- Ex. 4.1: 5/6 − 2/9 = 15/18 − 4/18 = 11/18; '3/3' și '3/18' sunt bine diagnosticate.
- Video, scena 7: „…adică trei șesimi, adică o jumătate”, iar pe ecran 3/6 = 1/2.
- Animația corespunde cu `video.md`: barele 7 (3 + 2), 12 (4 + 3), 6 (5, din care se scot 2); multiplii nenuli în scena 5.
- Toate cele 10 variante de exerciții: `ok` = `true`, răspunsuri ireductibile, diagnosticele `w` reproduc greșeala descrisă, iar mesajele e și SIMPLU sunt adevărate pentru orice echivalentă.
- Terminologia (c.m.m.m.c., numitor comun, amplificare), pronunția („doisprezecimi”, „șesimi”, „cincisprezecimi”) și acordurile sunt corecte.

## Condiții și cazuri particulare
- Numitorii sunt nenuli peste tot. Scăderile au rezultat pozitiv. În activitate, x = y e tratat corect, la fel sumele egale cu 1 și cele mai mari decât 1.

## Întrebările deschise ale clipurilor
Suma 1/2 + 1/4 nu apare în lecție, video, animație, pagină sau activitate ✔. Celelalte întrebări deschise (001–011) nu au legătură cu lecția. Caietul PDF conține încă suma 1/4 + 1/2 în dialogul de la lecția 4 și rezolvarea 1/2 + 1/4 = 3/4 la lecția 5. Decizia îi aparține utilizatorului; contează și pentru lecția 18.

## Răspunsul la întrebarea de final (video, scena 8)
4/5 − 1/2 = 8/10 − 5/10 = 3/10, cu c.m.m.m.c.(5, 2) = 10. Răspunsul e unic și ireductibil.

## Ambiguități și riscuri în comentarii
- „Cel mai mic multiplu comun e 0.” → se iau multiplii nenuli, ca pe ecran și în teorie.
- „3/6 nu e rezultat final.” → scena 7 și activitatea simplifică acum.

## Observații (nu blochează)
- Activitatea, la sume mai mari decât 1: ar putea afișa și forma cu întregi (de exemplu 3/2 = 1 1/2), ca în lecția 16. E opțional.
- Scena 6: `video.md` spune „7/12 pe galben”, dar în animație 7/12 nu are marcaj.
- Rămân observațiile mai vechi: ex. 1.1, 4.2 și 5.1 sunt identice cu exercițiile din caietul PDF; parantezele de prisos la ex. 5; ordinea din „Ideea”.
