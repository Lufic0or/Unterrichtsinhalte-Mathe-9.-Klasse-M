// Kampfregeln ohne Grafik. Alles läuft in Runden, es gibt keine Uhr.
import { HELDEN, GEGNER, VERBESSERUNGEN, AUSRUESTUNG } from './daten.js';
import { rnd } from './mathe.js';

/** Werte einer Figur für einen Spieldurchlauf. level = dauerhafter Fortschritt */
export function wachse(h, n = 1) { h.staerke += n; h.max += 4 * n; h.hp += 4 * n; const a = Math.floor(h.staerke * .8) - Math.floor((h.staerke - n) * .8); h.atk += a; h.mag += a; const b = Math.floor(h.staerke / 3) - Math.floor((h.staerke - n) / 3); h.block += b; h.heil += b * 2; }
export function neuerHeld(id, level = 1) {
  const d = HELDEN[id], l = Math.min(level, 12) - 1;
  const max = Math.round(74 + d.leben * .28 + l * 3);
  return { id, ex: {}, staerke: 0, max, hp: max, manaMax: 3 + Math.round(d.magie / 25), mana: 3 + Math.round(d.magie / 25), atk: Math.round(8 + d.angriff * .075 + l * .5), mag: Math.round(11 + d.magie * .075 + l * .5), def: Math.round(d.vert / 48),
    block: Math.round(9 + d.vert * .06), heil: Math.round(14 + d.magie * .1), ladung: 0, traenke: 2, spez: 1, sorgfalt: .2, serie: 0, schild: 0, gift: 0, blockt: false, blitz: true };
}
/** Baut die Figur aus Level, Stärke, Funden und Ausrüstung. alt: übernimmt Leben, Mana, Ladung und Tränke */
export function baue(id, level, staerke, funde, aus, alt) {
  const h = neuerHeld(id, level); if (staerke) wachse(h, staerke); for (const [f, n] of Object.entries(funde)) for (let i = 0; i < n; i++) VERBESSERUNGEN.find(v => v.id === f)?.f(h);
  for (const [p, i] of Object.entries(aus)) AUSRUESTUNG[p].find(x => x.id === i)?.f(h); h.hp = h.max; h.mana = h.manaMax; if (alt) { h.hp = Math.min(h.max, Math.max(1, alt.hp + Math.max(0, h.max - alt.max))); h.mana = Math.min(h.manaMax, alt.mana); for (const k of ['ladung', 'traenke', 'rolle']) h[k] = alt[k]; } return h;
}
export const LADUNG = 3;
export function neuerKampf(held, art, staerke = 1) {
  const g = GEGNER[art], hp = Math.round(g.hp * staerke);
  Object.assign(held, { schild: held.rolle ? 25 : 0, gift: 0, serie: 0, blockt: !!held.ex?.weg, blitz: held.id === 'prof' || !!held.ex?.blitz, rolle: false }); held.ladung = Math.min(LADUNG, Math.max(held.ladung, held.ex?.lade || 0));
  return { held, g: { art, name: g.name, hp, max: hp, dmg: Math.round(g.dmg * (.5 + .5 * staerke)), muster: g.muster, zug: 0, schild: 0, siegel: 0, phase: 1, boss: g.boss, mini: g.mini } };
}
export const absicht = k => k.g.muster[k.g.zug % k.g.muster.length];
export const drohung = k => { const a = absicht(k), d = k.g.dmg; return a === 'stark' ? Math.round(d * 1.8) : a === 'hit' ? d : a === 'gift' ? Math.round(d * .6) : a === 'mana' ? Math.round(d * .5) : 0; };
export function moeglich(k, akt) {
  const h = k.held;
  return akt === 'magie' || akt === 'heilung' ? h.mana >= 2 : akt === 'spezial' ? h.ladung >= LADUNG : akt === 'trank' ? h.traenke > 0 && h.hp < h.max : true;
}
function treffer(k, wert, ev) {
  const g = k.g;
  if (g.siegel > 0) { ev.push({ t: 'siegelblock' }); return; }
  wert = Math.round(wert * (.94 + rnd(0, 12) / 100));
  const ab = Math.min(g.schild, wert); g.schild -= ab; wert -= ab;
  if (ab) ev.push({ t: 'gschild', wert: ab });
  if (wert) { g.hp = Math.max(0, g.hp - wert); ev.push({ t: 'gtreffer', wert }); }
}
const heile = (h, w, ev) => { const v = Math.min(h.max - h.hp, Math.round(w)); h.hp += v; ev.push({ t: 'heil', wert: v }); };
/** Aktion der Spielfigur. q = {voll: ohne Fehler gelöst, stufe: 1 bis 4}. Liefert Ereignisse für die Anzeige. */
export function handle(k, akt, q = { voll: true, stufe: 1 }) {
  const h = k.held, g = k.g, ev = [];
  if (akt === 'trank') { h.traenke--; heile(h, h.max * (h.id === 'pixel' ? .4 : .35), ev); return ev; }
  let f = 1 + (q.stufe - 1) * .1 + (q.voll ? h.sorgfalt : 0) + [0, .15, .3][q.tempo || 0];
  h.serie = q.voll ? h.serie + 1 : 0;
  if (g.siegel > 0) { g.siegel -= akt === 'spezial' ? 2 : 1; g.siegel = Math.max(0, g.siegel); ev.push({ t: 'siegel', rest: g.siegel }); }
  const nova = h.id === 'nova' && h.serie >= 3 && (akt === 'angriff' || akt === 'magie');       // zwei fehlerfreie davor
  if (nova) { f *= 1.45; h.serie = 0; ev.push({ t: 'fluss' }); }
  if (h.id === 'pixel') heile(h, 2, ev);
  if (akt === 'angriff') { ev.push({ t: 'schlag' }); treffer(k, h.atk * f, ev); if (h.ex?.stich) heile(h, h.ex.stich, ev); h.mana = Math.min(h.manaMax, h.mana + 1); }
  if (akt === 'magie') { h.mana -= 2; ev.push({ t: 'zauber' }); treffer(k, h.mag * f, ev); }
  if (akt === 'schutz') { const w = Math.round(h.block * f); h.schild += w; h.mana = Math.min(h.manaMax, h.mana + 1); ev.push({ t: 'schutz', wert: w }); }
  if (akt === 'heilung') { h.mana -= 2; h.gift = 0; heile(h, h.heil * f, ev); }
  if (akt === 'spezial') {
    h.ladung = 0; f *= h.spez; ev.push({ t: 'spezial', id: h.id });
    if (h.id === 'prof') treffer(k, h.mag * 1.75 * f, ev);
    if (h.id === 'ritter') { h.blockt = true; treffer(k, h.atk * 1.9 * f, ev); ev.push({ t: 'block' }); }
    if (h.id === 'nova') treffer(k, h.atk * 2.1 * f, ev);
    if (h.id === 'pixel') { heile(h, h.max * .06 * f, ev); h.mana = Math.min(h.manaMax, h.mana + 2); treffer(k, h.mag * 1.2 * f, ev); }
  } else h.ladung = Math.min(LADUNG, h.ladung + 1);
  if (g.hp <= 0) { ev.push({ t: 'sieg' }); return ev; }
  if (g.boss) {                                                             // drei Phasen
    if (g.phase === 1 && g.hp < g.max * .66) { g.phase = 2; g.siegel = 3; ev.push({ t: 'phase', n: 2 }); }
    else if (g.phase === 2 && !g.siegel && g.hp < g.max * .33) { g.phase = 3; g.muster = ['stark', 'hit', 'hit', 'schild']; g.zug = 0; ev.push({ t: 'phase', n: 3 }); }
  }
  return ev;
}
function trifft(k, wert, ev) {
  const h = k.held;
  if (h.blockt) { h.blockt = false; ev.push({ t: 'geblockt' }); return false; }
  wert = Math.max(1, wert - h.def); const ab = Math.min(h.schild, wert); h.schild -= ab; wert -= ab;
  if (ab) ev.push({ t: 'hschild', wert: ab });
  if (wert) { h.hp = Math.max(0, h.hp - wert); ev.push({ t: 'htreffer', wert }); }
  return wert > 0;
}
export function gegnerZug(k) {
  const g = k.g, h = k.held, ev = [], a = absicht(k), w = drohung(k);
  ev.push({ t: 'gzug', a });
  if (a === 'hit' || a === 'stark') trifft(k, w, ev);
  if (a === 'gift' && trifft(k, w, ev) && !h.ex?.giftfest) { h.gift = 2; ev.push({ t: 'vergiftet' }); }
  if (a === 'mana') { trifft(k, w, ev); if (h.mana) { h.mana--; ev.push({ t: 'manaweg' }); } }
  if (a === 'schild') { const s = Math.round(g.dmg * 1.1); g.schild += s; ev.push({ t: 'gschutz', wert: s }); }
  if (a === 'heil') { const v = Math.min(g.max - g.hp, Math.round(g.max * .12)); g.hp += v; ev.push({ t: 'gheil', wert: v }); }
  if (h.gift && a !== 'gift') { h.gift--; h.hp = Math.max(0, h.hp - 3); ev.push({ t: 'gifttick', wert: 3 }); }
  h.schild = 0; g.zug++;
  if (h.hp <= 0) ev.push({ t: 'niederlage' });
  return ev;
}
