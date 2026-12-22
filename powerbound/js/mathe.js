// Aufgabensystem: erzeugt, prüft und erklärt Aufgaben. Kennt das Spiel nicht.
// Neue Themen: in THEMEN eintragen und einen Generator in GEN ergänzen.
// Zahlen werden exakt als Ziffernfolge + Stelle gespeichert, nie als Kommazahl des Computers.
export const S = '\u202f', MI = '\u2212';
let zufall = Math.random;
export const setzeZufall = f => { zufall = f; };
export const rnd = (a, b) => a + Math.floor(zufall() * (b - a + 1));
export const wahl = a => a[rnd(0, a.length - 1)];
export const mische = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export const neg = n => (n < 0 ? MI : '') + Math.abs(n);
export const ten = e => `<span class="pot"><b class="g">10</b><sup>${neg(e)}</sup></span>`;
const grp = s => s.replace(/\B(?=(\d{3})+$)/g, S);
/** Ziffern d, erste Ziffer an der Stelle 10^e, als deutsche Dezimalzahl */
export const dez = (d, e) => {
  if (e < 0) return '0,' + '0'.repeat(-e - 1) + d;
  const s = d.padEnd(e + 1, '0');
  return grp(s.slice(0, e + 1)) + (s.length > e + 1 ? ',' + s.slice(e + 1) : '');
};
export const vorz = d => d[0] + (d.length > 1 ? ',' + d.slice(1) : '');
export const wiss = (d, e) => `<span class="pot"><b class="v">${vorz(d)}</b> · ${ten(e)}</span>`;
const st = n => n === 1 ? '1 Stelle' : `${n} Stellen`;

/** Liest eine Eingabe exakt. Liefert mögliche Lesarten, z. B. 45.000 als 45000 oder 45. */
export function lies(text) {
  let s = String(text).replace(/[\s\u202f\u00a0']/g, '');
  const roh = [];
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) roh.push(s.replace(/\./g, '').replace(',', '.'));
  s = s.replace(',', '.');
  if (/^(\d+\.?\d*|\.\d+)$/.test(s)) roh.push(s);
  return roh.map(r => {
    const [g, k = ''] = r.split('.'), alle = g + k, i = alle.search(/[1-9]/);
    return i < 0 ? { d: '0', e: 0 } : { d: alle.slice(i).replace(/0+$/, ''), e: g.length - 1 - i };
  });
}
/** Liest eine Hochzahl. Auch „10^-3“ oder „10⁻³“ geht. */
export function liesHoch(text) {
  const hoch = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const s = String(text).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => hoch.indexOf(c)).replace(/[\s\u202f]/g, '').replace(/[\u2212\u2013⁻]/g, '-').replace(/^10\^?(?=\^|-)\^?|^10\^/, '');
  return /^[-+]?\d+$/.test(s) ? Number(s) : null;
}

