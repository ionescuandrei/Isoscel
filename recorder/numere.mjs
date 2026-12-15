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

const UNU_MASC = /^\s+(?:leu|ban|centimetru|metru|kilogram|gram|litru|unghi|triunghi|pătrat|dreptunghi|romb|număr|grad|răspuns|caz|punct|pas|rest|minut|an|elev|exemplu|procent)(?![\p{L}])/iu;
const UNU_FEM = /^\s+(?:latură|soluție|oră|zi|secundă|cifră|fracție|dreaptă|diagonală|bilă|carte|problemă|operație|jumătate|treime|zecime|sută|mie)(?![\p{L}])/iu;

export function numereInLitere(text) {
  // „10%” → „10 la sută” (procentul se citește la masculin: „zece la sută”, „douăzeci și unu la sută”).
  text = text.replace(/(\d+(?:,\d+)?)\s*%/g, '$1 la sută');
  return text.replace(/\d+(?:,\d+)?/g, (m, poz) => {
    const dupa = text.slice(poz + m.length);
    // „1 leu” → „un leu”, „1 latură” → „o latură” (la 1 urmat de substantiv; „1 plus 1” rămâne „unu plus unu”).
    if (m === '1' && UNU_MASC.test(dupa)) return 'un';
    if (m === '1' && UNU_FEM.test(dupa)) return 'o';
    const fem = PLURAL_FEM.test(dupa);
    const [a, b] = m.split(',');
    if (b === undefined) return inLitere(Number(a), fem);
    return inLitere(Number(a)) + ' virgulă ' + '0'.repeat(b.length - b.replace(/^0+/, '').length).split('').map(() => 'zero ').join('') + (Number(b) ? inLitere(Number(b)) : '');
  }).replace(/ {2,}/g, ' ').trim()
    // Propoziția care începe cu un număr începe cu majusculă: „10% din 110.” → „Zece la sută din o sută zece.”
    .replace(/(^|[.!?…]\s+)(\p{Ll})/gu, (m, a, b) => a + b.toUpperCase());
}

// Ce rămâne după transcriere și ar fi citit greșit (cifre, °, ², √, =, + ...).
export const simboluriRamase = t => [...new Set(t.match(/[^\p{L}\p{M}\s.,;:!?…„”"'’()–-]/gu) || [])];
