// Verifică răspunsul la întrebarea din clip. Nimic nu se salvează și nu se trimite.
(() => {
  const $ = i => document.getElementById(i), f = $('f'), q = JSON.parse(f.dataset.q), fb = $('fb'), arata = $('arata');
  let gresite = 0;
  const cmmdc = (a, b) => b ? cmmdc(b, a % b) : a;
  // Același număr scris altfel (2,50 sau 2.5; 6/8 sau 3/4) dă aceeași valoare. null = nu e un răspuns de verificat.
  const citeste = () => {
    if (q.tip === 'nr') {
      const s = $('r').value.replace(/\s/g, '').replace(/[−–—]/g, '-').replace(',', '.').replace(/^=/, '');
      if (Number(q.ok) >= 1000 && /^\d{1,3}(\.\d{3})+$/.test(s)) return s.replace(/\./g, ''); // 30.000 = 30 000
      return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(s) ? String(Number(s)) : null;
    }
    const a = $('r').value.trim(), b = $('r2').value.trim();
    if (!/^\d+$/.test(a) || !/^\d+$/.test(b) || !+b) return null;
    return [+a, +b];
  };
  const redus = ([a, b]) => { const d = cmmdc(a, b) || 1; return a / d + '/' + b / d; };
  const spune = (html, bun) => { fb.innerHTML = html; fb.className = 'fb' + (bun ? ' bun' : ''); fb.hidden = false; };
  const deschide = () => { $('rez').hidden = false; arata.hidden = true; };
  const verifica = v => {
    if (v === null) return spune(q.tip === 'fr' ? 'Scrie un număr sus și un număr jos, diferit de 0.' : 'Scrie un număr, de exemplu 4 sau 1,2.');
    const val = q.tip === 'fr' ? redus(v) : v, egal = x => q.tip === 'fr' ? redus(x.split('/').map(Number)) === val : x === val;
    if (egal(q.ok)) { spune('<strong>Corect! Ai ocolit capcana.</strong>', true); return deschide(); }
    const c = q.cap.find(x => egal(x[0]));
    gresite++;
    spune('<strong>Nu încă.</strong> ' + (c ? c[1] : q.sfat) + (c && q.tip !== 'alege' ? '<br><strong>Indiciu:</strong> ' + q.sfat : ''));
    if (gresite > 1 || (q.tip === 'alege' && f.children.length === 2)) arata.hidden = $('rez').hidden === false;
  };
  f.addEventListener('submit', e => { e.preventDefault(); if (q.tip !== 'alege') verifica(citeste()); });
  f.addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b) return;
    for (const x of f.children) x.setAttribute('aria-pressed', x === b);
    verifica(b.dataset.v);
  });
  arata.addEventListener('click', deschide);
})();
