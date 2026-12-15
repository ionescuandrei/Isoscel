# Audit matematic: Triunghiul 3, 4, 8 nu există (versiunea scriptului: runda 2)
VERDICT: APROBAT

## Calcule verificate
- 3 + 4 = 7 ✔ (mental și cu node)
- 7 < 8 ✔, deci 3 + 4 nu e mai mare decât 8: triunghiul 3, 4, 8 nu există ✔
- Scena 5, pozițiile pe bază (A = 0, B = 8): segmentul de 3 acoperă [0, 3], segmentul de 4 acoperă [4, 8]. Golul are 4 − 3 = 1 cm, iar porțiunea acoperită e 3 + 4 = 7 cm din 8 ✔
  Comanda: `node -e "const A=0,B=8;const s3=[A,A+3],s4=[B-4,B];console.log(s4[0]-s3[1],(s3[1]-s3[0])+(s4[1]-s4[0]),B-A)"` → 1 7 8
- Eticheta gri „1 cm” = 8 − 7 ✔. Acoladele „3 cm” și „4 cm” sunt separate și au lungimile corecte, nu mai acoperă golul. Acolada „8 cm” e pe toată baza AB ✔. Textul „3 + 4 = 7 cm” e scris simplu, nu ca acoladă, deci nu mai etichetează o lungime greșită ✔. Corectura din runda 1 e aplicată integral.
- Cercul (A, 3) și cercul (B, 4) cu AB = 8: distanța centrelor 8 > 3 + 4 = 7, deci cercurile sunt exterioare, fără puncte comune ✔
- Distanța minimă dintre capetele libere ale segmentelor rotite, pe toate rotirile (inclusiv sub bază): 1 cm, atinsă doar când ambele sunt culcate pe bază ✔
  Comanda: `node -e "let m=1e9;for(let t=0;t<=Math.PI*2;t+=0.002)for(let u=0;u<=Math.PI*2;u+=0.002){const d=Math.hypot(3*Math.cos(t)-(8-4*Math.cos(u)),3*Math.sin(t)-4*Math.sin(u));if(d<m)m=d}console.log(m)"` → 1.0000
- Regula testată (sortare, apoi suma celor două mici > cea mai mare): [3,4,8] nu, [3,4,7] nu, [3,3,3] da, [5,5,8] da, [2,2,4] nu ✔ (node)
- Voiceover-ul e identic cu cel din runda 1. Numărătoarea mea cu node dă 111 cuvinte, scriptul spune 110: e diferență de metodă de numărare și rămâne în intervalul 105–115.

## Condiții și cazuri particulare
- Inegalitatea triunghiului e strictă („Suma trebuie să fie mai mare decât latura cea mai mare”) ✔. Pentru lungimi pozitive, „suma celor două mai mici > cea mai mare” este necesară și suficientă. Celelalte două inegalități decurg automat: cea mai mare plus oricare dintre celelalte depășește a treia.
- Laturi egale (5, 5, 8; 3, 3, 3): „cele două laturi mai mici” e ambiguu doar formal, pentru că orice alegere dă aceeași sumă. Triunghiul echilateral trece testul ✔.
- Cazul de egalitate (3, 4, 7) nu e rostit și nici construit în scena 8 ✔. Nicio frază nu sugerează un răspuns greșit.
- Scena 2, „E cea mai lungă”: 8 > 4 > 3 ✔.
- Scara: dacă baza ocupă ~800 px (x 120–920), atunci 1 cm ≈ 100 px, deci golul de 1 cm se vede ✔. Notă pentru Agentul 4: cele trei rânduri din scena 5 (segmentele cu golul, acoladele „3 cm”/„4 cm”, acolada „8 cm”) și textul „3 + 4 = 7 cm” de deasupra trebuie să rămână peste y 1280.

## Ambiguități și riscuri în comentarii
- „Dacă le rotești sub bază sau în afară?” → Distanța minimă dintre capete e 1 cm pe orice rotire, deci „niciodată” e adevărat fără restricție.
- „Nu sunt «laturi» dacă triunghiul nu există” → Imprecizie de limbaj, impusă de enunțul problemei. „Lungimi” sau „segmente” ar fi mai riguros. Observație de stil, nu motiv de respingere.
- „fac” în „3 plus 4 fac 7” → registru colocvial, matematic corect.
- „7 e mai mic decât 8” și „latura de 8” fără unități → comparație între numere, iar unitățile apar în hook, în scena 5 și pe etichete. Consecvent.
- Manualul enunță „fiecare latură < suma celorlalte două”, iar clipul verifică doar cea mai mare latură. Răspuns pregătit: „Dacă cea mai mare latură e mai mică decât suma celorlalte două, celelalte două inegalități sunt automat adevărate.”
- „DA, e triunghi degenerat” la CTA → vezi mai jos.

## Răspunsul la întrebarea de final
**NU.** 3 + 4 = 7, care nu este mai mare decât 7, deci inegalitatea strictă nu e îndeplinită. Segmentele de 3 și 4 se întâlnesc doar culcate pe latura de 7, iar atunci cele trei „vârfuri” sunt coliniare. În manualele românești triunghiul are trei puncte necoliniare drept vârfuri, deci figura nu e triunghi. „Triunghiul degenerat” nu e noțiune de gimnaziu. Răspunsul e unic. Răspuns pregătit: „Punctele ar fi pe aceeași dreaptă, iar un triunghi are nevoie de trei puncte necoliniare.”

## Corecturi obligatorii (doar dacă e RESPINS)
Niciuna. Corectura din runda 1 (scena 5, acoladele) este rezolvată.
