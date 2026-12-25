import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const get = relative => readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');
const groups = [
  ['R', 23, 'residual-craft-shelf.vi.md'],
  ['S', 37, 'residual-task-shelf.vi.md'],
  ['T', 11, 'residual-specialist-shelf.vi.md']
];
const review = get('../references/residual-review.md');
const sourceURLs = new Set();
for (const [prefix, count, file] of groups) {
  const shelf = get('../references/' + file);
  const ids = [...shelf.matchAll(/^\| RES-([RST])(\d{2}) \|/gm)].map(m => m[1] + m[2]);
  const expected = Array.from({length: count}, (_, i) => prefix + String(i + 1).padStart(2,'0'));
  assert.deepEqual(ids, expected, 'supplemental identifiers must be unique, ordered and complete: ' + file);
  assert.ok(review.includes('](' + file + ')'), 'risk-scoped selector must link ' + file);
  assert.ok(shelf.includes('](residual-review.md)'), 'shelf must link selector: ' + file);
  const links = [...shelf.matchAll(/\]\((https?:\/\/[^\s)]+)\)/g)].map(m=>m[1]);
  assert.ok(links.length >= count, 'shelf must keep research source links: ' + file);
  links.forEach(url => sourceURLs.add(url));
  for (const m of shelf.matchAll(/\]\((?![a-zA-Z]+:|#)([^\s)#]+)(?:#[^\s)]*)?\)/g)) {
    assert.ok(existsSync(fileURLToPath(new URL('../references/' + m[1],import.meta.url))), 'missing shelf relative link: ' + m[1]);
  }
}
assert.match(review,/not additional Atlas records/);
assert.match(get('../references/atlas/index.md'),/389 review records/);
assert.match(get('../SKILL.md'),/references\/residual-review.md/);
console.log('RESIDUAL-SHELF: 23 + 37 + 11 namespaced fixtures; '+sourceURLs.size+' distinct source URLs across shelves; Atlas unchanged; lookup only, not design efficacy');
