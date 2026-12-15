# Montaj: Pătratul e dreptunghi?

## Vocea
Vocea vine gata sincronizată în `export/video-cu-voce.mp4` (ElevenLabs). Clipul nu are numere. Ascult-o o dată cap-coadă și verifică:
- „Primul instinct spune nu. Și e greșit.” (scena 1): „nu” să se audă clar, nu înghițit înainte de pauză.
- „scurtează-i” (scena 5): legat, „scurteazăi”, nu „scurtează... i”. „Uită-te” la fel.
- „laturile opuse, paralele? Da.” (scena 6): intonație de întrebare, apoi „Da” sec. La fel la „Un unghi drept? Da.”
- „consecutive” (scena 7): pronunțat întreg, fără silabe sărite.
- „da sau nu” (scena 9): citite ca vorbe, nu literă cu literă.
- „romb”: să nu sune „rom”.

Dacă îți înregistrezi singur vocea:
- Pauză scurtă după „Pătratul este dreptunghi?”, apoi „Și e **greșit**.” sec, cu pauză după.
- Accent pe „Uită-te la **definiție**.”
- Scenele 3–4 (definițiile): mai rar, ca o dictare.
- Scena 6: ritm de bifă, „paralele? (pauză) **Da**. Un unghi drept? (pauză) **Da**.”
- „Deci pătratul **este** dreptunghi.”: accent pe „este”.
- „Acum tu”: pauză, apoi „pătratul e **romb**?” rar.

## Repere de montaj
Timpii sunt orientativi (din script); vocea reală îi poate muta cu 1–2 s.

| Scena și momentul | Ce se întâmplă | Acțiune în CapCut |
|---|---|---|
| 1 Hook (~0–4,6 s) | Întrebarea + pătratul roșu; „NU?” gri, tăiat cu roșu la „greșit” | Începe direct, fără intro. Efect sonor scurt (scratch/swipe) la tăierea „NU?” |
| 2 Principiul (~4,6–8,4 s) | „Nu după desen” tăiat, „După DEFINIȚIE” cu marker galben | Pop discret la markerul galben |
| 3 Dreptunghiul (~8,4–13 s) | Caseta cu definiția + dreptunghiul albastru ABCD, unghi drept în A | Fără efect |
| 4 Paralelogramul (~13–18,5 s) | Săgețile de paralelism pe AB, DC (simple) și AD, BC (duble) | Fără efect; dacă vocea e mai lungă, Freeze aici (cadru static) |
| 5 Transformarea (~18,5–24,6 s) | Dreptunghiul se strânge până devine pătrat roșu | Whoosh discret la începutul strângerii. NU tăia din animație: trebuie să se vadă până la capăt |
| 6 Verificarea (~24,6–31,1 s) | Lista se bifează pe rând | Tick/pop scurt la fiecare bifă (2 bucăți), sincron cu „Da” |
| 7 Concluzia (~31,1–38 s) | „Pătratul ESTE dreptunghi” cu marker galben; AB și BC evidențiate | Pop la markerul galben. Dacă vocea e mai lungă, Freeze pe ultimul cadru aici |
| 8 Invers (~38–42,2 s) | Dreptunghiul lung și îngust, „Nu orice dreptunghi e pătrat” | Fără efect |
| 9 Regula + întrebarea (~42,2–50 s) | Caseta cu regula sus, „Pătratul e romb?”, „Scrie DA sau NU” | Ține ultimul cadru 1–1,5 s după voce. Fără răspuns nicăieri |

Regula generală: vocea mai scurtă → tai din coada scenei 9 (păstrează minimum 1 s după „comentarii”); vocea mai lungă → Freeze pe ultimul cadru al scenei 4 sau 7.

## Sunet
- Voce 100%. Reduce noise doar dacă auzi zgomot (vocea ElevenLabs e de obicei curată).
- Muzică 10–15%, calmă, fără versuri. Fade out în ultimele ~2 s, ca să se audă întrebarea.
- Efecte sonore la ~40%: tăierea „NU?” (scena 1), pop la markerul galben (scenele 2 și 7), whoosh (scena 5), două tick-uri la bife (scena 6). Nimic altceva.

## Subtitrări
- Lipești `03-subtitrari.txt` (34 de linii, o linie = o subtitrare). Alb, bold, contur negru, în banda 67–76% din înălțime.
- Dacă folosești Auto captions, corectează: „scurtează-i” și „Uită-te” cu cratimă; „DA sau NU” cu majuscule (vocea le spune normal).
- Fără două puncte, intenționat: „Verificăm definiția”, „Un caz particular”, „Regula”, „Acum tu”. „Regula” stă singură pe linie, intenționat.
- Linia „laturile opuse, paralele? Da.” e lungă: verifică să nu treacă pe două rânduri; dacă trece, micșorează fontul pe toate liniile, nu doar pe ea.
- Scenele 5 și 8 au figuri late: verifică să nu fie acoperite de subtitrare.

## Checklist QA înainte de publicare
- [ ] Fără sunet se înțelege: „NU?” tăiat, „După DEFINIȚIE”, cele două bife și „Pătratul ESTE dreptunghi”
- [ ] Transformarea din scena 5 se vede întreagă (dreptunghi → pătrat), netăiată
- [ ] Subtitrările nu acoperă figurile și nici caseta cu regula din scena 9
- [ ] Subtitrările spun „laturile lungi” / „cele scurte” (plural), ca vocea
- [ ] Bifele din scena 6 apar pe „Da”, nu înainte
- [ ] Răspunsul la „Pătratul e romb?” nu apare nicăieri (nici în descriere, nici în comentariul fixat)
- [ ] Durata ≤ 55 s (estimat ~50 s)
