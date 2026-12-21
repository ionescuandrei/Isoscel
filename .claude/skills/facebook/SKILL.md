---
name: facebook
description: Orchestratorul paginii de Facebook Isoscel. Programează sau publică un clip ca Reel cu copertă prin Agentul 10, pregătește postări cu imagine pentru părinți, verifică ce e public și programat pe pagină și ține la zi textele de profil. Folosește-l când utilizatorul spune „programează 011 pe Facebook”, „publică… pe Facebook”, „verifică Facebookul”, „fă o postare pe Facebook”, „pune coperta pe Facebook”, „personalizează Facebookul” sau „/facebook”.
argument-hint: <clip> [ora] | postare <subiect> | verifică | profil [ce se schimbă]
---

# Orchestrator: pagina de Facebook

Argumentele primite: `$ARGUMENTS`

Comenzile se rulează din rădăcina proiectului. Fără argumente: rulezi Modul C și spui ce clipuri cu `QA: TRECUT` nu sunt încă pe pagină. Publicul de aici sunt mai ales **părinții**.

## Ce se poate și ce nu
- **Prin API, după acordul utilizatorului:** Reels publicate sau programate (programarea o ține Meta, laptopul poate fi oprit), copertele lor, postări cu imagine.
- **Doar din Facebook, de către utilizator:** prezentarea, site-ul, numele de utilizator, butonul, poza, coperta paginii, fixarea unei postări. Dai textul gata de lipit și nu spui că le-ai schimbat.
- `.env`, `.meta-client.json` și `.meta-token.json` nu se afișează.

## Mod A: un clip („programează 011 mâine la 12”)
1. **Porțile.** Linia 2 din `05-qa-video.md` e `QA: TRECUT`. Rulezi `node recorder/stare-canale.mjs facebook` și cauți clipul și după titlu: poate a fost publicat de pe telefon.
2. **Coperta.** Dacă lipsește `site/coperte/NNN.jpg`, o faci după pasul 2 din Modul A al skill-ului `instagram`. Pentru Facebook nu e nevoie de deploy.
3. **Textul.** Implicit, varianta recomandată din `04-distributie.md`. Dacă există o variantă pentru părinți („Verifică dacă al tău știe…”, „Întreabă-ți copilul…”), o propui cu `--varianta N`.
4. **Publicarea, doar la cerere.** Pornești `publicare-meta` (Agentul 10) cu dosarul, ora și `--doar facebook`. Dacă utilizatorul vrea și Instagramul, treci întâi prin Modul A al skill-ului `instagram`.
5. Dacă apare `ATENȚIE: coperta Facebook nu s-a pus`: `node recorder/meta.mjs clipuri/<clip> --coperta`. Comanda merge și pe Reels-uri mai vechi care au id-ul în `export/meta.json`.

## Mod B: o postare cu imagine
1. Subiecte potrivite: o fișă nouă, cum folosesc părinții clipurile, structura examenului (doar faptele din `serii/en-clasa-8.md`).
2. Imaginea, 1080x1350, se face în `recorder/instagram.mjs`, după modelul `FACEBOOK`, în `facebook/<slug>.png`. Te uiți la ea înainte s-o arăți.
3. Dacă imaginea sau textul conține un exercițiu ori un rezultat nou, trece întâi pe la `auditor-matematic`.
4. Arăți imaginea și textul întreg și ceri acordul. O postare publică nu se face din proprie inițiativă.
5. Pui textul în `facebook/<slug>.txt` și rulezi `node recorder/postare-facebook.mjs facebook/<slug>.png facebook/<slug>.txt` (simulare). După acord, aceeași comandă cu `--publica`. Scriptul refuză o postare cu un text deja publicat.
6. Notezi textul, data și linkul în `facebook/profil.md`.

## Mod C: verifică
1. `node recorder/stare-canale.mjs facebook`: Reels-urile publice și programate, plus problemele găsite.
2. Propui rezolvarea și aștepți acordul. Nu ștergi nimic de pe pagină.
3. Cifre: `node recorder/statistici.mjs --doar facebook`. Comentarii: `recorder/comentarii.mjs`, cu aprobarea fiecărui răspuns.

## Mod D: profilul
Sursa e `facebook/profil.md`. Schimbi acolo, apoi dai în chat doar ce s-a schimbat. Fără promisiuni despre note și fără cifre inventate.

## Lecții
- 21.12.2026: la schimbarea descrierii Reel-ului 010, API-ul a răspuns cu eroare, dar textul apărea schimbat la recitire. Rezultatul se confirmă prin recitire, nu doar din răspunsul API-ului.
