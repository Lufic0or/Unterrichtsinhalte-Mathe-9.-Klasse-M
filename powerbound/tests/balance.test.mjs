// Spielt viele Durchläufe automatisch und vergleicht die vier Figuren.
import { wachse, neuerHeld, neuerKampf, handle, gegnerZug, moeglich, drohung, absicht } from '../js/kampf.js';
import { HELDEN, VERBESSERUNGEN } from '../js/daten.js'; import { rnd, mische, wahl } from '../js/mathe.js';
const ART = ['schleim', 'geist', 'golem', 'waechter', 'skelett', 'magier', 'maus'];
function kampf(h, art, st, genau) {
  const k = neuerKampf(h, art, st); let n = 0;
  for (; n < 80;) {
    const d = drohung(k), kann = a => moeglich(k, a); let a;
    if (kann('spezial')) a = 'spezial'; else if (h.hp < h.max * .35 && kann('trank')) { handle(k, 'trank'); a = null; } else if (h.hp < h.max * .5 && kann('heilung')) a = 'heilung'; else if (absicht(k) === 'stark' && h.hp < h.max * .7) a = 'schutz'; else if (kann('magie') && h.mag > h.atk) a = 'magie'; else a = 'angriff';
    if (a) { n++; if (handle(k, a, { voll: Math.random() < genau, stufe: 2, tempo: genau > .7 ? rnd(0, 2) : rnd(0, 1) }).some(e => e.t === 'sieg')) return n; }
    if (gegnerZug(k).some(e => e.t === 'niederlage')) return -n;
  } return -n;
}
import { LAENGEN } from '../js/karte.js'; const kann = (h, ...x) => VERBESSERUNGEN.filter(v => !v.sofort);
// anteil: wie viele der freiwilligen Kämpfe man macht
function lauf(id, l, genau, anteil, ebene = 1, h = neuerHeld(id, 1)) {
  const L = LAENGEN[l], st = L.st * (1 + (ebene - 1) * .52); let auf = 0; const fund = () => wahl(kann(h)).f(h), folge = []; for (let i = 0; i < Math.round(L.feinde * anteil); i++) folge.push([wahl(ART), st]); const m = Math.ceil(folge.length / 2); folge.splice(m, 0, ['phantom', st]); folge.push(['nachsitzen', st]);
  for (const [a, s] of folge) { if (a === 'nachsitzen') { h.hp = Math.min(h.max, h.hp + Math.round(h.max * .6)); } const r = kampf(h, a, s, genau); auf += Math.abs(r); if (r < 0) return { ok: 0, auf, a }; wachse(h); h.hp = Math.min(h.max, h.hp + Math.round(h.max * .12)); h.mana = h.manaMax; if (a === 'phantom') { fund(); if (anteil) fund(); } if (!rnd(0, 3)) h.traenke++; }
  return { ok: 1, auf, h };
}
for (const L of ['kurz', 'regulaer', 'stunde']) for (const an of [0, .5, 1]) for (const g of [.9, .5]) { let z = `${L.padEnd(9)} ${an * 100} % der freiwilligen Kämpfe, ${g * 100} % fehlerfrei: `; for (const id of Object.keys(HELDEN)) { let s = 0, a = 0; const N = 800; for (let i = 0; i < N; i++) { const r = lauf(id, L, g, an); s += r.ok; if (r.ok) a += r.auf; } z += `${id} ${(s / N * 100).toFixed(0)} % (${(a / s).toFixed(0)})  `; } console.log(z); }
for (const g of [.8, .5]) { let z = `regulär, mehrere Ebenen nacheinander, ${g * 100} % fehlerfrei: `; for (const id of Object.keys(HELDEN)) { const N = 300, q = [0, 0, 0, 0]; for (let i = 0; i < N; i++) { let h; for (let e = 1; e <= 4; e++) { const r = lauf(id, 'regulaer', g, .7, e, h); if (!r.ok) break; q[e - 1]++; h = r.h; h.hp = h.max; } } z += id + ' ' + q.map(x => (x / N * 100).toFixed(0)).join('/') + '  '; } console.log(z); }
