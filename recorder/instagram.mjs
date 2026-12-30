// Imaginile profilului de Instagram: copertele Reels (9:16, conținutul în decupajul 3:4 din grilă), copertele Highlights și story-urile lor.
// Folosire: node recorder/instagram.mjs            generează tot în instagram/{coperte,highlights,stories} + previzualizare.png
//           node recorder/instagram.mjs 010        doar coperta clipului 010 (+ previzualizarea)
//           node recorder/instagram.mjs facebook   doar imaginile postărilor de pe Facebook
// Copertele ajung și în site/coperte/NNN.jpg; după npx wrangler deploy, meta.mjs le pune singur pe Reels.
// Clip nou: se adaugă un rând în COPERTE. Textele și numerele se iau din 01-script.md aprobat, fără răspuns pe copertă.
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from './browser.mjs';
import { iso, zero } from '../fise/caiet-clasa-5/motor.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), OUT = join(ROOT, 'instagram');
const HARTIE = { fond: '#fdfdfb', g1: '#dfe8f4', g2: '#c6d6ec', cern: '#15171c', caseta: '#fff', rosu: '#ef3b2c', alb: '#1a5cff', gri: '#5b606b', pil: '#15171c', pilT: '#fff' };
const TABLA = { fond: '#15171c', g1: '#1f232b', g2: '#2b313c', cern: '#f4f5f7', caseta: '#1d2027', rosu: '#ff6a5a', alb: '#7fa6ff', gri: '#b4bac6', pil: '#ffd92e', pilT: '#15171c' };

const T = (x, y, s, t, f, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" fill="${f}" ${extra}>${t}</text>`;
const L = (x1, y1, x2, y2, c, w = 12) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const caseta = (p, y, h) => `<rect x="80" y="${y}" width="920" height="${h}" rx="36" fill="${p.caseta}" stroke="${p.cern}" stroke-width="10"/>`;
// Liniuță de egalitate, perpendiculară pe mijlocul segmentului.
const tic = (x1, y1, x2, y2, c, r = 26) => { const d = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / d * r, ny = (x2 - x1) / d * r, mx = (x1 + x2) / 2, my = (y1 + y2) / 2; return L(mx - nx, my - ny, mx + nx, my + ny, c, 10); };
const variante = (p, v) => v.map((t, i) => { const x = i % 2 ? 560 : 80, y = 1070 + (i >> 1) * 145;
  return `<rect x="${x}" y="${y}" width="440" height="120" rx="24" fill="${p.caseta}" stroke="${p.gri}" stroke-width="4"/>${T(x + 220, y + 80, 58, `<tspan fill="${p.alb}">${'ABCD'[i]})</tspan> ${t}`, p.cern)}`; }).join('');