export const THEMEN = {
  zp: { name: 'Zehnerpotenzen', tipp: 'Bei positiver Hochzahl zählt die kleine Zahl oben die Nullen: 10³ ist eine Eins mit 3 Nullen.' },
  neg: { name: 'Negative Hochzahlen', tipp: 'Minus heißt mini, nicht negativ. Die Hochzahl sagt, an welcher Stelle nach dem Komma die 1 steht.' },
  gross: { name: 'Große Zahlen', tipp: 'Zähle die Sprünge des Kommas, nicht die Nullen. Große Zahl, Hochzahl plus.' },
  klein: { name: 'Kleine Zahlen', tipp: 'Die negative Hochzahl sagt dir, an welcher Stelle nach dem Komma die erste Ziffer steht, die keine 0 ist.' },
  vors: { name: 'Vorsilben', tipp: 'Von Kilo bis Peta geht es in Dreierschritten nach oben, von Milli bis Nano in Dreierschritten nach unten.' },
  norm: { name: 'Vorzahl in Form bringen', tipp: 'Schreibe zuerst nur die Vorzahl mit Zehnerpotenz, zum Beispiel 64 = 6,4 · 10¹. Dann passt du die Hochzahl an.' },
  echt: { name: 'Zahlen aus der Welt', tipp: 'Schau zuerst: Ist die Zahl groß oder kleiner als 1? Dann weißt du schon das Vorzeichen der Hochzahl.' }
};
const VOR = [['Nano', 'n', -9], ['Mikro', 'µ', -6], ['Milli', 'm', -3], ['Kilo', 'k', 3], ['Mega', 'M', 6], ['Giga', 'G', 9], ['Tera', 'T', 12], ['Peta', 'P', 15]];
const ECHT = [
  ['Merkur ist rund {z} km von der Sonne entfernt.', '58', 7, 'km'], ['Venus ist rund {z} km von der Sonne entfernt.', '108', 8, 'km'],
  ['Die Erde ist rund {z} km von der Sonne entfernt.', '15', 8, 'km'], ['Mars ist rund {z} km von der Sonne entfernt.', '228', 8, 'km'],
  ['Jupiter ist rund {z} km von der Sonne entfernt.', '779', 8, 'km'], ['Saturn ist rund {z} km von der Sonne entfernt.', '143', 9, 'km'],
  ['Neptun ist rund {z} km von der Sonne entfernt.', '45', 9, 'km'], ['Der Mond ist rund {z} km von der Erde entfernt.', '384', 5, 'km'],
  ['Der Äquator ist rund {z} km lang.', '4', 4, 'km'], ['Licht legt pro Sekunde rund {z} km zurück.', '3', 5, 'km'],
  ['Ein Sandkorn ist zum Beispiel {z} m groß.', '5', -4, 'm'], ['Ein Birkenpollen ist rund {z} m groß.', '23', -5, 'm'],
  ['Ein rotes Blutkörperchen ist rund {z} m groß.', '75', -6, 'm'], ['Ein Bakterium ist zum Beispiel {z} m lang.', '2', -6, 'm'],
  ['Ein Virus ist zum Beispiel {z} m groß.', '1', -7, 'm'], ['Ein Blatt Papier ist rund {z} m dick.', '1', -4, 'm']
];
const ziff = n => { let s = String(rnd(1, 9)); while (s.length < n - 1) s += rnd(0, 9); return n > 1 ? s + rnd(1, 9) : s; };
const komma = (d, e) => { const s = dez(d, e).replace(/\u202f/g, '').replace(',', '.'); return s; };   // Prüfterm für Tests

const alsZahl = (n, thema) => ({ art: 'dez', d: '1', e: n, frage: 'Schreibe als Zahl ohne Hochzahl.', gross: ten(n), term: `10^${n}`, thema,
  weg: n === 0 ? ['Hoch 0 ergibt immer 1. Das ist die Mitte der Zehner-Treppe.'] : n > 0 ? [`Die Hochzahl ist ${n}, also bekommt die 1 genau ${n} ${n === 1 ? 'Null' : 'Nullen'}.`] : [`Die Hochzahl ist ${neg(n)}, die Zahl ist also kleiner als 1.`, `Die 1 steht an der ${-n}. Stelle nach dem Komma.`], sol: dez('1', n) });
const alsPotenz = (n, thema) => ({ art: 'hoch', h: n, frage: 'Schreibe als Zehnerpotenz.', gross: dez('1', n), term: komma('1', n), thema,
  weg: n === 0 ? ['1 steht in der Mitte der Zehner-Treppe.', 'Hoch 0 ergibt immer 1.'] : n > 0 ? [`Zähle die Nullen nach der 1: Es sind ${n}.`, 'So groß ist die Hochzahl.'] : [`Die 1 steht an der ${-n}. Stelle nach dem Komma.`, 'Die Zahl ist kleiner als 1, also ist die Hochzahl negativ.'], sol: ten(n) });
