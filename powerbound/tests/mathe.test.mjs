// Unabhängige Prüfung: rechnet den Prüfterm mit ganzen Zahlen (BigInt) nach, ohne die Funktionen des Spiels.
import { aufgabe, pruefe, THEMEN, lies, liesHoch } from '../js/mathe.js';
const Z = 60n, skala = 10n ** Z;                                        // Festkomma mit 60 Nachkommastellen
const zahl = s => { const [a, b = ''] = s.split('.'); return BigInt(a + b) * 10n ** (Z - BigInt(b.length)); };
const hoch = n => n >= 0 ? skala * 10n ** BigInt(n) : skala / 10n ** BigInt(-n);
const term = s => s.split('*').reduce((p, f) => p * (f.startsWith('10^') ? hoch(+f.slice(3)) : zahl(f)) / skala, skala);
const VW = { n: -9, 'µ': -6, m: -3, k: 3, M: 6, G: 9, T: 12, P: 15 };
let n = 0, f = 0; const arten = {}, codes = {};
const fehl = (...a) => { if (++f < 10) console.log('FEHLER', ...a); };
for (const th of Object.keys(THEMEN)) for (let s = 1; s <= 4; s++) for (let k = 0; k < 2500; k++) {
  const t = aufgabe(th, s); n++; arten[th + '/' + t.art] = (arten[th + '/' + t.art] || 0) + 1;
  if (/undefined|NaN/.test(JSON.stringify(t))) fehl('Text', t);
  if (t.art === 'wahl') {
    const [, kz, typ, liste] = t.term.split(':'), L = liste.split(','), soll = typ === 'n' ? L.indexOf(kz) : L.indexOf(String(VW[kz]));
    if (soll !== t.i || new Set(L).size !== 4 || !pruefe(t, { i: soll }).ok || pruefe(t, { i: (soll + 1) % 4 }).ok) fehl('Wahl', t); continue;
  }
  const w = term(t.term); let ein, falsch;
  if (t.art === 'hoch') { if (hoch(t.h) !== w) fehl('Hoch', t); ein = { h: String(t.h) }; falsch = [{ h: String(-t.h - 1) }, { h: String(t.h + 1) }, { h: String(t.h - 1) }]; }
  else {
    if (!/^[1-9](\d*[1-9])?$/.test(t.d) || zahl(t.d[0] + '.' + (t.d.slice(1) || '0')) * hoch(t.e) / skala !== w) fehl('Wert', t);
    // Eingabe aus dem exakten Wert erzeugen, nicht aus der Lösung des Spiels
    let ganz = (w / skala).toString(), rest = (w % skala).toString().padStart(Number(Z), '0').replace(/0+$/, '');
    const dezimal = ganz + (rest ? ',' + rest : '');
    if (t.art === 'dez') { ein = { a: dezimal }; falsch = [{ a: dezimal.replace(/^/, '1') }, { a: ganz === '1' && !rest ? '0' : '1' === ganz + rest ? '10' : '0' }]; }
    else { let h = 0, v = w; while (v >= skala * 10n) { v /= 10n; h++; } while (v < skala) { v *= 10n; h--; }
      const r = (v % skala).toString().padStart(Number(Z), '0').replace(/0+$/, ''); ein = { a: (v / skala) + (r ? ',' + r : ''), h: String(h) }; falsch = [{ ...ein, h: String(h + 1) }, { ...ein, h: String(h - 1) }, { a: dezimal, h: '0' }]; if (h === 0) falsch.pop(); }
  }
  if (!pruefe(t, ein).ok) fehl('richtig abgelehnt', t.gross, ein);
  for (const x of falsch) { const r = pruefe(t, x); if (r.ok) fehl('falsch angenommen', t.gross, x); else codes[r.code] = (codes[r.code] || 0) + 1; }
}
const gleich = (a, b, was) => { n++; if (JSON.stringify(a) !== JSON.stringify(b)) fehl(was, a, b); };
gleich(lies('45.000').map(z => z.d + 'e' + z.e), ['45e4', '45e1'], 'Punkt'); gleich(lies('0,0045')[0], { d: '45', e: -3 }, 'Komma'); gleich(lies('4 500')[0], { d: '45', e: 3 }, 'Leer'); gleich(lies('abc'), [], 'Text');
gleich(['10^-3', '10⁻³', '−3', '-3', ' 7 ', '10^4', '10', 'x'].map(liesHoch), [-3, -3, -3, -3, 7, 4, 10, null], 'Hochzahl');
console.log(`${n} Prüfungen, ${f} Fehler`); console.log(arten); console.log('Fehlermuster erkannt:', codes); process.exit(f ? 1 : 0);
