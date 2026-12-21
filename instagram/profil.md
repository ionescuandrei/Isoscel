# Profilul de Instagram @isoscel.mate

Imaginile se refac cu `node recorder/instagram.mjs`. API-ul Instagram nu poate schimba bio-ul, link-ul sau Highlights: se pun din aplicație.

## Editează profilul
- **Nume** (apare în căutare):
```
Isoscel | Matematică clasele 5–8
```
- **Bio:**
```
📐 Matematică pe înțeles, în 50 de secunde
🎯 Clasele 5–8 și Evaluarea Națională
📄 Fișe gratuite cu rezolvări 👇
```
- **Link:** `https://isoscel.com`, titlul „Fișe gratuite cu rezolvări”
- **Categorie:** Educație
- **Poza:** rămâne logoul (`clipuri/isoscel.png`).

## Highlights (în ordinea asta, de la stânga)
Cel creat ultimul apare primul, deci se creează în ordine inversă: Părinți, Capcane, EN 2027, Fișe.

| Nume | Copertă | Ce pui în el |
|---|---|---|
| Fișe | `highlights/fise.png` | `stories/fise.png` + sticker cu link: `https://isoscel.com`, sub săgeată |
| EN 2027 | `highlights/en-2027.png` | `stories/en-2027.png`, apoi Reels-urile „Tip EN” distribuite în story |
| Capcane | `highlights/capcane.png` | Reels-urile „Capcane” distribuite în story (primul: 010) |
| Părinți | `highlights/parinti.png` | `stories/parinti.png` + sticker cu link: `https://isoscel.com`, sub săgeată |

## Copertele Reels
`coperte/NNN.png`, câte una pe clip. Fond alb = Capcane, fond negru = Tip EN.
Reels-urile publicate cu `recorder/meta.mjs` își iau coperta singure, de pe `isoscel.com/coperte/NNN.jpg`.
La cele publicate de pe telefon (010) se pune manual: Reel → ⋯ → Editează → Copertă → adaugă din galerie.

## Fixate sus în grilă (maximum 3)
După ce apar toate: 004 (cel mai văzut pe TikTok), 007 (seria EN), 001 (triunghiul isoscel, ca numele).

## Textul corectat pentru Reel-ul 010
În textul publicat a rămas „| Descriere:”, iar rândul cu fișele și hashtag-urile lipsesc. Îl înlocuiești cu:
```
Cât face 6 împărțit la o jumătate?

Răspunsul tentant e 3, dar 3 iese când împarți 6 la 2. Aici întrebarea e alta: câte jumătăți încap în 6 întregi? Le tăiem și le numărăm una câte una, apoi vezi de ce rezultatul e mai mare decât 6. Regula rămâne pe ecran: salvează clipul. La final, o împărțire pentru tine: scrie răspunsul în comentarii. Capcane de aritmetică, episodul 4.

Fișe gratuite: link în bio

#matematica #fractii #impartire #aritmetica #capcanedearitmetica
```
