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
const dir = await mkdtemp(path.join(tmpdir(), 'premium-web-header-audit-'));
const data = '<table><thead><tr><th scope="col">Order</th></tr></thead><tbody><tr><td>INV-104</td></tr></tbody></table>';
const metrics = '<div class="stat">76 invoices</div><div class="metric">12 overdue</div><div class="stat">36 paid</div>';
const scaffold = '<nav>Finance / Invoices</nav><p class="eyebrow">Billing</p><h1>Invoices</h1><p>Manage your invoices</p>' + metrics + '<button>Create invoice</button>';
const header = '<header style="min-height:690px">' + scaffold + '</header>';
const cases = {
  'bloated-no-table.html': { html: header, count: 1 },
  'bloated-with-table.html': { html: header + data, count: 1 },
  'bloated-application.html': { html: '<main role="application">' + header + data + '</main>', count: 1 },
  'named-header.jsx': { html: 'export default function Page(){return <><div className="page-header"><div>' + scaffold.replaceAll('class=', 'className=') + '</div></div>' + data + '</>}', count: 1 },
  'nested-header.html': { html: '<header><div class="hero">' + scaffold + '</div></header>' + data, count: 1 },
  'compact-with-table.html': { html: '<header><h1>Invoices</h1><button>Create invoice</button></header>' + data, count: 0 },
  'monitoring-header.html': { html: '<header><h1>Queue health</h1>' + metrics + '<button>Change period</button></header>' + data, count: 0 },
  'separate-metrics.html': { html: '<header><nav>Finance / Invoices</nav><p class="eyebrow">Billing</p><h1>Invoices</h1><p>Manage invoices</p><button>Create invoice</button></header><section aria-label="Queue health">' + metrics + '</section>' + data, count: 0 },
  'legitimate-kpi-content.html': { html: '<header><h1>Queue health</h1><p>Updated every minute</p></header><section aria-label="Queue health">' + metrics + '</section>' + data, count: 0 },
  'comment-only.html': { html: '<!--' + header + '--><header><h1>Invoices</h1></header>' + data, count: 0 },
  'script-template.html': { html: '<script>const markup = \`' + header + '\`;</script><div id="app"></div>' + data, count: 0 },
  'malformed-incomplete.html': { html: '<header><div>' + scaffold + data, count: 0 },
  // The pre-existing fallback remains a separate review signal on a non-application
  // marketing page lacking a recognizable header. It is not a contextual-header result.
  'legacy-no-header.html': { html: '<main>' + metrics + '</main>', count: 0, fallback: 1 },
};

try {
  for (const [file, fixture] of Object.entries(cases)) await writeFile(path.join(dir, file), fixture.html);
  const result = JSON.parse(execFileSync(process.execPath, [script, dir, '--json'], { encoding: 'utf8' }));
  assert.equal(result.files_scanned, Object.keys(cases).length);
  const clusters = result.findings.filter(f => f.id === 'HEADER_CLUSTER_CANDIDATE');
  for (const [file, fixture] of Object.entries(cases)) {
    const hits = clusters.filter(f => f.file === file);
    assert.equal(hits.length, fixture.count, file);
    for (const hit of hits) {
      assert.equal(hit.level, 'ADVISORY');
      assert.equal(hit.manual_review_required, true);
      assert.ok(hit.line >= 1, file);
    }
    if (fixture.count || fixture.fallback) {
      assert.equal(result.findings.filter(f => f.file === file && f.id === 'NUMBER_ROW_TEMPLATE').length, fixture.fallback ?? 0, file);
    }
  }
  assert.equal(result.release_decision, 'NOT_EVALUATED_BY_THIS_TOOL');
  console.log(`HEADER-AUDIT: ${Object.keys(cases).length} synthetic fixture cases passed; ${clusters.length} contextual advisories; no render verdict`);
} finally {
  await rm(dir, { recursive: true, force: true });
}
