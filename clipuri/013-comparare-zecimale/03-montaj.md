# Montaj: 0,45 > 0,5. De ce e greșit?

## Vocea
Pentru Agentul 8: numerele se trimit la ElevenLabs în litere (în `voce-text.json`), nu în cifre:
- „45” = „patruzeci și cinci” (scena 2); „45 de sutimi” = „patruzeci și cinci de sutimi” (scena 5)
- „5” = „cinci” (scena 2, „decât 5”); „Cu 5 mai puține” = „Cu cinci mai puține” (scena 5)
- „5 zecimi” = „cinci zecimi” (scenele 4 și 6, de 2 ori)
- „50 de sutimi” = „cincizeci de sutimi” (scena 4)
- Numerele zecimale de pe ecran (0,45; 0,5; 0,50; 0,6; 0,61) NU apar în voce. Niciun „zero virgulă”.

Vocea și subtitrările vor fi deja în `export/video-cu-voce.mp4`. Ascult-o o dată cap-coadă și verifică:
- „De ce e greșit?” pornește imediat, fără liniște înainte, și se termină sub 2 s. Expresia de pe ecran NU se citește.
- „patruzeci și cinci”, nu „patru cinci” (scenele 2 și 5).
- „cinci zecimi”, clar, nu „cinci zeci” sau „cincizeci” (scenele 4 și 6).
- „cincizeci de sutimi” față de „patruzeci și cinci de sutimi”: se aude diferența (scenele 4–5).
- „zecimalelor” rostit complet, nu înghițit la final (scena 3).
- „zecimi” și „zecimale” nu se confundă (scenele 3, 4, 6).

Dacă îți înregistrezi singur vocea:
- Scena 1: începe din prima clipă, mirat, accent pe „**greșit**”. Nu citi expresia.
- Scena 2: „45 e mai mare decât 5” firesc, ca o evidență; pauză mică, apoi „**Dar** după virgulă nu merge așa”.
- Scena 3: rar pe „la dreapta **zecimalelor**”; „Valoarea **nu** se schimbă” sigur.
- Scenele 4–5: ritm egal pe „50 de sutimi” / „45 de sutimi”, accent pe „cu **5** mai puține”.
- Scena 6: accent pe „mai **mult**”; regula clar, pe „**tot atâtea** zecimale”; pauză scurtă înainte de „Apoi compari”.
- Scena 7: ton de provocare, fără să sugerezi răspunsul.

## Repere de montaj
Timpii sunt orientativi (din script); vocea îi poate muta. Clipul se poate posta direct; ce urmează e opțional.

| Scena și momentul | Ce se întâmplă | Acțiune în CapCut |
|---|---|---|
| 1 Hook (~0–1,1 s) | „0,45 > 0,5” complet din cadrul 0; linia roșie taie comparația până la 0,8 s | Nimic: fără intro, titlu, tranziție sau efect. E partea testată |
| 2 De ce păcălește (~1,1–6,4 s) | „45” și „5” încercuite gri, „45 > 5” mic, gri; virgulele pulsează roșu | Fără efect |
| 3 Zeroul (~6,4–10,9 s) | Zeroul albastru vine după 5: „0,50”; apoi „0,5 = 0,50” | Click discret când zeroul se lipește. Nu tăia |
| 4 Grila stângă (~10,9–13,6 s) | Grila 10 x 10, 5 coloane roșii, „50/100” | Fără efect. Nu accelera colorarea |
| 5 Grila dreaptă (~13,6–17,3 s) | A doua grilă, 45 de pătrățele gri, „45/100”; contur roșu pe cele 5 goale | Pop discret la conturul roșu („Cu 5 mai puține”) |
| 6 Concluzia (~17,3–25 s) | „0,5 > 0,45” cu marker galben; „0,50 > 0,45”, zecimalele subliniate | Ding discret la markerul galben (momentul-cheie). Dacă vocea e mai lungă, Freeze la finalul scenei |
| 7 Întrebarea finală (~25–31 s) | „Care e mai mare: 0,6 sau 0,61?” singur pe ecran, „?” roșu | Lasă ultimul cadru 1–2 s după voce |

Dacă îți pui propria voce:
- Nu muta începutul: vocea pornește odată cu primul cadru.
- Mai scurtă: tai din coada scenelor 2 sau 3. Mai lungă: Freeze la finalul scenei 6.
- În scenele 4–5 potrivește vocea după colorarea grilelor. Totalul rămâne între 25 și 35 s.

## Sunet
- Voce 100%. Reduce noise doar dacă auzi zgomot.
- Muzică 10–15%, calmă, fără versuri, sub clip din primul cadru; nu împinge video-ul mai târziu. Dacă acoperă vocea, o cobori sau o scoți.
- Efecte la cel mult ~40%: click (scena 3, zeroul), pop (scena 5, conturul roșu), ding (scena 6, marker). Nimic în scenele 1 și 7. Dacă un efect cade peste un cuvânt important, îl scoți.

## Subtitrări
- Vor fi arse în video (20 de linii). NU adăuga Auto captions în CapCut și nici subtitrările automate ale platformei: ar apărea de două ori.
- Prima linie, „De ce e greșit?”, apare din primul cadru, odată cu vocea.
- Verifică numerele: „45 e mai mare decât 5.” (scena 2), „5 zecimi sunt”, „50 de sutimi.” (scena 4), „45 de sutimi.”, „Cu 5 mai puține.” (scena 5), „5 zecimi înseamnă” (scena 6).
- Subtitrările nu conțin numere zecimale; nici nu trebuie să apară „0,6” sau „0,61” în ele.
- Cea mai lungă linie are 23 de caractere: „la dreapta zecimalelor.” și „Valoarea nu se schimbă.”. Verifică să stea pe un rând.

## Checklist QA înainte de publicare
- [ ] Cadrul 0: „0,45 > 0,5” complet vizibil, virgulele și „>” clare; fără ecran gol, fade-in, titlu sau intro
- [ ] La 0,8 s, linia roșie taie complet comparația; „De ce e greșit?” se termină sub 2 s
- [ ] Zeroul din scena 3 apare după cifra 5 („0,50”), nu între virgulă și 5
- [ ] Fără sunet se înțelege: grila stângă are exact 5 coloane roșii (50), cea dreaptă 45 de pătrățele gri, 5 goale cu contur roșu; „0,5 > 0,45” cu marker galben
- [ ] Virgulele se văd pe telefon în toate numerele; subtitrările nu acoperă grilele și nu apar de două ori
- [ ] Vocea spune „cinci zecimi” și „patruzeci și cinci”, fără „zero virgulă”; durata între 25 și 35 s (estimat ~31 s)
- [ ] Răspunsul la „0,6 sau 0,61” nu apare nicăieri: nici în voce, pe ecran, în subtitrări, în descriere sau în comentariul fixat
