# Rendered critique and defect ledger

## Review context

- Project/build:
- Reviewer:
- Reviewer independence:
- Brief/decision record:
- Coverage matrix:
- Evidence location:

## Surface critique

### Surface `[ID and name]`

- Job:
- Intended first read/action:
- Observed first read/action:
- Routes/states/conditions reviewed:
- Fact/claim source IDs:

| Review axis | Observable outcome | Evidence | Result |
| --- | --- | --- | --- |
| Content truth/specificity |  |  |  |
| Hierarchy and reading order |  |  |  |
| Geometry, spacing, and alignment |  |  |  |
| Typography and copy behavior; [font language gate](../references/font-language-coverage.md) verdict, role/locale/sample/rendered and fallback evidence |  |  |  |
| Color and contrast |  |  |  |
| Media content/crop/loading/fallback |  |  |  |
| Interaction, motion, and reduced motion |  |  |  |
| Responsive and input behavior |  |  |  |
| Accessibility |  |  |  |
| Human factors (perception, load, memory, decisions, motor, feedback) |  |  |  |
| Performance and runtime failure |  |  |  |
| Reflex-registry signals |  |  |  |

## Task-first opening review (only when header/opening changes materially or clutter observed)

See [task-first hierarchy](../references/task-first-hierarchy.md). Declare the target(s) before comparing, same task/role/fixture/content/appearance/viewport across A/B. No fixed height target. For no baseline/audit/local limitation record scope and evidence gap.

- Real task, role and fixture:
- Predeclared useful content/control and why:
- Opening components (keep/move/remove, decision/control role, duplication; each KPI rationale and data source):
- Comparison context and reviewer (actual or simulated):

| Viewport CSS px / state | Baseline/alternative capture | Header bottom px / target top px | Actually visible/occluded/scrolled? | Same task result + keyboard/focus | Evidence/result after |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## Public decision thread (when material public/commerce/content journey changes)

See [public decision continuity](../references/public-decision-continuity.md). Reference the existing conversion/task row rather than duplicate it. Note first-read promise, necessary proof/condition, action and expected result, observed result after a changed input/return, fixture/viewport and evidence level. Evaluate co-visible actions and distinct section jobs. A local change can extend its existing defect row.

- Decision-thread evidence reference (or scoped finding and after evidence):

## Selected Atlas findings (optional supplement, not a site-wide checklist)

Choose relevant IDs using [Atlas index](../references/atlas/index.md); one actual failure with related IDs belongs in one row. Existing enforcement severity/status and evidence apply. Local changes may use an existing critique/defect row instead. Record a concrete N/A reason only for an examined feature that does not apply; untested risks remain unverified.

| Surface / role / state and primary Atlas ID (+ related IDs) | Observable symptom or scoped risk | Evidence level + location | Severity or contextual disposition | Revision and same-task regression | Result / remaining limitation |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## Positive visual-craft review (substantial visual work; applicable subset for LOCAL_CHANGE)

Use [visual-direction.md](../references/visual-direction.md), not a source-only or stylistic checklist. Record actual screenshots/state/region and outcomes; missing render evidence is UNVERIFIED. Keep this judgment distinct from the production gate and Slop sweep.

| Axis | Screenshot, state and region | Intended vs observed outcome | ACHIEVED / REVISE / UNVERIFIED / N/A | Targeted revision and after evidence |
| --- | --- | --- | --- | --- |
| VC-01 Composition & focal hierarchy | | | | |
| VC-02 Grid, grouping & optical balance | | | | |
| VC-03 Typography & information roles | | | | |
| VC-04 Color, shape & materiality | | | | |
| VC-05 Content rhythm & useful density | | | | |
| VC-06 Domain expression & detail | | | | |
| VC-07 Cross-state coherence & finish | | | | |

VC-04 palette/finish evidence (when relevant): role/section/state/effective foreground-background, measured contrast or unavailable, qualitative role/hierarchy and revision. Include selected/hover/focus/error or nested background where affected; distinguish perception from objective accessibility.

Independent reviewer, inputs withheld, first read/job, top template-like issues, affected regions, trade-offs, and revised matched evidence:

