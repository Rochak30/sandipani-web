import './alias.mjs';
import { writeFileSync } from 'node:fs';
const q = await import('@/data/questions');
const list = q.BUILT_IN_QUESTIONS ?? q.QUESTIONS;
const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
const map = {};
let dup = 0;
for (const x of list) { const k = x.options.map(norm).sort().join('|'); (map[k] ??= []).push([norm(x.stem).slice(0, 50), norm(x.options[0])]); if (map[k].length > 1) dup++; }
writeFileSync(new URL('./answers-by-options.json', import.meta.url), JSON.stringify(map));
console.log('keys', Object.keys(map).length, 'ambiguous', dup);
