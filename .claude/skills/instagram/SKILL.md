---
name: instagram
description: Orchestratorul profilului de Instagram @isoscel.mate. Pregătește un clip (coperta, video-ul pe site, proba fără publicare), îl programează sau îl publică prin Agentul 10, verifică dacă publicările au reușit și ține la zi textele și imaginile profilului (bio, link, Highlights, story-uri). Folosește-l când utilizatorul spune „pregătește 011 pentru Instagram”, „fă coperta pentru…”, „programează 011 pe Instagram”, „a mers publicarea pe Instagram?”, „personalizează Instagramul”, „schimbă bio-ul” sau „/instagram”.
argument-hint: <clip> [ora] | verifică | profil [ce se schimbă]
---

# Orchestrator: Instagram @isoscel.mate

Argumentele primite: `$ARGUMENTS`

Comenzile se rulează din rădăcina proiectului. Fără argumente: rulezi Modul B și spui ce clipuri cu `QA: TRECUT` nu sunt încă pregătite.

## Ce se poate și ce nu
- **Automat:** copertele, story-urile, publicarea Reels-urilor cu copertă.
- **Doar din aplicație, de către utilizator:** numele, bio-ul, link-ul, poza, Highlights, story-urile cu sticker, Reels-urile fixate, textul sau coperta unui Reel deja publicat. Nu spui niciodată că le-ai schimbat: dai textul gata de lipit și calea imaginii.
- `.env`, `.meta-client.json` și `.meta-token.json` nu se citesc și nu se afișează. Totul trece prin `recorder/meta.mjs`.

## Mod A: un clip („pregătește 011”, „programează 011 mâine la 12”)
1. **Porțile.** Linia 2 din `02-audit.md` e `VERDICT: APROBAT`, iar linia 2 din `05-qa-video.md` e `QA: TRECUT`. Altfel te oprești. Dacă `export/meta.json` are deja Instagram `publicat` sau `programat`, spui asta și nu publici din nou.
2. **Coperta.** Dacă lipsește `site/coperte/NNN.jpg`, adaugi un rând în `COPERTE` din `recorder/instagram.mjs`, apoi `node recorder/instagram.mjs NNN`.
   - Numerele, notația și întrebarea se iau din `01-script.md` aprobat. Răspunsul nu apare pe copertă, nici măcar sugerat.
   - `en: 1` (fond negru) doar pentru seria „Tip EN”; restul rămân pe hârtie albă. Titlul: două rânduri scurte, cel mult ~14 caractere pe rând.
   - Conținutul stă între y 310 și 1625, ca să încapă în decupajul 3:4 din grilă.
   - Te uiți la `instagram/coperte/NNN.png` și la `instagram/previzualizare.png`: nimic suprapus, tăiat sau ilizibil la mărimea din grilă. Repari înainte să mergi mai departe.
3. **Video-ul pe site.** `node recorder/meta.mjs clipuri/<clip> --pe-site`. Instagram refuză încărcarea directă de pe laptop, deci ia MP4-ul de la `isoscel.com/video/NNN.mp4`. Dacă clipul nu e public nicăieri, îi spui utilizatorului că va putea fi văzut la adresa asta înainte de publicare.
4. **Urcarea.** `git status --short site`: dacă apar modificări străine de clip (de exemplu o fișă neterminată), întrebi înainte, pentru că deploy-ul publică tot dosarul `site/`. Apoi `npx wrangler deploy`.
5. **Proba**, fără publicare: `node recorder/meta.mjs clipuri/<clip> --proba --doar instagram --acum`. Trebuie să apară `Video Instagram:`, `Coperta Instagram:` și `PROBĂ: Instagram a procesat video-ul`. Dacă apare `ATENȚIE`, `EROARE` sau `Reiau fără copertă`, afli cauza înainte de programare. Mai multe clipuri: probele rulează în paralel.
6. **Publicarea, doar la cerere.** „Pregătește” se oprește aici și întreabă de oră. La „programează” sau „publică”, pornești `publicare-meta` (Agentul 10) cu dosarul clipului, ora și `--doar instagram`, dacă utilizatorul nu a cerut și Facebook. `--acum` doar dacă a spus „acum”.
7. **Raportul:** ora, linkul copertei și amintirea că laptopul trebuie să fie pornit, cu utilizatorul conectat.

## Mod B: verifică
0. `node recorder/stare-canale.mjs instagram`: ce e public pe cont, ce așteaptă și problemele găsite.
1. Sarcinile rămase (PowerShell): `Get-ScheduledTask | Where-Object TaskName -like 'Isoscel Instagram*' | Get-ScheduledTaskInfo | Select-Object TaskName, NextRunTime, LastRunTime, LastTaskResult`.
2. Pentru fiecare clip a cărui oră a trecut: starea din `export/meta.json` și finalul din `export/meta-log.txt`. Reușit înseamnă `INSTAGRAM: publicat: <link>`; o sarcină care a rulat nu e o dovadă.
3. La clipurile programate rulezi `--simulare --din-nou --doar instagram --acum` și cauți `ATENȚIE` sau `Coperta Instagram lipsește`.
4. La un eșec spui mesajul exact din jurnal și propui o oră nouă. Nu republici fără acordul utilizatorului. Înainte de reluare te asiguri că Reel-ul nu a apărut totuși pe cont.
5. Actualizezi rândul din `analiza/jurnal.md` doar cu data și starea confirmate.

## Mod C: profilul
Sursa e `instagram/profil.md`. Schimbi acolo, apoi dai în chat doar ce s-a schimbat, gata de lipit.
- Numele are cel mult 64 de caractere, bio-ul cel mult 150: le numeri, nu le estimezi.
- Fără promisiuni despre note și fără cifre inventate. Despre examen, doar faptele din `serii/en-clasa-8.md`. Fișele numite trebuie să existe pe site.
- Imagini noi pentru Highlights sau story-uri: `HIGHLIGHTS` și `STORIES` din `recorder/instagram.mjs`, apoi `node recorder/instagram.mjs` și verificare cu ochiul. Locul de sub săgeată rămâne gol, pentru stickerul cu link.

## Lecții
- 16.12 și 21.12.2026: `ProcessingFailedError` la încărcarea directă, cu orice token sau codare. Aceleași clipuri au trecut proba prin `video_url`.
- 17 și 18.12.2026: `API access blocked` (cod 200). Cauza nu e cunoscută. Dacă revine, utilizatorul verifică starea aplicației în Meta for Developers.
- Reel-ul 010, publicat de pe telefon, a rămas cu „| Descriere:” în text. La publicarea manuală se dă textul curat, nu linia din `04-distributie.md`.