const COPERTE = [
  { id: '001', serie: 'Capcane de geometrie', titlu: ['Isoscel, cu un', 'unghi de 40°'], jos: 'Celelalte două?', fig: p => {
    const A = [540, 850], B = [270, 1330], C = [810, 1330];
    return `<path d="M${A}L${B}L${C}Z" fill="${p.caseta}" stroke="${p.cern}" stroke-width="12" stroke-linejoin="round"/>` + L(...A, ...B, p.alb) + L(...A, ...C, p.alb)
      + tic(...A, ...B, p.alb) + tic(...A, ...C, p.alb) + T(540, 1030, 84, '?', p.rosu) + T(372, 1300, 84, '?', p.rosu) + T(708, 1300, 84, '?', p.rosu); } },
  { id: '002', serie: 'Capcane de geometrie', titlu: ['Triunghi de', '3, 4 și 8 cm'], jos: 'Se poate desena?', fig: p => { // la scară: 100 px = 1 cm
    const s = (y, n, c) => L(140, y, 140 + n * 100, y, c, 18) + L(140, y - 24, 140, y + 24, c, 10) + L(140 + n * 100, y - 24, 140 + n * 100, y + 24, c, 10) + T(140 + n * 50, y - 42, 66, n + ' cm', c);
    return s(960, 3, p.alb) + s(1140, 4, p.alb) + s(1320, 8, p.rosu); } },
  { id: '003', serie: 'Capcane de geometrie', titlu: ['Pătratul', 'e dreptunghi?'], jos: 'Tu ce spui?', fig: p => {
    const a = 320, b = 850, c = 760, d = 1290, m = 48, q = (x, y, sx, sy) => `<path d="M${x + sx * m} ${y}V${y + sy * m}H${x}" fill="none" stroke="${p.cern}" stroke-width="8"/>`;
    return `<rect x="${a}" y="${b}" width="440" height="440" fill="${p.caseta}" stroke="${p.rosu}" stroke-width="14" stroke-linejoin="round"/>`
      + tic(a, b, c, b, p.rosu) + tic(c, b, c, d, p.rosu) + tic(a, d, c, d, p.rosu) + tic(a, b, a, d, p.rosu) + q(a, b, 1, 1) + q(c, b, -1, 1) + q(a, d, 1, -1) + q(c, d, -1, -1); } },
  { id: '004', serie: 'Capcane de aritmetică', titlu: ['Ordinea', 'operațiilor'], jos: 'Tu cât obții?', fig: p => caseta(p, 920, 320)
    + T(540, 1128, 132, `8 <tspan fill="${p.alb}">−</tspan> 3 <tspan fill="${p.alb}">+</tspan> 2 = <tspan fill="${p.rosu}">?</tspan>`, p.cern) },
  { id: '005', serie: 'Capcane de aritmetică', titlu: ['Scumpit,', 'apoi ieftinit'], jos: 'Costă la fel?', fig: p => caseta(p, 860, 440)
    + T(540, 1020, 120, '100 lei', p.cern) + T(330, 1210, 110, '+10%', p.alb) + T(750, 1210, 110, '−10%', p.rosu) },
  { id: '006', serie: 'Capcane de aritmetică', titlu: ['Același', 'rezultat?'], jos: 'Tu ce spui?', fig: p => { const pt = `<tspan font-size="84" dy="-62">2</tspan>`;
    return caseta(p, 830, 250) + caseta(p, 1120, 250) + T(540, 1008, 150, '−3' + pt, p.cern) + T(540, 1298, 150, `<tspan fill="${p.rosu}">(</tspan>−3<tspan fill="${p.rosu}">)</tspan>${pt}`, p.cern); } },
  { id: '007', serie: 'Tip EN · Subiectul I.1', en: 1, titlu: ['Ordinea', 'operațiilor'], jos: 'Pe care o încercuiești?', fig: p => caseta(p, 790, 230)
    + T(540, 945, 112, `45 − 3<tspan font-size="64" dy="-44">2</tspan><tspan dy="44"> · 4 : 6</tspan>`, p.cern) + variante(p, ['6', '24', '39', '41']) },
  { id: '008', serie: 'Tip EN · Subiectul II.3', en: 1, titlu: ['Isoscel,', 'perimetrul 36 cm'], jos: 'Cât e AB?', fig: p => { // la scară: baza 10, laturile 13, înălțimea 12
    const A = [540, 860], B = [360, 1292], C = [720, 1292];
    return `<path d="M${A}L${B}L${C}Z" fill="${p.caseta}"/>` + L(...B, ...C, p.cern) + L(...A, ...C, p.alb) + L(...A, ...B, p.rosu, 16) + tic(...A, ...B, p.rosu) + tic(...A, ...C, p.alb)
      + T(540, 836, 58, 'A', p.cern) + T(316, 1312, 58, 'B', p.cern) + T(764, 1312, 58, 'C', p.cern) + T(370, 1070, 100, '?', p.rosu) + T(540, 1372, 60, '10 cm', p.cern); } },
  { id: '009', serie: 'Tip EN · Subiectul I.2', en: 1, titlu: ['6 caiete', 'costă 42 de lei'], jos: 'Cât costă 2?', fig: p => {
    const c = (x, y, col) => `<rect x="${x}" y="${y}" width="116" height="156" rx="12" fill="${p.caseta}" stroke="${col}" stroke-width="9"/>` + [0, 1, 2, 3].map(i => L(x - 12, y + 30 + i * 32, x + 12, y + 30 + i * 32, col, 7)).join('');
    return [0, 1, 2, 3, 4, 5].map(i => c(112 + i * 148, 850, p.alb)).join('') + c(270, 1160, p.rosu) + c(418, 1160, p.rosu) + T(720, 1278, 116, `= <tspan fill="${p.rosu}">?</tspan>`, p.cern); } },
  { id: '010', serie: 'Capcane de aritmetică', titlu: ['Împărțit la', 'o jumătate'], jos: 'Tu cât obții?', fig: p => caseta(p, 870, 420)
    + T(290, 1128, 160, '6', p.alb) + T(415, 1122, 140, ':', p.cern) + T(540, 1050, 130, '1', p.alb) + L(482, 1082, 598, 1082, p.alb) + T(540, 1220, 130, '2', p.alb) + T(690, 1128, 140, '=', p.cern) + T(820, 1132, 160, '?', p.rosu) },
  { id: '011', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(540, 1010, 150, '0,3 · 0,2', p.cern) + T(330, 1225, 170, '=', p.cern) + T(610, 1225, 190, '0,6', p.cern) + L(435, 1230, 785, 1095, p.rosu, 20) },
  { id: '012', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => { const fr = (x, n, m, c) => T(x, 1010, 120, n, c) + L(x - 52, 1046, x + 52, 1046, c, 11) + T(x, 1166, 120, m, c);
    return caseta(p, 830, 470) + fr(220, '1', '2', p.cern) + T(345, 1090, 120, '+', p.alb) + fr(470, '1', '3', p.cern) + T(610, 1090, 120, '=', p.cern) + fr(770, '2', '5', p.cern) + L(700, 1210, 850, 900, p.rosu, 18); } },
  { id: '013', serie: 'Capcane de aritmetică', titlu: ['Ce e', 'mai mare?'], jos: 'Tu ce spui?', fig: p => caseta(p, 830, 470)
    + T(250, 1100, 150, '0,5', p.alb) + T(472, 1085, 76, 'sau', p.gri) + T(762, 1100, 150, '0,45', p.alb) + T(540, 1250, 130, '?', p.rosu) },
  { id: '014', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(300, 1150, 200, '2', p.cern) + T(392, 1040, 110, '3', p.cern) + T(540, 1150, 170, '=', p.cern) + T(760, 1150, 200, '6', p.cern) + L(680, 1185, 840, 960, p.rosu, 20) },
  { id: '015', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(190, 1130, 160, '2', p.cern) + T(270, 1040, 92, '2', p.cern) + T(355, 1115, 130, '·', p.cern) + T(450, 1130, 160, '2', p.cern) + T(530, 1040, 92, '3', p.cern) + T(655, 1130, 140, '=', p.cern) + T(800, 1130, 160, '2', p.cern) + T(882, 1040, 92, '6', p.cern) + L(725, 1165, 930, 1040, p.rosu, 18) },
  { id: '016', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => { const fr = (x, n, m) => T(x, 1015, 150, n, p.cern) + L(x - 65, 1065, x + 65, 1065, p.cern, 13) + T(x, 1225, 150, m, p.cern);
    return caseta(p, 830, 470) + fr(270, '1', '4') + T(540, 1120, 200, '&gt;', p.cern) + fr(810, '1', '3') + L(480, 1150, 600, 975, p.rosu, 18); } },
  { id: '017', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(540, 1010, 160, '6 : 2 · 3', p.cern) + T(430, 1225, 170, '=', p.cern) + T(640, 1225, 190, '1', p.cern) + L(560, 1250, 720, 1070, p.rosu, 20) },
  { id: '018', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(540, 1010, 150, '10 − 2 · 3', p.cern) + T(400, 1225, 170, '=', p.cern) + T(640, 1225, 190, '24', p.cern) + L(520, 1250, 760, 1070, p.rosu, 20) },
  { id: '019', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(300, 1150, 200, '5', p.cern) + T(392, 1040, 110, '0', p.cern) + T(540, 1150, 170, '=', p.cern) + T(760, 1150, 200, '0', p.cern) + L(680, 1185, 840, 960, p.rosu, 20) },
  { id: '020', serie: 'Capcane de geometrie', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(540, 1010, 170, '1 m²', p.cern) + T(235, 1220, 140, '=', p.cern) + T(605, 1220, 130, '100 cm²', p.cern) + L(330, 1245, 880, 1095, p.rosu, 18) },
  { id: '021', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(540, 1010, 160, '(2 + 3)²', p.cern) + T(400, 1225, 170, '=', p.cern) + T(640, 1225, 190, '13', p.cern) + L(520, 1250, 760, 1070, p.rosu, 20) },
  { id: '022', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(520, 1010, 180, '0,2', p.cern) + T(690, 930, 105, '2', p.cern) + T(370, 1225, 170, '=', p.cern) + T(640, 1225, 190, '0,4', p.cern) + L(500, 1250, 780, 1070, p.rosu, 20) },
  { id: '023', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(540, 1000, 140, '1 h 30 min', p.cern) + T(260, 1225, 170, '=', p.cern) + T(620, 1225, 170, '1,3 h', p.cern) + L(400, 1250, 840, 1075, p.rosu, 20) },
  { id: '024', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(290, 1010, 180, '2', p.cern) + T(375, 930, 100, '3', p.cern) + T(520, 1010, 160, '+', p.cern) + T(675, 1010, 180, '2', p.cern) + T(760, 930, 100, '3', p.cern)
    + T(400, 1225, 170, '=', p.cern) + T(610, 1225, 180, '2', p.cern) + T(695, 1145, 100, '6', p.cern) + L(500, 1215, 775, 1150, p.rosu, 20) },
  { id: '025', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(600, 1010, 150, '9 + 16', p.cern) + L(235, 965, 265, 950, p.cern, 14) + L(265, 950, 300, 1025, p.cern, 14) + L(300, 1025, 345, 868, p.cern, 14) + L(345, 868, 860, 868, p.cern, 14)
    + T(400, 1225, 170, '=', p.cern) + T(640, 1225, 190, '7', p.cern) + L(560, 1250, 720, 1070, p.rosu, 20) },
  { id: '026', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(600, 1010, 160, '16', p.cern) + L(405, 965, 435, 950, p.cern, 14) + L(435, 950, 470, 1025, p.cern, 14) + L(470, 1025, 510, 862, p.cern, 14) + L(510, 862, 710, 862, p.cern, 14)
    + T(400, 1225, 170, '=', p.cern) + T(640, 1225, 190, '8', p.cern) + L(560, 1250, 720, 1070, p.rosu, 20) },
  { id: '027', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(540, 1010, 180, '7 : 0', p.cern) + T(400, 1225, 170, '=', p.cern) + T(640, 1225, 190, '0', p.cern) + L(560, 1250, 720, 1070, p.rosu, 20) },
  { id: '028', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(540, 1010, 160, '0,5 · 10', p.cern) + T(250, 1225, 170, '=', p.cern) + T(640, 1225, 190, '0,50', p.cern) + L(430, 1250, 850, 1070, p.rosu, 20) },
  { id: '029', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(540, 1010, 160, '3 − (−2)', p.cern) + T(400, 1225, 170, '=', p.cern) + T(640, 1225, 190, '1', p.cern) + L(560, 1250, 720, 1070, p.rosu, 20) },
  { id: '030', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(540, 1010, 170, '2,5 + 1', p.cern) + T(400, 1225, 170, '=', p.cern) + T(640, 1225, 190, '2,6', p.cern) + L(500, 1250, 780, 1070, p.rosu, 20) },
  { id: '031', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(260, 1130, 190, '−5', p.cern) + T(540, 1130, 210, '&gt;', p.cern) + T(820, 1130, 190, '−3', p.cern) + L(465, 1170, 615, 970, p.rosu, 18) },
  { id: '032', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => { const fr = (x, n, m) => T(x, 1015, 150, n, p.cern) + L(x - 65, 1065, x + 65, 1065, p.cern, 13) + T(x, 1225, 150, m, p.cern);
    return caseta(p, 830, 470) + T(190, 1125, 170, '2', p.cern) + T(300, 1110, 150, '·', p.cern) + fr(420, '1', '3') + T(615, 1120, 160, '=', p.cern) + fr(820, '2', '6') + L(725, 1215, 915, 915, p.rosu, 18); } },
  { id: '033', serie: 'Capcane de aritmetică', titlu: ['De ce', 'e greșit?'], jos: 'Unde e problema?', fig: p => caseta(p, 830, 470)
    + T(540, 1010, 190, 'x + x', p.cern) + T(400, 1225, 170, '=', p.cern) + T(620, 1225, 190, 'x', p.cern) + T(715, 1135, 105, '2', p.cern) + L(540, 1255, 770, 1070, p.rosu, 20) },
];

