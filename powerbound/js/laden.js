// Aussehen, Laden und Weiterspiel-Code
import { VERBESSERUNGEN, AUSRUESTUNG } from './daten.js';
import { EIER, QUESTS } from './story.js';
export const HELDID = ['prof', 'ritter', 'nova', 'pixel'], THID = ['zp', 'neg', 'gross', 'klein', 'vors', 'norm', 'echt'];
export const ARTEN = { farbe: 'Gewand', kopf: 'Kopfschmuck', aura: 'Aura', freund: 'Begleiter' };
// Reihenfolge nicht ändern: Die Stelle in dieser Liste steckt im Code
export const STUECKE = [
  { id: 'nacht', art: 'farbe', name: 'Mitternacht', preis: 60, f: '#39435e' }, { id: 'smaragd', art: 'farbe', name: 'Smaragd', preis: 60, f: '#1f8a5b' }, { id: 'purpur', art: 'farbe', name: 'Purpur', preis: 90, f: '#7a3fb0' }, { id: 'frost', art: 'farbe', name: 'Frost', preis: 120, f: '#7fc4e8' }, { id: 'gold', art: 'farbe', name: 'Königsgold', preis: 240, f: '#d9a02e' },
  { id: 'doktor', art: 'kopf', name: 'Doktorhut', preis: 80 }, { id: 'wikinger', art: 'kopf', name: 'Hörnerhelm', preis: 100 }, { id: 'zauber', art: 'kopf', name: 'Zauberhut', preis: 100 }, { id: 'krone', art: 'kopf', name: 'Krone der Zehner', preis: 260 }, { id: 'schein', art: 'kopf', name: 'Heiligenschein', preis: 180 },
  { id: 'glut', art: 'aura', name: 'Glut', preis: 120, f: '#ff9a3d' }, { id: 'eis', art: 'aura', name: 'Schneetreiben', preis: 120, f: '#bfe9ff' }, { id: 'schatten', art: 'aura', name: 'Schatten', preis: 150, f: '#8c5cff' }, { id: 'sterne', art: 'aura', name: 'Sternenstaub', preis: 220, f: '#ffe08a' },
  { id: 'maus', art: 'freund', name: 'Fledermaus Flap', preis: 150 }, { id: 'buch', art: 'freund', name: 'Fliegendes Heft', preis: 130 }, { id: 'schleim', art: 'freund', name: 'Schleimi', preis: 160 }, { id: 'esel', art: 'freund', name: 'Mini-Esel', preis: 280 },
  // nur: gibt es nicht zu kaufen, sondern nur als Belohnung
  { id: 'cord', art: 'farbe', name: 'Lehrer-Cord', preis: 0, f: '#8a6430', nur: 'im Lehrerzimmer' }, { id: 'tassenhut', art: 'kopf', name: 'Kaffeetasse', preis: 0, nur: 'im Lehrerzimmer' }, { id: 'nullchen', art: 'freund', name: 'Nullchen', preis: 0, nur: 'am Ende der Geschichte' }
];
export const FUNDE = VERBESSERUNGEN.filter(v => !v.sofort).map(v => v.id), MAXF = 3;
/** Rabatt nach Tempo: 0 richtig, 1 flott, 2 blitzschnell */
export const RABATT = [20, 35, 50], preis = (s, r) => Math.max(10, Math.round(s.preis * (1 - r / 100) / 10) * 10);

