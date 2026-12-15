# Audit matematic: Scumpit cu 10%, apoi ieftinit cu 10%: costă la fel? (versiunea scriptului: runda 2)
VERDICT: APROBAT

## Calcule verificate
Am refăcut toate calculele de la zero, cu `node -e` pe numere întregi (fără 110 · 0,9, care în virgulă mobilă dă 99.00000000000001):
```
node -e "const p=100,u=p+p*10/100,f=u-u*10/100;console.log(p*10/100,u,u*10/100,f,p-f)"
→ 10 110 11 99 1
node -e "console.log(100/10, 10/100*100, 110/10, 1100/100)"
→ 10 10 11 11
```
- 10% din 100 = 100 : 10 = 10 ✔ (identic cu 10/100 · 100 = 10)
- 100 + 10 = 110 ✔
- 10% din 110 = 110 : 10 = 11 ✔ (identic cu 10/100 · 110 = 1100 : 100 = 11)
- 110 − 11 = 99 ✔
- Diferența: 100 − 99 = 1 leu, iar prețul final e **mai mic** decât cel inițial ✔
- Scena 6: +10 lei, apoi −11 lei, deci scăderea netă e de 1 leu ✔
- Bugetul din runda 2: caracterele pe scene sunt 129, 83, 96, 100, 66, 57, 57 și 114, plus 7 spații, deci 709 ≤ 720 ✔ (`.length` pe fiecare frază rostită, în `node -e`). Scena 8 are 114 caractere ✔.
- Consecvența numerelor: 100, 110, 11, 99 și 1 sunt aceleași în voiceover, în „Ce se vede”, în note și în brief ✔. Scena 8 nu introduce niciun număr nou și nu arată niciun rezultat ✔.

## Condiții și cazuri particulare
- Toate valorile sunt numere naturale. Nu apar zecimale și nici rotunjiri ✔
- Generalizarea: pentru orice preț P, P · 110/100 · 90/100 = 99/100 · P. Pierderea e mereu de 1% din prețul inițial, dar nu mereu de 1 leu (250 → 247,5; 37 → 36,63). Clipul nu afirmă niciuna dintre aceste generalizări ✔. Verificare: `node -e "for(const P of [1,37,250])console.log(P,P*110*90/10000,P*90*110/10000)"`.
- Ordinea inversă are același factor, 90/100 · 110/100 = 99/100. Nicio frază din clip nu sugerează că ordinea contează ✔
- Regula „fiecare procent se calculează din prețul de acum” e corectă pentru procente succesive. Se potrivește cu manualul de clasa a 6-a: p% din a = p/100 · a, aplicat la valoarea de la momentul respectiv, ca în problemele de tipul „un preț se mărește cu p%, apoi noul preț se micșorează cu q%” ✔

## Ambiguități și riscuri în comentarii
- **Notația „10% din 100 = 100 : 10 = 10”**: e conformă (folosește „:”, fără „/”, „÷”, „×”) și echivalentă cu forma din manual, pentru că 10/100 · a = a : 10. Dacă cineva întreabă „de ce împarți la 10?”, răspunsul e: 10% = 10/100 = 1/10, iar a zecea parte dintr-un număr se află împărțind la 10. Forma rămâne așa. Dacă designerul trece totuși la forma cu fracție, pentru 110 e obligatoriu pasul intermediar 1100 : 100 = 11.
- **„Mulți spun: tot 100, se anulează”**: citează o intuiție frecventă și nu e o statistică. Nu e o exagerare de tipul „nimeni nu știe”. Acceptat.
- **„cu 1 leu sub cel inițial”**: e corect, iar sensul (mai mic) e explicit.
- **„10% din 100 sunt 10 lei”**: elipsa „din 100” (fără „de lei”) e acceptabilă, pentru că eticheta arată „100 lei”.
- **„din prețul de acum”**: un pedant ar putea citi „acum” ca „prețul final”. „Fiecare procent” arată că e vorba de prețul de la fiecare pas. Observație de stil, neobligatorie.
- **Întrebarea finală „Cât costă la final?”**: ambiguitatea din runda 1 a dispărut. Răspunsul e un singur număr, 99 de lei. Dacă cineva înțelege „la final” ca prețul final din primul scenariu, ajunge tot la 99, deci nici această lectură nu schimbă răspunsul ✔
- Comentariu probabil: „E la fel, deci ordinea nu contează.” E adevărat, iar clipul nu susține contrariul. Răspunsul pregătit e cel de mai jos.

## Răspunsul la întrebarea de final
Ordinea inversă, pornind de la 100:
- ieftinirea: 10% din 100 = 10, deci 100 − 10 = 90;
- scumpirea: 10% din 90 = 9, deci 90 + 9 = 99.

Verificare: `node -e "const g=100-100*10/100;console.log(g,g*10/100,g+g*10/100)"` → `90 9 99`.

Răspuns: **99 de lei**, la fel ca în ordinea din clip. Motivul: 100 · 90/100 · 110/100 = 100 · 110/100 · 90/100 = 99, pentru că înmulțirea e comutativă. Și aici al doilea procent se ia din prețul de acum (din 90), de aceea se adaugă doar 9 lei.

## Corecturi obligatorii (doar dacă e RESPINS)
Niciuna. Corectura din runda 1 (scena 8) a fost aplicată corect.

## Observații (nu blochează)
- Timpii scenelor: dacă împart cumulativ caracterele la 14, obțin capete puțin mai devreme decât cele din tabel (de exemplu, scena 8 se termină la ~50,1 s de voce, plus ~1 s de final). E o diferență de câteva zecimi de secundă, fără impact matematic. Oricum, Agentul 8 recalculează timpii după vocea reală.