// Triunghiul din logo, redesenat simplu: vârful sus, axa punctată, laturile egale marcate.
const semn = (cx, y, h, c, m) => { const w = h * .68, A = [cx, y], B = [cx - w, y + h], C = [cx + w, y + h];
  return `<path d="M${A}L${B}L${C}Z" fill="none" stroke="${c}" stroke-width="${h * .13}" stroke-linejoin="round"/>` + tic(...A, ...B, m, h * .13).replace(/stroke-width="10"/, `stroke-width="${h * .06}"`) + tic(...A, ...C, m, h * .13).replace(/stroke-width="10"/, `stroke-width="${h * .06}"`); };
const semnatura = (p, y) => semn(438, y - 44, 44, '#f5b800', p.cern) + `<text x="488" y="${y}" font-size="50" fill="${p.cern}">isoscel</text>`;
const marker = (y, t, s = 70) => { const w = Math.min(960, t.length * s * .6 + 90); return `<g transform="rotate(-2 540 ${y})"><rect x="${540 - w / 2}" y="${y - 54}" width="${w}" height="108" rx="14" fill="#ffd92e"/>${T(540, y + s * .35, s, t, '#15171c')}</g>`; };
const pilula = (p, y, t) => { const w = t.length * 23 + 80; return `<rect x="${540 - w / 2}" y="${y}" width="${w}" height="80" rx="40" fill="${p.pil}"/>${T(540, y + 54, 38, t, p.pilT, 'style="font-weight:600"')}`; };
const foaie = (p, corp) => `<svg viewBox="0 0 1080 1920"><defs><pattern id="g" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="${p.g1}" stroke-width="2"/></pattern>
<pattern id="G" width="300" height="300" patternUnits="userSpaceOnUse"><path d="M300 0H0V300" fill="none" stroke="${p.g2}" stroke-width="3"/></pattern></defs>
<rect width="1080" height="1920" fill="${p.fond}"/><rect width="1080" height="1920" fill="url(#g)"/><rect width="1080" height="1920" fill="url(#G)"/>${corp}</svg>`;

