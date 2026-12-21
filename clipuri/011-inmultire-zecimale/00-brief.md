# Brief: 0,3 · 0,2 = 0,6. De ce e greșit?
- Seria: Capcane de aritmetică (episodul 5), clip de test pentru un nou început; slug propus: `011-inmultire-zecimale`
- Subiect matematic: înmulțirea a două fracții zecimale. 0,3 · 0,2 = 0,06, nu 0,6. Argumentul: 3/10 · 2/10 = 6/100, adică zecimi ori zecimi dau sutimi.
- Unghiul: 0,6 pare corect, pentru că 3 · 2 = 6 și ambii factori au câte o singură zecimală. Clipul îl taie din prima secundă, iar cine l-ar fi scris și el vrea să afle de ce. Vizual: un pătrat cu latura 1, împărțit în 100 de pătrățele; dreptunghiul de 0,3 pe 0,2 acoperă exact 6 dintre ele.
- Promisiunea (ce câștigă spectatorul în ~30 s): vezi de ce zecimi ori zecimi dau sutimi și știi unde pui virgula.
- Semnal principal: comentarii. Pe ecran apare „0,5 · 0,2 = ?”, iar vocea spune doar „Dar asta, cât face? Scrie în comentarii.” Răspunsul nu se dă și nu se sugerează. Niciun alt îndemn rostit (fără „urmărește”, „salvează” sau trimitere la site).
- Public: clasa a 5-a (fracții zecimale), recapitulare la clasele 6–8; părinții care ajută la teme

## Începutul (elementul testat)
- **Cadrul 0:** „0,3 · 0,2 = 0,6” deja complet vizibil, scris foarte mare, negru, cu virgulele clare pe telefon. Fără titlu, etichetă de serie, fade-in sau ecran gol.
- **Mișcare din cadrul 0:** expresia are deja un impuls scurt de scară, iar linia roșie începe să se traseze imediat. Tăierea lui „0,6” e completă până la 0,8 s.
- **Vocea:** „De ce e greșit?” (15 caractere, ~1,1 s estimat). Începe cât mai aproape de 0 și se termină cel târziu la 2 s. Expresia nu se citește cu voce tare.
- Imediat după întrebare vine explicația, fără salut sau „astăzi vedem”.

## Desfășurare și buget
Ținta: ~30 s în total (admis 25–35 s), adică **360–400 de caractere rostite, maximum 440**, cu spații și punctuație, numerele în litere. La ~14 caractere pe secundă, 360–400 înseamnă ~26–29 s de voce, plus ~2 s de pauze. Bugetul înlocuiește ținta de 105–115 cuvinte.

| Parte | Durată orientativă | Caractere | Conținut |
|---|---|---|---|
| Început | 0–2 s | ~15 | greșeala tăiată + „De ce e greșit?” |
| De ce păcălește | 2–6 s | ~50 | 3 · 2 = 6 e bine; virgula e pusă greșit |
| Dovada | 6–18 s | ~165 | pătratul de 100, dreptunghiul 3 pe 2, 6 sutimi |
| Concluzia | 18–25 s | ~95 | 0,06; zecimi ori zecimi dau sutimi |
| Întrebarea finală | 25–30 s | ~45 | „0,5 · 0,2 = ?” pe ecran + CTA |

## Note pentru agenți
- Scenarist: o singură idee (zecimi ori zecimi = sutimi). Fără a doua regulă, fără algoritmul complet de înmulțire și fără fraze rostite pline de „zero virgulă”.
- Designer: cele 6 pătrățele se colorează pe rând. Linia roșie de tăiere e o abatere cerută pentru test (de obicei greșeala e gri); ca roșul să nu însemne și „corect”, 0,06 apare negru, cu marker galben.
- Post-producție: linii de subtitrare de cel mult ~24 de caractere, cuvânt cu cuvânt ca vocea; prima linie apare odată cu vocea.
- Distribuție: titlul și descrierea nu dau răspunsul la 0,5 · 0,2.
- Voce și înregistrare: fără liniște la început; pe planșa QA se verifică separat cadrul 0 și secunda 0,8.

