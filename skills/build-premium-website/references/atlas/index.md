# Anti-slop Atlas: optional, risk-selected review reference (2026-12-24)

The Atlas preserves 389 review records (84 BASE categories plus 305 lettered checks in 19 groups), 14 separate review-method observations and 377 distinct source URLs. Many entries are related subtypes, not mutually exclusive errors, universal bans, or evidence of AI authorship. Source citations and applicability notes remain in the Vietnamese snapshot; English IDs/titles provide searchable handles.

The [enforcement contract](../anti-slop-enforcement.md), [route dispatch](../route-dispatch.md), [craft rules](../craft-rules.md), and existing production gates remain authoritative. This catalog expands **discovery and concrete tests**, not the number of mandatory rules. Source types differ: WCAG requirements under their specific conformance scope, implementation guidance, vendor-specific patterns, practitioner observations, empirical studies, and proposed test fixtures. Do not apply legal, native platform, or specialist examples indiscriminately to other contexts. Review without suppressing necessary information, expressive identity, appropriate density, or existing functionality. Check authoritative current sources if a normative requirement, compatibility claim, or consequential policy may have changed.

## Select by actual task, not arbitrary quota

Use the existing route and work mode first. Record the surface, target user/input/device, main task, role and data; then pick only the groups/features relevant to the changed area or observed risk. Within a group, choose concrete IDs whose preconditions exist. The groups below are a search starting point, not an instruction to read all of them. For a routine local fix, no Atlas file needs reading unless a new risk or recognizable symptom calls for one. For material design/audit, start with BASE and the specific relevant group(s).

| Surface / concern (in any applicable route) | Suggested prefixes to select from |
| --- | --- |
| Landing/marketing/portfolio, expressive visual hierarchy | BASE, V, S, B, C; D/F/W/N if media/viewport/runtime involved; T/R for claims, sharing, conversions |
| Editorial, docs, public information/services | BASE, V/C, I, A/D/L; S/M content discovery, H specialized help or service, W/J/N runtime |
| Store/checkout/booking, product search or reviews | S/M, Q, T/R, E/H, I/A/L/D/N |
| ERP/CRM/finance/admin/HR, tables and task-first dashboard | E/K, Q, I, A/D/L, F/W/J, H when specialized; V/B/C for visual hierarchy/details |
| Workspace/scheduling/file/editor/map surfaces | K, E, I, Q, A/D/L/N, W/J; add R for permissions/provenance |
| AI/chat/agent flows | T/R and E/K for scope/approval, W/J failure, A/D/L for inputs |
| Design system, typography, locale, dark/material | V/B/C, A/D/L, J/N; [font-language gate](../font-language-coverage.md) and [dark-mode/material](../dark-mode-and-materials.md) remain authoritative |
| Engineering runtime and device/interaction failure | F/W/J, D/N, I/A/L |
| Human/agent evaluation and quality process | QA-method/evaluation files below, not UI-issue counts |

Work-mode use:

- `BUILD`: choose groups for new user tasks and important risk states before implementation. Exercise their relevant checks in the coverage matrix.
- `REDESIGN`: baseline the old version with the same content, task and role before changing. Record reasons for meaningful removal or reorganization. Verify function and accepted style continuity.
- `AUDIT`: report rendered defects and uncertainty; no implementation without authorization. Link actual evidence to selected IDs.
- `POLISH`: select the affected visual/copy/control issues, preserve topology and flows unless a material defect requires re-dispatch.
- `LOCAL_CHANGE`: use the existing fast path. Add only the affected risk/ID to the existing critique row or regression test; do not load unrelated groups, create a full matrix, or claim the rest of the app passed.

## Groups and exact locators

