# Birou multi-agent: clipuri faceless de matematică (TikTok / YouTube Shorts)

Format: vertical 9:16, 1080x1920, 35–55 secunde. Limba de lucru: română. Public: clasele 5–8 și părinții lor.
Nu se inventează calcule, rezultate sau metrici. Direct, concis, orientat spre execuție.

## Resurse
- Abonament Claude (Claude Code + Artifacts) pe laptop: producția, animația, randarea video.
- ElevenLabs (plan Starter, 30.000 de credite pe lună, licență comercială): vocea. Cheia stă doar în `.env`, pe care niciun agent nu îl citește și nu îl afișează.
- Telefon: publicarea; opțional muzică și efecte în CapCut. Subtitrările sunt deja arse în video.

## Cum se lucrează
Comanda principală este **`/productie`** (orchestratorul din `.claude/skills/productie/`):
- `/productie <subiect>` sau „Rulează departamentul complet pentru <subiect>”: Agenții 1 → 8, cu porțile de mai jos.
- „Doar Agentul 3 și 4 pentru 002-...”: rulează doar acei agenți pe clipul dat.
- „Continuă clipul 002-...”: reia de la etapa neterminată din `stare.md`.
- „Analiză 001-... cu <metrici>”: metricile ajung în jurnal, iar Agentul 6 trage concluzii.
- Subiect vag: Agentul 1 propune 2–3 opțiuni concrete și se cere confirmarea înainte de producție.

Lansarea cap-coadă are comanda **`/lanseaza`** (`.claude/skills/lanseaza/`): „/lanseaza <subiect> miercuri 18:00” (producție, pachetul TikTok în Drive, programare pe YouTube, Instagram și Facebook), „pachet 012”, „statistici” (capturile TikTok din Drive ajung în jurnal). Se oprește de două ori: la subiect și la ascultarea clipului, înainte de programare.

Fișele PDF au comanda **`/fise`** (`.claude/skills/fise/`): „fă fișa pentru <subiect>”, „continuă fișa <slug>”, „corectează fișa <slug>”. Fluxul: Agentul 11 → Agentul 3 (max 3 runde, până la APROBAT) → publicare pe isoscel.com și commit. Pe GitHub se trimite doar la cerere.

Instagramul are comanda **`/instagram`** (`.claude/skills/instagram/`): „pregătește 011 pentru Instagram” (copertă, video pe site, probă), „programează 011 pe Instagram mâine la 12”, „a mers publicarea?”, „schimbă bio-ul”. Publicarea o face tot Agentul 10, doar la cerere.

YouTube are **`/youtube`**, iar Facebook **`/facebook`** (`.claude/skills/`): „programează 010 pe YouTube”, „verifică Facebookul”, „schimbă bannerul”, „fă o postare pe Facebook despre fișe”. Publicarea trece prin Agenții 9 și 10, doar la cerere.

## Agenții (subagenți în `.claude/agents/`)
| # | Agent | Rol | Predă |
|---|---|---|---|
| 1 | `strateg` | Unghi, promisiune, semnal de engagement, serii | `00-brief.md` |
| 2 | `scenarist` | Hook 0–3 s, voiceover cronometrat (105–115 cuvinte) | `01-script.md` |
| 3 | `auditor-matematic` | Verificarea riguroasă a matematicii; poartă obligatorie | `02-audit.md` |
| 4 | `designer-vizual` | Animația 9:16 din șablon, safe zones | `animatie.html` |
| 5 | `post-productie` | Subtitrările (arse automat în video), ghid de montaj, checklist QA | `03-subtitrari.txt`, `03-montaj.md` |
| 6 | `distributie` | Titluri, hashtag-uri, metrici; analiza după publicare | `04-distributie.md` |
| 8 | `voce` | Voiceover ElevenLabs, timpii scenelor după voce; rulează între 4 și 7 | `export/voce/`, `voce-text.json` (corecturi) |
| 7 | `inregistrare` | Randare MP4 automată + QA vizual pe planșă | `export/video-cu-voce.mp4`, `05-qa-video.md` |
| 9 | `publicare-youtube` | Încărcare pe YouTube Shorts, programată; doar la cererea utilizatorului | `export/youtube.json`, rândul din jurnal |
| 10 | `publicare-meta` | Reels pe Instagram și pe pagina de Facebook, programate; doar la cererea utilizatorului | `export/meta.json`, rândurile din jurnal |
| 11 | `autor-fise` | Fișele PDF gratuite (exerciții, rezolvări, capcane), din `sabloane/fisa.html`; auditate tot de Agentul 3 | `fise/<slug>/fisa.html`, `fisa.pdf` |