## Ce trebuie să fie corect neapărat (pentru Agentul 3)
- 0,3 · 0,2 = 0,06 = 6/100; 0,6 = 6/10 e de 10 ori mai mare.
- Desenul: pătrat cu latura 1 (aria 1), grilă 10 x 10, dreptunghi de 3 pe 2 pătrățele, exact 6 colorate; un pătrățel = 0,01.
- Întrebarea finală: 0,5 · 0,2 = 0,10 = 0,1. Greșeli plauzibile: 1 și 0,01. Valorile sunt doar pentru audit și nu apar în clip.
- „Zecimi ori zecimi dau sutimi” e corect ca unități; clipul nu spune că rezultatul are mereu două zecimale după simplificare (0,10 = 0,1).
- Fără generalizarea „înmulțirea micșorează”: e valabilă aici pentru că factorii sunt pozitivi și subunitari.
- De confirmat după programă: încadrarea la clasa a 5-a.
- Notația: virgulă zecimală și „·”, fără punct zecimal, „×” sau „*”.
- Fără afirmații despre câți elevi greșesc („mulți”, „toată lumea”, procente).

## Testul
- **Ipoteza:** dacă greșeala se vede tăiată din cadrul 0, iar întrebarea se termină în ~2 s, rămân mai mulți spectatori la 3 s pe TikTok.
- **Ce se schimbă:** două lucruri, nu unul.
  1. Începutul: o greșeală deja tăiată, în locul unei întrebări sau al unui enunț. Se judecă după **retenția la 3 s**.
  2. Durata: ~30 s, sub standardul de 35–55 s din CLAUDE.md (abatere cerută pentru test). Se judecă după **% vizionat și timpul mediu, împreună**.
- **Ce rămâne la fel:** stilul vizual (hârtie, Lexend, culorile, cu excepția tăierii roșii), vocea și viteza ei, subtitrările arse, tipul de CTA și ora postării. Ora e notată în jurnal doar pentru 005 (09:00) și 006 (13:50); se alege una apropiată și se notează.
- **Reperul pentru început:** 36–48% rămași la 3 s pe TikTok (003–006). Pragurile de mai jos sunt alese de noi:
  - sub 36%: semnal negativ;
  - 36–48%: nicio îmbunătățire vizibilă;
  - 49–54%: ușor pozitiv, de repetat înainte de orice concluzie;
  - cel puțin 55%: semnal pozitiv clar, repetăm începutul la încă 2 clipuri.
- **Reperul pentru durată:** timp mediu 8,6–13,2 s la 003–006 și 16,2 s la 002. Un clip mai scurt are un procent mai mare chiar dacă lumea se uită la fel de mult: aceleași 8,6–13,2 s ar însemna ~29–44% dintr-un clip de 30 s. Semnal pozitiv: peste 44% vizionat **și** timp mediu peste 13,2 s. Dacă durata finală nu e 30 s, procentul se recalculează.
- **Citire:** la 48 h, din TikTok Studio (manual): rămași la 3 s, % vizionat, timp mediu, vizualizări, comentarii, salvări, distribuiri, ora postării.
- **Limite:** un singur clip dă un semnal orientativ, nu o dovadă. Contează și subiectul, ora și cui îi arată TikTok clipul; în plus, 005–006 au fost citite la ~1 zi, nu la 48 h.

## Subiecte de rezervă
1. **„1/2 + 1/3 = 2/5”**: se adună numărătorii între ei și numitorii între ei. Dovada: 2/5 e mai mic decât 1/2, deși am adunat ceva pozitiv. Corect: 5/6. CTA: „1/2 + 1/4 = ?”.
2. **„2³ = 6”**: puterea confundată cu înmulțirea 2 · 3. Corect: 2 · 2 · 2 = 8. CTA: „1⁵ = ?”.

- Idei pentru episoadele următoare: cele două rezerve, cu același început, dacă testul dă un semnal pozitiv.
