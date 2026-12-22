// Lernstand und Anpassung der Schwierigkeit. Speichert nur Zahlen, nichts Persönliches.
import { THEMEN, wahl } from './mathe.js';
export const STUFE = ['', 'Grundlagen', 'Standard', 'Fortgeschritten', 'Meister'];
export const leer = () => ({ v: 3, xp: 0, gold: 0, hat: [], 'trägt': {}, punkt: null, siege: 0, held: 'prof', gesehen: {}, eier: [], quests: {}, erf: [], wz: [], story: {}, ende: false, lzo: false, z: { siege: 0, auf: 0, serie: 0, best: 0, blitz: 0, truhe: 0, geheim: 0, raetsel: 0, humor: 0, lz: 0, karte: 0, g: {} }, th: Object.fromEntries(Object.keys(THEMEN).map(t => [t, { n: 0, r: 0, tipp: 0, stufe: 1, letzte: [], f: {} }])), lauf: null });
export const level = xp => { let l = 1; while (xp >= 120 * l) { xp -= 120 * l; l++; } return { l, xp, bis: 120 * l }; };
/** e: {r: im ersten Versuch richtig, tipp: Tipp genutzt, f: Fehlercodes} */
export function merke(st, thema, e, fest) {
  const t = st.th[thema]; t.n++; if (e.r) t.r++; if (e.tipp) t.tipp++; for (const c of e.f) t.f[c] = (t.f[c] || 0) + 1;
  t.letzte.push(e.r ? e.tipp ? .5 : 1 : 0); if (t.letzte.length > 4) t.letzte.shift(); if (fest) return 0;
  const L = t.letzte, s = L.reduce((a, b) => a + b, 0);
  if (L.length === 4 && s >= 3.5 && t.stufe < 4) { t.stufe++; t.letzte = []; return 1; }
  if (L.length >= 3 && L.slice(-3).reduce((a, b) => a + b, 0) <= 1 && t.stufe > 1) { t.stufe--; t.letzte = []; return -1; }
  return 0;
}
/** Sucht ein Thema aus: schwache und wenig geübte Themen kommen öfter */
export function themaFuer(st, pool, erlaubt, nicht, fokus) {
  const fo = fokus?.filter(t => erlaubt.includes(t)); if (fo?.length && Math.random() < .3) pool = fo;                    // Schwerpunkt des Gebiets
  const n = t => st.th[t].n, schnitt = erlaubt.reduce((a, t) => a + n(t), 0) / erlaubt.length; let p = pool.filter(t => erlaubt.includes(t) && n(t) <= schnitt * 1.35 + 2);
  if (!p.length) p = erlaubt.filter(t => n(t) <= schnitt);
  if (p.some(t => t !== nicht)) p = p.filter(t => t !== nicht);
  return wahl(p.flatMap(t => { const q = st.th[t], schwach = q.letzte.length ? 1 - q.letzte.reduce((a, b) => a + b, 0) / q.letzte.length : .5; return Array(1 + Math.round(schwach * 3)).fill(t); }));
}
