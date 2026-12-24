#!/usr/bin/env node
// Copyright (c) 2026 ByteWaker. Licensed under Apache-2.0.
// Part of build-premium-website: https://github.com/tdat-dev/premium-web
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const script = fileURLToPath(new URL('./audit-ai-slop.mjs', import.meta.url));
const dir = await mkdtemp(path.join(tmpdir(), 'premium-web-public-audit-'));
const filler = 'Use the supplier payment ledger when a clearance record references a closed inventory period. Maintain the identified approval during the corrected quantity review. ' +
  'The instructions describe the sample only, not a transaction. Several separate formats are supported in this synthetic copy. ' +
  'Select a valid identifier, inspect the preview, confirm the correct input and return to the prior collection. ';
const repeated = 'See every detail here';
const cases = {
  // Same-view repeated filler merits inspection. This is a lexical diagnostic.
  'same-view-repetition.html': `<main><section><h1>Review instructions</h1><p>${filler}</p></section><section><p>${repeated}</p></section><section><p>${repeated}</p></section><section><p>${repeated}</p></section></main>`,
  // Actual co-visibility is unknown. Shared labels can strengthen navigation.
  'mutually-exclusive-article-views.html': `<main><p>${filler}</p><article><nav>Back to all guides</nav><h1>Receiving</h1></article><article hidden><nav>Back to all guides</nav><h1>Approving</h1></article><article hidden><nav>Back to all guides</nav><h1>Contact</h1></article></main>`,
  'distinct-copy.html': `<main><h1>Review guidance</h1><p>${filler}</p><nav>Back to all guides</nav></main>`
};

try {
  for (const [file, html] of Object.entries(cases)) await writeFile(path.join(dir, file), html);
  const result = JSON.parse(execFileSync(process.execPath, [script, dir, '--json'], { encoding: 'utf8' }));
  assert.equal(result.files_scanned, 3);
  const hits = result.findings.filter(f => f.id === 'REPEATED_PHRASE');
  assert.equal(hits.length, 2);
  for (const file of ['same-view-repetition.html', 'mutually-exclusive-article-views.html']) {
    const hit = hits.find(f => f.file === file);
    assert.ok(hit, file);
    assert.equal(hit.level, 'ADVISORY');
    assert.equal(hit.manual_review_required, true);
    assert.match(hit.evidence, /co-visibility unverified/);
    assert.match(hit.message, /mutually exclusive views/);
    assert.match(hit.message, /same rendered view/);
    assert.match(hit.message, /preserve useful consistent labels/);
  }
  assert.ok(!hits.some(f => f.file === 'distinct-copy.html'));
  assert.equal(result.release_decision, 'NOT_EVALUATED_BY_THIS_TOOL');
  console.log('PUBLIC-SOURCE-AUDIT: 3 synthetic cases passed; 2 contextual advisories; no visibility, semantic or render verdict');
} finally {
  await rm(dir, { recursive: true, force: true });
}
