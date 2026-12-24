# Enterprise workspace extension

Copyright (c) 2026 ByteWaker. Part of the build-premium-website skill; see LICENSE and NOTICE at repository root.

Use only when a DASHBOARD_PRODUCT journey (or product side of HYBRID) crosses linked business modules, actor handoffs, or tenant boundaries. Layer onto the existing route contract and the nearest archetype; load only touched cross-patterns. The route gate continues to decide readiness. A marketing site with a login link is not an enterprise workspace.

## Lock the workspace contract

Fill [workspace evidence record](../assets/enterprise-workspace.template.md) alongside the existing journey and data contracts. Begin with a real repeated job, not a set of dashboard tiles.

- Trace the entity chain, its canonical IDs/scope, lifecycle transitions, accountable actor, required fields, and failure/recovery. Example: customer → order → invoice → approval → payment (only include links the actual product supports). Keep workflow transitions and identifiers consistent in list, detail, search, notification, deep link and audit trail. Distinguish event history from current state.
- Choose shell and panel topology using the existing app-shell and detail patterns. Preserve active workspace, module, current record, filters, sorting, selected view, scroll/focus and return context across permitted transitions. On tenant change, invalidate old record selections, stale responses, caches, tenant-bound drafts, pending exports and subscriptions; never expose one tenant's data under another. Guard unsaved edits. Do not carry cross-tenant record IDs into deep links.
- Map role × action × entity × scope to the actual backend authorization policy. Include explicit denies, separation of duties (e.g., creator cannot approve own order), ownership/attributes, and policy inheritance only where supported. Show read-only/disabled states with meaningful explanation when allowed; do not disclose restricted records or policy internals. A UI role check is never authorization.
- Define repeated task path, batch scope (current page vs matching query), partial failures, retry/idempotency, concurrency/version conflicts, draft/save/discard, approvals, and traceable audit events. Include permission revoked during a session. A success toast does not prove persistence; reload from the server. Ensure stable data and labels, Vietnamese readability, tabular alignment, keyboard task continuity and responsive access. Favor task speed over decorative animation; use motion only for feedback, continuity or direct manipulation.

## Persist design memory

Find the project's existing design/token/source conventions first. Read and preserve its DESIGN.md or equivalent, semantic tokens, component primitives and explicit product decisions. If absent, create a small project-owned DESIGN.md using the [template](../assets/workspace-design.template.md), reference the actual token file (do not introduce a second competing token system), and record accepted exceptions and source of truth. Update only when a design decision changes. No automatic restyling across sessions. Do not overwrite an existing design contract just to apply this skill. Prefer the existing legible system font and locale coverage over arbitrary novelty. For a local fix, read only the touched design invariant and relevant cross-pattern/checks; do not benchmark all modules unless the fix changes shared behavior.

## Verify the journey, not just the screenshot

Use isolated seed data and accounts (never production writes, permission changes, deletion or payment as QA), with at least two tenants and two distinct roles where tenancy/permissions are material. Exercise in-scope read/write/search/export/bulk endpoints directly as well as UI controls. Record observed server allow/deny and persistence, including revoked access; denied attempts must produce no unintended mutation or data leak. Backend absent or inaccessible → explicitly label fixture simulation and cap status according to existing gates, never claim verified security. Use safe read-only production smoke only with authority. For financial/destructive sandbox operations use stubs or test rails and clean up. A click on a real destructive control is not required to prove readiness when unsafe; document unavailable evidence, not a pass.

Use a representative repeatable task, capture success, recovery, time and steps (same starting state; include setup separately), and distinguish measured time/observed steps from human research. Verify keyboard at relevant density and narrow viewport, and state/context after cross-module handoff, reload and back. Preserve all applicable dashboard gate checks. No P0 tenant leakage, incorrect financial/status truth or unauthorized access; missing in-scope verified integration evidence leaves the claim unproven and the gate not met, unless the scope is explicitly a labeled prototype.

## Reference selectively

- SAP Fiori [floorplans](https://www.sap.com/design-system/fiori-design-web/v1-136/page-types/floorplan-overview) and [object handling](https://www.sap.com/design-system/fiori-design-web/v1-148/foundations/best-practices/global-patterns/object-handling/manage-simple-objects): choose task page, draft/edit/save/discard according to workflow.
- IBM Carbon [data tables](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines) and [read-only](https://www.carbondesignsystem.com/building-blocks/core/patterns/read-only-states): dense operational scanning and meaningful permission state.
- Atlassian [navigation layout](https://atlassian.design/components/navigation-system/layout/usage), PatternFly [primary detail](https://www.patternfly.org/patterns/primary-detail/design-guidelines/) and Shopify [index tables](https://shopify.dev/docs/api/app-home/latest/patterns/compositions/index-table): global vs app context, list/detail, saved views and selections.
- [Emil Kowalski skills](https://github.com/emilkowalski/skills): optional motion and interaction critique where useful; no requirement to load/install another skill.

These are pattern references, not mandatory appearance or a claim of user research. See [workspace benchmark](workspace-benchmark.md) when validating the skill or comparing agents; not mandatory for routine project changes.
