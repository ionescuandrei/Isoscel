# Audit matematic: −3² și (−3)²: dau același rezultat? (versiunea scriptului: runda 1)
VERDICT: APROBAT

## Calcule verificate
- (−3)² = (−3) · (−3) = 9 ✔ (`node -e "console.log((-3)**2, (-3)*(-3))"` → 9 9)
- −3² = −(3 · 3) = −(9) = −9 ✔ (`node -e "console.log(-(3**2), -(3*3))"` → -9 -9). Pașii din scena 6 („întâi puterea: 3 ori 3 fac 9, apoi minusul din față: minus 9”) și rândul „= −(3 · 3)” → „= −9” sunt corecți și în ordinea corectă.
- Comparația: 9 ≠ −9; (−3)² = 9 > 0, −3² = −9 < 0 ✔ (scena 7 spune corect „unul pozitiv, unul negativ. Nu sunt egale”).
- Întrebarea de final: −2⁴ = −(2 · 2 · 2 · 2) = −16; pentru contrast (−2)⁴ = 16 ✔ (`node -e "console.log(-(2**4), (-2)**4)"` → -16 16).
- Bugetul: caracterele rostite pe fiecare scenă (98, 55, 48, 70, 59, 73, 67, 101, 62) însumează 633 + 8 spații = 641 ≤ 720; 641/14 = 45,8 s ✔. Timpii cumulați ai scenelor corespund (diferențe de ≤0,1 s din spațiile dintre scene); scena 9 se încheie la 46,8 s = 45,8 s + ~1 s final ✔. Am verificat cu un script `node -e` care calculează lungimea fiecărei fraze și timpii cumulați la 14 car./s.
- Notația: în script, toate semnele minus din expresii sunt U+2212 („−”), înmulțirea e „·”, exponenții sunt indici superiori (², ⁴). Pe ecran nu apar „×”, „*” sau „^” (singurele apariții ale lui „*” și „^” sunt în nota pentru Agentul 3, care spune tocmai că nu se folosesc) ✔.

## Condiții și cazuri particulare
- Convenția: în manualele românești de clasa a 6-a, ridicarea la putere are prioritate față de semnul „−” din față, deci −aⁿ = −(aⁿ), iar (−a)ⁿ are baza −a. Scriptul o aplică corect în scenele 5–6 și în CTA.
- Regula din scena 8 („Exponentul se aplică doar bazei din fața lui. Minusul intră în bază doar dacă e în paranteză.”) este o condiție necesară, nu suficientă. E adevărată în cazurile la care m-am uitat: (−3)² (minusul e în paranteză și intră în bază), −3² și −(3)² (minusul e în afara parantezei și nu intră în bază), 5 − 3² (minusul e scădere și nu intră în bază), −(−3)² (intră doar minusul din paranteză). Nu generalizează după paritatea exponentului, nu vorbește despre orice bază și nu afirmă niciun rezultat pentru exponent impar ✔.
- Exponentul par (2, apoi 4 în CTA) e ales corect: numai cu exponent par cele două citiri dau rezultate diferite (cu exponent impar, de exemplu −2³ = (−2)³ = −8). Scriptul nu face nicio afirmație despre exponentul impar, deci n-are ce fi greșit acolo.
- „Minus ori minus dă plus” (scena 4) e regula semnelor la înmulțire (produsul a două numere întregi negative este pozitiv), spusă simplu; „− · − = +” de pe ecran este exact forma mnemotehnică din manuale. Valoarea 9 vine din 3 · 3, iar semnul din regulă. Acceptabil ✔.
- CTA: −2⁴ se rezolvă cu exact regula din clip (baza e 2, minusul nu e în paranteză). Scena 9 nu încercuiește baza, nu arată pași și niciun număr după „=”, iar nicio frază nu sugerează 16 ✔.
- Fără afirmații despre calculator sau aplicații și fără exagerări de tipul „toată lumea greșește” ✔.
- Consecvența: valorile 9 și −9 sunt aceleași în voiceover, în „Ce se vede”, în nota pentru Agentul 3 și în brief. Textul regulii din scena 8 este identic cu cel din brief ✔.

