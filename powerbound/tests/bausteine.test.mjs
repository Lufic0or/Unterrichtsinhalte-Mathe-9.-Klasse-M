// Prüft, ob lib/three.js alles enthält, was der Code benutzt
import { readFileSync } from 'node:fs'; globalThis.self ||= globalThis; const T = await import('../lib/three.js'); let f = 0;
for (const d of ['szene', 'regie', 'requisit']) for (const n of new Set([...readFileSync(new URL(`../js/${d}.js`, import.meta.url), 'utf8').matchAll(/(?<![.\w])T\.([A-Za-z]\w+)/g)].map(m => m[1]))) if (!(n in T)) { f++; console.log(d, 'fehlt', n); }
console.log('Bausteine geprüft,', f, 'fehlen');
