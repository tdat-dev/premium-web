# Visual A/B benchmark: compare skill changes without grading your own work

Copyright (c) 2026 ByteWaker. Part of the `build-premium-website` skill. See LICENSE and NOTICE at the repository root.

Use only when comparing skill versions, design workflows, or candidate visual directions. Normal QA uses [visual direction](visual-direction.md) and the critique ledger. This benchmark is a small controlled design evaluation, not an objective beauty metric or a human study.

## Protocol

1. Freeze the brief, fixture/content, task acceptance, viewport set (same browser, zoom, device scale, font loading, state, locale), framework, assets/rights, model/version/effort, tool access, time/token budget and stop condition. One isolated fresh builder per variant, no exposure to the other's output. Control everything possible and log differences.
2. Include genuinely different cases when assessing the skill generally: at least one content-led brand page, one data-dense repeated-task workspace and one materially different product archetype (editor/inbox/scheduling, not just a CRM recolor). A local polish case is useful for measuring context overhead and avoiding churn. For enterprise tasks, pair with [workspace benchmark](workspace-benchmark.md) where appropriate.
3. Capture both outcomes under equal conditions at the main viewport and meaningful narrow layout; freeze matching task states (selected record, populated table, edit/validation or comparison). Save exact screenshot pair, primary interaction evidence, accessibility results, any regressions/unverified tests. Compare the same information, not a populated candidate against an empty baseline.
4. Assign random neutral IDs (A/B) per case, keep mapping hidden from an independent reviewer, show equal-sized captures without repo/version, commit, builder arguments or titles that reveal which is new. Give only the common brief/task, constraints, state and common reference evidence. The reviewer must make observations before learning which is baseline/candidate. If the reviewer sees provenance, label the review unblinded.
5. Score each VC axis with a **pairwise preference** (A / B / TIE / UNVERIFIED / N/A) and a short observation citing both regions; no forced winner. Separately judge each variant against the common rendered reference bar, with region-level evidence and the same task context. Record MET / BELOW / UNVERIFIED for A and B; neither may meet the bar. Winning a weak comparison is not high craft. Do not interpret an uncalibrated numeric score as an absolute benchmark. Record primary task, truthful data, responsive/accessibility and runtime tests separately (pass/fail/unverified). A preferred visual variant with a material functional/access/truth regression is not a release improvement. Request at least one revision when the actual review identifies a material issue; preserve pre-revision responses and report revised comparison separately.
6. Reveal mapping only after the verdict is saved. Report case-level preferences and tradeoffs, regressions and safety/accessibility, iteration count, model and budget differences, time, tokens if measured, and missing evidence. Avoid percentages or claims of universal superiority from tiny samples; agreement between agents is simulated review, not real users. Repeat cases if the decision is consequential.

### Comparison levels

- **Controlled skill A/B:** independent same-brief builds with equivalent model/effort/budget/assets and matching initial state. Record any deviations; material differences downgrade the claim.
- **Paired redesign comparison:** old existing build vs revised build, matching task, content and viewport as closely as possible. Valuable for seeing practical visual improvement, but not a controlled test isolating the skill because initial prompts, context, revisions or budgets can differ.
- **Unpaired gallery:** unrelated examples, different content or screen conditions. Good for critique vocabulary, not evidence of improvement.

Use [visual comparison template](../assets/visual-comparison.template.md). This skill has no script that can infer taste, and a successful package parity or workspace fixture run is not a visual benchmark.
