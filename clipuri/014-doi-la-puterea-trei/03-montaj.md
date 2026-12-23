# Montaj: 2³ = 6. De ce e greșit?

## Vocea
Pentru Agentul 8: numerele se trimit la ElevenLabs în litere (în `voce-text.json`), nu în cifre:
- „2” = „doi” (scenele 2, 4, 5, 6, 7, 8; în scena 8 de 4 ori)
- „3” = „trei” (scenele 2, 4, 8); „3 factori” = „trei factori” (scena 5)
- „4” = „patru” (scena 6, „fac patru”)
- „6” = „șase” (scena 7, „nu șase”; scena 8, „Șase e”)
- „8” = „opt”, o singură dată, în scena 7 („face opt”). Nicăieri înainte
- „a treia” e deja în litere: „doi la puterea a treia” (scena 7)
- Expresiile de pe ecran („2³ = 6”, „2³ = ?”, „1⁵ = ?”) NU se citesc. Niciun „doi la trei”, „la cub” sau „unu la cinci”.
- Pauză de 0,8 s după scena 3 (`voce-pauze.json`: { "3": 0.8 }); fără liniște la început.

Riscuri de pronunție, de ascultat în `export/video-cu-voce.mp4`:
- „la puterea a treia” (scena 7): rostit întreg și clar, cu „a” audibil, nu „la puterea treia” sau „la putere a treia”; accent pe „TRE-ia”, nu „tre-IA”.
- „exponentul” (scenele 4, 5): rostit complet, „ex-po-NEN-tul”, nu înghițit la final.
- „Doi e baza” și „Șase e doi ori trei”: cele două vocale alăturate să nu se contopească („doie”, „șasee”).
- „Trei, cel mic, e exponentul”: o mică pauză la virgule, ca „cel mic” să sune ca o descriere a lui 3.
- „doi ori doi ori doi” (scena 5) și „doi plus doi plus doi” (scena 8): ritm egal, „ori” nu „or”.
- „fac patru” (scena 6), nu „face patru”; „face opt” (scena 7), nu „fac opt” (așa e în script).
- „înmulțit” (scena 2) cu „ț” clar.

Dacă îți înregistrezi singur vocea:
- Scena 1: începi din prima clipă, mirat, accent pe „**greșit**”. Nu citi expresia.
- Scena 2: „Ai înmulțit 2 cu 3” firesc; „Pare **logic**” cu ton de „da, dar...”.
- Scena 3: întrebarea direct spre spectator, accent pe „**Tu**”; apoi pauză reală (~0,8 s) după „verifică”.
- Scena 4: rar, două propoziții separate; pauze scurte la virgule în „3, cel mic,”.
- Scena 5: accent pe „de **câte ori**” și pe „**ca factor**”; „2 ori 2 ori 2” bătut în ritm, câte un „2” pe fiecare factor apărut.
- Scenele 6–7: accent pe „**încă o dată**”, mică pauză înainte de „face **8**”, apoi „nu **6**” apăsat.
- Scena 9: ton de provocare, fără să sugerezi răspunsul.

## Repere de montaj
Timpii sunt orientativi (din script); vocea îi poate muta. Clipul se poate posta direct; ce urmează e opțional.

| Scena și momentul | Ce se întâmplă | Acțiune în CapCut |
|---|---|---|
| 1 Hook (~0–1,1 s) | „2³ = 6” complet din cadrul 0; linia roșie taie „6” până la 0,8 s | Nimic: fără intro, titlu, tranziție sau efect. E partea testată |
| 2 De ce păcălește (~1,1–3,7 s) | 2 și 3 devin albastre; „2 · 3” gri, săgeată spre „6” tăiat | Fără efect |
| 3 Întrebarea (~3,7–7,9 s, cu pauza) | Apare „2³ = ?”, „?” roșu pulsează | Fără efect. NU tăia pauza de după „verifică”: e timpul de scris răspunsul |
| 4 Baza și exponentul (~7,9–10,8 s) | Etichetele „baza” și „exponentul” | Click discret la fiecare etichetă (opțional) |
| 5 Factorii (~10,8–16,9 s) | „2 · 2 · 2” apare pe rând, cu „1, 2, 3” sub factori | Pop foarte discret la fiecare factor sau niciunul. Nu accelera apariția |
| 6 Calculul (~16,9–20,3 s) | Acoladă peste primii doi factori, „4”, apoi „4 · 2”; încă fără 8 | Fără efect |
| 7 Concluzia (~20,3–23,3 s) | „?” devine „8”; „2³ = 8” cu marker galben; „≠ 6” gri | Ding discret la marker (momentul-cheie). Dacă vocea e mai lungă, Freeze la finalul scenei |
| 8 Contrastul (~23,3–26,9 s) | „6 = 2 · 3 = 2 + 2 + 2” gri, sub concluzie | Fără efect |
| 9 Întrebarea finală (~26,9–30 s + ~2 s) | „1⁵ = ?” singur pe ecran, „Scrie în comentarii” | Lasă ultimul cadru 1–2 s după voce |