// ---------- Code: 32 Zeichen, 160 Bit, davon 12 Bit Prüfsumme. Ältere Codes mit 24 Zeichen werden weiter gelesen ----------
const ABC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';                               // ohne I, L, O, U
const FELD = [['v', 2], ['held', 2], ['xp', 10], ['gold', 9], ['ebene', 5], ['staerke', 7], ['traenke', 3], ['hat', 18], ['trägt', 12], ['funde', 18], ['stufen', 14], ['frei', 8]], FELD2 = FELD.map(([n, k]) => n === 'ebene' ? [n, 4] : n === 'frei' ? ['aus', 9] : [n, k]), FELD3 = [...FELD2, ['eier', 24], ['quests', 8], ['hat2', 6], ['ende', 1], ['lzo', 1]], PL = Object.keys(AUSRUESTUNG), QL = Object.keys(QUESTS), bits = (L, f) => L.reduce((a, x, i) => a + (f(x) ? 2 ** i : 0), 0);
const pruef = b => { let c = 0xA5F; for (const x of b) { c = (c << 1) | +x; if (c & 0x1000) c ^= 0x180F; } return (c & 0xFFF).toString(2).padStart(12, '0'); };
const maske = (p, n) => { let s = parseInt(p, 2) + 77, o = ''; for (let i = 0; i < n; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; o += (s >> 16) & 1; } return o; };
const misch = (b, m) => [...b].map((x, i) => +x ^ +m[i]).join('');
/** p: {held, xp, gold, ebene, staerke, traenke, hat:[ids], trägt:{art:id}, funde:{id:n}, stufen:{thema:1-4}} */
export function alsCode(p) {
  const w = { v: 3, held: HELDID.indexOf(p.held), xp: Math.min(1023, Math.floor(p.xp / 20)), gold: Math.min(511, Math.floor(p.gold / 10)), ebene: Math.min(15, p.ebene), staerke: Math.min(127, p.staerke), traenke: Math.min(7, p.traenke), aus: PL.reduce((a, k) => a * 8 + 1 + AUSRUESTUNG[k].findIndex(x => x.id === p.aus[k]), 0) };
  w.hat = bits(STUECKE.slice(0, 18), s => p.hat.includes(s.id)); w.hat2 = bits(STUECKE.slice(18), s => p.hat.includes(s.id)); w.eier = bits(EIER, e => p.eier?.includes(e.id)); w.quests = bits(QL, q => p.quests?.[q]); w.ende = +!!p.ende; w.lzo = +!!p.lzo;
  const ein = Object.keys(ARTEN).map(a => 1 + STUECKE.filter(s => s.art === a).findIndex(s => s.id === p.trägt[a])); w['trägt'] = ein.reduce((a, n) => a * 8 + n, 0);
  w.funde = FUNDE.reduce((a, f) => a * 4 + Math.min(MAXF, p.funde[f] || 0), 0); w.stufen = THID.reduce((a, t) => a * 4 + (p.stufen[t] - 1), 0);
  const b = FELD3.map(([n, k]) => w[n].toString(2).padStart(k, '0')).join(''), c = pruef(b), alle = c + misch(b, maske(c, 148)); return alle.match(/.{5}/g).map(x => ABC[parseInt(x, 2)]).join('').match(/.{4}/g).join('-');
}
export function vonCode(text) {
  const s = text.toUpperCase().replace(/[IL]/g, '1').replace(/O/g, '0').replace(/U/g, 'V').replace(/[^0-9A-Z]/g, ''); if ((s.length !== 24 && s.length !== 32) || [...s].some(c => !ABC.includes(c))) return null;
  const alle = [...s].map(c => ABC.indexOf(c).toString(2).padStart(5, '0')).join(''), c = alle.slice(0, 12), b = misch(alle.slice(12), maske(c, alle.length - 12)); if (pruef(b) !== c) return null;
  const w = {}; let i = 0; for (const [n, k] of s.length === 32 ? FELD3 : b.startsWith('01') ? FELD : FELD2) { w[n] = parseInt(b.slice(i, i + k), 2); i += k; } if (!w.v || (w.v === 3) !== (s.length === 32) || !w.ebene) return null;
  const zieh = (z, m, k) => { const o = []; for (let j = 0; j < k; j++) { o.unshift(z % m); z = Math.floor(z / m); } return o; };
  const ein = zieh(w['trägt'], 8, 4), aus1 = (L, z) => L.filter((_, j) => Math.floor((z || 0) / 2 ** j) % 2), hat = [...aus1(STUECKE.slice(0, 18), w.hat), ...aus1(STUECKE.slice(18), w.hat2)].map(x => x.id), trägt = {};
  Object.keys(ARTEN).forEach((a, j) => { const x = STUECKE.filter(q => q.art === a)[ein[j] - 1]; if (x && hat.includes(x.id)) trägt[a] = x.id; });
  const aus = {}; if (w.aus) zieh(w.aus, 8, 3).forEach((n, j) => { if (n) aus[PL[j]] = AUSRUESTUNG[PL[j]][n - 1].id; });
  return { eier: aus1(EIER, w.eier).map(e => e.id), quests: Object.fromEntries(aus1(QL, w.quests).map(q => [q, 1])), ende: !!w.ende, lzo: !!w.lzo, aus, held: HELDID[w.held], xp: w.xp * 20, gold: w.gold * 10, ebene: w.ebene, staerke: w.staerke, traenke: w.traenke, hat, trägt, funde: Object.fromEntries(zieh(w.funde, 4, FUNDE.length).map((n, j) => [FUNDE[j], n]).filter(x => x[1])), stufen: Object.fromEntries(zieh(w.stufen, 4, 7).map((n, j) => [THID[j], n + 1])) };
}
// ---------- Tempo-Bonus: nur Belohnung, nie Strafe ----------
const GRUND = { wahl: 14, hoch: 16, dez: 20, wiss: 28 };
export const grund = t => GRUND[t.art] * (t.thema === 'echt' ? 1.4 : 1) * (1 + (t.stufe - 1) * .15);
/** Zeitfenster in Sekunden [blitzschnell, flott]. Passt sich dem eigenen Tempo an (q = eigene Zeit geteilt durch Richtzeit). */
export const fenster = (t, q) => { const b = grund(t) * (q ? Math.max(.8, Math.min(2.2, q * .9)) : 1.25); return [Math.round(b), Math.round(b * 2)]; };

// ---------- Ausrüstung finden ----------
export const WERT = { 'gewöhnlich': 50, 'ungewöhnlich': 80, selten: 120, episch: 190, legendär: 300 };
const GEWICHT = { 'gewöhnlich': 30, 'ungewöhnlich': 30, selten: 24, episch: 11, legendär: 5 };
export const ding = (p, id) => AUSRUESTUNG[p].find(x => x.id === id);
/** Zufälliges Stück, das man noch nicht trägt. gut: bessere Chancen (tiefe Ebenen, Bosse) */
export function fundstueck(aus, gut = 0, z = Math.random) { const L = PL.flatMap(p => AUSRUESTUNG[p].filter(x => x.id !== aus[p]).map(x => ({ p, x, g: Math.max(2, GEWICHT[x.art] + (['episch', 'legendär'].includes(x.art) ? gut * 5 : x.art === 'selten' ? gut * 3 : -gut * 5)) }))); let s = z() * L.reduce((a, b) => a + b.g, 0); for (const q of L) if ((s -= q.g) <= 0) return { p: q.p, id: q.x.id }; return { p: L[0].p, id: L[0].x.id }; }