Rolurile nu se amestecă: fiecare agent scrie doar fișierele lui.

## Fluxul și porțile
```
1 Strateg → 2 Scenarist ⇄ 3 Auditor (max 3 runde, până la VERDICT: APROBAT)
                              ↓
          ┌──────── 4 Designer → 8 Voce → 7 Înregistrare (QA PICAT → înapoi la 4, max 2 runde)
          ├──────── 5 Post-producție      (în paralel cu 4)
          └──────── 6 Distribuție         (în paralel cu 4)
                              ↓
   Orchestratorul: publică Artifact-ul, trimite MP4 + subtitrări pe telefon, adaugă clipul în jurnal
```
- Nimic vizual fără `VERDICT: APROBAT` (linia 2 din `02-audit.md`).
- Nimic livrat fără `QA: TRECUT` (linia 2 din `05-qa-video.md`).
- Publicarea pe YouTube (Agentul 9) se face doar când utilizatorul o cere, pe clipul și la ora cerute: „publică 004 pe YouTube”, „programează 003 mâine la 18”.
- La fel pentru Instagram și Facebook (Agentul 10). Instagram nu are programare în API: scriptul creează o sarcină în Task Scheduler, deci laptopul trebuie să fie pornit la ora aleasă.

## Structura proiectului
```
clipuri/NNN-slug/        un dosar pe clip: 00-brief … 05-qa-video, animatie.html, stare.md, export/
sabloane/animatie.html   motorul animației (player, helperi de geometrie, window.clip); Agentul 4 îl copiază
sabloane/fisa.html       șablonul fișelor PDF (componente + capcane de randare cunoscute); Agentul 11 îl copiază
recorder/record.mjs      randare MP4 cadru cu cadru + planșă QA (node recorder/record.mjs <animatie.html>)
recorder/voce.mjs         voce ElevenLabs (--voci, --text, --scena N, --simulare), apoi record.mjs <animatie.html> --voce
recorder/subtitrari.mjs   subtitrările din 03-subtitrari.txt, sincronizate pe voce și arse în video (+ export/subtitrari.srt)
recorder/youtube.mjs      publicare YouTube (--autorizare o dată; <clip> --simulare; --la "AAAA-LL-ZZ HH:MM" | --privat | --public)
recorder/meta.mjs         publicare Instagram + Facebook (--autorizare o dată; <clip> --simulare; --la "AAAA-LL-ZZ HH:MM" | --acum; --doar instagram|facebook)
recorder/youtube-canal.mjs personalizarea canalului YouTube: banner, descriere, cuvinte-cheie, liste de redare (fără argumente: arată ce s-ar schimba; --aplica, doar la cererea utilizatorului). Clip nou: numărul în LISTE
recorder/postare-facebook.mjs postare cu imagine pe pagina de Facebook (implicit simulare; --publica doar la cererea utilizatorului)
recorder/pachet-tiktok.mjs  textul de lipit pe TikTok + comentariul de fixat (export/tiktok.txt); /lanseaza îl urcă în Drive lângă video
recorder/stare-canale.mjs  ce e public și programat pe YouTube, Facebook și Instagram, cu problemele găsite; doar citește
recorder/statistici.mjs   statisticile YouTube, Instagram, Facebook (fără argumente: tabel; --scrie: în jurnal + analiza/statistici.json; --programeaza: zilnic la 20:00). TikTok: manual
recorder/comentarii.mjs   răspunsuri la comentarii YouTube/Instagram/Facebook, semi-automat: --citeste → Claude propune răspunsuri → --lista → --aproba N|toate → --posteaza. Nimic fără aprobarea utilizatorului
recorder/instagram.mjs     imaginile profilului de Instagram (coperte Reels, Highlights, story-uri) → instagram/; la clip nou: un rând în COPERTE, rulezi cu NNN, apoi npx wrangler deploy; meta.mjs pune coperta și pe Instagram (de pe isoscel.com/coperte/NNN.jpg), și pe Facebook (din site/coperte/). Și video-ul trebuie să fie pe site înainte de ora programată: meta.mjs <clip> --pe-site, apoi deploy Textele de profil: instagram/profil.md
serii/*.md               brief-urile de serie (de exemplu en-clasa-8.md); Agentul 1 le citește înainte de fiecare episod
site/                    site-ul static cu fișele PDF gratuite (https://isoscel.com; adresa veche isoscel.soscel.workers.dev rămâne activă; publicare: npx wrangler deploy; vezi site/README.md)
fise/NNN/fisa.html       sursa unei fișe PDF; node recorder/fisa.mjs <fisa.html> → PDF + previzualizare; poartă: 02-audit.md APROBAT, apoi copie în site/fise/
recorder/site.mjs         adresa site-ului; youtube.mjs și meta.mjs pun linia „Fișe gratuite…” în fiecare descriere
recorder/link-descrieri.mjs  adaugă linia site-ului în descrierile deja încărcate pe YouTube și Facebook (--simulare întâi)
analiza/jurnal.md        metricile clipurilor publicate (le completează utilizatorul)
analiza/capturi-citite.json capturile TikTok din Drive deja trecute în jurnal
analiza/lectii.md        lecții învățate, citite înainte de fiecare clip nou
```
Clipul de referință, complet: `clipuri/001-isoscel-40/`.

