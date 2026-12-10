// Scrie numerele din voiceover în litere, ca vocea sintetică să le citească sigur în română.
const U = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă', 'zece', 'unsprezece', 'doisprezece',
  'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece'];
const Z = ['', '', 'douăzeci', 'treizeci', 'patruzeci', 'cincizeci', 'șaizeci', 'șaptezeci', 'optzeci', 'nouăzeci'];
const FEM = { 1: 'una', 2: 'două', 12: 'douăsprezece' };

export function inLitere(n, fem = false) {
  if (n < 20) return (fem && FEM[n]) || U[n];
  if (n < 100) return Z[Math.floor(n / 10)] + (n % 10 ? ' și ' + inLitere(n % 10, fem) : '');
  const grup = (k, unu, multe) => k === 1 ? unu : inLitere(k, true) + (k >= 20 && (k % 100 === 0 || k % 100 >= 20) ? ' de ' : ' ') + multe;
  const rest = (r) => r ? ' ' + inLitere(r, fem) : '';
  if (n < 1000) return grup(Math.floor(n / 100), 'o sută', 'sute') + rest(n % 100);
  if (n < 1e6) return grup(Math.floor(n / 1000), 'o mie', 'mii') + rest(n % 1000);
  throw new Error('Număr prea mare pentru transcriere: ' + n);
}

// Substantive feminine sau neutre la plural: „2 laturi” → „două laturi”. Restul numerelor rămân la masculin („2” → „doi”).
const PLURAL_FEM = /^\s+(?:de\s+)?(?:grade|laturi|unghiuri|triunghiuri|cifre|ori|numere|părți|soluții|răspunsuri|cazuri|secunde|minute|ore|zile|fracții|drepte|puncte|feluri|mere|pătrate|cercuri|diagonale|fețe|muchii|bile|cărți|probleme|operații|sute|mii)(?![\p{L}])/iu;

export function numereInLitere(text) {
  return text.replace(/\d+(?:,\d+)?/g, (m, poz) => {
    const fem = PLURAL_FEM.test(text.slice(poz + m.length));
    const [a, b] = m.split(',');
    if (b === undefined) return inLitere(Number(a), fem);
    return inLitere(Number(a)) + ' virgulă ' + '0'.repeat(b.length - b.replace(/^0+/, '').length).split('').map(() => 'zero ').join('') + (Number(b) ? inLitere(Number(b)) : '');
  }).replace(/ {2,}/g, ' ').trim();
}

// Ce rămâne după transcriere și ar fi citit greșit (cifre, °, ², √, =, + ...).
export const simboluriRamase = t => [...new Set(t.match(/[^\p{L}\p{M}\s.,;:!?…„”"'’()–-]/gu) || [])];
