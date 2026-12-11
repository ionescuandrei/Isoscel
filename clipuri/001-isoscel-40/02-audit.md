# Audit matematic: Capcana unghiului de 40° (versiunea scriptului: 2026-12-11)
VERDICT: APROBAT

## Calcule verificate
- Cazul 1 (scena 4): 180 − 40 = 140; 140 : 2 = 70 → 40°, 70°, 70°, suma 180 ✔ (refăcut manual și cu comanda de mai jos)
- Cazul 2 (scena 5): 40 + 40 = 80; 180 − 80 = 100 → 40°, 40°, 100°, suma 180 ✔ (idem)
- Scena 6: 40, 70, 70 și 40, 40, 100 sunt singurele două soluții ✔ (idem)
- Scena 7: 100 + 100 = 200 > 180, deci 100° nu poate fi la bază; în vârf: (180 − 100) : 2 = 40 → 100°, 40°, 40° ✔ (idem)

Comanda (afișează toate soluțiile pentru fiecare unghi dat):
```
node -e "for(const x of [40,60,89,90,100])console.log(x,[...new Set([[x,(180-x)/2,(180-x)/2],[x,x,180-2*x]].filter(t=>t.every(v=>v>0)).map(t=>t.sort((a,b)=>a-b).join()))].join(' | '))"
```
Rezultat: 40 → 40,70,70 | 40,40,100; 60 → 60,60,60; 89 → 45.5,45.5,89 | 2,89,89; 90 → 45,45,90; 100 → 40,40,100.

## Condiții și cazuri particulare
- Unghi dat α, 0° < α < 180°: în vârf este mereu posibil, cu (180 − α) : 2 la bază; la bază este posibil doar dacă 180 − 2α > 0, adică α < 90°.
- Regula din brief este corectă: două soluții pentru α < 90° și α ≠ 60°, una pentru α ≥ 90° sau α = 60°. Verificată numeric pentru toate valorile întregi de la 1° la 179°, fără excepții.
- Scoaterea scenei cu 60° nu introduce nicio eroare: clipul nu afirmă nicăieri că orice unghi sub 90° are două soluții. Vorbește doar despre 40°, 100° și 90°.
- Definiții: „două laturi egale, deci unghiurile de la bază sunt egale” este proprietatea din manual (unghiurile opuse laturilor congruente sunt congruente) ✔

## Frazele scurtate
- Scena 3: corectă; implicația și suma unghiurilor sunt ambele spuse ✔
- Scena 4: „Rămân 140, împărțite egal” se sprijină pe ambele fapte din scena 3 ✔
- Scena 5: „40 de grade la bază, deci 40 și 40” decurge din egalitatea unghiurilor de la bază; „180 minus 80” este clar, pentru că 40° + 40° = 80° apare pe ecran ✔
- Scena 6: corectă ✔
- Scena 7: „depășesc 180” se referă la suma unghiurilor, enunțată în scena 3 și afișată ca 100° + 100° > 180° ✔

## Consecvența cu animatie.html
- 8 scene în ambele; textele vo, numele și timpii sunt identici cu scriptul (comparație automată) ✔
- Numerele din draw() coincid cu scriptul în toate scenele ✔
- Triunghiurile cu valori afișate sunt desenate la unghiurile reale: scenele 4, 5, 6 și 7 (calculat din bază și înălțime) ✔

## Ambiguități și riscuri în comentarii
- „Și la 60° e un singur răspuns!” → Corect: ambele cazuri dau triunghiul echilateral. Clipul nu spune altceva.
- „Deci sub 90° sunt mereu două?” → Da, cu excepția lui 60°.
- „Echilateralul nu e isoscel” → În manualele românești, isoscel înseamnă cel puțin două laturi congruente; echilateralul e caz particular. Cu definiția „exact două laturi egale”, răspunsurile pentru 40°, 90° și 100° rămân aceleași.
- „Care e baza?” → Latura opusă unghiului format de laturile egale; vârful este unghiul opus bazei.
- „Cât sunt celelalte două la 100°?” → 40° și 40°; apar doar pe ecran, nu și în voce.

## Răspunsul la întrebarea de final
Un singur răspuns: 90°, 45°, 45°. La bază ar fi 90 + 90 = 180, deci vârful ar avea 0°, imposibil. Răspunsul nu se dă în clip ✔

## Observații (nu blochează)
- Scena 1: triunghiul cu „?” este desenat cu 64° la bază și 52° în vârf, deci nu are niciun unghi de 40°. E acceptabil ca schiță, fiindcă valorile sunt necunoscute.
- 03-montaj.md, linia 6, mai trimite la „scena 8 (60°)”, care nu mai există; scena 8 este acum întrebarea finală și nu trebuie tăiată.