const coperta = c => { const p = c.en ? TABLA : HARTIE, s = Math.min(124, 1480 / Math.max(...c.titlu.map(t => t.length)));
  return foaie(p, pilula(p, 310, c.serie) + T(540, 540, s, c.titlu[0], p.cern) + T(540, 540 + s * 1.12, s, c.titlu[1], p.cern) + c.fig(p) + marker(1480, c.jos) + semnatura(p, 1625)); };

// Highlights: Instagram arată doar cercul din centru; simbolul stă în raza de ~260 px.
const Y = '#ffd92e', W = '#f4f5f7';
const HIGHLIGHTS = {
  'fise': `<path d="M400 760H600L690 850V1160H400Z" fill="none" stroke="${Y}" stroke-width="26" stroke-linejoin="round"/><path d="M600 760V850H690" fill="none" stroke="${Y}" stroke-width="20" stroke-linejoin="round"/>` + L(460, 930, 630, 930, W, 20) + L(460, 1005, 630, 1005, W, 20) + L(460, 1080, 570, 1080, W, 20),
  'en-2027': T(540, 1030, 210, 'EN', Y) + L(410, 1090, 670, 1090, W, 20),
  'capcane': semn(540, 760, 380, Y, Y).replace(/<line.*$/, '') + `<text x="540" y="1100" text-anchor="middle" font-size="230" fill="${W}">!</text>`,
  'parinti': `<circle cx="470" cy="850" r="72" fill="none" stroke="${Y}" stroke-width="26"/><path d="M330 1140V1090a140 120 0 0 1 280 0V1140" fill="none" stroke="${Y}" stroke-width="26" stroke-linecap="round"/><circle cx="700" cy="960" r="48" fill="none" stroke="${W}" stroke-width="22"/><path d="M668 1140V1130a62 62 0 0 1 104 -34V1140" fill="none" stroke="${W}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`,
};
// Story-uri: textul între y 270 și 1560; locul stickerului de link rămâne gol.
const rand = (p, y, t, c = p.cern, s = 50) => `<text x="130" y="${y}" font-size="${s}" fill="${c}" style="font-weight:600">${t}</text>`;
const loc = p => `<path d="M540 1290V1370M505 1338L540 1374L575 1338" fill="none" stroke="${p.rosu}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
const STORIES = {
  'fise': (p => foaie(p, pilula(p, 300, 'Gratuit, în PDF') + T(540, 520, 118, 'Fișe cu', p.cern) + T(540, 655, 118, 'rezolvări', p.cern)
    + caseta(p, 760, 430) + ['Capcane de aritmetică', 'Capcane de geometrie', 'Tipul de EN, Subiectul I'].map((t, i) => `<circle cx="160" cy="${863 + i * 115}" r="16" fill="${p.alb}"/><text x="205" y="${880 + i * 115}" font-size="52" fill="${p.cern}">${t}</text>`).join('') + loc(p) + semnatura(p, 1640)))(HARTIE),
  'en-2027': (p => foaie(p, pilula(p, 300, 'Clasa a 8-a · matematică') + T(540, 510, 104, 'Cum arată', p.cern) + T(540, 630, 104, 'subiectul de EN', p.cern)
    + [['I', '6 itemi grilă', '30 p'], ['II', '6 itemi grilă', '30 p'], ['III', '6 probleme', '30 p'], ['+', 'din oficiu', '10 p']].map(([a, b, c], i) => { const y = 730 + i * 145;
      return `<rect x="80" y="${y}" width="920" height="120" rx="24" fill="${p.caseta}" stroke="${p.gri}" stroke-width="4"/>${T(165, y + 82, 60, a, Y)}<text x="260" y="${y + 80}" font-size="54" fill="${p.cern}">${b}</text><text x="950" y="${y + 80}" text-anchor="end" font-size="54" fill="${p.alb}">${c}</text>`; }).join('')
    + marker(1400, 'Timp de lucru: 2 ore', 62) + T(540, 1510, 34, 'După modelul oficial CNCE, 2026–2027', p.gri, 'style="font-weight:600"') + semnatura(p, 1640)))(TABLA),
  'parinti': (p => foaie(p, pilula(p, 300, 'Pentru părinți') + T(540, 520, 100, 'Cum îl ajuți', p.cern) + T(540, 640, 100, 'în 3 pași', p.cern) + caseta(p, 750, 460)
    + rand(p, 860, `<tspan fill="${p.rosu}">1.</tspan> Oprește clipul la întrebare.`) + rand(p, 990, `<tspan fill="${p.rosu}">2.</tspan> Lasă-l să răspundă singur.`) + rand(p, 1120, `<tspan fill="${p.rosu}">3.</tspan> Continuați împreună, apoi fișa.`) + loc(p) + semnatura(p, 1640)))(HARTIE),
};

// Postarea fixată pe Facebook (4:5): se desenează pe foaia 9:16 și se decupează y 0–1350.
const FACEBOOK = (p => foaie(p, pilula(p, 80, 'Pentru părinți și elevi, clasele 5–8') + T(540, 300, 112, 'Fișe gratuite', p.cern) + T(540, 425, 112, 'cu rezolvări', p.cern)
  + caseta(p, 510, 430) + ['Capcane de aritmetică', 'Capcane de geometrie', 'Tipul de EN, Subiectul I'].map((t, i) => `<circle cx="160" cy="${613 + i * 115}" r="16" fill="${p.alb}"/><text x="205" y="${630 + i * 115}" font-size="52" fill="${p.cern}">${t}</text>`).join('') + marker(1070, 'isoscel.com', 88) + semnatura(p, 1255)))(HARTIE);

// Postarea despre caietul de clasa a V-a: gluma din lecția 4 (auditată).
const pers = (f, x, y, w) => f.replace(/<svg class="pers" style="[^"]*"/, `<svg x="${x}" y="${y}" width="${w}" height="${w}" style="width:${w}px;height:${w}px"`);
const replica = (x, y, w, linii, fond, c) => `<rect x="${x}" y="${y}" width="${w}" height="${linii.length * 58 + 46}" rx="34" fill="${fond}" stroke="${c}" stroke-width="7"/>` + linii.map((t, i) => T(x + w / 2, y + 68 + i * 58, 43, t, c, 'style="font-weight:600"')).join('');
const FACEBOOK_CAIET = (p => foaie(p, pilula(p, 70, 'Clasa a V-a · PDF gratuit') + T(540, 270, 100, 'Matematica', p.cern) + T(540, 385, 100, 'lui Iso și Zero', p.cern)
  + pers(zero('o'), 800, 440, 210) + replica(70, 470, 700, ['Am 14 bomboane, suntem', '4 prieteni. Câte primim?'], '#eef4ff', p.cern)
  + pers(iso(''), 70, 660, 210) + replica(300, 715, 500, ['Câte 3 și rămân 2.'], '#fffbe3', p.cern)
  + pers(zero(''), 800, 850, 210) + replica(70, 875, 700, ['Perfect. Azi îmi puteți', 'spune „Rest”.'], '#eef4ff', p.cern)
  + marker(1150, 'isoscel.com', 80) + semnatura(p, 1290)))(HARTIE);

// Postarea despre lecțiile online de clasa a V-a (pilotul cu fracții, lecțiile 14–19).
const FACEBOOK_CURS = (p => foaie(p, pilula(p, 70, 'Clasa a V-a · gratuit, fără cont') + T(540, 270, 100, 'Lecții online', p.cern) + T(540, 385, 100, 'despre fracții', p.cern)
  + caseta(p, 470, 520) + [['1.', 'Un video scurt cu teoria'], ['2.', 'Un joc pe ecran'], ['3.', '5 exerciții de rezolvat']].map(([n, t], i) => rand(p, 580 + i * 120, `<tspan fill="${p.rosu}">${n}</tspan> ${t}`, p.cern, 54)).join('')
  + rand(p, 940, 'La o greșeală, îi explicăm ce a greșit.', p.alb, 40)
  + marker(1110, 'isoscel.com/curs', 76) + semnatura(p, 1290)))(HARTIE);

const font = [400, 600, 800].flatMap(g => [['latin-ext', 'U+0100-02BA,U+1E00-1EFF,U+20A0-20C0'], ['latin', 'U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+2190-2215']].map(([n, r]) =>
  `@font-face{font-family:Lexend;font-weight:${g};src:url(data:font/woff2;base64,${readFileSync(join(ROOT, `site/fonts/lexend-${n}-${g}-normal.woff2`)).toString('base64')}) format("woff2");unicode-range:${r}}`)).join('\n');
const pagina = (corp, css = '') => `<!DOCTYPE html><html lang="ro"><meta charset="utf-8"><style>${font}\nhtml,body{margin:0}svg{display:block;width:100%}text{font-family:Lexend;font-weight:800;white-space:pre}${css}</style>${corp}</html>`;

const doar = process.argv[2];
if (doar && doar !== 'facebook' && !COPERTE.some(c => c.id === doar)) { console.error(`Nu există coperta ${doar} în COPERTE.`); process.exit(1); }
const browser = await launch();
try {
  const page = await browser.newPage();
  const poza = async (html, f, w, h, jpg) => { mkdirSync(dirname(f), { recursive: true }); await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
    const tmp = join(OUT, '.tmp.html'); writeFileSync(tmp, html); await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' }); await page.evaluate(() => document.fonts.ready.then(() => 0)); await page.screenshot({ path: f });
    if (jpg) { mkdirSync(dirname(jpg), { recursive: true }); await page.screenshot({ path: jpg, type: 'jpeg', quality: 92 }); } rmSync(tmp); console.log(f); };
  for (const c of COPERTE) if (!doar || c.id === doar) await poza(pagina(coperta(c)), join(OUT, 'coperte', c.id + '.png'), 1080, 1920, join(ROOT, 'site/coperte', c.id + '.jpg'));
  if (!doar) {
    for (const [n, d] of Object.entries(HIGHLIGHTS)) await poza(pagina(foaie({ ...TABLA, g1: '#15171c', g2: '#15171c' }, d)), join(OUT, 'highlights', n + '.png'), 1080, 1920);
    for (const [n, s] of Object.entries(STORIES)) await poza(pagina(s), join(OUT, 'stories', n + '.png'), 1080, 1920);
  }
  if (!doar || doar === 'facebook') {
    await poza(pagina(FACEBOOK), join(ROOT, 'facebook', 'postare-fixata.png'), 1080, 1350);
    await poza(pagina(FACEBOOK_CAIET), join(ROOT, 'facebook', 'caiet-clasa-5.png'), 1080, 1350);
    await poza(pagina(FACEBOOK_CURS), join(ROOT, 'facebook', 'lectii-clasa-5.png'), 1080, 1350);
  }
  // Previzualizare: decupajele reale (cerc, 3:4), în ordinea programării, cele mai noi primele.
  const ordine = ['009', '006', '005', '004', '003', '002', '008', '007', '001', '010'];
  const noi = COPERTE.map(c => c.id).filter(i => !ordine.includes(i)).reverse();
  const img = f => pathToFileURL(join(OUT, f)).href;
  await poza(pagina(`<div class="h">${Object.keys(HIGHLIGHTS).map(n => `<i style="background-image:url(${img('highlights/' + n + '.png')})"></i>`).join('')}</div><div class="g">${[...noi, ...ordine].map(i => `<b style="background-image:url(${img('coperte/' + i + '.png')})"></b>`).join('')}</div>`,
    'body{background:#fff}.h{display:flex;gap:40px;padding:30px}.h i{width:180px;height:180px;border-radius:50%;background-size:180px;background-position:center}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}.g b{aspect-ratio:3/4;background-size:cover;background-position:center}'), join(OUT, 'previzualizare.png'), 1080, 240 + 480 * Math.ceil(COPERTE.length / 3));
} finally { await browser.close(); }
