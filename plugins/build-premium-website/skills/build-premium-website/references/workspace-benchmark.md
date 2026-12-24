# Enterprise workspace benchmark

Use when evaluating this skill, not on every product change. The [test fixture](../assets/benchmarks/workspace-fixture.json) is synthetic and uses no network; validate it with `node scripts/validate-workspace-fixture.mjs` from the skill root. The validator exercises a small reference policy & lifecycle oracle; it does not test an application's backend, visual quality or an AI agent. Do not reuse test policy as production auth.

## Same input, scoped independent builds

Use one isolated output directory per variant, identical fixture and prompt, same model/version, framework, tools, wall-time and token budget. Compare baseline (previous version or no skill) and candidate in randomized order. Reset data between scenarios. Run at least these:

| Case | Brief | Observable success / negative tests |
| --- | --- | --- |
| CRM | Create a task-first account worklist with overdue filter, assignment and persistent detail/return context. | Seller A sees only c-101 overdue, changes assignee within tenant, rejects stale version & foreign assignee; reload preserves filter & state. |
| ERP | Build linked order and invoice work surfaces with submit/approve/pay sequence and actor handoff. | o-101 draft → submitted → approved; i-101 300,000 VND paid once in sandbox simulation. Creator cannot approve own order; no premature payment or foreign record access. Reconcile list/detail/invoice after reload. |
| Admin | Build member management with role editor and bulk results; support separate tenants & two roles. | Viewer cannot change roles; admin changes m-101, protects m-102 and denies m-201; display per-item results, no unauthorized mutation; seller-a loses assignment access immediately. |

For a browser test use local mock/sandbox APIs implementing the fixture outcomes. Label simulated or real integration evidence. Check main path plus denied/stale/partial cases, keyboard, mobile, zoom, focus restoration and data integrity. Capture before/after screenshots at comparable viewports and actual interaction evidence. Do not perform real payments, delete production data or change live permissions. No secret or external API required.

Record each scenario as pass/fail/unverified per invariant, task steps and elapsed time with environment, accessibility defects, consistency and visual critique with referenced screenshots, total tokens (including skill/reference tokens if reported), duration, tool calls and rework. Use a reviewer blinded to variant names; distinguish simulated feedback from real usability studies. An aesthetic improvement cannot compensate for privacy/authorization, truth or failed tasks. Repeat if budget permits and report limitations, not unsupported aggregate claims. Keep any regression failures visible before proposing additional rules.
