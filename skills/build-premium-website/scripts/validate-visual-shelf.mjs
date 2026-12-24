import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const get = (relative) => readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');
const shelf = get('../references/visual-symptom-shelf.vi.md');
const ids = [...shelf.matchAll(/^\| VS(\d{2}) \|/gm)].map(m => Number(m[1]));
assert.deepEqual(ids, Array.from({ length: 60 }, (_, i) => i + 1), 'VS01–VS60 must be unique, ordered and exhaustive');
const atlas = get('../references/atlas/index.md');
assert.match(atlas, /389 review records/);
assert.match(atlas, /not additional Atlas records/);
const links = new Set([...shelf.matchAll(/\]\((https?:\/\/[^\s)]+)\)/g)].map(m => m[1]));
assert.equal(links.size, 45, 'preserved source URL inventory');
const workflow = get('../references/visual-convergence.md');
assert.match(workflow, /Illustrative judgment controls/);
assert.match(workflow, /not rendered benchmarks/);
console.log(`VISUAL-SHELF: ${ids.length} labels, ${links.size} source URLs; Atlas count unchanged; inventory only, not visual judgment`);