Dacă îți pui propria voce:
- Nu muta începutul: vocea pornește odată cu primul cadru.
- Mai scurtă: tai din coada scenelor 2 sau 8. Mai lungă: Freeze la finalul scenei 7.
- Pauza de după scena 3 rămâne (~0,8 s). În scena 5 potrivește fiecare „2” cu factorul care apare. Totalul rămâne între 28 și 35 s.

## Sunet
- Voce 100%. Reduce noise doar dacă auzi zgomot.
- Muzică 10–15%, calmă, fără versuri, sub clip din primul cadru; nu împinge video-ul mai târziu. Dacă acoperă vocea, o cobori sau o scoți.
- Efecte la cel mult ~40%: click (scena 4, etichete), pop opțional (scena 5, factori), ding (scena 7, marker). Nimic în scenele 1, 3 și 9. Dacă un efect cade peste un cuvânt important, îl scoți.

## Subtitrări
- Sunt arse în video (21 de linii). NU adăuga Auto captions în CapCut și nici subtitrările automate ale platformei: ar apărea de două ori.
- Prima linie, „De ce e greșit?”, apare din primul cadru, odată cu vocea.
- Cifra 8 apare în subtitrări doar în scena 7: „face 8, nu 6.”. Verifică să nu apară mai devreme (nici în scena 6, la „2 ori 2 fac 4.”).
- Verifică numerele: „Ai înmulțit 2 cu 3.”, „2 e baza.”, „3, cel mic,”, „3 factori”, „2 ori 2 ori 2.”, „2 ori 2 fac 4.”, „Și încă o dată ori 2.”, „2 la puterea a treia”, „6 e 2 ori 3,”, „adică 2 plus 2 plus 2.”.
- Fără exponenți sau simboluri în subtitrări (nici „2³”, nici „1⁵”); „a treia” e în litere.
- Cea mai lungă linie are 24 de caractere: „Tu cât zici că e corect?”. Verifică să stea pe un rând.

## Checklist QA înainte de publicare
- [ ] Cadrul 0: „2³ = 6” complet vizibil, exponentul 3 clar ridicat (nu se citește „23”); fără ecran gol, fade-in, titlu sau intro
- [ ] La 0,8 s linia roșie taie complet „6”; „De ce e greșit?” se termină sub 2 s
- [ ] „2³ = ?” apare pe la ~4 s, iar după „verifică” rămân ~0,8 s de pauză; 8 nu apare nicăieri (voce, ecran, subtitrări) înainte de scena 7
- [ ] Fără sunet se înțelege: etichetele „baza” și „exponentul”, „2 · 2 · 2” cu „1, 2, 3” sub factori, apoi „2³ = 8” cu marker galben, o singură concluzie mare
- [ ] Contrastul din scena 8 („2 · 2 · 2 = 8” deasupra, „2 · 3 = 2 + 2 + 2” dedesubt) se citește pe telefon; subtitrările nu acoperă desenul și nu apar de două ori
- [ ] Vocea spune „doi la puterea a treia” clar, fără „la cub” și fără să citească expresiile; durata între 28 și 35 s (estimat ~32 s)
- [ ] Răspunsul la „1⁵ = ?” nu apare nicăieri: nici în voce, pe ecran, în subtitrări, în descriere sau în comentariul fixat
