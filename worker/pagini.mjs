// Paginile listei de părinți: node worker/pagini.mjs scrie site/parinti/*.html (nu se editează de mână).
// Fără JavaScript: formularul e HTML simplu, trimis la /api/abonare (worker/abonare.mjs).
import fs from 'fs';
const DIR = new URL('../site/parinti/', import.meta.url);
fs.mkdirSync(DIR, { recursive: true });

const pagina = (titlu, desc, corp, index = false) => `<!DOCTYPE html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titlu} · isoscel</title>
<meta name="description" content="${desc}">
${index ? '<link rel="canonical" href="https://isoscel.com/parinti/">' : '<meta name="robots" content="noindex">'}
<meta name="theme-color" content="#15171c">
<link rel="icon" type="image/png" href="/img/favicon.png">
<link rel="stylesheet" href="/stil.css">
<link rel="stylesheet" href="/parinti/parinti.css">
</head>
<body>
<header class="board">
  <div class="wrap top">
    <a class="brand" href="/"><img src="/img/logo.webp" alt="" width="40" height="40">isoscel</a>
    <nav aria-label="Secțiuni"><a href="/curs/">Cursuri</a><a href="/#fise">Fișe gratuite</a></nav>
  </div>
</header>
<main class="paper">
  <article class="doc">
${corp}
  </article>
</main>
<footer>
  <div class="wrap">
    <span>© 2026 isoscel</span>
    <span><a href="/confidentialitate">Confidențialitate</a> · <a href="/">Acasă</a></span>
  </div>
</footer>
</body>
</html>
`;

// Formularul, refolosit și pe alte pagini (lecții, teste): sursa spune de unde a venit abonarea
export const formular = (sursa = 'parinti') => `<form class="abonare" method="post" action="/api/abonare">
      <label for="email">Adresa ta de e-mail</label>
      <input id="email" name="email" type="email" required maxlength="254" autocomplete="email" inputmode="email" placeholder="nume@exemplu.ro">
      <label class="acord"><input type="checkbox" name="acord" value="da" required> <span>Sunt părinte sau adult și vreau să primesc e-mailul săptămânal isoscel. Am citit <a href="/confidentialitate">politica de confidențialitate</a>.</span></label>
      <div class="capcana" aria-hidden="true"><label for="site">Nu completa acest câmp</label><input id="site" name="site" type="text" tabindex="-1" autocomplete="off"></div>
      <input type="hidden" name="sursa" value="${sursa}">
      <button class="btn btn-ink" type="submit">Mă abonez</button>
      <p class="mic">După ce apeși, primești un e-mail de confirmare. Adresa intră în listă doar după ce apeși linkul din el.</p>
    </form>`;

const P = {
  'index.html': pagina('Capcana săptămânii, pentru părinți', 'Un e-mail scurt pe săptămână pentru părinții copiilor din clasele 5–8: greșeala de matematică a săptămânii, întrebări de pus copilului și lecția gratuită potrivită.', `    <h1>Capcana săptămânii, pentru părinți</h1>
    <p class="src">Un e-mail scurt, o dată pe săptămână. Gratuit.</p>
    <p>Fiecare e-mail are trei lucruri:</p>
    <ul>
      <li><strong>Greșeala săptămânii:</strong> o capcană de matematică în care cad mulți copii din clasele 5–8, explicată pe înțeles.</li>
      <li><strong>Trei întrebări</strong> pe care i le poți pune copilului, ca să vezi dacă a înțeles.</li>
      <li><strong>Linkul spre lecția și fișa gratuită</strong> de pe isoscel.com, dacă vrea să exerseze.</li>
    </ul>
    <p>Fără reclame. Te dezabonezi cu un clic, din orice e-mail.</p>
    ${formular('parinti')}
    <p class="mic">Formularul e pentru adulți. Dacă ești elev, roagă un părinte să se aboneze. Nu cerem nimic despre copil.</p>`, true),
  'verifica.html': pagina('Verifică-ți e-mailul', 'Confirmă abonarea din e-mailul primit.', `    <h1>Verifică-ți e-mailul</h1>
    <p>Ți-am trimis un e-mail de confirmare. Apasă linkul din el ca adresa să intre în listă. Până atunci nu primești nimic de la noi.</p>
    <p>Dacă nu-l găsești în câteva minute, uită-te și în Spam sau în Promoții.</p>
    <p><a class="btn btn-ink" href="/curs/">Între timp, vezi lecțiile gratuite</a></p>`),
  'confirmat.html': pagina('Gata, ești în listă', 'Abonarea la Capcana săptămânii e confirmată.', `    <h1>Gata, ești în listă</h1>
    <p>Mulțumim! Primul e-mail „Capcana săptămânii” vine săptămâna aceasta. Dacă vrei să te dezabonezi, linkul e la finalul fiecărui e-mail.</p>
    <p><a class="btn btn-ink" href="/curs/">Vezi lecțiile gratuite</a></p>`),
  'eroare-adresa.html': pagina('Adresa nu pare corectă', 'Adresa de e-mail nu pare corectă.', `    <h1>Adresa nu pare corectă</h1>
    <p>Verifică adresa de e-mail (de exemplu, să aibă @ și un punct după el) și încearcă din nou.</p>
    ${formular('parinti')}`),
  'eroare-acord.html': pagina('Lipsește acordul', 'Bifează acordul ca să te abonezi.', `    <h1>Lipsește acordul</h1>
    <p>Ca să te abonăm, avem nevoie să bifezi căsuța de acord. Fără ea nu păstrăm adresa.</p>
    ${formular('parinti')}`),
  'eroare.html': pagina('Nu a mers, încearcă din nou', 'Abonarea nu a reușit.', `    <h1>Nu a mers, încearcă din nou</h1>
    <p>Nu am putut trimite e-mailul de confirmare. Încearcă din nou peste câteva minute. Adresa ta nu a fost păstrată.</p>
    ${formular('parinti')}`)
};
for (const [n, h] of Object.entries(P)) fs.writeFileSync(new URL(n, DIR), h);
fs.writeFileSync(new URL('parinti.css', DIR), `.abonare{display:grid;gap:10px;max-width:520px;margin:26px 0;padding:22px;background:#fff;border:2px solid #15171c;border-radius:16px}
.abonare label{font-weight:600}
.abonare input[type=email]{font:inherit;font-size:18px;padding:12px 14px;border:2px solid #15171c;border-radius:12px;width:100%;box-sizing:border-box}
.abonare input[type=email]:focus{outline:3px solid #ffd92e;outline-offset:1px}
.abonare .acord{display:flex;gap:10px;align-items:flex-start;font-weight:400}
.abonare .acord input{width:20px;height:20px;margin-top:3px;flex:none;accent-color:#15171c}
.abonare button{justify-self:start;font:inherit;cursor:pointer}
.abonare .capcana{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.mic{font-size:15px;color:#5a606b}
`);
console.log('site/parinti:', Object.keys(P).join(', '), '+ parinti.css');