## Identitatea vizuală a seriei
Hârtie de matematică, fontul Lexend, cerneală neagră. Roșu = elementul căutat sau principal, albastru = elementele date sau egale, galben = marker pe concluzie, gri = necunoscute.
Zona sigură pe scena 1080x1920: x 120–920, y 230–1280. Sub y 1290 rămân subtitrările și interfața platformei; la y 1464–1540, de la secunda 4, `record.mjs --voce` pune singur eticheta: „Verifică: isoscel.com/<nr>” dacă există `site/verifica/<nr>.html`, altfel „Test gratuit: isoscel.com/test” (textul e în `recorder/site.mjs`).
De la 026, întrebarea de la finalul clipului are o pagină care verifică răspunsul, dar nu îl afișează din prima: o adaugi în `verifica/intrebari.mjs` (și în `verifica/02-audit.md`), rulezi `node verifica/genereaza.mjs` ÎNAINTE de `record.mjs --voce` și publici site-ul înainte să apară clipul. Cât timp pagina nu e publicată, intrarea are `asteapta: true` și se vede doar cu `node verifica/genereaza.mjs --proba <dosar>`: un fișier în `site/verifica/` pune imediat adresa în descrierile Instagram. Clipurile 001–025 au pagini din 31.12.2026, fără adresă pe ecran.

## Note tehnice
- Animațiile expun `window.clip = { total, scenes:[{s,e,name,vo}], render(i) }` și folosesc doar animații CSS; recorder-ul controlează timpul prin `document.getAnimations()`.
- Pe acest laptop Chrome trebuie pornit cu `--disable-gpu` (altfel captura e de ~15x mai lentă); e setat deja în `record.mjs`.
- Dependențele recorder-ului: `cd recorder && npm install` (puppeteer-core folosește Chrome-ul instalat; ffmpeg vine din `ffmpeg-static`).
