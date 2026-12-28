// Lista părinților: formularul de pe isoscel.com/parinti trimite aici adresa, iar Worker-ul o dă mai departe la Brevo,
// cu dublă confirmare (Brevo trimite e-mailul cu linkul de confirmare; adresa intră în listă doar după clic).
// Nu scrie nimic în jurnale și nu păstrează nimic: adresa trece doar spre Brevo.
// Secrete și variabile (npx wrangler secret put …): BREVO_API_KEY, BREVO_LISTA (id-ul listei), BREVO_SABLON (id-ul șablonului DOI).
// Local, fără Brevo: SIMULARE=1 în .dev.vars (adresa nu pleacă nicăieri).
const BAZA = 'https://isoscel.com';
const ORIGINI = ['https://isoscel.com', 'https://www.isoscel.com', 'https://isoscel.soscel.workers.dev', 'http://localhost:8787', 'http://127.0.0.1:8787'];
const SURSE = ['parinti', 'lectie', 'test', 'acasa', 'fise', 'bio'];
const du = (url, cale) => Response.redirect(new URL(cale, url).toString(), 303);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== '/api/abonare') return env.ASSETS.fetch(req);
    if (req.method !== 'POST') return new Response('Metodă nepermisă', { status: 405, headers: { Allow: 'POST' } });
    const o = req.headers.get('Origin');
    if (o && !ORIGINI.includes(o)) return new Response('Origine nepermisă', { status: 403 });

    let f;
    try { f = await req.formData(); } catch { return du(url, '/parinti/eroare'); }
    // Câmpul ascuns „site” îl completează doar roboții: le spunem că a mers, fără să trimitem nimic
    if (String(f.get('site') || '')) return du(url, '/parinti/verifica');
    const email = String(f.get('email') || '').trim().toLowerCase();
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return du(url, '/parinti/eroare-adresa');
    if (f.get('acord') !== 'da') return du(url, '/parinti/eroare-acord');
    const sursa = SURSE.includes(String(f.get('sursa'))) ? String(f.get('sursa')) : 'parinti';

    if (env.SIMULARE === '1') return du(url, '/parinti/verifica?simulare=1');
    if (!env.BREVO_API_KEY || !env.BREVO_LISTA || !env.BREVO_SABLON) return du(url, '/parinti/eroare');

    const corp = { email, includeListIds: [Number(env.BREVO_LISTA)], templateId: Number(env.BREVO_SABLON), redirectionUrl: BAZA + '/parinti/confirmat' };
    // Atributul SURSA trebuie creat întâi în Brevo; până atunci nu-l trimitem, altfel Brevo refuză cererea
    if (env.BREVO_ATRIBUT_SURSA === '1') corp.attributes = { SURSA: sursa };
    let r;
    try {
      r = await fetch('https://api.brevo.com/v3/contacts/doubleOptinConfirmation', {
        method: 'POST', headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(corp) });
    } catch { return du(url, '/parinti/eroare'); }
    // Diagnostic: doar statusul și codul Brevo, fără adresă (se vede cu npx wrangler tail)
    if (!r.ok) { const t = await r.clone().text().catch(() => ''); console.log('brevo', r.status, t.replace(/[^\s"@]+@[^\s"]+/g, '<adresa>').slice(0, 300)); }
    // 201 = e-mailul de confirmare a plecat. La o adresă deja abonată nu spunem nimic diferit, ca formularul să nu arate cine e în listă.
    if (r.ok || r.status === 400) {
      if (r.status === 400) { const e = await r.json().catch(() => ({})); if (e.code !== 'duplicate_parameter' && e.code !== 'duplicate_request') return du(url, '/parinti/eroare'); }
      return du(url, '/parinti/verifica');
    }
    return du(url, '/parinti/eroare');
  }
};
