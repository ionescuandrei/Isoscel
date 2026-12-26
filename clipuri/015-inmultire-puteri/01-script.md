# Script: 2² · 2³ = 2⁶. De ce e greșit?
Versiunea: runda 1 (26.12.2026)
Cuvinte: 74 · Caractere rostite (numerele în litere): 413 · Durată estimată: ~32 s (~29,5 s voce + 0,8 s pauză după scena 3 + ~2 s final)

Notă de durată: bugetul din brief (380–420 de caractere, 28–35 s) înlocuiește ținta de 105–115 cuvinte, ca la 011–014.

## Hook (0–1,1 s)
Voce: De ce e greșit?
Pe ecran: din cadrul 0, complet și foarte mare: „2² · 2³ = 2⁶”. Linia roșie taie „2⁶” până la 0,8 s. Expresia nu se citește cu voce tare.

## Scene
| # | Timp | Nume scenă | Voiceover | Ce se vede |
|---|------|-----------|-----------|------------|
| 1 | 0–1.1 | Hook | De ce e greșit? | „2² · 2³ = 2⁶” din cadrul 0; „2⁶” tăiat cu roșu, apoi gri |
| 2 | 1.1–3.7 | De ce păcălește | Ai înmulțit exponenții. Pare logic. | Expresia urcă; exponenții 2 și 3 devin albaștri. Dedesubt, gri: „2 · 3 = 6”, cu săgeată spre exponentul 6 |
| 3 | 3.7–7.1 (+0,8 s pauză) | Întrebarea timpurie | Tu cât zici că e corect? Scrie, apoi verifică. | „2 · 3 = 6” dispare; apare „2² · 2³ = ?”, cu „?” roșu. Niciun indiciu |
| 4 | 7.9–10.9 | Prima putere | Prima putere are 2 factori: 2 ori 2. | 2² pulsează; dedesubt, în stânga, „2 · 2”, cu acoladă și „2 factori” |
| 5 | 10.9–13.7 | A doua putere | A doua are 3: 2 ori 2 ori 2. | 2³ pulsează; în dreapta, separat, „2 · 2 · 2”, cu acoladă și „3 factori” |
| 6 | 13.7–19.2 | Numărarea | Le înmulțim, deci punem toți factorii la rând: 1, 2, 3, 4, 5. | Acoladele dispar, grupurile se apropie, între ele apare „·”. Sub factori apar pe rând 1, 2, 3, 4, 5, odată cu vocea |
| 7 | 19.2–23.1 | Concluzia | 5 factori, nu 6. Adică 2 la puterea a cincea. | „5 factori”; la „nu 6” pulsează rândul tăiat. La „2 la puterea a cincea”, „?” devine 2⁵, cu marker galben |
| 8 | 23.1–27.4 | Regula | Când înmulțești puteri cu aceeași bază, exponenții se adună. | „2² · 2³ = 2⁵” urcă; dedesubt „2²⁺³ = 2⁵”, apoi „Aceeași bază: exponenții se adună” |
| 9 | 27.4–30.3 (+~2 s final) | Întrebarea finală | Dar asta, cât face? Scrie în comentarii. | Doar „3² · 3 = ?”, foarte mare; la „Scrie”, „Scrie în comentarii” |

## Întrebarea de final (CTA)
Dar asta, cât face? Scrie în comentarii. (Pe ecran: „3² · 3 = ?”. Răspunsul nu se dă.)

## Note de rostire (pentru Agentul 8)
- `voce-text.json` pentru scenele 4–7, cu numerele în litere: „doi factori”, „doi ori doi”, „A doua are trei”, „unu, doi, trei, patru, cinci”, „Cinci factori, nu șase”, „doi la puterea a cincea”.
- `voce-pauze.json`: { "3": 0.8, "9": 1.1 }, ca la 014.
- Caractere pe scenă: 15 + 35 + 46 + 42 + 37 + 76 + 54 + 60 + 40 = 405, plus 8 spații = 413 (numărate cu node).
