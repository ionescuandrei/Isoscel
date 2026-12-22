# Audit matematic: 1/2 + 1/3 = 2/5. De ce e greșit? (versiunea scriptului: runda 2, 22.12.2026)
VERDICT: APROBAT

## Calcule verificate
Verificate cu `node -e`: sume de fracții simplificate cu c.m.m.d.c., comparări prin produse în cruce, pozițiile liniilor de șesimi, caracterele și timpii vocii.
- 1/2 + 1/3 = 3/6 + 2/6 = 5/6 ✔ ([5, 6]); 2/5 ≠ 5/6, deci rezultatul din hook e greșit
- 2/5 < 1/2 ✔ (2 · 2 = 4 < 5 = 1 · 5). Golul 1/2 − 2/5 = 1/10 din bandă, vizibil pentru acoladă
- 1/2 + 1/3 = 5/6 > 1/2 > 2/5 ✔; 5/6 < 1, deci segmentul albastru încape pe bandă
- 1/2 = 3/6, 1/3 = 2/6 ✔; segmentul „1/3” are exact 2 șesimi ((1/3) : (1/6) = 2)
- Liniile celor 6 părți egale: 1/6 … 5/6 ✔. Colorate 3 + 2 = 5 părți, a 6-a albă ✔
- Săgețile din scena 2: 1 + 1 = 2, 2 + 3 = 5 ✔, exact mecanismul greșelii
- Regula din scena 6, „apoi aduni numărătorii”: 3 + 2 = 5, numitorul rămâne 6 ✔
- Caractere rostite, numerele în litere, pe scene: 15 · 48 · 43 · 67 · 84 · 101 · 40 = 398, plus 6 spații = 404 ✔ (coincide cu scriptul). Ușor peste ținta de 400, sub maximul de 440: admis de brief
- Cuvinte: 4 + 11 + 8 + 11 + 15 + 15 + 7 = 71 ✔
- Timpii cumulați la 14 car./s: 1,07 · 4,57 · 7,71 · 12,57 · 18,64 · 25,93 · 28,86 s ✔ (identici cu scriptul; tabelul îi rotunjește corect la 1,1 · 4,6 · 7,7 · 12,6 · 18,6 · 25,9 · 28,9). Cu ~1,1 s de final, ~30 s, în intervalul 25–35 s
- Momente interne verificate: „Întâi” cade la ~22,6 s (scriptul: ~22,9), „numărătorii” la ~25,1 s (scriptul: ~25). Diferențe sub 0,5 s; se aliniază oricum după voce

Comenzi folosite:
```
node -e "const s=['De ce e greșit?','Ai adunat sus cu sus și jos cu jos. Pare corect.','Uite o jumătate din bandă. Și două cincimi.','E mai puțin decât jumătatea, deși i-am adăugat o treime. Imposibil.','Împărțim banda în șase părți egale. O jumătate e trei șesimi. O treime, două șesimi.','Adunăm: trei șesimi plus două șesimi fac cinci șesimi. Întâi același numitor, apoi aduni numărătorii.','Dar asta, cât face? Scrie în comentarii.'];const L=s.map(x=>[...x].length);console.log(L,L.reduce((a,b)=>a+b));const all=s.join(' ');console.log([...all].length,s.map(x=>x.split(/\s+/).length),all.split(/\s+/).length);let t=0;s.forEach((x,i)=>{t+=[...x].length+(i?1:0);console.log(i+1,(t/14).toFixed(2))})"
node -e "const g=(a,b)=>b?g(b,a%b):a;const add=(a,b,c,d)=>{let n=a*d+c*b,m=b*d,k=g(n,m);return [n/k,m/k]};console.log(add(1,2,1,3),add(3,6,2,6),2*2<1*5,add(1,2,-2,5),add(1,2,1,4));const six=[1,2,3,4,5].map(k=>k/6);console.log(six.some(x=>Math.abs(x-0.5)<1e-12),six.some(x=>Math.abs(x-5/6)<1e-12),(1/3)/(1/6))"
```
Rezultate: [15, 48, 43, 67, 84, 101, 40] → 398; 404 de caractere, 71 de cuvinte; timpii de mai sus; [5, 6], [5, 6], true, [1, 10], [3, 4]; true, true, 2.