| Prefix | Count | File |
| --- | ---: | --- |
| BASE-01..84 | 84 | [Baseline](baseline.vi.md) (original numbered list; zero-pad only in citations) |
| V | 24 | [Optical craft, color, type, art](visual-craft.vi.md) |
| I | 27 | [IA, search, interaction](interaction-ia.vi.md) |
| E | 25 | [Enterprise and data correctness](enterprise.vi.md) |
| A | 25 | [Accessibility and i18n](accessibility-i18n.vi.md) |
| F | 22 | [Frontend, render and performance](frontend-render.vi.md) |
| S | 20 | [Reflexes, landing, commerce and editorial](commerce-editorial.vi.md) |
| Q | 20 | [Forms and data visualization](forms-data.vi.md) |
| T | 24 | [Trust, privacy and agent UX](trust-ai.vi.md) |
| D | 22 | [Device/adaptive and cognition](device-access.vi.md) |
| B | 12 | [Brand, craft and governance](brand-governance.vi.md) |
| W | 10 | [Browser runtime](web-runtime.vi.md) |
| C | 5 | [Micro-craft and meaningful glyphs](micro-craft.vi.md) |
| K | 11 | [Workspace specialist workflows](workspace-expert.vi.md) |
| M | 12 | [Commerce and UGC](commerce-ugc.vi.md) |
| L | 14 | [Accessibility and locale deep checks](accessibility-deep.vi.md) |
| N | 5 | [Devices, browser and PDF](device-browser.vi.md) |
| J | 7 | [Frontend runtime and data failure](runtime-deep.vi.md) |
| R | 8 | [Trust, provenance and agent security](trust-provenance.vi.md) |
| H | 12 | [Domain-specialized surfaces](domain-specialized.vi.md) |

The 14 separate methods: [5 QA methods](qa-methods.vi.md), [3 design-evaluation methods](evaluation-methods.vi.md), [6 deeper QA methods](qa-deep.vi.md). [Research context and evidence boundaries](research-context.vi.md) preserves the research chronology, source examples and the historical detector regression. Not a live production report.

From a checkout, run `node scripts/validate-atlas.mjs` inside the skill directory to verify counts and unique IDs. `node scripts/validate-atlas.mjs --id E18` locates one exact record using a file/line, without emitting full references. A locator result is not an instruction to implement that check. Number gaps (for example F03 or V23) are deliberate source-review merges, not missing rules.

For substantial/open visual direction and repeated aesthetic dissatisfaction, the optional [60 visual symptom shelf](../visual-symptom-shelf.vi.md) and [convergence/fidelity workflow](../visual-convergence.md) provide focused image-based diagnosis. VS01–VS60 are related supplemental labels, **not additional Atlas records**; the 389-record count and method counts above remain unchanged.

For material residual risks, targeted interaction audits or prior visual rejection, the optional [residual review and three risk-selected shelves](../residual-review.md) preserve RES-R01–23, RES-S01–37 and RES-T01–11. These namespaced lookup labels overlap the Atlas (do not confuse RES-R/S/T with existing R/S/T groups), are not additional Atlas records, and do not alter enforcement or release gates. Select the relevant fixture and turn observed evidence into a focused decision and recapture; do not load all shelves.

## Evidence and disposition

Record only selected material checks in the scoped [critique ledger](../../assets/critique-ledger.template.md). Use the existing severity/status vocabulary. One observed defect may reference multiple related IDs but counts as one defect. Use one row with a primary ID and related IDs if they share the same failure and remedy. A signal is not a defect until evidence establishes applicable harm; an unverified material risk remains open at its appropriate existing gate. Use `NOT APPLICABLE` only for a specific condition/feature not present, not as a release shortcut. Do not mark untested conditions passed. For exceptions distinguish expected task-dependent use from actual P1-P risk that needs external acceptance under the enforcement contract. Never waive P0/P1-N via an Atlas exception.

Use [task-first hierarchy and header review](../task-first-hierarchy.md) for meaningful opening-composition/header changes or clutter candidates (BASE-01/05/08/14), including dense workspace and dashboard headers as well as brand heroes. Preserve task-essential KPIs and controls. Static audit can only nominate a candidate; no warning is not proof of clarity.
