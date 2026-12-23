# Brief: 2³ = 6. De ce e greșit?
- Seria: Capcane de aritmetică (episodul 8), a patra rulare a începutului testat la 011–013, cu o singură schimbare: întrebarea de scris de la ~4–5 s; slug: `014-doi-la-puterea-trei`
- Subiect matematic: puterea cu exponent natural a unui număr natural. 2³ = 2 · 2 · 2 = 8, nu 6. Argumentul: exponentul arată de câte ori apare baza ca factor; 2 · 3 = 6 înseamnă altceva (2 + 2 + 2).
- Unghiul: 6 pare corect, pentru că „2 și 3” se înmulțesc reflex între ei. Clipul taie 6 din prima secundă, apoi, înainte de explicație, îl pune pe spectator să scrie el rezultatul corect și abia la concluzie îi arată că e 8.
- Promisiunea (ce câștigă spectatorul în ~30–33 s): vezi de ce 2³ e 8, nu 6, și știi să citești orice putere: baza scrisă ca factor de atâtea ori cât arată exponentul.
- Semnal principal: comentarii, pe două căi:
  1. **Întrebarea de la ~4–5 s (elementul testat):** vocea spune „Tu cât zici că e corect? Scrie, apoi verifică.”, iar pe ecran apare „= ?” lângă rezultatul tăiat (sau „2³ = ?” pe rândul de sub expresie; designerul alege o variantă și o păstrează). Răspunsul nu se dă și nu se sugerează până la concluzie.
  2. **Întrebarea finală:** pe ecran „1⁵ = ?”, iar vocea spune doar „Dar asta, cât face? Scrie în comentarii.”, ca la 011–013. Comentariul fixat repetă „1⁵ = ?”, nu întrebarea de la început, ca să nu dea răspunsul 8 celor care citesc întâi comentariile.
  Niciun alt îndemn rostit (fără „urmărește”, „salvează” sau trimitere la site).
  - De ce 1⁵: capcana e aceeași greșeală ca în clip (1 · 5 = 5), deci cine a înțeles regula scrie 1, iar cine nu, scrie 5. Comentariile se împart și arată dacă regula a fost înțeleasă.
- Public: clasa a 5-a (puterea cu exponent natural), recapitulare la clasele 6–8; părinții care ajută la teme

## Începutul (primele ~3 s identice cu 011–013)
- **Cadrul 0 (secunda 0):** „2³ = 6” deja complet vizibil, scris foarte mare, negru. Exponentul „3” clar ridicat și destul de mare ca să nu se citească „23” pe telefon (de verificat pe planșa QA, la cadrul 0). Fără titlu, etichetă de serie, fade-in sau ecran gol.
- **Mișcare din cadrul 0:** expresia are deja un impuls scurt de scară, iar linia roșie începe să se traseze imediat peste „6”, identic ca stil cu 011–013. Tăierea e completă până la 0,8 s.
- **Vocea:** „De ce e greșit?” (15 caractere, ~1,1 s estimat). Începe cât mai aproape de 0 și se termină cel târziu la 2 s. Expresia nu se citește cu voce tare (lecția 006).
- **De ce păcălește (≈1,1–4 s):** motivul tentant în cuvinte simple, fără notație rostită și fără „mulți spun” (de exemplu: „ai înmulțit doi cu trei”; formularea o alege Agentul 2).
- **Întrebarea testată (≈4–6,5 s):** „Tu cât zici că e corect? Scrie, apoi verifică.” (~46 de caractere, ~3,3 s). „= ?” apare odată cu „Tu cât zici”. Pauza după întrebare: cel mult 0,8 s (`voce-pauze.json`), ca să nu pierdem spectatorii; nu 1,5 s ca la itemii cu variante.
- Titlul de lucru rămâne pentru titlul de pe platforme (Agentul 6).

