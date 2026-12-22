// Zusammenhängende Katakombe auf einem Kachelraster. Aus derselben Zahl (seed) entsteht immer dieselbe Karte.
import { rnd, wahl, mische, setzeZufall } from './mathe.js';
import { GEBIETE } from './daten.js';
export const zufallAus = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const LAENGEN = {
  kurz: { name: 'Kurz', info: 'etwa 15 Minuten', haupt: ['kampf', 'mini', 'heil', 'boss'], neben: ['esel', 'laden', 'schatz', 'gast'], feinde: 5, geheim: 1, st: .8 },
  regulaer: { name: 'Regulär', info: 'etwa 30 Minuten', haupt: ['kampf', 'kampf', 'mini', 'kampf', 'heil', 'boss'], neben: ['esel', 'laden', 'schatz', 'gast', 'raetsel'], feinde: 9, geheim: 2, st: .92 },
  stunde: { name: 'Unterrichtsstunde', info: 'etwa 45 Minuten', haupt: ['kampf', 'kampf', 'kampf', 'mini', 'kampf', 'heil', 'boss'], neben: ['esel', 'laden', 'schatz', 'schatz', 'gast', 'raetsel'], feinde: 13, geheim: 3, st: 1 },
  frei: { name: 'Freies Spiel', info: 'so lange du willst', haupt: ['kampf', 'kampf', 'mini', 'kampf', 'heil', 'boss'], neben: ['esel', 'laden', 'schatz', 'gast', 'raetsel'], feinde: 9, geheim: 2, st: .92 }
};
export const LEHRER = { name: 'Das Lehrerzimmer', haupt: ['kampf', 'kampf', 'mini', 'heil', 'boss'], neben: ['gast', 'laden', 'schatz', 'raetsel', 'schatz'], feinde: 7, geheim: 2, st: .95 };
export const ZW = 14, ZH = 13;                                              // Größe eines Rasterfeldes in Kacheln
const R4 = [[0, -1], [0, 1], [-1, 0], [1, 0]];

