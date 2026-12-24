#!/usr/bin/env node
// Copyright (c) 2026 ByteWaker. Licensed under Apache-2.0.
// Part of build-premium-website: https://github.com/tdat-dev/premium-web
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const atlas = fileURLToPath(new URL('../references/atlas/', import.meta.url));
const groups = {
  BASE: ['baseline.vi.md', 84],
  V: ['visual-craft.vi.md', 24], I: ['interaction-ia.vi.md', 27], E: ['enterprise.vi.md', 25],
  A: ['accessibility-i18n.vi.md', 25], F: ['frontend-render.vi.md', 22], S: ['commerce-editorial.vi.md', 20],
  Q: ['forms-data.vi.md', 20], T: ['trust-ai.vi.md', 24], D: ['device-access.vi.md', 22],
  B: ['brand-governance.vi.md', 12], W: ['web-runtime.vi.md', 10], C: ['micro-craft.vi.md', 5],
  K: ['workspace-expert.vi.md', 11], M: ['commerce-ugc.vi.md', 12], L: ['accessibility-deep.vi.md', 14],
  N: ['device-browser.vi.md', 5], J: ['runtime-deep.vi.md', 7], R: ['trust-provenance.vi.md', 8],
  H: ['domain-specialized.vi.md', 12],
};
const methodFiles = {
  'qa-methods.vi.md': 5,
  'evaluation-methods.vi.md': 3,
  'qa-deep.vi.md': 6,
};
const locators = new Map();
const index = await readFile(path.join(atlas, 'index.md'), 'utf8');
for (const [prefix, [file, count]] of Object.entries(groups)) {
  const data = await readFile(path.join(atlas, file), 'utf8');
  assert.ok(index.includes(`(${file})`), `Unrouted group: ${file}`);
  const pattern = prefix === 'BASE' ? /^(\d+)\. [A-Za-z]/gm : /^(?:### |- \*\*)([A-Z]\d{2})\./gm;
  const ids = [...data.matchAll(pattern)];
  assert.equal(ids.length, count, file);
  for (const m of ids) {
    const id = prefix === 'BASE' ? `BASE-${m[1].padStart(2, '0')}` : m[1];
    assert.ok(id.startsWith(prefix), `Unexpected group ID ${id} in ${file}`);
    assert.ok(!locators.has(id), `Duplicate ID: ${id}`);
    if (prefix === 'BASE') assert.ok(Number(m[1]) >= 1 && Number(m[1]) <= 84, id);
    locators.set(id, {file, line: data.slice(0, m.index).split('\n').length});
  }
}
assert.equal(locators.size, 389);
for (let n = 1; n <= 84; n++) assert.ok(locators.has(`BASE-${String(n).padStart(2, '0')}`));
let methods = 0;
for (const [file, count] of Object.entries(methodFiles)) {
  const data = await readFile(path.join(atlas, file), 'utf8');
  assert.ok(index.includes(`(${file})`), `Unrouted method file: ${file}`);
  const matches = file === 'qa-methods.vi.md' ? data.match(/^\d+\. \*\*/gm) : data.match(/^- \*\*/gm);
  assert.equal(matches?.length, count, file);
  methods += count;
}
assert.equal(methods, 14);
const paths = (await readdir(atlas)).filter(f => f.endsWith('.vi.md'));
assert.equal(paths.length, Object.keys(groups).length + Object.keys(methodFiles).length + 1);
assert.ok(index.includes('(research-context.vi.md)'));
const urls = new Set();
for (const file of paths) {
  const data = await readFile(path.join(atlas, file), 'utf8');
  for (const url of data.match(/https?:\/\/[^\s)]+/g) ?? []) urls.add(url);
}
assert.equal(urls.size, 377, 'Research snapshot URL count');
const args = process.argv.slice(2);
if (args.length === 2 && args[0] === '--id') {
  const id = args[1].toUpperCase();
  const hit = locators.get(id);
  if (!hit) {
    console.error(`Unknown Atlas record: ${id}`);
    process.exitCode = 2;
  } else {
    console.log(`${id}: references/atlas/${hit.file}:${hit.line}`);
  }
} else if (args.length === 0) {
  console.log(`ATLAS: ${locators.size} unique records across ${Object.keys(groups).length} groups; ${methods} method observations; ${urls.size} distinct research URLs (not live-validated)`);
} else {
  console.error('Usage: node scripts/validate-atlas.mjs [--id BASE-01|E18|...]');
  process.exitCode = 2;
}