- Compared reference pixels/regions (preselected bar), salient elements, distance to target (materially unexplained gap or context-specific alternative) per applicable axis; describe specific needed revision, then recapture same state. If still generic, note reopened study/missing research lane and stop reason:
- `REFERENCE BAR`: `MET | BELOW | UNVERIFIED` (visual craft, not aesthetic resemblance or an objective human-research claim):
- If commissioned for audience appeal: intended audience/context, blind varied review lenses, actual participant feedback if authorized (n/date), aesthetic preference vs observed task results, conflicting reactions and unverified audience validation:
- Entry → decision → result/recovery matched interaction evidence:
- Scoped [convergence/fidelity review](../references/visual-convergence.md): independent first visual read (builder pitch withheld), direct native capture/state and reference region, locked decision → visible region/achieved or drift, authorized cross-brief comparison or unavailable, justified continuity/unexplained convergence, targeted correction and matched recapture. Keep the existing VC/reference verdict separate from functional outcomes:

## Slop sweep (required on every render pass)

Fill every row from the rendered screenshots at each tested width, not from intent or source. `PRESENT` rows become defects below. A row cannot be marked `ABSENT` without naming where you looked.

| ID | Check | Result `ABSENT / PRESENT / N/A` | Where checked (screenshot + region) |
| --- | --- | --- | --- |
| SW-01 | Number row: 2+ big numerals with small labels side by side (craft ban 4) |  |  |
| SW-02 | Uppercase eyebrow/kicker above most sections; decorative 01/02/03 (bans 6-7) |  |  |
| SW-03 | Identical card grid, card stack, or nested cards (bans 5, 11) |  |  |
| SW-17 | Decorative vertical colored accents on selected nav/rows, cards, warnings/status (craft rule 1); inspect rendered repeated motifs, not border CSS alone. Justify meaningful data/tree/structural/focus or inherited-system edges; verify semantic alternatives and visible focus. |  |  |
| SW-04 | Section order: list each section's job in order. PRESENT if it reads hero → benefits/features → steps → pricing → FAQ → CTA band (or a subset in that order) without a content-driven merge or reorder, or if the product's real output never appears |  |  |
| SW-05 | Connector em-dashes in visible copy (max 1 per page), count: |  |  |
| SW-06 | Copy: list every heading in order. PRESENT if more than two share one grammatical template, or any AI-tone word, three-beat line, repeated fact, or brief-echo lede appears |  |  |
| SW-13 | Claims beyond the facts: derived claims not literally true, invented exact prices/terms/specs where the brief gave a range, invented contact endpoints (email, phone, address, account) |  |  |
| SW-14 | Parallel-column filler, decorative diagrams, scroll-reveal on most blocks, stub navigation, sparkle AI glyph, zigzag rows + closing CTA band (bans 5, 13, 14, 15) |  |  |
| SW-07 | Unsourced proof: popularity badge, stat, quote, logo, "trusted by" (ban 10) |  |  |
| SW-08 | Fixtures (and derived statuses computed from them): read ten records end to end. PRESENT if any field contradicts another (note vs reason, dates out of order, person changes mid-history, totals do not sum) or anything reads as placeholder |  |  |
| SW-09 | Contextually unsupported palette/type reflex or repeated saturated combination; hue/font/material alone is not a defect (justify role fit in actual rendering) |  |  |
| SW-10 | Generated image posing as client work, reused, or uncanny (ban 12) |  |  |
| SW-11 | Content hidden or covered when JS/animation fails; text under scrims or overlays |  |  |
| SW-12 | Narrowest width: every primary action reachable, charts/tables legible; `render-check` counts all 0 or dispositioned, including the slop signals (scroll_animated, nested_boxes, emoji_icons, warm_neutral_body) |  |  |
| SW-16 | Interaction truth: every signature interaction and every visible control exercised in a browser; `dead_controls` and `text_collisions` are 0 |  |  |
| SW-15 | Default state: the first load shows the state the brief asks for (a selected record in a split pane, real data in every panel), not an empty pane waiting for a click |  |  |

## Human-factors pass (required on every render pass)

From [human-factors.md](../references/human-factors.md) section 11. `PRESENT` rows become defects.