/** Eine einzelne große Halle als Bühne für Zwischensequenzen */
export function saal(g) {
  const w = 15, h = 11, W = w + 6, H = h + 8, t = new Uint8Array(W * H), raum = new Int8Array(W * H).fill(-1), x = 3, y = 4, r = { x, y, w, h, cx: x + (w >> 1), cy: y + (h >> 1), art: 'saal', gx: 0, gy: 0, muster: '' }; for (let b = y; b < y + h; b++) for (let a = x; a < x + w; a++) { t[b * W + a] = 1; raum[b * W + a] = 0; }
  const D = GEBIETE[g].wand, deko = []; [1, 4, 10, 13].forEach((q, i) => { const a = D.filter(a => a !== 'tafel'); deko.push({ art: a[i % a.length], x: x + q, y, raum: 0, z: 100 + i * 37 }); }); for (const [a, b, i] of [[0, 3, 0], [14, 3, 1], [0, 8, 2], [14, 8, 3]]) deko.push({ art: GEBIETE[g].bossdeko[i], x: x + a, y: y + b, raum: 0, z: 400 + i * 53 });
  return { W, H, t, raum, blk: new Uint8Array(W * H), raeume: [r], tore: [], geheim: [], dinge: [], deko, fackeln: [3, 6, 8, 11].map(q => ({ x: x + q, y, raum: 0 })), feinde: [], start: { x: r.cx, y: r.cy }, seed: 5 + g };
}
/** gebiet: 0-4 nach Ebene, 5 ist das Lehrerzimmer */
export function neueKarte(laenge, ebene, seed, gebiet = (ebene - 1) % 5) {
  setzeZufall(zufallAus(seed)); try { for (let v = 0; ; v++) { const k = versuch(gebiet === 5 ? LEHRER : LAENGEN[laenge], ebene, gebiet); if (k) return { ...k, laenge, ebene, seed, gebiet }; if (v > 400) throw new Error('Karte'); } } finally { setzeZufall(Math.random); }
}
function versuch(L, ebene, gebiet) {
  const GB = GEBIETE[gebiet], ARTEN = GB.gegner;
  // 1. Räume auf grobem Raster: Hauptweg und Abzweigungen
  const R = [{ gx: 0, gy: 0, art: 'start' }], an = (x, y) => R.findIndex(r => r.gx === x && r.gy === y), kanten = [];
  const dran = (i, art) => { const f = mische(R4).find(([x, y]) => an(R[i].gx + x, R[i].gy + y) < 0); if (!f) return -1; R.push({ gx: R[i].gx + f[0], gy: R[i].gy + f[1], art }); kanten.push([i, R.length - 1]); return R.length - 1; };
  let i = 0; for (const a of L.haupt) if ((i = dran(i, a)) < 0) return null; const boss = R.length - 1;
  for (const a of L.neben) { let j = -1; for (const q of mische([...R.keys()]).filter(q => q !== boss)) if ((j = dran(q, a)) >= 0) break; if (j < 0) return null; }
  for (let a = 0; a < R.length; a++) for (let b = a + 1; b < R.length; b++) if (a !== boss && b !== boss && Math.abs(R[a].gx - R[b].gx) + Math.abs(R[a].gy - R[b].gy) === 1 && !kanten.some(k => k[0] === a && k[1] === b) && rnd(0, 9) < 6) kanten.push([a, b]);
  const x0 = Math.min(...R.map(r => r.gx)), y0 = Math.min(...R.map(r => r.gy)), W = (Math.max(...R.map(r => r.gx)) - x0 + 1) * ZW + 2, H = (Math.max(...R.map(r => r.gy)) - y0 + 1) * ZH + 6;
  if (W * H > 12500) return null;
  const t = new Uint8Array(W * H), raum = new Int8Array(W * H).fill(-1), I = (x, y) => y * W + x, boden = (x, y) => x >= 0 && y >= 0 && x < W && y < H && t[I(x, y)] === 1;
  R.forEach((r, n) => {
    const gross = r.art === 'boss' ? [10, 8] : r.art === 'mini' ? [9, 7] : ['heil', 'esel', 'laden', 'gast'].includes(r.art) ? [7, 6] : r.art === 'raetsel' ? [9, 7] : [rnd(8, 10), rnd(6, 8)]; [r.w, r.h] = gross;
    r.x = (r.gx - x0) * ZW + 1 + rnd(1, ZW - r.w - 2); r.y = (r.gy - y0) * ZH + 5 + rnd(0, ZH - r.h - 5); r.cx = r.x + (r.w >> 1); r.cy = r.y + (r.h >> 1);
    for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) { t[I(x, y)] = 1; raum[I(x, y)] = n; }
  });
  // 2. Gänge, eine Kachel breit, mit Knick in der Mitte
  const tore = [];
  for (const [a, b] of kanten) {
    const A = R[a], B = R[b], quer = A.gy === B.gy, weg = [], linie = (x1, y1, x2, y2) => { const dx = Math.sign(x2 - x1), dy = Math.sign(y2 - y1); for (let x = x1, y = y1; ; x += dx, y += dy) { weg.push([x, y]); if (x === x2 && y === y2) break; } };
    if (quer) { const [l, r] = A.x < B.x ? [A, B] : [B, A], m = (l.x + l.w + r.x - 1) >> 1, ly = rnd(l.y + 2, l.y + l.h - 2), ry = rnd(r.y + 2, r.y + r.h - 2); linie(l.x + l.w - 1, ly, m, ly); linie(m, ly, m, ry); linie(m, ry, r.x, ry); }
    else { const [o, u] = A.y < B.y ? [A, B] : [B, A], m = (o.y + o.h + u.y - 1) >> 1, ox = rnd(o.x + 2, o.x + o.w - 3), ux = rnd(u.x + 2, u.x + u.w - 3); linie(ox, o.y + o.h - 1, ox, m); linie(ox, m, ux, m); linie(ux, m, ux, u.y); }
    for (const [x, y] of weg) if (!boden(x, y)) t[I(x, y)] = 1;
    // Türbogen: erste Gangkachel neben jedem der beiden Räume
    for (const [n, r] of [[a, A], [b, B]]) { const p = weg.find(([x, y]) => raum[I(x, y)] < 0 && R4.some(([dx, dy]) => raum[I(x + dx, y + dy)] === n && weg.some(q => q[0] === x + dx && q[1] === y + dy))); if (p && !tore.some(q => q.x === p[0] && q.y === p[1])) tore.push({ x: p[0], y: p[1], quer, art: n === boss ? 'boss' : 'bogen', raum: n, dir: quer ? Math.sign(r.cx - p[0]) : Math.sign(r.cy - p[1]) }); }
  }
  if (tore.filter(q => q.art === 'boss').length !== 1) return null;
  // 3. Geheimkammern hinter brüchigen Wänden (immer an der Rückwand, damit man die Risse sehen kann)
  const dinge = [], geheim = [];
  for (const n of mische([...R.keys()]).filter(n => n !== boss)) {
    if (geheim.length >= L.geheim) break; const r = R[n]; for (const x of mische([...Array(r.w - 2).keys()].map(q => q + r.x + 1))) {
      const y = r.y - 1; let frei = y - 4 > 0; for (let yy = y - 4; yy <= y && frei; yy++) for (let xx = x - 2; xx <= x + 2; xx++) if (yy < y ? boden(xx, yy) : Math.abs(xx - x) < 2 && boden(xx, yy)) { frei = false; break; }
      if (!frei || x < 3 || x > W - 4) continue;
      for (let yy = y - 3; yy < y; yy++) for (let xx = x - 1; xx <= x + 1; xx++) { t[I(xx, yy)] = 1; raum[I(xx, yy)] = 100 + geheim.length; }
      t[I(x, y)] = 1; geheim.push({ x, y }); tore.push({ x, y, quer: false, art: 'geheim', raum: n, dir: 1 }); dinge.push({ art: 'truhe', x, y: y - 3, geheim: true }); break;
    }
  }
  if (geheim.length < L.geheim) return null;
  // 4. Einrichtung, blockiert Kacheln am Rand
  const blk = new Uint8Array(W * H), torNah = (x, y, d = 1) => tore.some(q => Math.abs(q.x - x) <= d && Math.abs(q.y - y) <= d + 1), deko = [], fackeln = [];
  R.forEach((r, n) => {
    const lege = (art, x, y) => { deko.push({ art, x, y, raum: n, z: rnd(0, 999) }); blk[I(x, y)] = 1; };
    const oben = [], rand = []; for (let x = r.x; x < r.x + r.w; x++) { if (!torNah(x, r.y)) oben.push(x); if (!torNah(x, r.y + r.h - 1)) rand.push([x, r.y + r.h - 1]); } for (let y = r.y + 1; y < r.y + r.h - 1; y++) for (const x of [r.x, r.x + r.w - 1]) if (!torNah(x, y)) rand.push([x, y]);
    if (r.art === 'esel') { dinge.push({ art: 'esel', x: r.cx, y: r.cy - 1, raum: n }); blk[I(r.cx, r.cy - 1)] = 1; } if (r.art === 'gast') { dinge.push({ art: 'gast', x: r.cx, y: r.cy - 1, raum: n, wer: wahl(GB.gaeste) }); blk[I(r.cx, r.cy - 1)] = 1; } if (r.art === 'raetsel') { for (let q = 0; q < 4; q++) { const x = r.cx - 3 + q * 2, y = r.cy - 1; dinge.push({ art: 'sockel', x, y, raum: n, n: q }); blk[I(x, y)] = 1; } dinge.push({ art: 'truhe', x: r.cx, y: r.cy + 1, raum: n, raetsel: true }); blk[I(r.cx, r.cy + 1)] = 1; } if (r.art === 'heil') { dinge.push({ art: 'heil', x: r.cx, y: r.cy, raum: n }); blk[I(r.cx, r.cy)] = 1; }
    if (r.art === 'laden') { dinge.push({ art: 'laden', x: r.cx, y: r.y + 1, raum: n }); for (let d = -1; d <= 1; d++) blk[I(r.cx + d, r.y + 1)] = 1; blk[I(r.cx, r.y)] = 1; } if (r.art === 'schatz') { dinge.push({ art: 'truhe', x: r.cx, y: r.cy, raum: n }); blk[I(r.cx, r.cy)] = 1; }
    const wand = mische(GB.wand); for (const x of mische(oben)) if (!blk[I(x, r.y)] && !(r.art === 'laden' && Math.abs(x - r.cx) < 2) && wand.length > 3) { const a = wand.pop(); if (a === 'tafel' && !(oben.includes(x + 1) && !blk[I(x + 1, r.y)])) continue; lege(a, x, r.y); if (a === 'tafel') blk[I(x + 1, r.y)] = 1; }
    for (const [x, y] of mische(rand).slice(0, rnd(3, 6))) if (!blk[I(x, y)]) lege(wahl(r.art === 'boss' ? GB.bossdeko : GB.deko), x, y);
    for (const x of oben.filter((_, k) => k % 3 === 1)) fackeln.push({ x, y: r.y, raum: n }); r.muster = r.art === 'boss' || r.art === 'mini' ? 'runen' : ['laden', 'heil', 'gast'].includes(r.art) ? 'teppich' : '';
  });
  // 5. Gegner, verteilt auf Kampf- und Schatzräume
  const st = L.st * (1 + (ebene - 1) * .52), feinde = [], orte = R.map((r, n) => n).filter(n => ['kampf', 'schatz'].includes(R[n].art)); let vor = '', q = [];
  for (let k = 0; k < L.feinde; k++) { if (!q.length) q = mische(orte); const n = q.pop(), r = R[n]; let g, x, y, w = 0; do g = wahl(ARTEN); while (g === vor); vor = g; do { x = rnd(r.x + 1, r.x + r.w - 2); y = rnd(r.y + 2, r.y + r.h - 2); } while ((blk[I(x, y)] || torNah(x, y, 2) || feinde.some(f => Math.abs(f.x - x) + Math.abs(f.y - y) < 3)) && w++ < 60); if (w > 60) return null; const elite = k === L.feinde - 1; feinde.push({ g, x, y, raum: n, st: st * (elite ? 1.35 : 1), elite }); }
  const mini = R.findIndex(r => r.art === 'mini'); feinde.push({ g: GB.mini, x: R[mini].cx, y: R[mini].cy, raum: mini, st, mini: true }); feinde.push({ g: GB.boss, x: R[boss].cx, y: R[boss].cy - 1, raum: boss, st, boss: true });
  feinde.forEach((f, n) => f.id = n); dinge.forEach((d, n) => { d.id = n; blk[I(d.x, d.y)] = 1; });
  const K = { W, H, t, raum, blk, raeume: R, tore, geheim, dinge, deko, fackeln, feinde, start: { x: R[0].cx, y: R[0].cy } };
  // 6. Alles muss erreichbar sein
  const da = flut(K, K.start.x, K.start.y, () => true); if (feinde.some(f => !da[I(f.x, f.y)]) || dinge.some(d => !R4.some(([a, b]) => da[I(d.x + a, d.y + b)])) || tore.some(d => !da[I(d.x, d.y)])) return null;
  return K;
}
/** Alle von (x,y) erreichbaren Kacheln. offen(tor) sagt, ob ein Tor passierbar ist. */
export function flut(K, x, y, offen) {
  const d = new Uint8Array(K.W * K.H), q = [[x, y]]; d[y * K.W + x] = 1; const zu = new Set(K.tore.filter(t => !offen(t)).map(t => t.y * K.W + t.x));
  while (q.length) { const [a, b] = q.pop(); for (const [u, v] of R4) { const X = a + u, Y = b + v, i = Y * K.W + X; if (X >= 0 && Y >= 0 && X < K.W && Y < K.H && K.t[i] && !K.blk[i] && !d[i] && !zu.has(i)) { d[i] = 1; q.push([X, Y]); } } } return d;
}
/** Kürzester Weg als Kachelliste. frei(i) sagt, ob eine Kachel begehbar ist. */
export function weg(K, a, b, frei) {
  const W = K.W, s = a[1] * W + a[0], z = b[1] * W + b[0], vor = new Int32Array(W * K.H).fill(-1), q = [s]; vor[s] = s; let n = 0, best = s, bd = 1e9;
  while (n < q.length) { const i = q[n++], x = i % W, y = i / W | 0, d = Math.abs(x - b[0]) + Math.abs(y - b[1]); if (d < bd) { bd = d; best = i; } if (i === z) break; for (const [u, v] of [[0, -1], [0, 1], [-1, 0], [1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const X = x + u, Y = y + v, j = Y * W + X; if (X < 0 || Y < 0 || X >= W || Y >= K.H || vor[j] >= 0 || !frei(j)) continue; if (u && v && (!frei(y * W + X) || !frei(j - u))) continue; vor[j] = i; q.push(j); } }
  const p = []; for (let i = best; i !== s; i = vor[i]) p.push([i % W, i / W | 0]); return p.reverse();
}
/** Kacheln, die man von (x,y) aus sehen kann */
export function sicht(K, x, y, r, zu) {
  const L = [], sieh = i => K.t[i] && !zu.has(i); L.push([x, y]);
  for (let w = 0; w < 72; w++) { const dx = Math.cos(w / 36 * Math.PI), dy = Math.sin(w / 36 * Math.PI); for (let s = .5; s <= r; s += .5) { const X = Math.round(x + dx * s), Y = Math.round(y + dy * s); if (X < 0 || Y < 0 || X >= K.W || Y >= K.H) break; L.push([X, Y]); if (!sieh(Y * K.W + X)) break; } } return L;
}
