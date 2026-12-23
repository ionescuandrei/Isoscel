# Audit matematic: 2³ = 6. De ce e greșit? (versiunea scriptului: runda 1, 23.12.2026)
VERDICT: APROBAT

## Calcule verificate
- 2³ = 2 · 2 · 2 = 8 ✔; 2 · 3 = 6 = 2 + 2 + 2 ✔; deci 2³ ≠ 6 ✔. `node -e "console.log(2**3, 2*2*2, 2*3, 2+2+2, 2**3!==6)"` → 8 8 6 6 true
- Scena 6: 2 · 2 = 4 ✔; „4 · 2” pe ecran, fără rezultat, e exact al doilea pas al lui 2 · 2 · 2 ✔ (4 · 2 = 8, rezultatul apare abia în scena 7).
- CTA: 1⁵ = 1 · 1 · 1 · 1 · 1 = 1 ✔; capcana 1 · 5 = 5 ✔. `node -e "console.log(1**5, 1*1*1*1*1, 1*5)"` → 1 1 5
- Caracterele rostite (numerele în litere), refăcute cu node (`[...fraza].length` pe fiecare scenă, apoi `f.join(' ').length`): 15 + 36 + 46 + 40 + 85 + 46 + 41 + 49 + 40 = 398, plus 8 spații între scene = 406 ✔. Numărătoarea manuală a scenaristului e corectă la fiecare scenă. În ținta 380–420, sub maximul 440 ✔.
- Timpii de sfârșit la 14 car./s (cu spațiile dintre scene și +0,8 s după scena 3), din același script node: 1,07 · 3,71 · 7,07 (+0,8 → scena 4 începe la 7,87) · 10,80 · 16,94 · 20,30 · 23,30 · 26,87 · 29,80 s ✔, identici cu tabelul (rotunjiri de ±0,04 s). Cu ~2 s de final: ~31,8 s, în 28–35 s ✔. Hook-ul se termină la ~1,07 s, sub limita de 2 s ✔. Întrebarea testată: 3,7–7,1 s, „2³ = ?” la ~3,8 s, în fereastra ≈4–6,5 s din brief ✔. Pauza 0,8 s = maximul din brief ✔.
- Cuvinte: 4 + 7 + 9 + 8 + 16 + 11 + 9 + 11 + 7 = 82 ✔ (node, `split(/\s+/)`).

## Punctele [DE VERIFICAT] din script
- Scena 2, „Ai înmulțit 2 cu 3. Pare logic.” ✔. „Pare” spune că greșeala e tentantă, nu că e corectă; „6” e deja tăiat și gri, „2 · 3” e gri, fără bifă. Fără notație rostită („bază”, „exponent”, „la puterea” lipsesc), fără afirmații despre câți greșesc ✔.
- Scena 3, „Tu cât zici că e corect? Scrie, apoi verifică.” ✔ corectă gramatical (registru colocvial, construcție uzuală: „cât zici [tu] că e [rezultatul] corect”; virgula înainte de „apoi” e corectă). Nu sugerează niciun număr. Pe ecran doar „2³ = ?”; „2 · 3” și săgeata dispar înainte, deci nu rămâne un indiciu spre 6 sau spre altceva ✔.
- Scena 4, „3, cel mic, e exponentul.” ✔ acceptat, nu e fals: „cel mic” se referă la cifra 3 scrisă mai mic și ridicat, vizibilă pe ecran exact când e rostită, iar eticheta „exponentul” cu săgeată spre „3” elimină ambiguitatea. Risc mic, trecut la observații (3 > 2 ca valoare, deci un copil ar putea auzi „cel mic” ca „numărul mai mic”).
- Scena 5, „Exponentul arată de câte ori apare baza ca factor.” ✔ corespunde definiției din manualele de clasa a V-a: aⁿ = a · a · … · a, produs de n factori egali cu a (n ≥ 2; separat, a¹ = a, a⁰ = 1 pentru a ≠ 0). Pentru 2³ și 1⁵ se aplică direct. Nicăieri „înmulțești de trei ori” ✔. „3 factori: 2 ori 2 ori 2.” ✔, cu „1, 2, 3” sub factori, deci numărul de factori = exponentul ✔.
- Scena 6, „2 ori 2 fac 4. Și încă o dată ori 2.” ✔. Prima înmulțire (2 · 2) + „încă o dată” (· 2) = exact două înmulțiri, coerent cu 3 factori și cu regula „apare ca factor”. Vocea nu spune rezultatul și nu spune „patru ori doi”; „4 · 2” apare doar pe ecran, în dovadă, cum permite brieful ✔.
- Scena 7 ✔: prima apariție a lui 8. Am căutat 8/„opt” în voce și în „Ce se vede” din scenele 1–6: nu apare (scena 5 are doar „1”, „2”, „3”; scena 6 doar „4” și „4 · 2”). „Doi la puterea a treia” e citirea din manual și singura formă rostită a puterii; „la cub” nu apare ✔.
- Scena 8, „6 e 2 ori 3, adică 2 plus 2 plus 2.” ✔ adevărat; o singură frază, fără generalizare la alți exponenți sau la „puterea e înmulțire repetată” ✔.
- Programa ✔: programa de matematică pentru clasa a V-a (OMEN 3393/2017), capitolul „Numere naturale”, conține explicit „Puterea cu exponent natural a unui număr natural; pătratul și cubul unui număr natural; reguli de calcul cu puteri”. Termenii „baza” și „exponentul” sunt cei din manual.
- CTA 1⁵ = ? ✔: răspuns corect și unic (1); capcana plauzibilă 5 e exact greșeala din clip (baza înmulțită cu exponentul). Cine aplică regula din scena 5 obține 1.
- Suprapunerea cu 006 ✔: 006 tratează baza negativă și parantezele (−3² față de (−3)², CTA −2⁴). 014 nu are numere negative, paranteze sau minus și nu reia regula „exponentul se aplică doar bazei din fața lui”. Vocabularul comun („baza”, „exponentul”, „la puterea a …”) are aceleași definiții în ambele clipuri, deci nu există contradicții.