| ID | Check | Result `ABSENT / PRESENT / N/A` | Where checked (screenshot + region) |
| --- | --- | --- | --- |
| HF-01 | Five-second read differs from the surface's job line (record the reviewer's words) |  |  |
| HF-02 | Squint test: primary action or groups unclear when blurred |  |  |
| HF-03 | Grouping lies: gaps or label placement suggest the wrong groups |  |  |
| HF-04 | Look-alike elements behave differently (static badge styled as a button, link styled as text) |  |  |
| HF-05 | Essential content or the primary action in an ad-shaped container or auto-rotating carousel |  |  |
| HF-06 | Competing primary actions; recommended option without a reason |  |  |
| HF-07 | Recall required across steps; placeholder used as label |  |  |
| HF-08 | Broken convention on a basic control without a recorded reason |  |  |
| HF-09 | Deceptive pattern: hidden cost, preselection, asymmetric cancel, confirmshaming, fake urgency or scarcity |  |  |
| HF-10 | Irreversible action without a named consequence; reversible action without undo |  |  |
| HF-11 | Targets under floor, hover-only reveals, drag without alternative |  |  |
| HF-12 | Waits without status or progress; save and sync state invisible |  |  |
| HF-13 | Dead-end success or end state |  |  |
| HF-14 | Vocabulary differs from the audience's words; unlabeled non-universal icons |  |  |

## Heuristic evaluation and walkthrough (once at final verification, per primary journey)

| Heuristic (Nielsen) | Screen | Observed problem | NN/g severity 0-4 | Ledger severity |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

Cognitive walkthrough: for each step, the four answers (right goal? control noticed? label matches intent? progress visible?) and any "no" as a defect.

## Accessibility manual script (once at final verification; `unavailable (reason)` caps status at NOT PRODUCTION READY)

| Step ([accessibility-inclusive.md](../references/accessibility-inclusive.md) section 2) | Result | Evidence |
| --- | --- | --- |
| 1 Keyboard only (primary journey, overlays, skip link, no trap) |  |  |
| 2 Zoom 200% and reflow at 320px |  |  |
| 3 Text spacing |  |  |
| 4 Screen reader smoke test (reader and browser used) |  |  |
| 5 Color-only information, non-text contrast, text over media |  |  |
| 6 Reduced motion, pause, flashes, time limits |  |  |
| 7 Hover and focus content |  |  |
| 8 Forms, errors, redundant entry, authentication, autocomplete |  |  |
| 9 Media captions and alternatives |  |  |
| 10 Forced colors |  |  |

- Evidence level of each usability claim in the report (`MEASURED / OBSERVED / SIMULATED / USER-TESTED / ANALYTICS / ASSUMED`):
- `render-check.mjs` summary line (quoted verbatim):
- `audit-ai-slop.mjs` run (command, BLOCKER_CANDIDATE and ADVISORY counts):
- Disposition of every BLOCKER_CANDIDATE (fixed / false positive with reason):
- Fresh-eyes review: reviewer (subagent or person who did not build it), inputs given, verdict:

## Defects

| ID | Surface | Severity | Observable failure | Affected user/goal | Evidence | Fix or mitigation | Owner | Status | After evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `D-01` |  | `P0 | P1-N | P1-P | P2` |  |  |  |  |  | `OPEN | FIXED | EXTERNALLY_ACCEPTED` |  |

## Exceptions

| Rule ID | Severity | Evidence | Reason rule does not fit | Impact/mitigation | External owner | Review/expiry | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |

## Gate summary

- Open P0:
- Open P1-N:
- Unowned/unresolved P1-P:
- `LANDING_BRAND GATE`: `MET | NOT MET | NOT APPLICABLE`
- `DASHBOARD_PRODUCT GATE`: `MET | NOT MET | NOT APPLICABLE`
- `HYBRID CROSS-SURFACE GATE`: `MET | NOT MET | NOT APPLICABLE`
- Objective production gate: `BLOCKED | NOT PRODUCTION READY | PRODUCTION GATE MET`
- Creative artifact package complete: `YES | NO`
- `REFERENCE BAR`: `MET | BELOW | UNVERIFIED` (when visual work applies)
- `VISUAL DIRECTION`: `ACHIEVED | CLEAN BASELINE | REVISE | UNVERIFIED | NOT APPLICABLE` (advisory; production status unchanged)
- AI status: `BLOCKED | IMPLEMENTATION INCOMPLETE | NOT PRODUCTION READY | PRODUCTION GATE MET | CREATIVE REVIEW READY`
- External release decision: `NOT REQUESTED | RELEASE READY WITH ACCEPTED RISKS | RELEASE READY`
- Next actions:
