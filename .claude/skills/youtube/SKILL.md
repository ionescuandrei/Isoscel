---
name: youtube
description: Orchestratorul canalului de YouTube Isoscel. Programează sau publică un clip ca Short prin Agentul 9 și îl pune în lista de redare, verifică ce e public, programat, dublat sau fără titlu pe canal și ține la zi bannerul, descrierea, cuvintele-cheie și listele de redare. Folosește-l când utilizatorul spune „programează 010 pe YouTube”, „publică… pe YouTube”, „verifică YouTube-ul”, „personalizează YouTube-ul”, „schimbă bannerul”, „schimbă descrierea canalului”, „pune clipul în listă” sau „/youtube”.
argument-hint: <clip> [ora] | verifică | canal [ce se schimbă]
---

# Orchestrator: canalul de YouTube

Argumentele primite: `$ARGUMENTS`

Comenzile se rulează din rădăcina proiectului. Fără argumente: rulezi Modul B și spui ce clipuri cu `QA: TRECUT` nu sunt încă încărcate.

## Ce se poate și ce nu
- **Prin API, după acordul utilizatorului:** încărcarea și programarea, titlul și descrierea unui clip, vizibilitatea, bannerul, descrierea canalului, țara, limba, cuvintele-cheie, listele de redare și secțiunile.
- **Doar din YouTube Studio, de către utilizator:** numele, identificatorul (@), poza, link-urile de pe profil, comentariul fixat. Dai textul gata de lipit și nu spui că le-ai schimbat.
- `.env`, `.youtube-client.json` și `.youtube-token.json` nu se afișează. Folosești scripturile din `recorder/`.

## Mod A: un clip („programează 010 mâine la 12”)
1. **Porțile.** Linia 2 din `05-qa-video.md` e `QA: TRECUT`. Rulezi `node recorder/stare-canale.mjs youtube` și cauți clipul **după titlu**, nu doar după `export/youtube.json`: poate a fost încărcat de pe telefon. Dacă există deja, spui asta și întrebi.
2. **Publicarea, doar la cerere.** Fără oră, o ceri. Pornești `publicare-youtube` (Agentul 9) cu dosarul clipului și ora. „Public acum” doar dacă utilizatorul a spus-o.
3. **Lista de redare.** Adaugi numărul clipului în lista potrivită din `LISTE` (`recorder/youtube-canal.mjs`) și rulezi scriptul fără argumente. Dacă arată doar adăugarea clipului, rulezi cu `--aplica`. Dacă apar și alte diferențe (cineva a schimbat descrierea din Studio), întrebi înainte: `--aplica` rescrie și bannerul, și descrierea.
4. **Raportul:** linkul, ora și comentariul de fixat din `04-distributie.md`.

## Mod B: verifică
1. `node recorder/stare-canale.mjs youtube`: clipurile publice, programate și private, plus problemele (titlu care e doar o dată, titluri dublate, trimiterea la fișe lipsă, ore trecute).
2. Un clip fără număr (`?`) nu a fost încărcat de script. Îl identifici după titlu sau miniatură înainte să propui ceva: „14 decembrie 2026” era clipul 004.
3. Propui câte o rezolvare pentru fiecare problemă și aștepți acordul. La dubluri: păstrezi clipul cu mai multe vizualizări și comentarii, iar pe celălalt propui să-l treci pe **privat**. Nu ștergi nimic de pe canal.
4. Linia site-ului lipsă: `node recorder/link-descrieri.mjs --simulare`, apoi fără `--simulare`, după acord. Scriptul completează și Facebookul.
5. Cifre: `node recorder/statistici.mjs --doar youtube`. Comentarii: `recorder/comentarii.mjs`, cu aprobarea fiecărui răspuns.

## Mod C: canalul
Sursa e `recorder/youtube-canal.mjs`: `DESCRIERE` (maximum 1000 de caractere), `CUVINTE`, `LISTE`, funcția `banner()`.
1. Modifici, apoi rulezi fără argumente: face bannerul și arată diferențele, fără să schimbe canalul.
2. Te uiți la `youtube/banner.png` și la `youtube/banner-telefon.png`. Tot textul trebuie să încapă în x 507–2053, y 508–932.
3. Arăți ce se schimbă și ceri acordul. Apoi `--aplica` și încă o rulare fără argumente, ca verificare.
- Setările și bannerul dinainte de prima personalizare sunt în `youtube/setari-vechi.json` și `youtube/banner-vechi.png`.
- Fără promisiuni despre note. Despre examen, doar faptele din `serii/en-clasa-8.md`.
