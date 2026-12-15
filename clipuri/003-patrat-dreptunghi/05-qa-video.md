# QA video: Pătratul e dreptunghi?
QA: TRECUT
Fișier: clipuri/003-patrat-dreptunghi/export/video-cu-voce.mp4 (47,96 s, 30 fps, cu voce, subtitrări arse; 1080x1920, H.264 + AAC)

Randare: `node recorder/record.mjs clipuri/003-patrat-dreptunghi/animatie.html --voce`, fără erori JS și fără avertisment de voce schimbată. Am verificat planșa `export/qa/plansa.png` și cadrele intermediare extrase cu ffmpeg (la 0,4–0,8 s în fiecare scenă). Zona sigură am măsurat-o pe pixeli: tot conținutul e între x 117–922 și y 233–1229, nimic sub y 1290.

## Re-randare cu subtitrări arse (2026-12-15)
Randare: `node recorder/record.mjs clipuri/003-patrat-dreptunghi/animatie.html --voce`, gata în 103 s, fără erori JS și fără avertismente de voce sau de subtitrări. 34 de linii arse, plus `export/subtitrari.srt`. Decodarea completă cu ffmpeg nu dă erori. Planșa nouă și cadrele la 2 / 6 / 10 / 14,5 / 19,5 / 26 / 33 / 38 / 42 / 46,5 s au fost comparate cu SRT-ul.
- Poziție: în banda de jos (text de la y ≈ 1310). Liniile lungi ("și scurtează-i laturile lungi,", "laturile opuse, paralele? Da.") trec pe 2 rânduri centrate, în cadru.
- Suprapuneri: niciuna. Cele mai joase elemente din desen (bifele din scena 6, definiția din scena 7, CTA-ul din scena 9, y ≤ ~1230) stau deasupra subtitrărilor.
- Sincronizare: textul din fiecare cadru corespunde intervalului din SRT (de ex. 26 s → "laturile opuse, paralele? Da.", 46,5 s → "în comentarii."). Ultima subtitrare se termină la 47,46 s, iar ultimele 0,5 s rămân fără text, pe CTA.
- Scenele 1–9 nu s-au schimbat față de randarea anterioară (timpi identici); verificările de mai jos rămân valabile.

## Scene
| # | Scenă | Stare | Problemă (dacă există) |
|---|---|---|---|
| 1 | Hook (0–4,41 s) | OK | Pătratul roșu: 4 liniuțe de egalitate și 4 unghiuri drepte. „NU?” e gri, apoi tăiat cu roșu. Diferență minoră față de script: „NU?” stă sub pătrat, nu lângă întrebare. Se înțelege la fel, deci nu blochează. |
| 2 | Principiul (4,41–7,9 s) | OK | Pătratul se estompează, „Nu după desen” e tăiat, apare „După DEFINIȚIE” cu marker galben. Scena e comprimată, dar animația se termină la ~2,3 s din 3,5 s, iar ultimul cadru e complet. |
| 3 | Definiția dreptunghiului (7,9–12,35 s) | OK | Caseta corespunde scriptului. Dreptunghiul albastru e lat, cu unghi drept doar în A. |
| 4 | Definiția paralelogramului (12,35–16,94 s) | OK | Rândul „Paralelogram = laturile opuse paralele”, apoi săgețile: simple pe AB și DC, duble pe AD și BC. Totul e desenat la ~3 s din 4,6 s. „paralelogram” e roșu în casetă. |
| 5 | Transformarea (16,94–22,53 s) | OK | Pe toate cadrele (la fiecare 0,5 s): AB și DC scad împreună, înălțimea rămâne fixă, iar cele 4 marcaje de unghi drept și săgețile de paralelism stau pe laturi. Figura e mereu dreptunghi. Culoarea trece din albastru în roșu, apoi apare „AB = AD”. Titlul ajunge la x 121–915, la limita zonei sigure, dar în interior. Subtitlul gri „AB și DC scad împreună” apare temporar (~1,5–3,5 s în scenă) și e lizibil. |
| 6 | Verificarea (22,53–30,13 s) | OK | Liniuțe pe toate cele 4 laturi. Bifa la „Laturile opuse paralele” vine odată cu săgețile, apoi bifa la „Un unghi drept”, cu A care clipește. Bifele încep la x ≈ 130, în zona sigură. |
| 7 | Concluzia (30,13–36,11 s) | OK | „Pătratul ESTE dreptunghi” are marker galben. „Pătrat = dreptunghi + două laturi consecutive congruente (egale)” apare complet la ~4,2 s din 6 s. AB și BC sunt albastre, cu câte o liniuță. |
| 8 | Invers (36,11–40,31 s) | OK | Dreptunghi albastru lung și îngust, cu 4 unghiuri drepte, liniuțe simple pe laturile lungi și duble pe cele scurte. „Nu orice dreptunghi e pătrat”, cu „Nu” în roșu. |
| 9 | Regula + întrebarea finală (40,31–47,96 s) | OK | Caseta „Regula: verifici DEFINIȚIA, nu desenul” rămâne până la final. Apar „Pătratul e romb?”, pătratul roșu și „Scrie DA sau NU în comentarii”. Nu apare romb, bifă, definiție sau răspuns. Detaliu neblocant: chenarul casetei atinge x 117–922 (2–3 px peste limită), textul e în interior. |

## Observații neblocante (opțional, pentru o versiune viitoare)
1. Scena 1: scriptul cere „NU?” lângă întrebare; în clip e sub pătrat.
2. Scena 9: chenarul casetei „Regula” poate fi îngustat cu ~6 px ca să intre complet în x 120–920.
3. Scenele 8 și 9: în primele ~0,5–2 s se vede interiorul alb al figurii înainte să fie desenat conturul (un dreptunghi alb peste caroiaj). Efectul e discret.
