# Audit matematic: Isoscel, baza 10, perimetrul 36. Cât e AB? (versiunea scriptului: runda 2)
VERDICT: APROBAT

## Corecturile din runda 1: stare
1. **Scena 4, vocea:** acum „Capcana e C. Iese dacă iei 10 drept latură egală și afli baza.” Pasul care lipsea („și afli baza”) e spus. ✔ Aplicată.
2. **Scena 5, vocea:** acum „10 plus 10, 20. Baza: 36 minus 20, 16.” 16 e numit corect: baza din citirea greșită. ✔ Aplicată.
3. **Scenele 4–5, ce se vede:** triunghiul gri e fără literele A, B, C, are „10 cm” pe laturile oblice și „16 cm” cu eticheta „baza (citire greșită)” pe latura de jos. În scena 6, linia gri leagă acest „16 cm” de „C) 16 cm”. Desenul nu mai arată AB = 10. ✔ Aplicată.
4. **Scena 6, vocea:** acum „Și triunghiul 10, 10, 16 există. Inegalitatea nu te ajută. Citește ce latură e baza.” Afirmația e restrânsă la inegalitatea triunghiului, deci e adevărată. Nu mai neagă verificarea prin înlocuire (16 + 16 + 10 = 42 ≠ 36). ✔ Aplicată.

## Explicația capcanei C) 16: duce acum la 16 fără pas ascuns?
Da. Lanțul spus în voce și arătat pe ecran e o singură greșeală: elevul inversează rolurile și rezolvă problema-oglindă. Ia 10 drept latură egală (scena 4), află baza: 10 + 10 = 20, 36 − 20 = 16 (scena 5), iar linia gri duce acest 16 la varianta C (scena 6). Fiecare pas e spus sau arătat. Nicio afirmație din clip nu mai spune că AB ar fi 16 în citirea greșită și nici desenul nu mai arată AB = 10. ✔

## Calcule verificate
- Itemul principal: 36 − 10 = 26 = AB + AC; 26 : 2 = 13 → B) 13 cm ✔ (neschimbat)
- Capcana: 36 − 2 · 10 = 16 → C) 16 cm ✔
- Triunghiul corect 13, 13, 10 există ✔; triunghiul greșit 10, 10, 16 există (20 > 16) ✔, deci „triunghiul 10, 10, 16 există” e adevărat.
- Înlocuirea capcanei: 16 + 16 + 10 = 42 ≠ 36 ✔ (scriptul nu o mai neagă)
- Distractorii (A 12 = 36 : 3, D 26 = 36 − 10), itemul de final (C 14, capcana B 11, A 10, D 22) și regula: neschimbate față de runda 1, unde au fost verificate ✔
- Bugetul, recalculat pe textele rostite: caractere pe scene 91, 95, 87, 64, 77, 97, 59, 92 = 662 + 7 spații = **669** ≤ 680 ✔; cuvinte (pe textul cu cifre) 13, 12, 14, 13, 9, 15, 11, 15 = **102** ✔
- Timpii cumulativi (14 car./s, spațiul dintre scene inclus în scena dinainte, 1,5 s pauză în scena 1): 8,07 / 14,93 / 21,21 / 25,86 / 31,43 / 38,43 / 42,71 / 49,29 s, identici cu tabelul ✔. Total cu ~1 s final: ~50,3 s < 55 s ✔

Comanda:
```
node -e "const s=[/* cele 8 texte rostite din «Calculul bugetului», numerele în litere */];
const L=s.map(x=>x.length); /* → 91 95 87 64 77 97 59 92, suma 662, +7 = 669 */
let t=0; L.forEach((l,i)=>{t+=(i<7?l+1:l)/14+(i==0?1.5:0)}); /* → 8.07 … 49.29 */
const tr=(a,b,c)=>a+b>c&&a+c>b&&b+c>a; console.log(36-2*10,tr(10,10,16),16+16+10,(36-10)/2,tr(13,13,10));"
→ 16 true 42 13 true
```
(cuvintele numărate cu `split(/\s+/)` pe textele cu cifre → 102)

## Condiții și cazuri particulare
- Enunțul rămâne neambiguu (baza BC numită, AB = AC), deci o singură soluție ✔
- Toate lungimile sunt naturale; inegalitatea strictă e verificată pentru toate cele patru triunghiuri (corect și greșit, la ambele itemi) ✔
- Definiția isoscelului și regula „perimetrul = baza + 2 · latura egală” rămân compatibile cu echilateralul ✔
- Despre examen: doar eticheta și trimiterea la itemul 3 din Subiectul al II-lea, fără date, punctaje sau „vine sigur” ✔
- Nicio eroare nouă introdusă de modificările [R2].

## Ambiguități și riscuri în comentarii
- „Inegalitatea nu te ajută” (fără „triunghiului”) → contextul o lămurește: e imediat după „triunghiul 10, 10, 16 există”, iar pe ecran e „10 + 10 = 20 > 16”. Observație de stil, nu motiv de respingere; dacă rămân caractere, „Inegalitatea triunghiului nu te ajută” e mai precis (+13 car., tot sub 680).
- „Dar dacă pui 16 înapoi, dă 42, deci te avertizează ceva!” → Corect, iar clipul nu mai spune contrariul: afirmă doar că inegalitatea nu te ajută.
- „Elevul care ia 10 drept latură egală ar zice AB = 10” → Clipul descrie acum explicit greșeala completă: ia 10 drept latură egală **și află baza** (rezolvă problema pe dos), de unde 16.
- „De ce nu 12?” → 12 = 36 : 3 ar fi doar pentru un echilateral; baza e 10, deci nu e echilateral.
- Observație de format: 102 cuvinte, sub ținta 105–115; e justificat de bugetul de caractere și de pauza de 1,5 s. Nu e problemă matematică.

## Răspunsul la întrebarea de final
**C) 14 cm.** MN = MP = 8 cm sunt laturile egale, deci NP = 30 − (8 + 8) = 14 cm. Triunghiul 8, 8, 14 există (16 > 14). Răspunsul e unic: 10, 11 și 22 nu verifică 8 + 8 + NP = 30. Capcana B) 11 cm = (30 − 8) : 2, adică aceeași inversare de roluri explicată în clip. Răspunsul nu apare în clip.

## Corecturi obligatorii (doar dacă e RESPINS)
Niciuna.
