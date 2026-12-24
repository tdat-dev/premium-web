# Route dispatch

Use this decision before research, concepts, layout, or implementation. Record one `surface_route` and one independent `work_mode` in the decision record.

```yaml
surface_route: LANDING_BRAND | DASHBOARD_PRODUCT | HYBRID
work_mode: BUILD | REDESIGN | AUDIT | POLISH
```

## Choose the surface route from the primary outcome

Choose `LANDING_BRAND` when success is public comprehension, trust, conversion, inquiry, purchase intent, subscription, campaign participation, or brand recall. Campaigns, portfolios, editorial stories, public product pages, and public charts used as proof belong here.

Choose `DASHBOARD_PRODUCT` when success is completing a repeatable task, navigating an application, manipulating data, configuring a system, monitoring operational state, or completing an authenticated commerce workflow. Admin panels, analytics workspaces, onboarding flows, settings, tables, forms, and operational charts belong here.

Choose `HYBRID` only when the scoped journey materially crosses both surfaces and neither contract alone can verify success. A repository containing a marketing site and an application is not enough. Examples include a campaign CTA that must preserve intent through authentication into a configured product state, or a public configurator whose result continues inside an application.

Edge rules:

- A public chart supporting a narrative is `LANDING_BRAND`; an interactive chart used to decide or act is `DASHBOARD_PRODUCT`.
- A promotional panel inside an application follows `DASHBOARD_PRODUCT` if it participates in a task.
- A product screenshot on a landing page follows `LANDING_BRAND`, but its claims and depicted state must remain truthful.
- If the requested change touches only one side of a larger hybrid system, route the bounded change to that side and record the other surface as an integration risk.
- If the primary outcome remains ambiguous, compare the first successful user action under each route. Select the route whose gate can actually prove that success and record the rejected route.
- A personal itinerary, saved-place organizer, or other consumer-owned plan is `DASHBOARD_PRODUCT` when the task is organizing information for oneself, even without sign-in or business data. The public travel story that inspires a visit is `LANDING_BRAND`. Choose `HYBRID` only when the scoped journey genuinely crosses both; a photo-rich application is not a landing page by appearance alone.

## Classify the product archetype

After choosing `DASHBOARD_PRODUCT` or `HYBRID`, classify the product archetype with [patterns/index.md](patterns/index.md) by the user's primary repeated job, not the industry. Record one primary and at most two secondary archetypes. The archetype selects default shell, screen set, signature patterns, and archetype anti-patterns; it never changes the route gate. Re-classify when rendered evidence shows the primary repeated job differs from the one recorded.

## Optional product modifier: ENTERPRISE_WORKSPACE

Apply when the scoped task crosses connected business modules, actor handoffs, or tenant boundaries. A single CRUD screen or marketing page does not qualify by name alone. Keep the product route and archetype; read [enterprise-workspace.md](enterprise-workspace.md) for the additional artifact and verification. On a truly local visual fix, consult only the affected workspace invariant; do not expand the build into an app-wide audit.

## Choose the work mode independently

| Work mode | Use when | Mandatory behavior |
| --- | --- | --- |
| `BUILD` | The requested surface or journey does not exist | Establish route evidence, compare structurally different directions when uncertainty is high, then implement. |
| `REDESIGN` | The surface exists and the user authorizes material change | Preserve verified content, product, data, framework, and brand constraints; record what changes and what remains invariant. |
| `AUDIT` | The user requests diagnosis or review | Inspect rendered outcomes, issue evidence-linked defects, and do not implement without separate authorization. |
| `POLISH` | The direction is established and changes are bounded | Preserve topology and workflows unless an observed defect requires a structural correction. |

Do not use `AUDIT`, `POLISH`, `CONSTRAINED`, or `LOCAL_CHANGE` to avoid evidence or route-specific testing.

## Mandatory contract and artifact matrix

| Route | Contracts to load | Required route artifacts | Required sub-gates |
| --- | --- | --- | --- |
| `LANDING_BRAND` | `landing-brand-contract.md` | decision record, landing conversion map, coverage matrix, critique ledger, media manifest when applicable | `LANDING_BRAND GATE` |
| `DASHBOARD_PRODUCT` | `dashboard-product-contract.md`, `patterns/index.md` + primary archetype + in-scope cross files | decision record with archetype section, product journey/state matrix, dashboard data contract for data surfaces, coverage matrix, critique ledger | `DASHBOARD_PRODUCT GATE` |
| `HYBRID` | both route contracts plus `hybrid-contract.md` | all applicable artifacts plus hybrid conflict ledger | both sub-gates and `HYBRID CROSS-SURFACE GATE` |

Templates:

- [landing-conversion-map.template.md](../assets/landing-conversion-map.template.md)
- [product-journey-state-matrix.template.md](../assets/product-journey-state-matrix.template.md)
- [dashboard-data-contract.template.md](../assets/dashboard-data-contract.template.md)
- [hybrid-conflict-ledger.template.md](../assets/hybrid-conflict-ledger.template.md)

## Re-dispatch conditions

Revisit the route when rendered evidence shows any of these:

- the primary action has become an application workflow rather than a conversion action;
- an apparently decorative data surface is actually used for decisions;
- a landing CTA must preserve state through authentication or onboarding;
- a requested polish changes navigation, roles, permissions, or data behavior;
- the scoped work no longer crosses both sides of a claimed `HYBRID` journey.

Record the route change, evidence, affected artifacts, and tests. Do not silently switch contracts after implementation.

## Shared positive visual-craft evidence

For material visual work on any route, read [visual-direction.md](visual-direction.md) and complete its fields in the existing decision record and critique ledger. Product visual quality is a positive task-fit judgment (focal clarity, grid/type, useful density, semantic shapes/surfaces, domain detail, cross-state coherence), not the landing ambition gates. Report its advisory verdict separately; it cannot override a production condition. LOCAL_CHANGE only inspects affected axes.

## Scoped Atlas review (optional reference)

After classification, the [Atlas router](atlas/index.md) helps select relevant checks by actual surface, feature, task and risk. For material BUILD/REDESIGN/AUDIT, start with the relevant group(s); existing route criteria remain the requirements. POLISH and LOCAL_CHANGE follow only their affected checks, not a site-wide Atlas scan. For opening-composition/header changes and observed clutter, use [task-first hierarchy](task-first-hierarchy.md) and the applicable evidence row in the critique ledger; a static detector is advisory. This does not establish a new surface route or override severity, accessibility, data or product gates. For material public conversion, storefront, editorial/help or service configurations, the [public decision thread](public-decision-continuity.md) makes existing route evidence concrete across first read, needed evidence, action, resulting state and recovery; keep repeated comparables when useful and reserve flagship ambition for genuine brand canvases. Reuse a task row; LOCAL_CHANGE checks only the affected relationship.

## Gate aggregation

Route gates are subordinate to the anti-slop enforcement status system. A met route gate cannot compensate for a P0, P1-N, or unresolved P1-P. Report route gates separately, then calculate the overall status:

```text
LANDING_BRAND GATE: MET | NOT MET | NOT APPLICABLE
DASHBOARD_PRODUCT GATE: MET | NOT MET | NOT APPLICABLE
HYBRID CROSS-SURFACE GATE: MET | NOT MET | NOT APPLICABLE
REFERENCE BAR: MET | BELOW | UNVERIFIED (creative calibration; visual work)
VISUAL DIRECTION: ACHIEVED | CLEAN BASELINE | REVISE | UNVERIFIED | NOT APPLICABLE (creative advisory)
OVERALL STATUS: use the exact anti-slop enforcement status
```