function treppe(min, max, thema, s) {
  let a, k; do { a = rnd(min, max); k = rnd(1, s < 2 ? 1 : s < 3 ? 2 : 4) * wahl([1, -1]); } while (a + k < min || a + k > max);
  const n = Math.abs(k), r = k > 0;
  return { art: 'hoch', h: a + k, thema, frage: `Du stehst auf der Zehner-Treppe bei ${ten(a)}. Du gehst ${n} ${n === 1 ? 'Stufe' : 'Stufen'} ${r ? 'hinauf' : 'hinunter'}. Wo bist du?`, gross: `${ten(a)} ${Array(n).fill(r ? '· 10' : ': 10').join(' ')}`,
    term: `10^${a}*10^${k}`, weg: [`Jede Stufe ${r ? 'hinauf heißt: mal 10. Die Hochzahl wird um 1 größer' : 'hinunter heißt: durch 10. Die Hochzahl wird um 1 kleiner'}.`, `${neg(a)} ${r ? '+' : MI} ${n} = ${neg(a + k)}`], sol: ten(a + k) };
}
function wandel(s, g) {
  const L = [[1, 2], [2, 2], [2, 3], [3, 4]][s - 1], E = g > 0 ? [[2, 4], [3, 6], [5, 8], [7, 11]][s - 1] : [[1, 3], [2, 5], [4, 7], [6, 9]][s - 1];
  const d = ziff(rnd(...L)); let e = g * rnd(...E); const a = () => Math.abs(e);
  if (g > 0 && e < d.length) e = d.length;                      // bei großen Zahlen immer eine ganze Zahl
  const thema = g > 0 ? 'gross' : 'klein';
  if (wahl([0, 1])) {
    if (a() > 7) e = g * rnd(5, 7);
    return { art: 'dez', d, e, thema, frage: 'Schreibe ohne Zehnerpotenz.', gross: wiss(d, e), term: `${komma(d, 0)}*10^${e}`, sol: dez(d, e),
      weg: [`Die Hochzahl ist ${neg(e)}. Das Komma springt ${st(a())} nach ${g > 0 ? 'rechts' : 'links'}.`, 'Leere Stellen füllst du mit Nullen auf.'] };
  }
  return { art: 'wiss', d, e, thema, frage: 'Schreibe mit Zehnerpotenz. Vor dem Komma steht genau eine Ziffer (nicht 0).', gross: dez(d, e), term: komma(d, e), sol: wiss(d, e),
    weg: [`Setze das Komma hinter die erste Ziffer, die keine 0 ist: ${vorz(d)}`, `Das Komma springt ${st(a())} nach ${g > 0 ? 'links' : 'rechts'}.`, g > 0 ? 'Große Zahl: Die Hochzahl ist positiv.' : 'Die Zahl ist kleiner als 1: Die Hochzahl ist negativ.'] };
}
const GEN = {
  zp(s) { const m = [4, 6, 9, 12][s - 1], v = rnd(0, 2), n = rnd(0, m); return v === 0 ? alsZahl(Math.min(n, 7), 'zp') : v === 1 ? alsPotenz(n, 'zp') : treppe(0, m, 'zp', s); },
  neg(s) { const m = [3, 4, 6, 9][s - 1], v = rnd(0, 2), n = -rnd(1, m); return v === 0 ? alsZahl(Math.max(n, -7), 'neg') : v === 1 ? alsPotenz(n, 'neg') : treppe(-m, s > 2 ? 3 : 0, 'neg', s); },
  gross: s => wandel(s, 1), klein: s => wandel(s, -1),
  norm(s, erlaubt) {
    const nurPlus = !erlaubt.includes('klein') && !erlaubt.includes('neg'), plus = nurPlus || s < 3 || wahl([0, 1]);
    if (s === 4 && wahl([0, 1])) {                                // Vorzahl kleiner als 1
      const d = ziff(rnd(1, 2)), v = -rnd(1, 2); let m = plus ? rnd(4, 9) : -rnd(2, 7);
      return { art: 'wiss', d, e: v + m, thema: 'norm', frage: 'Bringe die Vorzahl in Form: genau eine Ziffer vor dem Komma (nicht 0).', gross: `<span class="pot"><b class="v">${dez(d, v)}</b> · ${ten(m)}</span>`, term: `${komma(d, v)}*10^${m}`, sol: wiss(d, v + m),
        weg: [`${dez(d, v)} = ${wiss(d, v)}`, `Die Vorzahl wird größer, also wird die Hochzahl um ${-v} kleiner: ${neg(m)} ${MI} ${-v} = ${neg(v + m)}`] };
    }
    const d = ziff(s < 2 ? 2 : rnd(2, 3)), j = d.length - 1, m = plus ? rnd(2, 5 + s) : -rnd(j + 1, 9);
    return { art: 'wiss', d, e: m + j, thema: 'norm', frage: 'Bringe die Vorzahl in Form: genau eine Ziffer vor dem Komma (nicht 0).', gross: `<span class="pot"><b class="v">${d}</b> · ${ten(m)}</span>`, term: `${d}*10^${m}`, sol: wiss(d, m + j),
      weg: [`${d} = ${wiss(d, j)}`, `Die Vorzahl wird kleiner, also wird die Hochzahl um ${j} größer: ${neg(m)} + ${j} = ${neg(m + j)}`] };
  },
  vors(s) {
    const L = s < 2 ? VOR.slice(2, 6) : s < 3 ? VOR.slice(1, 7) : VOR, v = wahl(L), [n, k, e] = v, u = e < 0 ? 'm' : 'B', U = e < 0 ? 'Meter' : 'Byte';
    const basis = { thema: 'vors' };
    if (s < 2 || !rnd(0, 2)) {
      const opt = mische([v, ...mische(VOR.filter(x => x !== v)).slice(0, 3)]), rück = rnd(0, 1);
      return { ...basis, art: 'wahl', opt: opt.map(x => rück ? x[0] : ten(x[2])), i: opt.indexOf(v), frage: rück ? 'Welche Vorsilbe steckt dahinter?' : 'Welche Zehnerpotenz steckt dahinter?', gross: rück ? ten(e) : `${n} (${k})`, term: `vors:${k}:${rück ? 'n' : 'p'}:${rück ? opt.map(x => x[1]).join() : opt.map(x => x[2]).join()}`,
        sol: `${n} (${k}) = ${ten(e)}`, weg: [e < 0 ? `Kleine Einheiten: Milli ${ten(-3)}, Mikro ${ten(-6)}, Nano ${ten(-9)}` : `Große Einheiten: Kilo ${ten(3)}, Mega ${ten(6)}, Giga ${ten(9)}, Tera ${ten(12)}, Peta ${ten(15)}`] };
    }
    const d = s < 3 ? ziff(1) : ziff(rnd(1, 3)), j = d.length - 1;
    return { ...basis, art: 'wiss', d, e: e + j, einheit: u, frage: `Schreibe in ${U} mit Zehnerpotenz.${j ? ' Vor dem Komma steht genau eine Ziffer.' : ''}`, gross: `${d} ${k}${u}`, term: `${d}*10^${{ n: -9, 'µ': -6, m: -3, k: 3, M: 6, G: 9, T: 12, P: 15 }[k]}`, sol: `${wiss(d, e + j)} ${u}`,
      weg: [`${n} (${k}) bedeutet ${ten(e)}. Also: ${d} · ${ten(e)} ${u}`, ...(j ? [`${d} = ${wiss(d, j)}, die Hochzahl wird um ${j} größer.`] : [])] };
  },
  echt(s, erlaubt) {
    const L = ECHT.filter(x => (x[2] > 0 ? erlaubt.includes('gross') || !erlaubt.includes('klein') : erlaubt.includes('klein') || !erlaubt.includes('gross')));
    const [text, d, e, u] = wahl(L.length ? L : ECHT), a = Math.abs(e);
    return { art: 'wiss', d, e, einheit: u, thema: 'echt', frage: text.replace('{z}', dez(d, e)) + ' Schreibe die Zahl mit Zehnerpotenz.', gross: `${dez(d, e)} ${u}`, term: komma(d, e), sol: `${wiss(d, e)} ${u}`,
      weg: [`Setze das Komma hinter die erste Ziffer, die keine 0 ist: ${vorz(d)}`, `Das Komma springt ${st(a)} nach ${e > 0 ? 'links' : 'rechts'}, die Hochzahl ist also ${neg(e)}.`] };
  }
};
const zuletzt = [];
/** Neue Aufgabe zu einem Thema (Stufe 1 bis 4), ohne direkte Wiederholung */
export function aufgabe(thema, stufe = 1, erlaubt = Object.keys(THEMEN)) {
  let t, k, n = 0;
  do { t = GEN[thema](stufe, erlaubt); k = t.frage + t.gross; } while (zuletzt.includes(k) && ++n < 40);
  zuletzt.push(k); if (zuletzt.length > 14) zuletzt.shift();
  return { ...t, stufe, tipp: THEMEN[thema].tipp };
}