## Condiții și cazuri particulare
- Regula e formulată fără restricție de exponent, dar clipul o aplică doar la exponenții 3 și 5 (≥ 2), unde e exact definiția. Exponenții 0 și 1 nu apar (cum cere brieful). Răspuns pregătit mai jos.
- Baza 1 în CTA: 1ⁿ = 1 pentru orice n natural; caz particular corect, fără capcane ascunse.
- Coincidența 2² = 2 · 2 = 4: nu apare în clip; cu exponentul 2 și baza 2, „baza ori exponentul” ar da accidental rezultatul corect. Bine că exemplul e 2³.
- Notația: „·” pentru înmulțire, exponenți ca indici superiori, fără „^”, „×”, „*” ✔. „≠ 6” lângă „2³ = 8” e corect.

## Ambiguități și riscuri în comentarii
- „Și 2⁰? Baza nu apare deloc ca factor, deci 0?” → Exponenții 0 și 1 se definesc separat (a¹ = a, a⁰ = 1 pentru a ≠ 0); regula din clip e definiția pentru exponent ≥ 2, adică pentru 2³ și 1⁵.
- „3 nu e mic, e mai mare decât 2.” → „Cel mic” descrie cum se scrie exponentul: mai mic și sus, la dreapta bazei.
- „2 ori 3 înseamnă 3 + 3, nu 2 + 2 + 2.” → Ambele dau 6 (înmulțirea e comutativă); manualele folosesc ambele citiri. Fraza „adică 2 plus 2 plus 2” e o egalitate adevărată.
- „1⁵ = 5” sau „1⁵ = 15” → 1 · 1 · 1 · 1 · 1 = 1.
- „Ai înmulțit… Eu n-am greșit.” → Stil, nu matematică (adresarea „ai” e convenția seriei).

## Observații (nu blochează)
1. Scena 4: dacă bugetul permite, „Trei, cel mic, de sus, e exponentul.” (+7 caractere → 413, tot în țintă) ar închide complet citirea „numărul mai mic”. Opțional.
2. Scena 7, „Ce se vede”: după înlocuire, pe ecran ar fi simultan „2³ = 8” în centru (din „2³ = ?”), „2³ = 8” sus, cu marker, și „2³ = 2 · 2 · 2 = 8”, plus acolada și „4 · 2” din scena 6, dacă rămân. Nu e o eroare, dar designerul trebuie să păstreze o singură concluzie mare cu marker și să precizeze ce se întâmplă cu rândurile din scena 6.
3. Designer: brieful permite opțional un cub 2 x 2 x 2 construit pe straturi 2, 4, 8. Scriptul nu îl folosește. Dacă se adaugă totuși, nicio numărătoare „8” (sau al optulea cubuleț numerotat) nu are voie să apară înainte de scena 7.
4. Stil: „fac patru” (scena 6) și „face opt” (scena 7) sunt ambele corecte. Consecvența ar fi mai curată, dar nu e obligatorie.

## Răspunsul la întrebarea de final
1⁵ = 1 · 1 · 1 · 1 · 1 = 1. Răspunsul e unic. Capcana: 5 (1 · 5, adică baza înmulțită cu exponentul, aceeași greșeală ca 2³ = 6).
Întrebarea de la ~4 s: 2³ = 8.