## Desfășurare și buget
Durata țintă: ~30–33 s în total (admis 28–35 s; aceeași abatere de la standardul de 35–55 s ca la 011–013), adică **380–420 de caractere rostite, maximum 440**, cu spații și punctuație, numerele în litere. La ~14 caractere pe secundă, 380–420 înseamnă ~27–30 s de voce, plus ~2–2,5 s de pauze. Cele ~46 de caractere ale întrebării noi se iau din dovadă, nu din început sau din întrebarea finală.

| Parte | Durată orientativă | Caractere | Conținut |
|---|---|---|---|
| Început | 0–1,1 s | 15 | „2³ = 6” tăiat + „De ce e greșit?” |
| De ce păcălește | 1,1–4 s | ~40 | s-a înmulțit doi cu trei |
| Întrebarea testată | 4–7 s | ~46 | „Tu cât zici că e corect? Scrie, apoi verifică.” + „= ?” pe ecran |
| Dovada | 7–19 s | ~140 | exponentul spune de câte ori apare doiul ca factor: 2 · 2 · 2; doi ori doi, patru; ori doi, opt |
| Concluzia | 19–27 s | ~110 | 2³ = 8 (abia aici apare 8); 6 ar fi 2 · 3, adică 2 + 2 + 2 |
| Întrebarea finală | 27–32 s | ~45 | „1⁵ = ?” pe ecran + CTA |

## Note pentru agenți
- Scenarist: o singură idee (exponentul = de câte ori scrii baza ca factor). Contrastul cu înmulțirea („înmulțirea adună de mai multe ori, puterea înmulțește de mai multe ori”) e cel mult o frază, în concluzie. Fără reguli de calcul cu puteri, fără puteri ale lui 10, fără exponent 0 sau 1 explicat, fără numere negative sau paranteze (subiectul lui 006). În primele ~7 s nicio notație rostită. Mai târziu, puterea se rostește într-o singură formă aleasă („doi la puterea a treia” sau „doi la a treia”), păstrată peste tot; „la cub” cel mult o dată, ca nume. Nu se spune nicăieri cifra 8 înainte de concluzie, nici „patru ori doi” înainte de dovadă.
- Designer: varianta propusă, cei trei factori „2 · 2 · 2” apar pe rând, cu „1, 2, 3” mic sub ei (legătura cu exponentul 3, care se colorează albastru); apoi 2 · 2 = 4, 4 · 2 = 8. Opțional, un cub 2 x 2 x 2 din 8 cubulețe construit pe straturi (2, apoi 4, apoi 8), dacă rămâne lizibil în 800 px; altfel doar factorii. 6 gri după tăiere, baza 2 și exponentul 3 albastre (date), „?” roșu (element căutat); concluzia „2³ = 8” neagră, cu marker galben, ca la 011–013. „= ?” de la ~4 s rămâne pe ecran până când 8 îl înlocuiește la concluzie. Exponenții („³”, „⁵”) mari și lizibili, verificați pe planșa QA.
- Post-producție: linii de subtitrare de cel mult ~24 de caractere, cuvânt cu cuvânt ca vocea; prima linie apare odată cu vocea. Subtitrarea întrebării de la ~4 s nu are voie să conțină răspunsul. Numerele în subtitrări în aceeași formă ca în voce.
- Distribuție: titlul, descrierea și hashtag-urile nu dau nici 8, nici răspunsul la 1⁵. Comentariul fixat: „1⁵ = ?” (repetă întrebarea finală). Ora postării pe TikTok: 12:30, ca la 011–013; se notează în jurnal și ora la care a fost pus comentariul fixat.
- Voce și înregistrare: fără liniște la început; pe planșa QA se verifică separat cadrul 0, secunda 0,8 (tăierea completă) și momentul apariției lui „= ?”.