## Ambiguități și riscuri în comentarii
- „«Minus trei la pătrat» înseamnă (−3)², așa vorbim toți.” → În vorbirea curentă rostirea e într-adevăr ambiguă. Clipul fixează convenția din prima scenă: „minus 3 la pătrat” se pune lângă −3², iar „paranteză, minus 3, închis paranteza, la pătrat” lângă (−3)², și ecranul le arată pe amândouă. Ce contează e expresia scrisă. Răspuns pregătit: „Scris, −3² are baza 3 (puterea se face înaintea minusului din față), deci −3² = −9. Dacă vrei −3 ca bază, se scriu paranteze: (−3)² = 9.” Rostirea celor două expresii se distinge clar ✔.
- CTA „minus 2 la puterea a patra” are același risc: cine doar ascultă poate înțelege (−2)⁴ și răspunde 16. Ecranul arată „−2⁴ = ?”, iar tiparul rostirii e cel folosit pentru −3², deci răspunsul corect e unic: −16. Răspuns pregătit pentru cei care scriu 16: „16 este (−2)⁴. Fără paranteze, baza e 2: −2⁴ = −(2 · 2 · 2 · 2) = −16.” Probabil asta e chiar dezbaterea care aduce comentarii.
- „«Minus ori minus dă plus» nu e matematică riguroasă.” → Este regula semnelor la înmulțire, formulată ca în manualele de clasa a 6-a: (−) · (−) = (+).
- „Și dacă scriu (−3 + 5)²? Minusul e în paranteză, dar baza nu e −3.” → Regula spune „doar dacă”, adică e o condiție necesară. Aici baza e toată paranteza (2), iar minusul face parte din ea. Regula rămâne adevărată.
- „Pe calculatorul meu −3² dă 9.” → Clipul nu spune nimic despre calculatoare. Răspuns: unele calculatoare și aplicații interpretează diferit ce tastezi; în manual, convenția e −3² = −9.
- TTS (risc pentru Agentul 8, nu eroare de script): voiceover-ul conține doar cifrele 3, 9, 2 și cuvinte, fără „−”, „²”, „⁴” sau paranteze, deci vocea nu are simboluri de citit. Dacă s-ar trimite la TTS textul de pe ecran sau titlul („−3² și (−3)²”), vocea ar putea citi „trei doi”, ar putea sări peste „−” sau ar putea citi „cratimă”, iar diferența dintre expresii s-ar pierde. Recomandare: în `voce-text.json` numerele scrise în litere, exact ca în „Calculul bugetului” („minus trei”, „nouă”, „minus nouă”, „minus doi la puterea a patra”). Așa nu rămâne nicio cifră pe care TTS-ul s-o poată acorda greșit, de exemplu „doi” față de „două”.

## Observații (stil, nu motiv de respingere)
- „închis paranteza” e forma colocvială de dictare. E înțeleasă, dar „închidem paranteza” sau „paranteza se închide” ar suna mai îngrijit. Decizia e a scenaristului.
- Scena 2: cele două „?” gri puse în „−3²” în locul parantezelor pot fi citite ca „aici lipsește ceva”. Merge, dar designerul să le facă mici și scurte, ca să nu pară parte din expresie.
- Scena 8: „bazei din fața lui” înseamnă baza scrisă imediat la stânga exponentului. E corect. Varianta „bazei scrise chiar lângă el” ar fi mai concretă, dar nu e obligatorie.

## Răspunsul la întrebarea de final
−2⁴ = −16. Baza este 2 (minusul nu e în paranteză), deci întâi 2⁴ = 2 · 2 · 2 · 2 = 16, apoi opusul: −16. Răspunsul e unic după convenția din manuale. Răspunsul 16 ar corespunde lui (−2)⁴.