export const FEHLER = {
  vorzeichen: 'Vorzeichen der Hochzahl', nullen: 'Nullen gezählt statt Kommasprünge', stelle: 'Um eine Stelle verzählt', komma: 'Komma falsch verschoben', hochnull: '10 hoch 0 verwechselt', mal: 'Basis mal Hochzahl gerechnet', form: 'Vorzahl nicht in Form', vorzahl: 'Vorzahl falsch', vorsilbe: 'Vorsilbe verwechselt', sonst: 'Sonstiges'
};
const F = (code, text) => ({ ok: false, code, text });
/** Prüft eine Eingabe {a: Zahl, h: Hochzahl, i: Auswahl}. Rückgabe: {ok} oder {ok:false, code, text} oder {leer:true} */
export function pruefe(t, ein) {
  if (t.art === 'wahl') return ein.i === t.i ? { ok: true } : F('vorsilbe', 'Diese Vorsilbe gehört zu einer anderen Stufe.');
  if (t.art === 'hoch') {
    const h = liesHoch(ein.h); if (h === null) return { leer: true };
    if (h === t.h) return { ok: true };
    if (h === -t.h) return F('vorzeichen', t.h < 0 ? 'Der Betrag stimmt. Ist die Zahl größer oder kleiner als 1?' : 'Der Betrag stimmt. Schau noch einmal auf das Vorzeichen.');
    if (t.h < 0 && h === t.h + 1) return F('nullen', 'Du hast wohl nur die Nullen gezählt. Es zählt die Stelle, an der die 1 steht.');
    if (Math.abs(h - t.h) === 1) return F('stelle', 'Ganz knapp, nur um eine Stelle daneben. Zähle noch einmal nach.');
    return F('sonst', 'Das passt noch nicht. Zähle in Ruhe nach.');
  }
  const L = lies(ein.a); if (!L.length) return { leer: true };
  if (t.art === 'dez') {
    if (L.some(z => z.d === t.d && z.e === t.e)) return { ok: true };
    if (t.e === 0 && t.d === '1') return F('hochnull', L.some(z => z.d === '0') ? 'Hoch 0 ergibt nicht 0. Auf der Zehner-Treppe steht 10⁰ genau in der Mitte.' : 'Denk an die Mitte der Zehner-Treppe: Welche Zahl steht bei 10⁰?');
    if (t.d === '1' && t.e > 1 && L.some(z => dez(z.d, z.e) === dez(...Object.values(lies(String(10 * t.e))[0])))) return F('mal', 'Die Hochzahl wird nicht mit 10 malgenommen. Sie sagt, wie oft die 10 als Faktor dasteht.');
    const g = L.find(z => z.d === t.d);
    if (g) return g.e === -t.e ? F('vorzeichen', 'Die Ziffern stimmen, aber das Komma ist in die falsche Richtung gesprungen.') : Math.abs(g.e - t.e) === 1 ? F('stelle', 'Ganz knapp, nur um eine Stelle daneben. Zähle die Sprünge noch einmal.') : F('komma', 'Die Ziffern stimmen. Zähle noch einmal, wie weit das Komma springt.');
    if (t.term.startsWith('10^')) return F('sonst', t.e > 0 ? 'Das passt noch nicht. Schreibe eine 1 und so viele Nullen, wie die Hochzahl sagt.' : 'Das passt noch nicht. Die 1 steht nach dem Komma. Die Hochzahl sagt, an welcher Stelle.');
    return F('sonst', 'Das passt noch nicht. Übernimm die Ziffern der Vorzahl und verschiebe nur das Komma.');
  }
  const h = liesHoch(ein.h); if (h === null) return { leer: true };
  if (L.some(z => z.e === 0 && z.d === t.d) && h === t.e) return { ok: true };
  if (L.some(z => z.d === t.d && z.e + h === t.e)) return F('form', 'Der Wert stimmt! Jetzt noch die Form: Vor dem Komma darf nur eine Ziffer stehen, und zwar keine 0.');
  if (L.some(z => z.e === 0 && z.d === t.d)) {
    if (h === -t.e) return F('vorzeichen', 'Die Vorzahl stimmt. Schau noch einmal auf das Vorzeichen der Hochzahl.');
    if (t.e > 0 && h === t.e - t.d.length + 1 && t.d.length > 1) return F('nullen', 'Die Vorzahl stimmt. Zähle die Sprünge des Kommas, nicht nur die Nullen.');
    if (Math.abs(h - t.e) === 1) return F('stelle', 'Die Vorzahl stimmt, die Hochzahl ist nur um 1 daneben.');
    return F('komma', 'Die Vorzahl stimmt. Zähle die Sprünge des Kommas noch einmal.');
  }
  return h === t.e ? F('vorzahl', 'Die Hochzahl stimmt! Schau dir die Vorzahl noch einmal an.') : F('sonst', 'Das passt noch nicht. Fang mit der Vorzahl an: Welche Ziffern stehen in der Zahl?');
}