## Verificarea modificărilor din runda 2
- Scena 2, „Ai adunat sus cu sus și jos cu jos. Pare corect.”: „pare” spune că așa arată, nu că așa e. Fraza vine după un „2/5” deja tăiat cu roșu și după „De ce e greșit?”, iar dovada urmează imediat. Nu poate fi luată rezonabil drept validare a metodei. Pulsul săgeților la „Pare corect” e pe săgețile gri, nu pe un rezultat marcat ca bun, deci nici vizual nu validează. ✔ Riscul cu „ca la înmulțire” (citit ca „la înmulțire aduni”, plus faptul că înmulțirea vine după adunare la clasa a 5-a) dispare.
- Scena 6, „Întâi același numitor, apoi aduni numărătorii.”: regula e acum completă și corectă și nu mai lasă loc lui 3/6 + 2/6 = 5/12. Pe ecran, 6 din „5/6” rămâne neschimbat. ✔ Precizarea implicită „numitorul rămâne același” reiese din exemplu („cinci șesimi”) și din desen. Nu trebuie rostită.
- Scena 5, „Ce se vede”: banda redevine albă, iar acolada, linia punctată și X-ul dispar. Se trasează doar cele 5 linii ale șesimilor. Colorarea pe rând 3 + 2 se vede acum. Contradicția „3 linii existente” a dispărut. ✔
- Scena 6: „5/6” nu apare înainte de această scenă. ✔
- Scenele 1, 3, 4 și 7 nu s-au schimbat din punct de vedere matematic. Scena 3 doar precizează „exact aceeași lungime” și „același capăt stâng”, ceea ce face comparația din ochi validă. ✔

## Condiții și cazuri particulare
- Argumentul de imposibilitate e valabil pentru fracții pozitive (b > 0 ⇒ a + b > a). La clasa a 5-a nu există numere negative și scriptul nu generalizează („adunarea mărește mereu”), deci ipoteza implicită e suficientă.
- „Împărțim banda în 6 părți egale” se referă la toată banda (întregul). Desenul o respectă.
- Numitorul comun 6 se obține prin amplificare, fără c.m.m.m.c. (clasa a 6-a). Potrivit clasei a 5-a.
- Programa clasei a V-a: fracțiile ordinare, amplificarea, compararea și adunarea fracțiilor cu numitori diferiți țin de clasa a 5-a. Ordinea de pe site e aceeași: lecția 15 amplificare, 16 comparare, 17 adunare și scădere. Am verificat din cunoștințe generale, fără textul oficial al programei. După scoaterea comparației cu înmulțirea, clipul nu mai cere nimic din lecții ulterioare.
- Notația: fracții cu linie orizontală, „+”, „=”, fără „/” pe ecran; fără „supra” în voce; fără afirmații despre câți elevi greșesc. ✔

## Ambiguități și riscuri în comentarii
- „Pare corect? Păi nu e!” → tocmai asta e ideea: arată simetric, dar banda arată că nu se poate. Risc mic.
- „Se spune o doime, nu o jumătate” → ambele sunt corecte în română pentru 1/2, iar scriptul folosește o singură formă peste tot.
- „E mai puțin decât jumătatea, deși i-am adăugat o treime”: subiectul lui „E” (2/5) și „i-” (jumătății) nu sunt numite, dar desenul le face clare. Acceptabil.
- „De ce 6?” → în 6 se pot scrie și doimile, și treimile (2 · 3). Clipul nu are nevoie de c.m.m.m.c.
- „Și dacă numitorii sunt deja egali?” → regula rămâne valabilă: pasul „același numitor” e deja făcut, apoi aduni numărătorii.

## Observații neobligatorii
1. Animația: „1/2 + 1/4 = ?” trebuie să apară fără nicio bandă și fără valori, iar „5/6” și rândul „1/2 + 1/3 = 5/6” nu au voie să apară înainte de scena 6. Designerul și QA-ul trebuie să verifice asta.
2. Finalul are acum ~1,1 s, față de ~1,7 s în runda 1. Dacă textul de pe ecran pare grăbit la QA, se pot adăuga câteva zecimi de secundă de final. Clipul rămâne sub 35 s.

## Răspunsul la întrebarea de final
1/2 + 1/4 = 2/4 + 1/4 = 3/4. Răspuns unic (6/8 sau 0,75 sunt același număr; 3/4 e forma ireductibilă). Verificare: (1 · 4 + 1 · 2)/(2 · 4) = 6/8 = 3/4 ✔ (node: [3, 4]). Greșeli plauzibile în comentarii: 2/6 (= 1/3), aceeași greșeală ca în clip și prinsă de testul din clip (1/3 < 1/2); 1/8 sau 2/8, din confuzia cu înmulțirea. Valoarea 3/4 nu apare în voce sau în „Ce se vede”; apare doar în notele interne din brief, din script și din acest audit.