## Ce trebuie să fie corect neapărat (pentru Agentul 3)
- 2³ = 2 · 2 · 2 = 8; 2 · 3 = 6 = 2 + 2 + 2; deci 2³ ≠ 6.
- Formularea regulii: exponentul arată **de câte ori apare baza ca factor**, nu „de câte ori înmulțești” (în 2 · 2 · 2 sunt doar două înmulțiri). De verificat orice frază de tipul „înmulțești de trei ori”.
- Contrastul „înmulțirea e adunare repetată, puterea e înmulțire repetată”, dacă apare: corect pentru exponent natural ≥ 2 și pentru factor natural; clipul nu generalizează la alți exponenți.
- Desenul, dacă e cubul: 2 x 2 x 2 = exact 8 cubulețe egale, straturile 2, 4, 8 corecte; dacă se spune „volum”, formularea trebuie să fie corectă la nivel de clasa a 5-a.
- Întrebarea finală: 1⁵ = 1 · 1 · 1 · 1 · 1 = 1. Greșeala plauzibilă: 5 (1 · 5). Valorile sunt doar pentru audit și nu apar în clip.
- Răspunsul la întrebarea de la ~4–5 s (8) nu apare în voce, subtitrări sau pe ecran înainte de concluzie.
- Formularea întrebării testate („Tu cât zici că e corect? Scrie, apoi verifică.”): corectă gramatical și fără să sugereze un răspuns.
- De confirmat după programă: puterea cu exponent natural a unui număr natural la clasa a 5-a.
- Notația: exponent ca indice superior, „·” pentru înmulțire, fără „^”, „×” sau „*” pe ecran.
- Fără afirmații despre câți elevi greșesc („mulți”, „toată lumea”, procente).

## Testul
- **Ipoteza (4, din analiza din 23.12):** comentariile vin din întrebarea de la început. Dacă spectatorul e pus să scrie un număr la ~4–5 s, înainte de explicație, cresc comentariile la 1.000 de vizualizări.
- **Ce se schimbă față de 011–013:** doar întrebarea de la ~4–5 s (și subiectul, ca la fiecare episod). Cadrul 0, tăierea, „De ce e greșit?”, durata, stilul, vocea, subtitrările, CTA-ul de final și ora postării rămân la fel.
- **Condiție înainte de randarea finală:** 012 se citește la 48 h pe 24.12, 12:30, iar 013 pe 25.12, 13:10. Dacă amândouă ies în intervalul 36–48% la 3 s, începutul se discută cu utilizatorul înainte de randare (recomandarea din 23.12).
- **Ce se măsoară la 48 h (TikTok Studio, manual):**
  - comentarii la 1.000 de vizualizări: baza formatului ~0,69 (011); un prim pas peste ~1,34 (010); reperul ~6,4 (004); comparat și cu 012 și 013, care au același început fără întrebarea de la ~4–5 s;
  - câte comentarii răspund la întrebarea de la început (2³) și câte la cea de final (1⁵), plus, la fiecare, câte sunt corecte (8, respectiv 1) și câte cad în capcană (6 sau alt număr, respectiv 5). Se notează doar ce se numără efectiv;
  - paza pentru retenție: rămași la 3 s cel puțin 49%. Dacă Studio arată curba, se notează și procentul rămas la 5 s și la 10 s, ca să vedem dacă întrebarea de la ~4–5 s îi face pe spectatori să plece;
  - în plus, ca la 011–013: % vizionat, timp mediu, vizionări complete, vizualizări, salvări, distribuiri, urmăritori, ora postării, ora comentariului fixat.
- **Limite:** 6 e tăiat din cadrul 0, deci la întrebarea de început dezacordul va fi probabil mai mic decât la 004 (unde verdictul nu era dat); testul arată mai ales dacă o întrebare timpurie aduce comentarii, nu dacă aduce dispută. Un singur clip dă un semnal orientativ; subiectul și distribuția TikTok rămân variabile.

- Idei pentru episoadele următoare: „1/4 > 1/3. De ce e greșit?” (două benzi egale, CTA „Care e mai mare: 2/3 sau 3/4?”); „2² · 2³ = 2⁶. De ce e greșit?” (exponenții se adună, nu se înmulțesc; factorii scriși pe rând: 2 · 2 · 2 · 2 · 2; CTA „3² · 3 = ?”), ambele cu întrebarea de la ~4–5 s doar dacă 014 nu scade retenția la 3 s.
